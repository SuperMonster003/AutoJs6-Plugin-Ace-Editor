# Ace Editor 2.51.0

Release candidate prepared on 2026-11-17. versionCode: 426. Not tagged, pushed or published yet; the tag, the GitHub
release and the official index entry wait for the maintainer.

It brings together the changes after 2.50.0 (`docs/development/release-2.50.0.md`). It requires AutoJs6 build 5352 or
later, as 2.50.0 does; the editor contract stays 7.

## Changes

The ten-language entries of `v2.51.0` are in `.changelog/lang_*.json`.

- A long press on a line number opens the breakpoint menu of AutoJs6 (add a breakpoint, a conditional breakpoint or a
  logpoint, or edit, enable, disable and remove the breakpoints of the line); with a mouse, a right-click on a line
  number does the same (AutoJs6 3-Probe Debugger P8.6). `libs/editor-api.aar` is the release AAR of AutoJs6
  `:plugin-api:editor-api:assembleRelease` at `d1a141ab0` with the optional callback
  `EditorPluginCallback.onGutterLongPress(line, state)`. The plugin reports it only when the host lists
  `"gutterLongPress"` under `EditorPluginContract.EXTRA_HOST_CALLBACKS` in the session extras, so earlier hosts load the
  plugin as before and a long press on a line number does nothing there. The host side (the Ace engine of AutoJs6
  listing the callback and opening its breakpoint menu) comes with the 3-Probe Debugger editor panel (P8); the changelog
  names AutoJs6 6.8.1, which must be checked against the version that actually contains it before publishing.

## Validation

- JVM tests of `:app:testDebugUnitTest`: 198 tests in 40 classes, 0 failures (with the 5 new `AceHostCallbacksTest`
  cases); `lintDebug`, `assembleDebug` and `assembleDebugAndroidTest` passed on the same tree.
- Page checks: `tools/ace-mobile/verify-overlay.mjs` (575 assertions, with the long press on line numbers: reported
  once, no tap, scroll or selection toolbar after it, quick taps and drags unchanged, a declined long press and a host
  without support unchanged, text long press, two fingers) and the two new cases of `tools/ace-lsp/verify-ace-bridge.mjs`
  (rows, secondary click, the context menu after a touch, hidden markers, hosts without support) passed. In one full run
  the unrelated timing case "long line safety mode switches to plain text" failed once and passed when run again.
- Redmi 22120RN86C (API 33, MIUI), debug build of the same tree (`tools/device/gutter_long_press_check.py`, which saves
  and restores the installed plugin): `AceGutterLongPressDeviceTest` 2 / 2 and `AceTouchInteractionDeviceTest` passed.
  A host listing the callback got row 3 for a held touch on that line number, with no breakpoint toggled and the cursor
  unchanged; a tap still toggled a breakpoint and a long press in the text still selected a word. A host listing nothing
  got no report and the held touch toggled nothing.
- Earlier host: an AutoJs6 debug host built at `bb277db48` (before the editor API had the callback; no
  `onGutterLongPress` or `HOST_CALLBACKS` in its dex) on a read-only API 33 emulator with the final x86_64 APK
  (`tools/device/host_loading_check.py`): the 8 host loading tests of `AceEditorPluginHostDeviceTest` passed, with no
  `NoSuchMethodError` or `NoClassDefFoundError` in the log. In that host's Ace editor, a 1.5 s touch on a line number
  opened nothing and toggled nothing, and a tap on the next line number toggled its breakpoint as before. In the release
  APK the only call of `EditorPluginCallback.onGutterLongPress` sits in one small method that catches `LinkageError`.
- Host side: AutoJs6 `d4e941ccf` lists the callback in the Ace engine and opens its breakpoint menu (with the 3-Probe
  Debugger editor panel, host changelog v6.8.1); `bdf7c2cc6` keeps a finger resting at the left edge of the code from the
  drawer of the editor, whose peek canceled long presses on line numbers (Q198). Redmi 22120RN86C, debug host 6642 with
  the final arm64-v8a APK: `EditorGutterLongPressDeviceTest` 3 / 3 (the Ace long press on the left quarter of line 3
  opened the menu of line 3 and toggled nothing, taps still toggled, "Edit breakpoint..." opened the menu of the cursor
  line); the same host with Ace Editor 2.0.2 also 3 / 3, its long press doing nothing as before (AutoJs6
  `docs/dev/evidence/probe-ace-gutter-20261117.md`). The second device (OnePlus OPD2413) is not checked yet.
- Signed release build: `verifySignedReleaseArtifacts`, the 16 KB native page alignment gate (all variants and release)
  and `appendDigestToReleasedFiles` passed for all five APKs. Each APK reports versionCode 426 and is signed with the
  certificate `31a681fcfffb3e428420cae280ded89292b12a3b0f59e19b7a73e32a8ae4c213`.

## Final APKs

| ABI | CRC32 | SHA-256 | Size (bytes) |
| --- | --- | --- | ---: |
| arm64-v8a | 1950b2f4 | 92eb4148e358c02f09e0f1d9cbd8ead524ec780ce766bff07253ff2255eba9a1 | 18,609,474 |
| armeabi-v7a | a0ad7f9e | 5fb2c9ae37fa0707136f7425483b7683d7c15774b74cb2711e88b826f25d6002 | 18,555,176 |
| universal | 3d699937 | d0037b68825f85acc289652c2222d2438a42847cee123de7d2ba8c765c6c9e60 | 20,170,303 |
| x86 | 802cb6f4 | c0bda121ac98d70307878585fc2a2cd7942660794759f177d53c6232c158147c | 17,819,503 |
| x86_64 | a3fefb8d | 4d2b30a120d53dc365f56c2ea5eaa9ac33961c62f90d0ecd6e48eefb1cf9b2f3 | 18,642,383 |

The file names are `autojs6-plugin-ace-editor-v2.51.0-<abi>-<crc32>.apk`.
