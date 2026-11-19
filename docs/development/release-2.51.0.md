# Ace Editor 2.51.0

Release candidate prepared on 2026-11-17 and rebuilt on 2026-11-18 at `2d0619a` (Q199, below). versionCode: 426. Not
tagged, pushed or published yet; the tag, the GitHub release and the official index entry wait for the maintainer.
The color of the stop line in dark themes changed after it (2026-11-19, AutoJs6 3-Probe Debugger Q226 A, below), so the
APKs under "Final APKs" are to be built again before the release.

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
- A touch held on a line number whose events reach the page only with the lift, keeping their times, is a long press
  too and goes to the host once on the lift (`2d0619a`, AutoJs6 3-Probe Debugger Q199 A): ColorOS under gesture
  navigation holds touches that start within about 24 dp of a side edge until they end, so on a OnePlus OPD2413 the left
  part of the gutter did nothing when held. A late quick touch stays a tap, and a touch canceled on the way offers
  nothing. The changelog entry stays as it is (the long press now works there as described).
- In dark themes (`.ace_dark`) the line the debugger stopped at mixes 15% of the amber `#FFD600` into the background
  instead of 28% (`autojs6.css`, AutoJs6 3-Probe Debugger Q226 A, with the native editor of AutoJs6 changed the same
  way): the syntax colors of dark themes are light, and the brighter line left them about half of their contrast
  (Monokai keywords 3.93:1 -> 1.87:1, Idle Fingers functions 2.17:1 -> 1.07:1, Visual Studio Dark keywords 5.65:1 ->
  2.65:1); at 15% they keep about 70% (2.69:1, 1.49:1, 3.87:1; One Dark variables 4.38:1 -> 3.00:1). Light themes keep
  28%, which takes about a tenth of the contrast of their dark syntax colors. Listed under fix in the changelog.

## Validation

- JVM tests of `:app:testDebugUnitTest`: 198 tests in 40 classes, 0 failures (with the 5 new `AceHostCallbacksTest`
  cases; the same at `2d0619a`); `lintDebug`, `assembleDebug` and `assembleDebugAndroidTest` passed on the first tree.
- Page checks: `tools/ace-mobile/verify-overlay.mjs` (590 assertions at `2d0619a`, with the long press on line numbers:
  reported once, no tap, scroll or selection toolbar after it, quick taps and drags unchanged, a declined long press and
  a host without support unchanged, text long press, two fingers; touches delivered late with their own times: a held
  one offered once on the lift, a quick one a tap, a canceled one nothing) and `tools/ace-lsp/verify-ace-bridge.mjs`
  (53 tests, with rows, secondary click, the context menu after a touch, hidden markers and hosts without support)
  passed, as did the TypeScript check of the 7 scripts. In one full run of the first tree the unrelated timing case
  "long line safety mode switches to plain text" failed once and passed when run again.
- Redmi 22120RN86C (API 33, MIUI), debug build of the first tree (`tools/device/gutter_long_press_check.py`, which saves
  and restores the installed plugin): `AceGutterLongPressDeviceTest` 2 / 2 and `AceTouchInteractionDeviceTest` passed.
  A host listing the callback got row 3 for a held touch on that line number, with no breakpoint toggled and the cursor
  unchanged; a tap still toggled a breakpoint and a long press in the text still selected a word. A host listing nothing
  got no report and the held touch toggled nothing.
- Earlier host: an AutoJs6 debug host built at `bb277db48` (before the editor API had the callback; no
  `onGutterLongPress` or `HOST_CALLBACKS` in its dex) on a read-only API 33 emulator with the x86_64 APK of the first
  candidate (`a3fefb8d`; `2d0619a` changes only the page script), using `tools/device/host_loading_check.py`: the 8 host
  loading tests of `AceEditorPluginHostDeviceTest` passed, with no `NoSuchMethodError` or `NoClassDefFoundError` in the
  log. In that host's Ace editor, a 1.5 s touch on a line number
  opened nothing and toggled nothing, and a tap on the next line number toggled its breakpoint as before. In the release
  APK the only call of `EditorPluginCallback.onGutterLongPress` sits in one small method that catches `LinkageError`.
- Host side: AutoJs6 `d4e941ccf` lists the callback in the Ace engine and opens its breakpoint menu (with the 3-Probe
  Debugger editor panel, host changelog v6.8.1); `bdf7c2cc6` keeps a finger resting at the left edge of the code from
  the drawer of the editor, whose peek canceled long presses on line numbers (Q198); `3686d4c40` gives the native
  editor the same late long press as the page (Q199). On 2026-11-17 a Redmi 22120RN86C passed
  `EditorGutterLongPressDeviceTest` 3 / 3 with the first arm64-v8a APK and 3 / 3 with Ace Editor 2.0.2. On 2026-11-18
  a OnePlus OPD2413 (API 35, ColorOS, landscape) failed the long presses on the left part of the gutter (held by the
  system, see above); with the Q199 debug host 6642 and the final arm64-v8a APK (`ca58268f`)
  `EditorGutterLongPressDeviceTest` passed 4 / 4 on both devices (the Ace long press on the left quarter of line 3
  opened the menu of line 3 and toggled nothing, on the OnePlus after the lift; a down and an up 1.5 s apart given
  together did the same; taps still toggled; "Edit breakpoint..." opened the menu of the cursor line), and 4 / 4 again
  with Ace Editor 2.0.2 (Redmi) and 2.0.4 (OnePlus), whose held touches do nothing as before (AutoJs6
  `docs/dev/evidence/probe-ace-gutter-20261117.md`).
- Signed release build: `verifySignedReleaseArtifacts`, the 16 KB native page alignment gate (all variants and release)
  and `appendDigestToReleasedFiles` passed for all five APKs. Each APK reports versionCode 426 and is signed with the
  certificate `31a681fcfffb3e428420cae280ded89292b12a3b0f59e19b7a73e32a8ae4c213`.
- Stop line in dark themes (Q226 A, 2026-11-19): the arm64-v8a debug build of the change (`10ce8f14`) on the Xiaomi Pad
  23046RP50C (968e9f18, Android 15) with an AutoJs6 debug host 6641 of 3-Probe batch 16: the host test
  `EditorE4FixesDeviceTest.aceLookFollowsTheEditor` stopped at line 4 in the four light / dark looks of the app and the
  editor; the dark editor shows the 15% line with readable text (AutoJs6
  `docs/dev/evidence/probe-e4-q226-968e9f18-6641-20261119-ace-panel.png` and `...-stop-line-before-after.png`). The
  tablet got Ace Editor 2.0.4 back afterwards.

## Final APKs

| ABI | CRC32 | SHA-256 | Size (bytes) |
| --- | --- | --- | ---: |
| arm64-v8a | ca58268f | fb27fabfcec3bc36472df1853871fac87df32a5e12643db02e67cad592b7b31e | 18,609,766 |
| armeabi-v7a | a346ba8c | 9c6a280af7d88d26f33c4017d1e6a12e6bf88c89f6616c678fdd5aa76ef5a5f6 | 18,555,468 |
| universal | 83197d9c | d7afc9770a6f39cbc8771672807cf1b6899f4e228d086f39b1e2bed816aafc62 | 20,170,595 |
| x86 | 1adcf8b4 | 6fc955dd731bd41828452baf6c5c12d0bf355bfd9fee9ab2ffd742c143c501f2 | 17,819,795 |
| x86_64 | 05ab8140 | 237140baf4aed22e4d090ac7cd32f81759715a2cc9a640b2ecb4ce49928291ee | 18,642,675 |

The file names are `autojs6-plugin-ace-editor-v2.51.0-<abi>-<crc32>.apk`. They replace the first candidate of
2026-11-17 (arm64-v8a `1950b2f4`, x86_64 `a3fefb8d`, ...), which was never published.
