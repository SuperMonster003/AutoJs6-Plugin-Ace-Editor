"""Loads an Ace Editor plugin APK in a given AutoJs6 debug host (for example an earlier host) with the host's own instrumented
AceEditorPluginHostDeviceTest, on a temporary emulator.

Usage: py -3.12 -I -u tools/device/host_loading_check.py -s SERIAL --host HOST_APK --host-test HOST_TEST_APK --plugin PLUGIN_APK
       [--work DIR] [--test NAME ...]

Installs the host, its instrumentation APK and the plugin (install -r -t -d), grants the host the notification
permission on Android 13 and later (a freshly installed host otherwise stops a test at the system dialog), starts the
host's launcher activity once, runs the test class (or only the methods named with --test, one am instrument each) and
prints PASS / FAIL per test with the versionCodes of host and plugin; the am instrument output goes to WORK/host-loading.txt.
Missing classes or methods of the editor API show as test failures and as "NoSuchMethodError" / "NoClassDefFoundError"
lines of the plugin, counted from logcat.

Only for temporary emulators or read-only emulator instances: the host and the plugin replace the installed ones.
zh-CN: 在临时模拟器上用给定的 AutoJs6 debug 宿主 (例如较早的宿主) 自带的仪器测试 AceEditorPluginHostDeviceTest 加载 Ace 编辑器插件 APK, 每项输出
PASS / FAIL, 并统计日志里的 NoSuchMethodError / NoClassDefFoundError. 会覆盖已装的宿主与插件, 只用于临时模拟器或只读模拟器实例.
"""
import argparse
import pathlib
import re
import subprocess
import sys

HOST_PKG = 'org.autojs.autojs6'
PLUGIN_PKG = 'io.github.supermonster003.autojs6.plugin.ace.editor'
TEST_CLASS = 'org.autojs.autojs.core.plugin.editor.AceEditorPluginHostDeviceTest'


def adb(serial, *args, timeout=1800):
    result = subprocess.run(['adb', '-s', serial, *args], capture_output=True, timeout=timeout)
    return (result.stdout + result.stderr).decode('utf-8', 'replace').replace('\r', '')


def report(ok, name, detail):
    print('%s %s: %s' % ('PASS' if ok else 'FAIL', name, detail), flush=True)
    return ok


def version_code(serial, package):
    match = re.search(r'versionCode=(\d+)', adb(serial, 'shell', 'dumpsys', 'package', package))
    return int(match.group(1)) if match else None


def runner(serial):
    for line in adb(serial, 'shell', 'pm', 'list', 'instrumentation').splitlines():
        if '(target=%s)' % HOST_PKG in line:
            return line.split(':', 1)[1].split(' ', 1)[0]
    return None


def outcomes(out):
    results, test = {}, None
    for line in out.splitlines():
        if line.startswith('INSTRUMENTATION_STATUS: test='):
            test = line.split('=', 1)[1].strip()
        elif line.startswith('INSTRUMENTATION_STATUS_CODE: ') and test:
            code = int(line.split(': ', 1)[1])
            if code != 1:
                results[test] = {0: 'PASS', -1: 'ERROR', -2: 'FAIL', -3: 'IGNORED', -4: 'SKIPPED'}.get(code, str(code))
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('-s', '--serial', required=True)
    parser.add_argument('--host', type=pathlib.Path, required=True)
    parser.add_argument('--host-test', type=pathlib.Path, required=True)
    parser.add_argument('--plugin', type=pathlib.Path, required=True)
    parser.add_argument('--work', type=pathlib.Path, default=pathlib.Path('.'))
    parser.add_argument('--test', action='append', default=[])
    args = parser.parse_args()
    args.work.mkdir(parents=True, exist_ok=True)
    ok = True
    for label, path in (('host', args.host), ('host test', args.host_test), ('plugin', args.plugin)):
        out = adb(args.serial, 'install', '-r', '-t', '-d', str(path))
        ok &= report('Success' in out, 'install %s' % label, path.name if 'Success' in out else out.strip().splitlines()[-1:])
    if not ok:
        return 1
    if int(adb(args.serial, 'shell', 'getprop', 'ro.build.version.sdk').strip() or 0) >= 33:
        adb(args.serial, 'shell', 'pm', 'grant', HOST_PKG, 'android.permission.POST_NOTIFICATIONS')
    adb(args.serial, 'shell', 'monkey', '-p', HOST_PKG, '-c', 'android.intent.category.LAUNCHER', '1')
    instrumentation = runner(args.serial)
    if instrumentation is None:
        return 0 if report(False, 'instrumentation', 'none targets %s' % HOST_PKG) else 1
    print('host versionCode %s, plugin versionCode %s' % (version_code(args.serial, HOST_PKG),
                                                           version_code(args.serial, PLUGIN_PKG)), flush=True)
    targets = ['%s#%s' % (TEST_CLASS, name) for name in args.test] or [TEST_CLASS]
    transcript, results = [], {}
    adb(args.serial, 'logcat', '-c')
    for target in targets:
        out = adb(args.serial, 'shell', 'am', 'instrument', '-w', '-r', '-e', 'class', target, instrumentation)
        transcript.append(out)
        found = outcomes(out)
        if not found:
            found = {target: 'NO RESULT'}
            print(out.strip().splitlines()[-3:], flush=True)
        results.update(found)
    (args.work / 'host-loading.txt').write_text('\n'.join(transcript), encoding='utf-8')
    for test, outcome in sorted(results.items()):
        ok &= report(outcome == 'PASS', test, outcome)
    log = adb(args.serial, 'logcat', '-d')
    linkage = [line for line in log.splitlines() if ('NoSuchMethodError' in line or 'NoClassDefFoundError' in line)
               and ('autojs' in line or 'ace' in line.lower())]
    ok &= report(not linkage, 'linkage errors in logcat', '%d line(s)%s' % (
        len(linkage), (': ' + linkage[0].strip()[:200]) if linkage else ''))
    return 0 if ok else 1


if __name__ == '__main__':
    sys.exit(main())
