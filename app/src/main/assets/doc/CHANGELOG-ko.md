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

# v2.48.0

###### 2026/11/01

* `기능` Node.js 및 Bun 스크립트 완성이 Node.js Runtime 2.1.0 및 Bun Runtime 0.22.0을 반영: app, shell, 시스템 정보, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events 등의 멤버와 반환 객체가 AutoJs6 스크립트와 일치
* `기능` Python, Lua, Java 및 Kotlin 스크립트에서 AutoJs6 언어 런타임 API 완성 지원; Python 호버에 상수 54개의 리터럴 값 표시
* `기능` Java 매개변수, 필드 및 지역 변수의 선언된 타입 또는 초기값인 new 표현식/형 변환의 타입에 따른 멤버 완성
* `기능` Node.js 및 Bun에서 Flow 객체의 await() 및 sync(timeout) 완성
* `기능` plugins.tools.call / callAsync에서 공식 플러그인의 도구 이름 15개 완성, 다른 도구 이름도 계속 사용 가능
* `수정` ocr.detect 및 barcode / qrcode detect 결과에 멤버 완성이 없던 문제
* `수정` 일부 매개변수 및 반환 타입이 AutoJs6 스크립트 모듈과 일치하지 않던 문제 (engines.stopAllAndToast, util.deprecate, Flow 선택자 조건, null 허용 매개변수 및 작업 옵션)
* `개선` 번들 선언을 @sm003/autojs6-dts 4.86.0으로 업그레이드
* `개선` OCR 선언에 extras, useCls, PP-OCRv3의 variant / profile 및 mergeLine 설명 보완; 정적 인덱스에 compose 구성 요소 팩터리 55개 및 util.versionCodes 추가
* `개선` Node.js 및 Bun 스크립트의 speech.models.list 결과에서 updateAvailable 및 latestVersionCode 완성 (3-Macaw Speech 1.4.0 이상 필요)

# v2.47.0

###### 2026/10/29

* `기능` speech 선언에 diarize, detectLanguage, tag와 그 Async 형식 추가: 화자 분리 (누가 언제 말했는지, 등록된 성문으로 화자 이름 지정 가능), 언어 식별, 오디오 태깅 (AudioSet의 527개 레이블); 옵션에 onProgress 진행 콜백을 지정할 수 있고 Speech.Diarization, Speech.LanguageDetection, Speech.Tagging 등의 결과 타입 포함 (AutoJs6 6.8.0 이상, 3-Macaw Speech 1.3.0 필요)
* `기능` speech 선언에 화자 인식 speech.speaker 추가: enroll, verify, identify와 그 Async 형식, list, remove, 오류 코드 SPEAKER_NOT_FOUND와 AUDIO_TOO_SHORT (AutoJs6 6.8.0 이상, 3-Macaw Speech 1.3.0 필요)
* `개선` Speech.Feature에 'speaker', 'diarization', 'languageId', 'audioTagging' 추가; Speech.Kind에 모델 종류 'speaker', 'segment', 'langid', 'tagger'를 추가하여 models.list, setDefault, getDefault에서 사용 가능

# v2.46.0

###### 2026/10/29

* `기능` 선택자 선언에 normalize 와 prefer 추가: 전역 함수, 체인 메서드, 객체 선택자 키; Selector.NormalizeOptions, Selector.PreferKey 타입 추가 (AutoJs6 6.8.0 이상)
* `기능` auto 선언에 clearFlags 메서드, setFlags 의 ! 접두사, noFastPath / noRefreshOnHit 플래그 추가; explain 은 나침반과 결과 타입을 받고, 결과에 target / trail / result 등의 필드 추가; stats 에 fastPath 와 queries.refinds 추가 (AutoJs6 6.8.0 이상)
* `개선` pickup / detect 의 결과 타입 Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams 를 AutoJs6 의 노드 메서드 레지스트리에서 생성하여 호출 가능한 206 개 메서드 이름과 매개변수가 있는 오버로드를 모두 수록; ## / $$ / .. 와 배열 형식의 결과 타입도 추가

# v2.45.0

###### 2026/10/24

* `기능` sqlite 선언에 onDowngrade 콜백 추가: 요청한 version 이 기존 데이터베이스 버전보다 낮을 때 호출 (AutoJs6 6.8.0 이상); 구현하지 않으면 다운그레이드는 아무 작업도 하지 않고 테이블과 데이터를 유지

# v2.44.0

###### 2026/10/23

* `기능` memory 선언에 브리지 세션 추가: Snapshot.bridgeSessions 는 플러그인 엔진 (Node.js, Bun, QuickJS, Lua, Python) 별로 종료 후 회수되지 않은 브리지 세션 수를 제공하고, RetainedRuntime.engine 으로 rhino 와 node 를 구분; Memory.BridgeSessions, Memory.RetainedEngine 타입 추가
* `개선` speech 선언에서 punctuation 옵션 보완: 모델 자체의 문장 부호 (SenseVoice)는 유지하고, 스트리밍 모델 결과에는 설치된 문장 부호 모델로 문장 부호를 붙이며 (3-Macaw Speech 1.2.0 이상, 중국어와 영어), false는 모든 문장 부호를 제거

# v2.43.0

###### 2026/10/22

* `기능` settings.export 및 settings.categories 선언: AutoJs6 설정을 분류별로 설정 아카이브로 내보내고 (자격 증명 제외), 분류와 항목 수를 나열; Settings.CategoryId, Settings.ExportResult, Settings.Category 타입 추가

# v2.42.0

###### 2026/10/22

* `기능` 작업 제어, 이벤트, 등록된 스크립트 채널과 비동기 결과를 포함하는 Node.js/Bun/Worker ai.agent 타입 선언 및 완성

# v2.41.1

###### 2026/10/22

* `개선` speech 선언에서 WAV 이외의 오디오 파일을 설명: 플러그인이 audioDecode 기능을 선언하면 (3-Macaw Speech 1.2.0 이상) recognize, recognizeAsync, detectVoice가 MP3, AAC, Ogg, FLAC 등 기기가 디코딩할 수 있는 형식과 동영상 파일의 오디오 트랙을 받음; Speech.Feature에 'audioDecode' 추가

# v2.41.0

###### 2026/10/22

* `기능` Node.js, Bun 및 Worker의 AI 텍스트 생성, 스트리밍, 모델 목록 및 영구 세션, 취소와 3-Stone AI의 패키지 앱별 접근 승인 지원

# v2.40.0

###### 2026/10/21

* `기능` Node.js, Bun 및 Worker의 Flow within/scope 검색 범위 상속, 나침반 탐색 및 결과 투영과 press/swipe/gesture/gestures 오버로드

# v2.39.0

###### 2026/10/21

* `기능` AutoJs6 프로세스의 메모리 진단 데이터를 읽는 memory 모듈의 타입 선언: 메모리 스냅샷, 강제 가비지 컬렉션, 종료 후 회수되지 않은 스크립트 런타임, hprof 힙 덤프와 LeakCanary 감시 (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `기능` Node.js, Bun 및 Worker의 Flow 고급 클릭, 스크롤, 입력, 목록 수집 및 실제 이벤트 대기, 구독 준비, 스냅샷 검증 및 취소 지원 (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `기능` Node.js, Bun, Worker의 flow 비동기 체인 및 조건/안정성 대기, 분기 취소, 단계 재시도, 호스트 화면 스냅샷 지원

# v2.36.0

###### 2026/10/21

* `수정` Bun 기능 이름 타입에서 tts.control, speech.control 및 epub.control이 누락된 문제
* `개선` 코드 자동 완성: 메일 계정 연결, 메시지 작업, 첨부 파일 및 메일함 감시, 취소와 Worker 종료 시 정리

# v2.35.0

###### 2026/10/21

* `수정` Node.js/Bun/Rhino 런타임 지시문을 전환할 때 의미 기반 자동 완성이 기본 제안으로 전환될 수 있는 문제
* `개선` 코드 완성 - Node.js/Bun/Worker: EPUB 도서 읽기, 리소스 내보내기, 검색 및 이벤트를 지원하는 리더 세션

# v2.34.0

###### 2026/10/20

* `기능` Node.js/Bun/Worker의 speech 음성 인식 및 모델 관리 API로 WAV/PCM, 받아쓰기와 호출어 세션, 모델 설치와 가져오기, 음성 합성 및 취소 시 정리 지원

# v2.33.0

###### 2026/10/20

* `기능` Node.js/Bun/Worker의 음성 합성 API로 엔진과 음성 조회, 읽기, 무음, 오디오 파일 합성 및 작업 이벤트 지원

# v2.32.0

###### 2026/10/20

* `기능` Node.js/Bun/Worker의 Java 콜백, 하위 클래스 생성 및 JAR/DEX 로드로 Promise 반환값, 부모 클래스 호출 및 실행 종료 정리 지원

# v2.31.1

###### 2026/10/20

* `수정` speech 인식 결과 타입에 language 속성 누락, 세션 종료 사유에 overflow 누락, detectVoice 결과에 modelId와 warnings가 잘못 포함됨
* `개선` speech 및 speech.models 선언에 각 메서드, 옵션, 이벤트, 결과의 설명과 기본값, 값 범위를 추가하고 오류 코드와 기능 이름을 리터럴로 자동 완성

# v2.31.0

###### 2026/10/20

* `기능` Node.js/Bun/Worker의 Java/Android 상호 운용으로 공개 생성자와 멤버, 배열, 정확한 long 값, 명시적 오버로드 및 앱 Context 핸들 지원

# v2.30.1

###### 2026/10/19

* `수정` Tap, Swipe, KeyCode 등 전역 호환 함수의 타입 주석에 setDefaultOptions({ adb: true }) 이후 Shizuku 경유 실행 설명 누락

# v2.30.0

###### 2026/10/19

* `기능` Node.js, Bun 및 Worker의 Android 객체 도우미, Paint, ColorStateList, 테마 색상 및 FileProvider URI 지원
* `기능` Node.js 및 Bun의 영구 달력 및 IntentTask API, 일간, 주간, 월간, 연간, 일회성, 카운트다운 및 브로드캐스트 작업 지원

# v2.29.0

###### 2026/10/19

* `기능` Bun 및 Node.js Worker의 기기 제어와 대화상자 API, 밝기, 음량 및 독립 창 정리

# v2.28.0

###### 2026/10/19

* `기능` Bun 및 Node.js Worker의 호스트 이벤트 및 알림 API, 독립 구독과 알림 정리

# v2.27.0

###### 2026/10/19

* `기능` Bun, Node.js 및 Worker의 호스트 Shell API, 스트리밍 입출력, Shizuku 승인 및 프로세스 정리

# v2.26.1

###### 2026/10/19

* `수정` shell/shizuku 프로세스 타입 선언과 자동 완성 누락, 이벤트 인수 및 파이프 Shell 생성자 포함

# v2.26.0

###### 2026/10/19

* `기능` Bun 및 Node.js Worker 센서 샘플링과 구독 API, 취소 및 리스너 자동 해제

# v2.25.0

###### 2026/10/19

* `기능` Node.js Worker 및 Bun의 database/sqlite API, 매개변수 쿼리, 트랜잭션 및 데이터베이스 영속성 지원

# v2.24.0

###### 2026/10/19

* `기능` Bun 파일 및 영구 저장소 API, 별도의 호스트 파일 권한과 Node.js 저장소 공유 지원

# v2.23.0

###### 2026/10/19

* `기능` Bun 접근성, 앱 작업 및 클립보드 API를 Node.js 인터페이스에 맞추고 개별 권한과 패키징 앱 지원

# v2.22.0

###### 2026/10/18

* `기능` Node.js/Bun WebView 화면 공유 어댑터, 포그라운드 서비스 녹음 및 네이티브 백그라운드 카메라 녹화, Node Worker 지원

# v2.21.0

###### 2026/10/18

* `기능` WebView getUserMedia/MediaRecorder 오디오 및 비디오 스트리밍, 페이지 Promise 대기, 명시적 Android 미디어 권한 요청 및 Worker 수명 주기 관리

# v2.20.0

###### 2026/10/18

* `기능` Node.js/Bun: WebView 동영상 촬영과 전면 AAC/M4A 오디오 녹음, 미디어 옵션, 선택 대기 시간 설정 및 임시 파일 정리

# v2.19.0

###### 2026/10/18

* `기능` Node.js/Bun: WebView 원본 크기 사진 촬영, 저장 및 디렉터리 선택, 문서 바이트 읽기, blob/data 분할 다운로드와 선택한 위치로 출력

# v2.18.0

###### 2026/10/18

* `기능` Node.js/Bun: WebView HTTP(S) 다운로드, 시스템 파일 선택, 비동기 WebViewClient/WebChromeClient 콜백 및 네이티브 탐색과 리소스 규칙

# v2.17.0

###### 2026/10/18

* `기능` Node.js/Bun: WebView 페이지 로딩과 JavaScript 반환값, Drawer 패널, Toolbar 탐색과 메뉴, ViewPager 페이지 및 비동기 네이티브 이벤트

# v2.16.0

###### 2026/10/18

* `기능` Node.js/Bun에서 일반 XML 양식과 레이아웃, 네이티브 View 비동기 속성, 순차 대입, 오류 복구 및 Worker 호출 지원

# v2.15.0

###### 2026/10/18

* `기능` Node.js/Bun에서 실행 소유 View 핸들, 비동기 AndroidView 팩터리, XML Compose 컨테이너 연결, Worker 종료 시 정리 및 패키징 앱 지원

# v2.14.0

###### 2026/10/18

* `기능` Node.js/Bun UI 및 Compose에서 기본 레이아웃, 데이터 구성 요소, 반응형 상태, 창 이벤트, 개별 권한 및 자동 창 정리 지원

# v2.13.0

###### 2026/10/17

* `기능` Node.js/Bun images에서 고급 필터, 색 공간 변환, 다중 색상 검색, 원 검출, 유사도 지표 및 URL 로드 지원
* `기능` Node.js/Bun images에서 SIFT/ORB 특징 추출과 매칭, 장면 좌표와 ObjectFrame 기하 정보 및 실행별 Mat/특징 핸들 관리 지원
* `기능` Node.js/Bun images에서 PNG 양자화와 압축, 품질/메모리 지표, 바이너리 결과 및 파일 디스크립터 출력 지원

# v2.12.0

###### 2026/10/17

* `기능` Node.js 메인 스레드와 Worker에서 H.264 MP4 화면 녹화, 마이크/재생/혼합 AAC 오디오, 녹화 중 동시 스크린샷 및 Worker의 미저장 녹화 정리 지원 (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `기능` Bun screenRecorder에서 H.264 MP4 녹화, 선택적 마이크/앱 재생/혼합 AAC 오디오 및 녹화 중 화면 캡처 지원, 별도 오디오 허용과 취소 정리 포함 (API / TypeScript / Ace)
* `수정` 선택적 속성 완성 팝업에 유형 대신 선언 수정자만 표시되는 문제

# v2.10.0

###### 2026/10/17

* `기능` Node.js Worker에서 pinyin, pinyin4j, 콘솔 창 및 좌표 변환 지원, 부모 실행 상태 공유와 네이티브 출력 스트림 유지 (API / TypeScript / Ace)
* `기능` Bun screenRecorder에서 별도 허용, 고정 출력 크기, 명시적 마무리 및 취소 정리를 갖춘 무음 H.264 MP4 화면 녹화 지원 (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `기능` Node.js Worker에서 부모 런타임을 통한 OpenCC 및 이미지 모듈 지원, CJS, ESM, 중첩 Worker와 이미지 바이너리 전송 포함 (API / TypeScript / Ace)
* `기능` Bun에서 별도 허용이 필요한 화면 캡처, Android 승인, 시간 초과/취소 정리 및 재요청 지원 (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `기능` Node.js와 Bun의 OpenCC 및 이미지 형식 선언과 자동 완성, 정확한 비동기 반환 형식 및 런타임별 API 구분

# v2.7.0

###### 2026/10/17

* `기능` Rhino speech 및 speech.models 선언과 자동 완성. 세션, 이벤트, 모델 관리 및 형식화된 결과를 지원하고 Node.js/Bun과 분리

# v2.6.0

###### 2026/10/17

* `기능` 런타임별 Node.js와 Bun 자동 완성 및 선언 분리로 Rhino 전역과 JSOX 프로토타입 확장 혼입 방지
* `수정` 긴 자동 완성 서명을 화면 안에서 줄 바꿈하여 코드와 후보 목록을 가리지 않고 Promise 반환 형식 표시

# v2.5.0

###### 2026/10/16

* `기능` plugins.tools 디렉터리 출력의 자동 완성과 힌트: ToolOutput.kind, 호출 옵션 outputs 의 폴더, 호출 결과 outputs 항목의 kind, files, conflicts, conflictCount

# v2.4.0

###### 2026/10/16

* `기능` files.batchRename (Batch Rename 플러그인 1.1.0) 새 멤버 자동 완성: preview / presets / importPresets 및 Async 형태, deleteHistory / clearHistory, 병음, 사진 메타데이터, 프리셋 옵션

# v2.3.0

###### 2026/10/16

* `기능` plugins.tools 자동 완성. AutoJs6 플러그인이 스스로 설명하는 도구를 호출하는 list / providers / call / callAsync, 호출 옵션, 도구 정보와 결과 객체 포함

# v2.2.0

###### 2026/10/15

* `기능` files.batchRename (Batch Rename 플러그인) 자동 완성: plan / apply / undo / history 및 Async 형태, 옵션, 계획과 결과 객체

# v2.1.0

###### 2026/10/15

* `기능` gallery 모듈 (3-Maple Image 플러그인) 자동 완성: pick / view / edit / convert 및 Async 형태, 옵션, 결과 객체, 뷰어 세션

# v2.0.4

###### 2026/10/15

* `수정` 자동 완성 목록을 처음 열 때 문서 도움말이 후보 항목을 가리는 문제

# v2.0.3

###### 2026/10/15

* `기능` jsox 로 명시적으로 활성화한 Array, Number 및 Math 확장의 자동 완성
* `수정` 스크립트 API, 중첩 멤버 및 별칭의 자동 완성 누락과 기본 선언 그룹에서 자주 사용하는 반환 객체의 불완전한 타입 문제

# v2.0.2

###### 2026/10/14

* `수정` 입력기가 아직 시작되는 중일 때 등 편집기를 탭해도 키보드가 나타나지 않으면 다시 탭해도 나타나지 않던 문제

# v2.0.1

###### 2026/10/14

* `수정` 느린 기기에서 Java, Lua 또는 Python 파일을 빠르게 편집하면 진단이 편집 전 내용에 머물러 다음 편집 때까지 갱신되지 않을 수 있던 문제

# v2.0.0

###### 2026/10/14

* `힌트` 새 편집기 옵션은 AutoJs6 코드 편집기 설정에서 켜고 끄며, 이 설정이 없는 이전 AutoJs6에서는 기본값으로 동작
* `기능` TSX 파일에 전용 구문 강조를 적용하여 JSX 태그와 속성을 올바른 색으로 표시
* `기능` 벡터 거터 아이콘, 활성 들여쓰기 안내선 강조 및 선택 영역의 공백 표시 (기본 켜짐)
* `기능` 편집기 스크롤 막대, 오류와 경고 위치를 표시하고 스크롤이 멈추면 자동으로 숨김 (기본 켜짐)
* `기능` 같은 기호 강조, 커서가 있는 기호의 다른 출현 위치를 표시하고 읽기와 쓰기를 구분 (기본 켜짐)
* `기능` 드래그 돋보기, 커서나 선택 핸들을 드래그할 때 손가락 아래 글자를 확대 (기본 꺼짐)
* `기능` 자동 완성 인라인 미리보기, 첫 번째 후보의 나머지를 커서 뒤에 회색으로 표시하고 TAB으로 수락 (기본 꺼짐)
* `수정` AutoJs6에서 Lua 파일을 편집할 때 자동 완성, 진단 등 의미 기능을 사용할 수 없는 문제
* `수정` AutoJs6에서 Java 파일을 편집할 때 진단이 컴파일러 장애만 보고하는 문제
* `수정` 어두운 테마에서 선택한 글자에 같은 단어 강조가 겹쳐 배경이 너무 밝아져 글자를 읽기 어려운 문제
* `수정` 두 손가락 확대/축소가 선택한 글자의 선택을 해제하고, 확대/축소 직후 두 번 탭으로 단어를 선택할 수 없는 문제
* `개선` 조금 느리게 탭해도 커서가 이동하며, 드래그 후 멈췄다가 손가락을 떼면 더 이상 관성 스크롤되지 않음
* `개선` 두 번 탭으로 단어를 선택한 후 커서가 손가락에 가까운 쪽 끝에 놓임
* `개선` 커서 위를 탭하거나 빈 곳을 길게 누르면 붙여넣기/전체 선택 도구 모음 표시
* `개선` 줄 번호 영역을 탭해도 더 이상 커서가 그 줄의 시작으로 이동하지 않으며, 진단이 있는 줄에서도 아이콘 옆에 중단점 설정 가능
* `개선` 외장 마우스와 스타일러스의 마우스 모드로 편집기에서 클릭하여 커서 이동, 더블 클릭으로 단어 선택, 드래그로 선택 가능
* `개선` 자동 완성 팝업, 설명 상자, 매개 변수 힌트, 호버 문서가 더 이상 커서가 있는 줄을 가리지 않음
* `개선` 매개 변수 힌트와 호버 문서의 글꼴 크기가 편집기 글꼴 크기를 따름
* `개선` 언어 서비스 응답이 느릴 때 자동 완성 팝업에 로딩 상태를 표시하고, 자동 완성을 직접 호출했는데 후보가 없으면 "제안 없음" 표시
* `개선` Gboard 등 입력기가 단어를 점과 함께 입력해도 멤버 자동 완성 표시
* `개선` Python과 Lua 자동 완성 후보를 언어 서비스가 제공한 순서로 정렬
* `개선` Gboard 텍스트 편집 패널과 스페이스바를 밀어 커서를 이동하는 기능 지원
* `개선` 매우 긴 줄의 잘린 위치에 있는 버튼을 손가락으로 탭해 자동 줄 바꿈을 전환할 수 있으며, 매우 긴 줄을 위한 경량 모드에서도 4096자를 넘는 줄을 이 버튼으로 자름
* `의존성` 내장 Ace 편집기를 `1.4.12`에서 `1.44.0`으로 업그레이드

# v1.32.0

###### 2026/10/13

* `기능` 편집기의 "편집 > 접기 > 모두 펼치기/모두 접기"로 문서 전체의 코드 블록을 제어하며, 중첩된 접기와 읽기 전용 문서를 지원하고 텍스트, 선택 영역 및 실행 취소 기록을 유지

# v1.31.0

###### 2026/10/12

* `개선` 타입 선언 및 자동 완성: device.getAndroidId가 useSystemId 불리언 매개변수를 지원하며, Android 8.0+에서 Shizuku/Root로 앱이 실행되는 Android 사용자의 시스템 값을 읽음. 권한 또는 읽기 실패 시 예외를 발생시키고 이전 시스템에서는 매개변수를 무시

# v1.30.0

###### 2026/10/08

* `개선` compose.memo의 TypeScript 선언, 자동 완성 및 인수 검사

# v1.29.0

###### 2026/10/08

* `개선` 3-Block Compose V2 구성요소의 TypeScript / TSX 속성, 슬롯 및 이벤트 선언

# v1.28.0

###### 2026/10/07

* `힌트` 호환되는 AutoJs6 6.8.0 / 5321 호스트와 대화상자를 지원하는 3-Block Compose가 필요하며 TSX에는 TypeScript Engine 0.6.6도 필요. 비 UI 스크립트에는 기존 오버레이 권한이 필요하고 이 호출은 권한을 요청하지 않음
* `기능` autojs6-dts 4.34.0: compose.dialog가 독립 대화상자 또는 하단 시트 세션을 열고 cancelable/테마 옵션, TSX 루트 및 AndroidView 콘텐츠의 타입 자동완성을 제공

# v1.27.0

###### 2026/10/07

* `개선` 정적 인덱스와 내장 시그니처가 오버로드된 메서드를 지원: 번들 선언에서 146 개의 오버로드 (app.startActivity 등) 수집, lib.autojs6.d.ts 도 모든 오버로드를 출력, 내장 ECMAScript 시그니처에 splice / replace / JSON.stringify / Array.from / Math.max 등 추가
* `개선` Python / Lua 매개 변수 힌트가 서버가 반환한 모든 시그니처를 유지하고 전환 가능; 비동기 매개 변수 힌트를 기다리는 동안 스마트 힌트가 완성으로 전환되지 않음
* `개선` 호버 문서 상자가 터치 화면에서 스크롤과 텍스트 선택을 지원

# v1.26.0

###### 2026/10/07

* `힌트` 상호 운용에는 일치하는 AutoJs6 6.8.0 / 5320 호스트와 AndroidView 확장을 지원하는 3-Block Compose가 필요합니다. TSX에는 TypeScript Engine 0.6.5도 필요합니다. 기본 V1 렌더링의 최소 호스트는 계속 5316입니다
* `기능` 호스트 "스마트 힌트" 설정 적용: 자동 완성 트리거, 완성 최소 문자 수, 완성 지연, 매개 변수 힌트 트리거, 방향키 오버로드 전환 설정이 즉시 반영되며, 실시간 완성은 플러그인이 설정에 따라 예약 (AutoJs6 6.8.0 호스트 필요)
* `기능` autojs6-dts 4.33.0: XML `<compose>` 컨테이너와 compose.attach로 UI 페이지나 기존 플로팅 창에 독립적인 Compose 세션을 삽입합니다. compose.AndroidView는 기존 Android View 또는 동기 팩토리가 반환하는 View를 표시합니다
* `개선` 오버로드 전환이 하드웨어 키보드 Alt+Up / Alt+Down (다중 오버로드 힌트가 없을 때는 Ace 기본 줄 이동 유지), 호스트 키보드 바의 위아래 키 (설정에서 끌 수 있음), 힌트 창 오른쪽 위의 위아래 버튼을 지원
* `개선` 매개 변수 힌트가 편집 영역을 탭한 뒤 다시 표시되며 (스크롤 후에는 표시되지 않음), ESC 가 매개 변수 힌트와 심볼 문서를 함께 숨김

# v1.25.0

###### 2026/10/07

* `기능` AutoJs6 declarations 4.32.0: colors의 OKLab/OKLCH 변환, 대비 조정, 조화색, 색조 단계, 파생 색상, 야간 대응색, 색각 이상 시뮬레이션, 이미지 주요 색상 추출, oklab 감지 알고리즘 자동 완성 및 colors.theme 테마 색상 제어 (AutoJs6 6.8.0 필요)
* `기능` AutoJs6 declarations 4.32.0: terminal / $terminal 세션, 열기 및 실행 옵션, 환경, 플러그인 상태와 오류 형식 자동 완성 (3-Shell Terminal 플러그인 필요)

# v1.24.0

###### 2026/10/07

* `기능` 스마트 힌트 통합 트리거: 호스트 키보드 바의 TAB 키 길게 누르기와 하드웨어 키보드 Ctrl+Space / Alt+Space 로 커서 컨텍스트에 따라 코드 완성, 매개 변수 힌트 또는 심볼 문서를 표시하고, 매개 변수 힌트가 표시 중일 때는 오버로드를 전환; Ctrl+Shift+Space 는 매개 변수 힌트 표시 / 전환, Ctrl+Q 는 심볼 문서 표시 (편집기 계약 6 을 지원하는 AutoJs6 6.8.0 호스트 필요, 이전 호스트에서는 TAB 길게 누르기의 기존 동작 유지)
* `개선` 매개 변수 힌트가 오버로드된 메서드를 지원: 오버로드 번호를 표시하고 탭으로 전환, 같은 호출 내에서는 수동 선택을 유지, 인수가 매개 변수 수를 넘으면 rest 매개 변수를 강조, 현재 매개 변수의 문서를 우선 표시

# v1.23.0

###### 2026/10/05

* `힌트` TSX에는 일치하는 AutoJs6 6.8.0 / 5319 로컬 호스트와 Compose 선언이 포함된 TypeScript Engine 빌드가 필요합니다. 렌더러만 설치하면 TSX를 사용할 수 없습니다
* `기능` autojs6-dts 4.31.0: TSX는 `<compose.Column>`, `<compose:Text>`, 노드 팩토리 참조, Fragment, 슬롯 및 반응형 콜백을 지원합니다. 하나의 트리에서 Compose와 기존 XML 노드를 혼합할 수 없습니다
* `개선` 플러그인 센터 아이콘에 Icon Studio에서 조정한 크기, 위치, 밝은 이미지와 어두운 이미지 및 원형 배경을 적용하고 재생성 가능한 원본과 매개변수를 유지
* `개선` Android 앱 정보 아이콘에 Icon Studio의 그림과 밝은 배경 및 어두운 배경을 사용하고 플러그인 센터의 투명 그림과 기존 런처 옵션을 유지

# v1.22.0

###### 2026/10/03

* `기능` AutoJs6 declarations 4.30.0: 3-Block Compose 노드, 상태, Modifier, 테마, 세션과 플로팅 창 자동 완성, 컴포넌트 이벤트 매개변수와 형식화된 오류 포함 (호환되는 로컬 호스트와 3-Block Compose 플러그인 필요)

# v1.21.0

###### 2026/10/02

* `개선` AutoJs6 declarations 4.29.0: 선택자 minDepth / maxDepth / minIndexInParent / maxIndexInParent 추가 (경계 포함, 호스트 6.8.0+ 필요), 누락된 childCount / minChildCount / maxChildCount 선언 보완

# v1.20.0

###### 2026/10/02

* `개선` AutoJs6 declarations 4.28.0: Installer 출처/패키지 접두사별 프로필, 명시적 옵션 우선 및 세 가지 null 재설정, sourceDeleteRequested와 일괄 공유 소스 보존. 호스트 5312+ 및 호환 플러그인 필요

# v1.19.0

###### 2026/10/02

* `개선` AutoJs6 declarations 4.27.0: Installer 고급 옵션, 소유권과 DexOpt 관찰 결과, optimizing 단계, V3 지원 확인 및 로컬 서명/차단 목록 조건

# v1.18.1

###### 2026/10/02

* `개선` AutoJs6 declarations 4.26.1: 설치 관리자의 영구 기본값 조건 명확화: Dhizuku API 26-33, user 0의 Root/system 권한, 자동 권한 선택, 로컬 설정 기록 및 확인되지 않은 쓰기

# v1.18.0

###### 2026/10/02

* `개선` AutoJs6 declarations 4.26.0: installer P8: Dhizuku 승인, notification 설치, preferred/persistent 기본 모드 및 플러그인 기능 제한

# v1.17.0

###### 2026/10/01

* `개선` AutoJs6 declarations 4.25.0: installer / $installer 스크립트 API, 동기 및 비동기 설치, 세션 이벤트, 소스 검사, 제거 및 권한 방식, 기본 상호작용과 취소 동작

# v1.16.1

###### 2026/09/29

* `개선` AutoJs6 선언 4.24.1: 3-Stove Agent 필요 시 연결, 플러그인 센터의 통합 활성화, 최초 연결을 기다리는 작업 스레드, 읽기 전용 status와 작업 재실행 금지를 설명하는 JSDoc. 타입 서명 변경 없음

# v1.16.0

###### 2026/09/29

* `개선` AutoJs6 타입 선언 4.24.0: AgentRunOptions의 plan 옵션 (계획 모드), AgentInputEvent의 plan 종류와 steps 필드, 계획 검토에 1개에서 8개의 문자열 배열로 응답하는 AgentRun.respond

# v1.15.0

###### 2026/09/26

* `개선` AutoJs6 타입 선언 4.23.0: 선택한 로컬 또는 외부 MCP 서버 도구와 서버별 위험 설정, 기본적으로 꺼진 mcp 그룹

# v1.14.0

###### 2026/09/26

* `개선` AutoJs6 선언 4.22.0을 포함하고 기본 비활성 Agent script_dynamic 그룹과 소스별 확인에 관한 편집기 도움말 제공

# v1.13.1

###### 2026/09/25

* `수정` 64비트 기기에 32비트 APK를 설치하면 Lua 언어 서비스가 네이티브 파일 크기 불일치를 보고하는 문제
* `개선` AutoJs6 선언 4.21.1을 포함하고 편집기 힌트에 Agent 프리셋, 도구 권한, 예산 및 메모리 설명을 제공

# v1.13.0

###### 2026/09/24

* `개선` AutoJs6 선언 4.21.0 및 ai.agent 작업 API 자동 완성, AgentRun 멤버, 이벤트 형식 및 작업 옵션 포함

# v1.12.1

###### 2026/09/23

* `개선` 내장 AutoJs6 선언을 4.20.0으로 업데이트하고 ai.agent.result/context 및 실행 컨텍스트 타입의 편집기 완성 동기화

# v1.12.0

###### 2026/09/21

* `개선` 내장 AutoJs6 선언을 `4.19.0`으로 업데이트: Readium EPUB Reader 플러그인의 `epub` / `$epub` 전역 객체와 `Internal.Epub` 네임스페이스 (책 열기와 편의 계층의 동기 / `Async` 형태, `Book` 의 메타데이터, 목차, 읽기 순서, 본문 추출, 표지와 리소스 내보내기 및 검색 멤버, `ReaderSession` 이벤트와 제어 메서드, 읽기 환경설정, 위치 객체, 결과 문서와 오류 코드) 를 추가하여 편집기 완성과 타입 검사가 EPUB API 를 다루게 되었습니다
* `개선` 편집기 완성 색인 `autojs6_indices.js` 와 집계 선언 `lib.autojs6.d.ts` 를 호스트 `tools/ace-completion` 으로 내장 선언 `4.19.0` 에서 다시 생성하여 `epub` 모듈의 완성과 시그니처 도움말을 추가; 네 개의 검증 스크립트와 완성기 테스트가 모두 통과
* `개선` 내장 AutoJs6 선언 `4.19.0` 에 Readium EPUB Reader 플러그인 1.1.0 의 하이라이트와 메모 (EPUB 계약 버전 2) 를 보강: `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` 와 `ReaderSession` 의 `highlight` 이벤트 (`HighlightEvent`); 완성 색인 `autojs6_indices.js` 와 집계 선언 `lib.autojs6.d.ts` 를 호스트 `tools/ace-completion` 으로 다시 생성하여 네 개의 검증 스크립트와 완성기 테스트가 모두 통과

# v1.11.0

###### 2026/09/20

* `개선` 내장 AutoJs6 선언을 `4.18.0`으로 업데이트: Angus Mail 플러그인의 `mail` / `$mail` 전역 객체와 `Internal.Mail` 네임스페이스 (클라이언트 및 전달 메서드의 동기 / `Async` 형태, 감시 이벤트, 메일 / 첨부 / 주소 객체, 계정 옵션과 제공자 프리셋, 검색 조건, 결과 문서와 오류 코드) 를 추가하여 편집기 완성과 타입 검사가 메일 API 를 다루게 되었습니다
* `개선` 편집기 완성 색인 `autojs6_indices.js` 와 집계 선언 `lib.autojs6.d.ts` 를 호스트 `tools/ace-completion` 으로 내장 선언 `4.18.0` 에서 다시 생성: `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager`, `workManager` 모듈의 완성과 시그니처 도움말을 추가하고, 선언 색인 `index.d.ts` 와 `BUNDLED_DECLARATIONS.md` 를 가져오기 스크립트가 생성하는 형태로 되돌렸습니다; 네 개의 검증 스크립트와 완성기 테스트가 모두 통과

# v1.10.0

###### 2026/09/19

* `수정` 공유 빌드 플러그인 1.8.3을 통해 AGP 9.1의 SDK XML v4 파싱 경고 및 JVM 단위 테스트 조립 작업에서 APK 네이티브 라이브러리 정렬 검사가 잘못 실행되는 문제 해결
* `개선` 내장 AutoJs6 선언을 `4.17.0`으로 업데이트: Level / LogConfigurator / LogManager 프록시가 내장 `org.autojs.autojs.core.console.log` 클래스를 가리키며, 라이브러리 선언에서 호스트에서 제거된 라이브러리 (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava) 를 제외

# v1.9.0

###### 2026/09/16

* `기능` 좌표 클릭 API 및 Flow 작업 스택 선언과 LSP 자동 완성 및 인덱스 동기화

# v1.8.0

###### 2026/09/16

* `기능` Flow 선택적 단계, 제한된 루프 및 안정화 스냅샷의 타입 선언과 LSP 자동 완성

# v1.7.2

###### 2026/09/16

* `개선` compileSdk 에 이어 targetSdk 를 37 (Android 17) 로 올리며, 플러그인 동작은 새 대상 버전의 영향을 받지 않음

# v1.7.1

###### 2026/09/15

* `개선` compileSdk 를 37 (Android 17) 로 올리며, targetSdk 는 대상 버전에 의존하는 동작을 검증할 때까지 36 으로 유지

# v1.7.0

###### 2026/09/15

* `개선` images.matchFeatures 이미지 인수와 RANSAC 옵션, ObjectFrame 기하 속성과 매치 통계, ImageFeatures의 count와 method에 대한 AutoJs6 4.16.0 선언 동기화, 리소스 및 종속성 선언과 LSP 그룹 재생성

# v1.6.0

###### 2026/09/14

* `개선` images.matchTemplate scales 옵션, 템플릿 매치 기하 필드 및 MatchingResult 보조 메서드의 AutoJs6 4.15.0 선언 동기화, 리소스 및 종속성 선언과 LSP 그룹 재생성

# v1.5.0

###### 2026/09/14

* `개선` images.countPointsByColor, images.getMeanColor, images.readPixels 및 colors.distance / invert / blend / contrast 계열 메서드의 AutoJs6 4.14.0 선언 동기화, 리소스 및 종속성 선언과 LSP 그룹 재생성

# v1.4.0

###### 2026/09/14

* `개선` LaunchConfig.requiresSharedStorage의 AutoJs6 4.13.0 선언 동기화, 리소스 및 종속성 선언과 LSP 그룹 재생성

# v1.3.0

###### 2026/09/13

* `기능` `spaceText`, `hasProperSpacing` 및 형식이 지정된 모듈 가져오기를 포함하는 `pangu` 텍스트 간격 선언 및 자동 완성; AutoJs6 선언 4.12.0 동기화 및 LSP 그룹 재생성

# v1.2.0

###### 2026/09/13

* `수정` Lua 작업 공간 경로, TypeScript 종속성 스냅샷 및 언어 서버 테스트 종료의 Android 7 호환성 수정
* `수정` 구독자에게 실패를 알리기 전에 글꼴 다운로드 임시 파일과 임대를 정리
* `개선` 릴리스 서명 설정, 예상 APK 구성 및 문서 재생성 결과 검증
* `개선` 기기 ABI에 맞는 APK 또는 universal APK를 선택하세요. Lua 의미 분석은 arm64-v8a, armeabi-v7a, x86_64에서 사용할 수 있으며 x86은 편집기와 정적 완성을 제공합니다.

# v1.1.28

###### 2026/09/13

* `수정` `runtime.requestPermissions` 선언이 일반 권한 이름과 배열 예제를 지원하며 `access_local_network` 포함; AutoJs6 선언 4.11.1 및 LSP 그룹 동기화

# v1.1.27

###### 2026/09/13

* `개선` `device.pageSize` 읽기 전용 숫자 선언 및 자동 완성, AutoJs6 선언 4.11.0 동기화 및 LSP 그룹 재생성

# v1.1.26

###### 2026/09/12

* `개선` OCR 선언 및 자동 완성에서 엔진 자동 선택, 실제 모드 읽기, tap 초기화 및 호출별 모드 옵션 지원; AutoJs6 4.10.0 선언 동기화 및 LSP 그룹 재생성

# v1.1.25

###### 2026/09/11

* `개선` 64비트 네이티브 라이브러리의 16 KB 페이지 정렬을 빌드 시 검증, manifest 계약 검사 및 JSON 보고서 지원

# v1.1.24

###### 2026/09/10

* `개선` MediaInfo 선언과 자동 완성이 streamNumber, countGet, infoKind 및 쿼리 기능을 지원

# v1.1.23

###### 2026/09/08

* `기능` AutoJs6 `4.8.1` 콘솔 선언 업데이트 내장: `console.rawInput` / `console.input` 복원, `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` 메서드와 대응하는 `console.build` 옵션 추가, JSX `<console>` / `<globalconsole>` 요소 및 속성 선언 추가; 메인 앱 선언은 AutoJs6 6.8.0 (5279) 에서 재생성

# v1.1.22

###### 2026/09/07

* `기능` AutoJs6 `4.8.0` 접근성 자동화 선언과 다시 생성한 LSP 그룹을 번들: `Flow` 체인과 `flow` 네임스페이스, 툴킷 (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle` 등), 이벤트 기반 대기, `auto.explain` / `auto.dump` / `auto.stats`, 문자열 셀렉터 `select(syntax)` 와 `findIterator`; 메인 앱 선언은 AutoJs6 6.8.0 (5278) 에서 다시 생성

# v1.1.21

###### 2026/09/01

* `기능` AutoJs6 `4.7.0` Pinyin 선언과 다시 생성한 LSP 그룹을 내장: `customDictionary` 는 호출 단위 발음 재정의, `compare` 는 숫자 정렬 결과, `compact` 는 후보 행렬의 데카르트 곱을 반환하고 공유 플러그인 API 타입도 동기화

# v1.1.20

###### 2026/09/01

* `개선` 번들 메인 앱 선언과 생성된 LSP 그룹에서 Previewer 명칭 동기화

# v1.1.19

###### 2026/09/01

* `수정` 호스트 테마와 초기 문서가 적용되기 전에 Ace WebView가 잠시 순백색 페이지를 노출하여 어두운 편집기 테마에서 눈에 띄는 깜박임이 발생하는 문제; 최초 표시는 고정 지연 대신 테마 적용, 문서 제출 및 안정된 그리기 신호를 명시적으로 기다림
* `개선` 약 1.3 MiB의 전체 AutoJs6 자동 완성 인덱스를 최초 표시 동기 경로에서 분리하고 첫 코드 프레임이 표시된 뒤 유휴 시간에 로드하여 부트스트랩 인덱스를 끊김 없이 교체; Android 9-15의 5개 환경 모두에서 전역 항목 400개와 모듈 80개를 복원
* `개선` README 레이아웃과 Gradle 플랫폼 버전 관리 방식을 통일
* `개선` 플러그인 설명을 간결하게 다듬고 다국어 리소스의 문장 부호를 통일

# v1.1.18

###### 2026/08/31

* `기능` AutoJs6 `4.6.0` 리소스 안전 PNG 양자화 선언과 다시 생성한 main-app LSP 그룹을 포함: 구성 가능한 `maxPixels` 및 `maxMemoryBytes` 예산 초과는 형식화된 세부 정보와 함께 실패하고, 결과는 `peakWorkingMemoryBytes`를 노출하며, 취소 API는 명시적 요청과 스크립트 종료를 처리
* `기능` Python, Lua, Java 및 Kotlin 오프라인 P1 언어 지원 추가: 확장자별 Ace mode에서 구문 강조, 언어 키워드, 스니펫 및 문서 단어 완성을 제공; Lua는 worker 구문 진단도 활성화하며 네 언어 모두 AutoJs6/TypeScript 후보와 격리
* `기능` Python, Lua, Java 및 Kotlin 오프라인 P2 자동 완성 추가: 고정 버전 표준 라이브러리 인덱스를 필요할 때 로드하고 현재 문서의 import, 함수, 클래스, 메서드, 매개변수 및 변수를 추출하며 언어 간 격리와 기존 JavaScript/TypeScript 동작을 유지
* `기능` 8개 기능의 교체 가능한 의미 Provider, 범용 JSON-RPC/LSP 코어 및 WebWorker/기기 내 stdio 전송 추가; TypeScript는 회귀 없이 이전되고 provider 장애 시 P2로 대체되며 네 언어의 의미 스위치는 기본적으로 꺼짐
* `기능` 고정된 Pyright 1.1.413 Worker와 271개 typeshed 파일 하위 집합으로 완전 오프라인 Python 3.12 의미 기능 내장; 타입 기반 자동 완성, hover, signature help, 진단 및 정의 이동을 기본 활성화하고 호환되지 않는 구형 WebView 또는 runtime 실패 시 조용히 P2로 전환
* `기능` 고정된 기기 내 LuaLS 3.18.2 동반 프로세스로 완전 오프라인 Lua 의미 기능 내장; arm64-v8a, armeabi-v7a 및 x86_64에서 자동 완성, hover, signature help, 진단 및 정의 이동을 기본 활성화하고 네이티브 자산 누락이나 손상, 지원되지 않는 ABI 및 프로세스 충돌 시 조용히 P2로 전환한 뒤 제한된 백오프로 복구
* `기능` 고정된 ECJ 3.26.0과 축소된 Android API 36 stubs로 완전 오프라인 Java 단일 파일 진단 내장; 구문 오류와 확인되지 않은 기호를 기본적으로 정확한 범위에 표시하며, JDT Code Assist가 ART에서 사용할 수 없는 Eclipse Workspace/OSGi 환경을 요구하므로 자동 완성은 P2를 유지
* `기능` Kotlin 2.2.21 인스턴스 API, 현재 파일의 보수적 형식 추론, safe-call 및 재사용한 Java/Android 인덱스로 오프라인 Kotlin P2+ 자동 완성 추가; 기기 내 compiler는 크기, ART 실행, 메모리 및 최소 SDK 검증에 실패해 Kotlin compiler와 의미 runtime을 포함하지 않음
* `기능` AutoJs6 코드 편집기 설정에 동일한 9-mode 언어 지원 matrix와 TypeScript/JavaScript, Python, Lua 및 Java의 언어별 의미 switch를 표시; Kotlin은 P2+ 전용 사용 불가 상태로 계속 보이며 파일 형식 사용자 지정이 언어 재분류가 아닌 allowlist임을 명시

# v1.1.17

###### 2026/08/31

* `기능` AutoJs6 `4.5.0` 색상 정확도 PNG 양자화 선언과 다시 생성한 main-app LSP 그룹을 포함: `images.quantizeToFile`은 파일에 직접 쓰고 크기와 품질 지표를 반환하며, `preserveAlpha`는 투명 또는 불투명 출력을 제어

# v1.1.16

###### 2026/08/30

* `기능` AutoJs6 `4.4.0` PNG 양자화 결과 선언과 다시 생성한 main-app LSP 그룹을 포함: `images.quantize`는 인코딩 바이트, 크기, 실제 품질 및 양자화 오차를 반환하고, 명시한 품질 하한을 충족할 수 없으면 형식화된 `QualityTooLowException`을 공개

# v1.1.15

###### 2026/08/30

* `기능` AutoJs6 `4.3.0` PNG 양자화 옵션 선언과 다시 생성한 main-app/resource LSP 그룹을 포함: `Images.PngQuantizationOptions`는 팔레트 크기, 속도, 품질 범위, 디더링 및 posterize를 다루며 숫자 `quality` 호환성을 유지

# v1.1.14

###### 2026/08/29

* `기능` F2와 모바일 `이름 바꾸기`로 프로젝트 전체 TypeScript 심볼 이름 바꾸기를 추가했습니다: Ace는 정확한 프로젝트 스냅샷에서 제한된 여러 파일 편집을 생성해 AutoJs6 contract 5 승인을 요청하며, 미리보기, 충돌 검사, 원자적 게시, 롤백과 모든 디스크 쓰기는 전적으로 Host가 담당합니다
* `기능` Ctrl/Command+. 및 모바일 `빠른 수정` 작업으로 TypeScript auto-import와 spelling correction을 추가했습니다: Ace는 active buffer의 정렬된 edit로 수정 범위를 제한하고 AutoJs6 6.8.0 (5276)에 contract 4 승인을 요청한 뒤 승인된 결과를 한 번에 undo할 수 있는 변경으로 적용합니다
* `기능` TypeScript 교차 파일 intelligence가 이제 프로젝트 소스와 frozen dependency declaration의 completion, hover, signature help 및 정의 이동을 지원합니다; F12, Ctrl/Command-click 및 모바일 `정의로 이동` 작업은 AutoJs6 6.8.0 (5276)이 열기와 위치 지정 전에 독립적으로 검증하는 contract 3 대상을 전송합니다
* `기능` 호스트 기반 TypeScript 프로젝트 진단을 추가했습니다. Ace가 이제 완전하고 제한된 소스 snapshot을 검증해 불러오고 프로젝트 파일 간 import를 해석하며, 실행 전 컴파일과 동일하게 누락된 모듈을 강조 표시합니다. AutoJs6 6.8.0 (5276) 이상이 필요합니다
* `기능` TypeScript project type layer는 편집을 계속하기 전에 native addon 신호와 설치 lifecycle hook을 감지하고, host 및 compiler와 동일한 안정적 dependency-boundary 오류와 pure JavaScript/WASM 안내를 게시합니다
* `기능` Ace 의존성 타입 권한을 resolver policy revision 3과 동기화하고 lodash 4.17.21 및 `@types/lodash` 4.17.25 검증을 추가하여 런타임 패키지에 선언이 번들되지 않은 경우에도 Rhino와 Node 진단이 일치하도록 했습니다
* `기능` TypeScript compiler와 공유하는 frozen project dependency type layer를 추가함: Ace가 package `types`/`typings`, TypeScript 6 `typesVersions`, nested declaration 및 installed `@types`를 해석하며 Rhino/Node profile에서 dayjs completion, hover, strict diagnostic이 일치함
* `기능` AutoJs6 `4.2.0` R8 선언과 생성된 LSP 그룹을 내장: `ScriptRuntime.loadJarWithR8`의 6개 오버로드는 검증된 mapping/seeds/usage/retrace metadata 내보내기를 추가하고, `retraceR8Stack`은 프로토콜 1.1로 출처에 결합된 스택 복원을 수행하며 Provider 선택 실패 시 fallback하지 않음

# v1.1.13

###### 2026/08/26

* `기능` 최종 플러그인 전용 AutoJs6 `4.1.0` AI 선언을 번들: 선택자를 생략하면 공식 3-Stone AI 기본 대상을 사용하고, 모든 요청은 플러그인 `target` 라우팅과 표준 `timeout`만 허용하며, 호스트 측 직접 연결, 자격 증명 및 전환 이벤트 타입을 제거

# v1.1.12

###### 2026/08/26

* `기능` AutoJs6 통합 AI 대상 선언을 내장: `ai.catalog`, `target` 정확 라우팅, 로컬 및 온라인 대상, 완전한 응답/세션 메타데이터, reasoning 출력과 폴백 없는 안정 오류를 포함하며 공개되지 않은 이전 AI 카탈로그 API 및 호환 별칭을 모두 제거

# v1.1.11

###### 2026/08/25

* `기능` AutoJs6 선언 및 생성 LSP 그룹에 `ScriptRuntime.loadJarWithR8`의 명시적 오버로드 3개를 포함하고 keep rules, 순서 지정 classpath 및 consumer-rule ordinal 연결 지원

# v1.1.10

###### 2026/08/24

* `기능` Ace TypeScript 진단을 컴파일러 플러그인의 TypeScript 6.0.3 revision-2 Rhino/Node 프로필(ES2018, strict, CommonJS/Node10 또는 NodeNext)과 일치시키고, Node 프로젝트 라우팅 및 .mts/.cts 선언 파일 기본 지원을 추가하면서 정적 폴백을 유지

# v1.1.9

###### 2026/08/21

* `기능` `ai.ask`/`ai.chat`/`ai.stream` 및 영구 `ai.session`의 명시적 backend profile 타입 선언, `cpu`/`gpu`/`npu`, `ai.catalog` 기기 가용성, 안정적 사용 불가 사유 및 CPU fallback 금지 포함

# v1.1.8

###### 2026/08/21

* `기능` `ai.ask`/`ai.chat`/`ai.stream` 및 영구 `ai.session`의 네이티브 구조화 JSON 타입 선언. `structuredJson`, JSON 객체 `responseSchema`, 세션 고정 schema 포함

# v1.1.7

###### 2026/08/21

* `기능` `ai.session` 영구 온디바이스 대화 형식 선언을 추가하여 고정 세션 옵션, 턴마다 새 프롬프트 하나만 받는 `ask`/`chat`/`stream` 메서드, 수명 주기 상태 및 명시적 종료 의미를 지원

# v1.1.6

###### 2026/08/21

* `기능` AutoJs6 로컬 AI 플러그인 형식 선언을 보완하여 다중 역할 메시지 기록, 공식/서드파티 선택기, 생성 제어, 정확한 사용량 및 스트리밍 페이로드, `ai.catalog` 모델 검색을 지원

# v1.1.5

###### 2026/08/21

* `기능` AutoJs6 독립 YOLO 플러그인 객체 감지 형식 선언 동기화, 명시적 Provider 컴포넌트, 세션 및 감지 옵션, 감지 결과, 안정적인 오류 코드 포함

# v1.1.4

###### 2026/08/20

* `기능` AutoJs6 AI 플러그인의 `Ask`, `Chat`, `Stream` 형식 선언을 동기화하고 공식/서드파티 플러그인 선택, 로컬 생성 제어, 라우트 응답 및 스트리밍 이벤트 형식을 지원

# v1.1.1

###### 2026/07/28

* `수정` `App.CHROME` 및 대규모 `R.string.text_*` 리소스를 포함한 선택적 선언 그룹의 정적 멤버 자동 완성을 수정하고, Ace의 잘린 완성 후보 목록이 접두사 변경 시 디바운스 방식으로 새로 고쳐지도록 개선
* `수정` 일반적인 대용량 문서가 매우 긴 줄로 잘못 판정되어 일반 텍스트 모드로 전환되면서 JavaScript 구문 강조, 자동 완성 및 의미 서비스가 비활성화되는 문제를 수정. 실제로 매우 긴 단일 줄에는 계속 안전 모드를 적용
* `수정` Ace 시그니처/매개변수 힌트 버블이 항상 밝은 배경을 사용하는 문제를 수정하여 편집기 테마의 배경색과 전경색을 동적으로 반영. 테마 전환 시 이미 열려 있는 자동 완성 후보 팝업도 별도로 새로 고침
* `수정` 시스템 텍스트 선택 ActionMode를 편집기 자체의 팔레트 인식 선택 도구 모음으로 교체하여, 선택 작업, 눌림 상태 및 더보기 패널이 모든 Android 버전에서 현재 Ace 색상표를 따르도록 수정

# v1.1.0

###### 2026/07/27

* `기능` 전체 원본 선언을 그대로 유지하면서 선택 가능한 AutoJs6 LSP 선언 그룹을 추가: `core`는 항상 활성화되고 `android`, `libraries`, `resources`, `main-app`은 기본적으로 비활성화됨. `libraries`를 선택하면 `android`도 활성화되고, `main-app`을 선택하면 `android`, `libraries`, `resources`도 활성화됨
* `기능` 선언을 검증하고 5개 LSP 그룹과 manifest를 생성하는 `:app:generateAutoJs6LspDeclarations` Gradle 작업을 추가. 일반 자산 병합 시 자동으로 실행되며 외부 스크립트에서도 직접 호출 가능
* `의존성` 내장 TypeScript 언어 서비스와 표준 라이브러리 선언을 `4.2.4`에서 `6.0.3`으로 업그레이드

# v1.0.0

###### 2026/07/21

* `기능` 플러그인 ID `ace-editor`, 엔진 `editor`, 변형 `ace`를 갖춘 독립형 Ace 편집기 플러그인을 추가
* `기능` `org.autojs.permission.PLUGIN`으로 보호되는 `org.autojs.plugin.INFO` 및 `org.autojs.plugin.EDITOR` 구성 요소를 통한 플러그인 검색을 추가하고 Editor API 계약은 1, 최소 호스트 build는 `5234`로 설정
* `기능` 실행 취소/다시 실행, 검색 및 바꾸기, 정규식 및 단어 단위 검색, 커서 및 선택 영역 탐색, 줄 작업, 중단점, 주석 전환 및 코드 서식을 포함한 Ace `1.4.12` 편집 기능을 추가
* `기능` 자동 완성, hover, diagnostics 및 signature help를 제공하는 내장 JavaScript/TypeScript 언어 서비스와 AutoJs6 타입 선언을 추가하고 JSON에는 syntax diagnostics만 추가
* `기능` 증분 텍스트 동기화, CRLF 보존, 대용량 텍스트의 청크 로딩, 매우 긴 줄을 위한 경량 모드 및 IME 적응을 추가
* `기능` 테마와 표시 설정 및 서명된 카탈로그와 파일 무결성 검증을 갖춘 글꼴 다운로드, 캐싱, 설치 및 제거 기능을 추가
* `기능` WebView 런타임 상태 모니터링, 하트비트 감지 및 호스트 기본 편집기로의 폴백 알림을 추가
* `기능` 플러그인 메타데이터, README 및 CHANGELOG 콘텐츠에 스페인어, 프랑스어, 러시아어, 아랍어, 일본어, 한국어, 영어, 중국어 간체, 홍콩 중국어 번체 및 대만 중국어 번체 현지화를 추가
