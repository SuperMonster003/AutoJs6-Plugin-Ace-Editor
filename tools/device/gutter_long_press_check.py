"""Device check of the long press on line numbers (AutoJs6 3-Probe Debugger P8.6) with injected touches, on a test device.

Usage: py -3.12 -I -u tools/device/gutter_long_press_check.py -s SERIAL --work DIR COMMAND

  backup          pulls the installed plugin APK (base and splits) into WORK/backup and records its versionCode and
                  MD5 in WORK/backup.json; nothing is changed on the device
  install [--apk A --test-apk T]
                  installs the debug plugin and its instrumentation APK (default: the newest arm64-v8a debug APK, or
                  universal, and the newest androidTest APK under app/build/outputs/apk), install -r -t -d
  run [--touch]   runs AceGutterLongPressDeviceTest (am instrument): a host listing the callback gets the row of a
                  1.5 s touch on a line number and the touch toggles nothing, a tap still toggles, a long press in the
                  text still selects a word; a host listing nothing gets nothing and the held touch toggles nothing.
                  --touch also runs AceTouchInteractionDeviceTest (the recorded touch behavior, gutter tap included).
                  Prints PASS / FAIL per test and the per-case lines of the tag AutoJs6AceGutter; WORK/instrument.txt
  restore         reinstalls the APK saved by backup (install -r -d, splits with install-multiple), checks that the
                  installed base.apk has the saved MD5 again and uninstalls the instrumentation package

Only for a test device or a temporary AVD; nothing outside the plugin's own test activity is touched, no dialog is tapped.
zh-CN: 行号长按 (AutoJs6 3-Probe Debugger P8.6) 的设备检查, 用注入的触摸. backup 拉取现装插件并记 md5; install 装 debug 插件与仪器测试包;
run 运行 AceGutterLongPressDeviceTest (可加 --touch 一并运行 AceTouchInteractionDeviceTest), 输出每项 PASS / FAIL; restore 装回备份并核对 md5,
卸载测试包. 只用于测试设备或临时 AVD, 不点按插件测试页以外的界面, 不代点任何对话框.
"""
import argparse
import hashlib
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
PKG = 'io.github.supermonster003.autojs6.plugin.ace.editor'
TEST_PKG = PKG + '.test'
RUNNER = TEST_PKG + '/androidx.test.runner.AndroidJUnitRunner'
GUTTER_TEST = PKG + '.core.AceGutterLongPressDeviceTest'
TOUCH_TEST = PKG + '.core.AceTouchInteractionDeviceTest'
TAG = 'AutoJs6AceGutter'


def adb(serial, *args, check=False, timeout=900):
    result = subprocess.run(['adb', '-s', serial, *args], capture_output=True, timeout=timeout)
    out = (result.stdout + result.stderr).decode('utf-8', 'replace').replace('\r', '')
    if check and result.returncode != 0:
        sys.exit('adb %s failed: %s' % (args[0], out.strip().splitlines()[-1:]))
    return out


def md5(data):
    return hashlib.md5(data).hexdigest()


def report(ok, name, detail):
    print('%s %s: %s' % ('PASS' if ok else 'FAIL', name, detail), flush=True)
    return ok


def newest(pattern):
    found = sorted(ROOT.glob(pattern), key=lambda p: p.stat().st_mtime)
    return found[-1] if found else None


def installed(serial):
    """(versionCode, [apk paths on the device]) of the installed plugin, or (None, [])."""
    paths = [line.split(':', 1)[1].strip() for line in adb(serial, 'shell', 'pm', 'path', PKG).splitlines()
             if line.startswith('package:')]
    version = None
    for line in adb(serial, 'shell', 'dumpsys', 'package', PKG).splitlines():
        line = line.strip()
        if line.startswith('versionCode='):
            version = int(line.split('=', 1)[1].split()[0])
            break
    return version, paths


def remote_md5(serial, path):
    out = adb(serial, 'shell', 'md5sum', path).strip().split()
    return out[0] if out else ''


def cmd_backup(args):
    version, paths = installed(args.serial)
    if not paths:
        sys.exit('The plugin is not installed; nothing to back up')
    folder = args.work / 'backup'
    folder.mkdir(parents=True, exist_ok=True)
    files = []
    for path in paths:
        target = folder / pathlib.PurePosixPath(path).name
        adb(args.serial, 'pull', path, str(target), check=True)
        files.append({'device': path, 'local': target.name, 'md5': md5(target.read_bytes())})
    (args.work / 'backup.json').write_text(json.dumps({'versionCode': version, 'files': files}, indent=1), encoding='utf-8')
    base = files[0]
    return 0 if report(base['md5'] == remote_md5(args.serial, base['device']), 'backup',
                       'versionCode %s, %d file(s), base md5 %s' % (version, len(files), base['md5'][:8])) else 1


def cmd_install(args):
    apk = args.apk or newest('app/build/outputs/apk/debug/*arm64-v8a*.apk') or newest('app/build/outputs/apk/debug/*universal*.apk')
    test_apk = args.test_apk or newest('app/build/outputs/apk/androidTest/debug/*.apk')
    if apk is None or test_apk is None:
        sys.exit('No plugin or test APK; build :app:assembleDebug :app:assembleDebugAndroidTest first')
    ok = True
    for label, path in (('plugin', apk), ('test', test_apk)):
        out = adb(args.serial, 'install', '-r', '-t', '-d', str(path))
        ok &= report('Success' in out, 'install %s' % label, '%s, md5 %s' % (path.name, md5(path.read_bytes())[:8]))
    return 0 if ok else 1


def outcomes(out):
    """{test: PASS / FAIL / ...} from `am instrument -r` output."""
    results, test = {}, None
    for line in out.splitlines():
        if line.startswith('INSTRUMENTATION_STATUS: test='):
            test = line.split('=', 1)[1].strip()
        elif line.startswith('INSTRUMENTATION_STATUS_CODE: ') and test:
            code = int(line.split(': ', 1)[1])
            if code != 1:
                results[test] = {0: 'PASS', -1: 'ERROR', -2: 'FAIL', -3: 'IGNORED', -4: 'SKIPPED'}.get(code, str(code))
    return results


def cmd_run(args):
    ok, transcript = True, []
    # One class per run, the log read right after it: the main log buffer of some devices is only 256 KiB.
    for test_class in [GUTTER_TEST] + ([TOUCH_TEST] if args.touch else []):
        adb(args.serial, 'logcat', '-c')
        out = adb(args.serial, 'shell', 'am', 'instrument', '-w', '-r', '-e', 'class', test_class, RUNNER, timeout=1800)
        transcript.append(out)
        results = outcomes(out)
        ok &= bool(results)
        for test, outcome in sorted(results.items()):
            ok &= report(outcome == 'PASS', test, outcome)
        for line in adb(args.serial, 'logcat', '-d', '-s', TAG + ':I').splitlines():
            if TAG in line and (' PASS ' in line or ' FAIL ' in line):
                print('  ' + line.split(TAG, 1)[-1].lstrip(': ').strip(), flush=True)
        if not results:
            print(out.strip().splitlines()[-3:], flush=True)
    (args.work / 'instrument.txt').write_text('\n'.join(transcript), encoding='utf-8')
    return 0 if ok else 1


def cmd_restore(args):
    saved = json.loads((args.work / 'backup.json').read_text(encoding='utf-8'))
    files = [str(args.work / 'backup' / entry['local']) for entry in saved['files']]
    command = ['install', '-r', '-d'] + files if len(files) == 1 else ['install-multiple', '-r', '-d'] + files
    out = adb(args.serial, *command)
    ok = report('Success' in out, 'reinstall', 'versionCode %s' % saved['versionCode'])
    version, paths = installed(args.serial)
    base_md5 = remote_md5(args.serial, paths[0]) if paths else ''
    ok &= report(version == saved['versionCode'] and base_md5 == saved['files'][0]['md5'], 'installed again',
                 'versionCode %s, base md5 %s' % (version, base_md5[:8]))
    uninstall = adb(args.serial, 'uninstall', TEST_PKG)
    ok &= report('Success' in uninstall or 'not installed' in uninstall.lower() or 'Unknown package' in uninstall,
                 'uninstall test package', uninstall.strip().splitlines()[-1] if uninstall.strip() else '')
    return 0 if ok else 1


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('-s', '--serial', required=True)
    parser.add_argument('--work', type=pathlib.Path, required=True)
    sub = parser.add_subparsers(dest='command', required=True)
    sub.add_parser('backup')
    p = sub.add_parser('install')
    p.add_argument('--apk', type=pathlib.Path)
    p.add_argument('--test-apk', type=pathlib.Path)
    p = sub.add_parser('run')
    p.add_argument('--touch', action='store_true')
    sub.add_parser('restore')
    args = parser.parse_args()
    args.work.mkdir(parents=True, exist_ok=True)
    return globals()['cmd_' + args.command](args)


if __name__ == '__main__':
    sys.exit(main())
