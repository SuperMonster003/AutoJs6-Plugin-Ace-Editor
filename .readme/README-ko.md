<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>언어 서비스를 제공하는 내장 Ace 코드 편집기</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 언어 (Languages)

******

현재 README.md는 다음 언어를 지원합니다:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- 한국어 [ko] # 현재
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### 소개

******

AutoJs6 Ace Editor 플러그인은 Ace WebView 런타임, JavaScript 브리지, 입력기 적응, 내장 언어 서비스 및 편집기 자산을 호스트 APK에서 분리합니다. 일반 Android APK로 설치되며 타입이 지정된 Editor API를 통해 AutoJs6 프로세스 내부에서 실행됩니다.

******

### 기능

******

- 플러그인 ID `ace-editor`, 엔진 `editor`, 변형 `ace`를 제공하며 `org.autojs.plugin.INFO` 및 `org.autojs.plugin.EDITOR`를 통한 검색을 지원합니다.
- Editor API 계약 7를 사용하며 AutoJs6 빌드 5352 이상 및 Android API 24 이상이 필요합니다.
- 텍스트 편집, 실행 취소/다시 실행, 검색 및 바꾸기, 정규식 및 단어 단위 검색, 커서 및 선택 영역 탐색, 줄 작업, 중단점, 주석 전환 및 코드 서식 (JavaScript, TypeScript, JSON, HTML, XML, SVG, CSS)을 지원합니다.
- 편집기의 "편집 > 접기 > 모두 펼치기/모두 접기"로 문서 전체의 코드 블록을 제어하며, 중첩된 접기와 읽기 전용 문서를 지원하고 텍스트, 선택 영역 및 실행 취소 기록을 유지.
- 줄 번호를 길게 누르면 (마우스에서는 오른쪽 클릭) AutoJs6의 중단점 메뉴가 열려 중단점, 조건부 중단점, 로그포인트를 추가하거나 기존 중단점을 편집, 활성화/비활성화, 제거할 수 있음. AutoJs6 6.8.1이 필요하며 이전 버전에서는 줄 번호를 길게 눌러도 아무 동작도 하지 않음.
- Ace 1.44.0을 기반으로 하며, 탭, 두 번 탭/길게 눌러 단어 선택, 커서와 선택 핸들 드래그, 관성 스크롤, 핀치 확대/축소, 드래그 돋보기 같은 터치 동작은 플러그인 자체의 모바일 오버레이가 제공합니다.
- 호스트의 코드 편집기 설정에서 벡터 거터 아이콘, 활성 들여쓰기 안내선 강조, 편집기 스크롤 막대와 자동 숨기기, 선택 영역 안의 공백 문자, 드래그 돋보기, 같은 기호 강조, 자동 완성 인라인 미리보기를 켜고 끌 수 있습니다. 돋보기와 인라인 미리보기는 기본적으로 꺼져 있으며, 이 설정이 없는 호스트에서는 기본값으로 동작합니다.
- JavaScript/TypeScript 언어 서비스와 AutoJs6 타입 선언이 포함되어 있으며 자동 완성, hover, diagnostics 및 signature help를 제공합니다. JSON에는 syntax diagnostics만 제공합니다.
- 필요할 때 생성되는 Pyright 1.1.413 WebWorker로 Python 3.12 의미 분석을 내장하여 타입 기반 자동 완성, hover, signature help, 진단 및 정의 이동을 제공합니다. 호환되지 않는 구형 WebView는 조용히 P2를 유지합니다.
- 기기 내 LuaLS 3.18.2 동반 프로세스로 완전 오프라인 Lua 의미 기능을 내장하여 arm64-v8a, armeabi-v7a 및 x86_64에서 자동 완성, hover, signature help, 진단 및 정의 이동을 기본 활성화합니다. 지원되지 않는 ABI와 runtime 실패 시 조용히 P2를 유지합니다.
- CRLF 보존, 증분 텍스트 동기화, 대용량 텍스트의 청크 로딩, 매우 긴 줄을 위한 경량 모드, IME 적응, 런타임 상태 모니터링 및 호스트 기본 편집기로의 폴백 알림을 지원합니다.
- 테마와 표시 설정을 제공하며 서명된 카탈로그 검증, SHA-256/WOFF2 검증, 다운로드, 캐싱, 설치 및 제거 기능을 갖춘 글꼴 관리 기능을 제공합니다.
- 플러그인 메타데이터, README 및 CHANGELOG 콘텐츠를 스페인어, 프랑스어, 러시아어, 아랍어, 일본어, 한국어, 영어, 중국어 간체, 홍콩 중국어 번체 및 대만 중국어 번체로 현지화합니다.
- 기기 ABI에 맞는 APK 또는 universal APK를 선택하세요. Lua 의미 분석은 arm64-v8a, armeabi-v7a, x86_64에서 사용할 수 있으며 x86은 편집기와 정적 완성을 제공합니다.

******

### 프로그래밍 언어 지원

******

아래 표는 현재 포함된 언어 기능을 설명합니다. 의미 지원에는 타입 기반 완성, 타입 진단, hover 및 시그니처 도움말이 포함됩니다:

| 언어 | 구문 강조 | 키워드 완성 | 스니펫 | 로컬 자동 완성 | 의미 지원 |
|---|---:|---:|---:|---:|---:|
| JavaScript | 지원 | 지원 | 지원 | 지원 | 지원 |
| JSX | 지원 | 없음 | 없음 | 지원 | 지원 |
| TypeScript | 지원 | 지원 | 지원 | 지원 | 지원 |
| TSX | 지원 | 지원 | 지원 | 지원 | 지원 |
| JSON | 지원 | 없음 | 없음 | 없음 | 구문 진단만 |
| Python | 지원 | 지원 | 지원 | 지원 | 지원 |
| Lua | 지원 | 지원 | 지원 | 지원 | 지원 |
| Java | 지원 | 지원 | 지원 | 지원 | 단일 파일 진단 |
| Kotlin | 지원 | 지원 | 지원 | P2+ | 없음 |
| HTML | 지원 | 지원 | 지원 | 없음 | 없음 |
| XML / SVG | 지원 | 없음 | 없음 | 없음 | 없음 |
| CSS | 지원 | 지원 | 지원 | 없음 | 없음 |

Python은 Python 3.12 표준 라이브러리 stub을 포함한 완전 오프라인 Pyright 1.1.413 Worker를 기본으로 사용하며 구형 WebView 비호환 또는 runtime 실패 시 조용히 P2로 전환합니다. Lua는 arm64-v8a, armeabi-v7a 및 x86_64에서 완전 오프라인 LuaLS 3.18.2 동반 프로세스를 기본으로 사용하며 네이티브 runtime을 사용할 수 없거나 실패하면 조용히 P2로 전환합니다. Java는 격리된 표준 라이브러리와 현재 문서 P2 자동 완성에 ECJ 단일 파일 진단을 결합합니다. Kotlin은 의미 Provider 없이 P2+ 자동 완성을 제공합니다. Rhino 스크립트의 `class` 구문 (Java 클래스 상속 포함)을 실행하려면 AutoJs6 6.8.0 이상이 필요합니다. async 함수, async 제너레이터, `for await`도 요구 사항이 같습니다. HTML, XML (SVG 포함), CSS 는 구문 강조와 Ace 모드 자체의 자동 완성 (HTML 의 태그 이름과 속성 이름, CSS 의 속성 이름), HTML 과 CSS 의 Ace 스니펫만 제공합니다. HTML 안의 스크립트는 JavaScript 로 색이 지정되지만 JavaScript 자동 완성과 진단은 없습니다.

AutoJs6 코드 편집기 설정은 동일한 9-mode matrix를 표시합니다. 전역 LSP switch가 모든 의미 서비스를 제어하고 TypeScript/JavaScript, Python, Lua 및 Java에는 언어별 switch가 있습니다; Kotlin은 표시되지만 사용할 수 없습니다. 파일 형식 목록이 먼저 평가됩니다: 인식된 suffix를 제거하면 해당 의미 기능이 꺼지고 custom suffix를 추가하면 파일이 LSP path에 들어갈 뿐 다른 언어로 재분류되거나 의미 Provider가 생성되지 않습니다.

******

### 빌드

******

포함된 Gradle Wrapper를 JDK 17 이상 및 Android SDK 37과 함께 사용합니다:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Release 빌드:

```powershell
.\gradlew.bat :app:assembleRelease
```

Ace 자산, 모바일 오버레이 또는 브리지 스크립트를 변경한 후에는 다음 검증을 개별적으로 실행할 수 있습니다:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

번들된 Ace 1.44.0 파일을 잠금 매니페스트와 대조하고 (공식 파일은 수정 금지), 기록된 터치 시나리오로 모바일 오버레이를 재생하며, 고정 버전 jsdom에서 편집기 페이지와 브리지 테스트를 실행하고, Ace 타입 선언으로 브리지 스크립트를 타입 검사합니다. 모두 `check`에 포함되며 Node.js가 필요합니다.

빌드 매개변수와 버전은 `version.properties`에서 가져옵니다. 현재 최소 SDK는 24이고 대상 SDK는 37입니다.

`autojs6/types/**/*.d.ts`를 업데이트하거나 추가한 후 다음 작업을 단독으로 실행할 수 있습니다:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

이 작업은 선언 참조와 TypeScript 6 구문을 검증한 다음 `core`, `android`, `libraries`, `resources`, `main-app`의 5개 LSP 자산과 manifest를 생성합니다. `assemble`과 `mergeAssets`는 이미 이 작업에 의존하므로 일반 빌드에는 추가 단계가 필요하지 않으며 외부 스크립트에서도 직접 호출할 수 있습니다. 생성 결과는 `app/build/generated/aceLspAssets`에만 기록되고 `src/main/assets`의 전체 원본 선언을 덮어쓰거나 삭제하지 않습니다. Node가 `PATH`에 없다면 `-Pautojs6.nodeExecutable=<node-path>`를 전달하십시오.

`tools/ace-lsp/generate-language-indices.mjs`의 Python, Lua, Java 또는 Kotlin 정적 인덱스 소스를 변경한 후 이 작업으로 커밋 대상 자산을 다시 생성합니다:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

생성기는 각 언어 기준 버전을 고정하고 `autojs6/indices` 아래에 결정적인 언어별 자산을 출력합니다; 편집기는 처음 사용할 때 활성 언어만 로드합니다. `verifyAutoJs6LanguageIndices`는 오래된 생성 파일을 감지하며 일반 검증 체인에 포함됩니다.

고정된 Pyright Worker 소스를 변경한 뒤 이 작업으로 커밋할 Python 의미 자산을 명시적으로 다시 생성합니다:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

커밋된 Worker 버전, typeshed 및 라이선스 해시, 크기 예산, 의미 동작, 폴백과 수명 주기를 다음 작업으로 검증합니다:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

일반 APK 빌드는 커밋되고 검증된 Worker만 패키징하며 다운로드하거나 다시 생성하지 않습니다. 의미 자산은 4.822 MiB로 8 MiB 선택적 배포 기준보다 작습니다; ES2022 구문을 파싱하지 못하는 구형 WebView는 오류 대화상자 없이 P2를 계속 사용합니다.

고정된 LuaLS 소스 또는 빌드 잠금을 변경한 뒤 다음 명령으로 커밋할 Android runtime을 명시적으로 다시 빌드합니다:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

커밋된 LuaLS 버전, runtime 및 ELF 해시, 라이선스 목록, 의미 동작, ABI 폴백과 수명 주기를 다음 작업으로 검증합니다:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

일반 APK 빌드는 커밋되고 검증된 LuaLS 배포본만 패키징하며 다운로드하거나 다시 빌드하지 않습니다. 7.900 MiB 페이로드는 언어별 8 MiB 배포 기준보다 작고 arm64-v8a, armeabi-v7a 및 x86_64를 지원합니다; 지원되지 않는 ABI는 오류 대화상자 없이 P2를 계속 사용합니다.

******

### 설치

******

빌드 후 생성된 APK를 설치합니다:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

그런 다음 AutoJs6 플러그인 센터에서 `ace-editor`를 활성화하고 AutoJs6를 완전히 종료한 후 다시 시작합니다. 플러그인을 설치, 업데이트 또는 롤백한 후에는 호스트를 다시 시작하십시오.

프로덕션 설치에는 AutoJs6가 신뢰하는 서명을 사용해야 합니다. 프로세스 내부 플러그인 코드는 호스트 프로세스의 권한을 상속하므로 출처를 알 수 없거나 감사되지 않은 APK를 설치하지 마십시오.

******

### 릴리스 기록

******

# v2.51.0

###### 2026/12/05

* `기능` 줄 번호 영역에서 줄 번호를 길게 누르면 AutoJs6의 중단점 메뉴가 열리며, 중단점, 조건부 중단점, 로그포인트를 추가하거나 기존 중단점을 편집, 활성화/비활성화, 제거하는 데 사용; 마우스에서는 줄 번호를 오른쪽 클릭 (AutoJs6 6.8.1 필요, 이전 버전에서는 줄 번호를 길게 눌러도 아무 동작도 하지 않음)
* `기능` HTML, XML, SVG, CSS 파일을 각 언어의 구문으로 강조 표시 (이전에는 일반 텍스트로 표시), 코드 블록 접기, 주석 전환, 줄 바꿈 시 자동 들여쓰기를 지원하며 HTML 안의 스크립트와 스타일은 각각 JavaScript 와 CSS 로 색이 지정됨; 입력 시 HTML 은 태그 이름과 속성 이름을, CSS 는 속성 이름을 제안하며 둘 다 코드 스니펫 (HTML 의 table, CSS 의 bg 등) 을 제공; 이 파일들에는 JavaScript 자동 완성과 오류 검사가 없음
* `기능` pdf의 3-Paper PDF 1.1.0 메서드 선언과 자동 완성 (AutoJs6 6.8.1): pdf.를 입력하면 양식 읽기와 채우기, 워터마크, 페이지 번호, 머리글, 바닥글, 스탬프, 텍스트 레이어, 압축, 문서 정보와 개요, 검색 가능한 PDF 등의 메서드 (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable)와 Async 형태, 그리고 옵션 필드와 PdfFormField 등 결과 타입을 제안; PdfDocument에도 같은 메서드가 있음; 플러그인이 1.0.x이면 이 메서드들은 UNSUPPORTED로 실패; outline의 반환값에는 읽기 전용 속성 truncated가 있어 개요가 플러그인의 한 번 응답에 다 들어가지 않아 앞부분만 반환되면 true; 파일을 쓰는 결과에는 warnings (영문 안내) 옆에 warningCodes가 있어 안내마다 정해진 코드 (Pdf.WarningCode)로 스크립트 자체 문구를 표시할 수 있음 (플러그인이 1.0.x이면 null); Node.js / Bun의 pdf 선언 동기화
* `기능` xlsx의 3-Tally Sheet 1.1.0 기능 선언과 자동 완성 (AutoJs6 6.8.1): xlsx.를 입력하면 템플릿 채우기 (fill)와 표를 이미지로 그리기 (renderImage) 및 Async 형태를 제안하고, 시트 (Sheet)에서는 renderImage와 차트 메서드 (addChart, charts, updateChart, removeChart)를, Writer에서는 addChart를 제안하며, 옵션 필드와 FillOptions, ChartSpec, ChartInfo 등 타입도 추가; 파일 형식 Format에 ods 추가; 플러그인이 1.0.x이면 이 호출들은 UNSUPPORTED로 실패; SheetFileInfo의 dateSystem을 숫자 1900 또는 1904로 변경; Node.js / Bun의 xlsx 선언 동기화
* `기능` xlsx의 선언과 자동 완성: XlsxError의 maxScale 속성 (표를 이미지로 그릴 때 이미지 한 장의 한도를 넘어 LIMIT_EXCEEDED로 실패하면 들어갈 수 있는 최대 scale)과 fill의 format 옵션 (출력 형식, 출력 경로의 확장자보다 우선); Node.js / Bun의 xlsx 선언을 동기화했으며 그 XlsxError는 cause, sheet, ref도 가짐 (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `기능` speech의 선언과 자동 완성: 인식과 listen의 timestamps 옵션과 음성 구간 및 final 이벤트의 시간이 붙은 단어 words, wake의 autoYield 옵션 (다른 앱이 녹음하는 동안 마이크를 양보), 호출 세션의 pause와 resume, speech.resident.를 입력하면 pause, resume, paused를 제안, speech.resident.set의 autoYield, paused / resumed 이벤트의 이유 script와 app, 오류 코드 MICROPHONE_BUSY; Node.js / Bun의 speech 선언을 동기화했으며 일시 중지와 재개는 포함하지 않음 (Rhino 전용) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `수정` 어두운 테마에서 디버깅 중 멈춘 줄의 배경이 너무 밝아 글자를 읽기 어려운 문제
* `수정` 문서 끝의 줄을 삭제한 후 마지막 줄의 중단점이 잘못 추가되거나 제거될 수 있는 문제
* `수정` app.intentToShell 선언의 예제로 AutoJs6 설정 페이지를 열 수 없고 (패키지 이름과 클래스 이름이 더 이상 유효하지 않음) app.fileProviderAuthority의 타입도 이전 패키지 이름을 쓰던 문제
* `수정` 코드 서식 정리 시 ??=, |= 등의 연산자가 분리되어 (예: ?? =, | =) 코드가 실행되지 않고, 템플릿 리터럴 (백틱 문자열) 안 각 줄의 들여쓰기가 바뀌는 문제; 이제 정리 결과가 코드를 바꾸거나 구문 오류를 일으키면 원래 코드를 그대로 유지하고 이유를 표시 (표시에는 AutoJs6 6.8.1 필요)
* `수정` Python, Lua 등의 파일에서 코드 서식 정리 시 들여쓰기가 사라지는 문제: 이제 코드 서식 정리는 JavaScript, TypeScript, JSON, HTML, XML, SVG, CSS 파일만 처리하며 다른 파일은 그대로 두고 서식 정리를 지원하지 않는다고 표시 (표시에는 AutoJs6 6.8.1 필요)
* `수정` 종료 태그를 생략한 HTML (예: 목록 항목을 `</li>` 없이 `<li>` 만으로 작성, HTML 에서 허용됨) 에서 코드 서식 정리 시 뒤쪽 줄로 갈수록 들여쓰기가 깊어지는 문제: 이제 HTML 규칙에 따라 이 요소들이 어디서 끝나는지 판단해 들여쓰며 종료 태그는 추가하지 않음; 판단할 수 없으면 (예: 짝이 맞지 않는 종료 태그) 이전 방식대로 들여씀
* `수정` .txt 등 일반 텍스트 파일 (또는 편집기가 인식하지 못하는 파일 형식) 을 열면 가끔 JavaScript 로 구문 강조되고 JavaScript 자동 완성이 표시되며 (파일을 빠르게 전환하면 바로 전에 연 파일의 언어로 표시되기도 함), 매우 긴 줄이 있는 파일도 일반 텍스트 표시로 바뀌지 않을 수 있던 문제

# v2.50.0

###### 2026/11/17

* `기능` settings.categories 및 settings.export 플러그인 분류 선언 (AutoJs6 6.8.1): 분류 목록에 발견된 공식 플러그인을 포함하며 kind는 `'plugin'`이고 label, available, reason 포함, export는 `plugin:`과 패키지 이름으로 된 분류 id를 받고 skipped 사유에 `'unavailable'` 추가; Settings.PluginCategoryId, Settings.PluginUnavailableReason 타입 추가
* `기능` ai.agent.status가 반환하는 AgentLinkStatus의 선택 속성 reason (AutoJs6 6.8.1), errorCode가 `'PLUGIN_UNAVAILABLE'`일 때 연결하지 못한 이유를 나타냄; AgentUnavailableReason 타입 포함
* `기능` 전역 모듈 camera / $camera 선언 (AutoJs6 6.8.1, 3-Prism Camera 플러그인 필요): 모듈 메서드, CameraSession 세션, 옵션, 프레임 메타데이터와 CameraError; 프레임 콜백의 이미지는 콜백이 실행되는 동안에만 유효하며 보관하려면 clone을 호출; isAvailable, capabilities, list와 requestPermission은 콜백 형식과 UI 스레드의 Promise 형식을 모두 선언; Node.js / Bun의 camera 선언 동기화
* `기능` speech 선언에 3-Macaw Speech 1.6.0의 새 API 추가 (AutoJs6 6.8.1): 엔진 미리 로드 prepare, prepareAsync, release, listen / wake의 keepLoaded 옵션, wake의 background 옵션 (다른 마이크 세션이 오면 일시 중지하고 양보)과 paused / resumed 이벤트, 상주 호출어 speech.resident (get, set, enable, disable, enabled, on, off), 오류 코드 FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE, LEASE_NOT_FOUND
* `기능` 전역 모듈 alarms / $alarms 선언 (AutoJs6 6.8.1, 3-Chime Alarm 플러그인 필요, Rhino 전용): 알람의 추가, 조회, 변경과 삭제, 메서드가 있는 알람 스냅숏, 옵션과 반복 규칙, 이벤트 이름으로 타입이 정해지는 이벤트 (on / once 콜백 인수와 currentEvent), 등록 스크립트, alarms.ringtones, 플러그인이 필요 없는 alarms.system, hint가 있는 AlarmError
* `기능` alarms 선언에 3-Chime Alarm 1.1.0의 타이머 (alarms.timers)와 스톱워치 (alarms.stopwatch) 추가 (AutoJs6 6.8.1): alarms.timers. 또는 alarms.stopwatch.를 입력하면 시작, 일시정지, 재개, 시간 추가와 줄이기, 초기화, 취소, 랩 등의 메서드를 제안; 메서드가 있는 타이머 스냅숏, TimerOptions, 시간을 나타내는 Duration 타입 (밀리초, 또는 `'25m'` 같은 문자열), StopwatchState와 Lap, kind가 `'timer'`인 이벤트도 포함
* `기능` alarms 선언에 3-Chime Alarm 1.2.0의 공휴일 (alarms.holidays)과 울리기 전 결정 (beforeRing) 추가 (AutoJs6 6.8.1): alarms.holidays.를 입력하면 지역 목록, 어떤 날이 공휴일인지 근무일인지 판단, 한 해의 공휴일과 대체 근무일 목록, 데이터 정보와 새로 고침 (refresh와 Promise를 반환하는 refreshAsync) 등의 메서드와 HolidayRegion, HolidayEntry, HolidayInfo를 제안; beforeRing 이벤트 객체에서는 skip(reason?)과 ring(overrides?) 메서드 및 RingOverrides 타입을, 바인딩 옵션에서는 leadSeconds를 제안
* `기능` 전역 모듈 video / $video 및 audio / $audio 선언과 자동 완성 (AutoJs6 6.8.1, Rhino 전용): video. 또는 audio.를 입력하면 AutoJs6 자체의 화면 녹화와 녹음, 3-Slate Studio 플러그인이 필요한 각 가공 메서드와 Async 형태, 그리고 옵션 필드, 녹화 핸들, 멀티 트랙 타임라인, 자막과 MediaStudioError를 제안; Node.js / Bun의 video / audio 선언 동기화
* `기능` 전역 모듈 pdf / $pdf 선언과 자동 완성 (AutoJs6 6.8.1, 3-Paper PDF 플러그인 필요): pdf.를 입력하면 문서 정보, 텍스트 추출, 개요, 검색, 렌더링, 이미지, 병합, 분할, 추출, 삭제, 순서 변경, 회전, 생성, 암호화와 복호화 등의 메서드와 Async 형태, 그리고 옵션 필드, PdfDocument 문서 객체, PdfViewSession 뷰어 세션과 PdfError를 제안; Node.js / Bun의 pdf 선언 동기화
* `기능` 전역 모듈 xlsx / $xlsx 선언과 자동 완성 (AutoJs6 6.8.1, 3-Tally Sheet 플러그인 필요): xlsx.를 입력하면 정보, 읽기, 쓰기, 추가, 변환, 병합, 분할, 중복 제거, 재계산, 암호화, 복호화, 형식 감지, 열기, 새로 만들기, 스트리밍 쓰기와 보기 등의 메서드와 Async 형태, 그리고 옵션 필드 (쓰기와 추가의 스타일, 열 너비, 행 높이, 셀 병합, 틀 고정과 자동 필터 포함), Workbook 통합 문서, Sheet 시트, Writer 스트리밍 작성기, SheetViewSession 뷰어 세션과 XlsxError를 제안
* `기능` Node.js / Bun의 xlsx 선언 (AutoJs6 6.8.1, 3-Tally Sheet 플러그인 필요): 스프레드시트 읽기, 쓰기, 변환, 병합, 분할, 중복 제거, 암호화와 보기, Workbook과 Writer 객체; Node.js / Bun 런타임 플러그인에서 동기화
* `기능` 전역 모듈 debugging / $debugging 선언과 자동 완성 (AutoJs6 6.8.1, Rhino 전용): debugging. 를 입력하면 isAttached, waitForAttach, breakpoint 와 on / once / off, on 의 이벤트 이름 (attach, detach, pause, resume) 과 리스너 인수 (attach 의 frontend, pause 의 reason 과 threadName) 를 제안; AutoJs6-TypeScript-Declarations 에서 동기화
* `기능` images.getScreenCaptureOptions 가 반환하는 ScreenCapturer.Options 에 isShared (shared 속성으로도 읽을 수 있음) 와 participants 추가 (AutoJs6 6.8.1), 여러 참여자가 화면 캡처 세션을 공유하는지와 참여자 수를 나타냄; stopScreenCapture 에 공유 세션은 마지막 참여자가 나간 뒤에 해제된다는 설명 추가; Node.js / Bun의 getScreenCaptureOptions 선언 동기화 (반환값에 shared 와 participants 추가)
* `기능` http 모듈의 RequestBuilderOptions 에 proxy 옵션, ClientBuilderOptions 에 proxy 속성 추가 (AutoJs6 6.8.1): 최상위 proxy 는 현재 요청에만 적용되고, client.proxy 는 현재 스크립트의 공유 클라이언트에 저장되며, null 이면 시스템 프록시를 다시 따름; Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject 와 java.net.Proxy) 과 Http.ProxyObject ({ host, port, type }) 타입 포함
* `개선` 번들 선언을 @sm003/autojs6-dts 4.88.0으로 업그레이드
* `개선` 편집기 글꼴 다운로드가 중단되면 자동으로 다시 시도하며, 재시도와 취소 후 다시 시작한 다운로드는 중단된 위치부터 이어서 받음 (이어받기); 다운로드 URL 하나가 실패하면 다음 URL로 바꾸며 이미 받은 부분은 다시 받지 않음

# v2.49.0

###### 2026/11/02

* `기능` Rhino 스크립트에서 imgui 및 $imgui 완성 지원: AutoJs6 Plugin ImGui 1.18.x와 함께 함수, 창 세션 및 반환 객체 멤버의 완성과 설명 제공
* `개선` 번들 선언을 @sm003/autojs6-dts 4.87.0으로 업그레이드

##### 더 많은 릴리스 기록

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-ko.md)

******

### 리소스 구조

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml`에는 현지화된 플러그인 메타데이터와 편집기 UI 텍스트가 포함됩니다. README와 CHANGELOG는 `.python/generate_markdown.py`가 JSON 소스에서 생성하며 최신 현지화 변경 로그도 APK의 `assets/doc` 디렉터리에 기록됩니다.

******

### 링크

******

- AutoJs6 프로젝트: https://github.com/SuperMonster003/AutoJs6
- Ace 웹사이트: https://ace.c9.io
- 타사 고지 사항: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- 프로젝트 라이선스: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
