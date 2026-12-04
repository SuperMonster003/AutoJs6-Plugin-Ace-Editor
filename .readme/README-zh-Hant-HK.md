<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>整合語言服務的嵌入式 Ace 代碼編輯器</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 語言 (Languages)

******

目前 README.md 支援以下語言:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- 繁體中文 (香港) [zh-Hant-HK] # 目前
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### 簡介

******

AutoJs6 Ace Editor Plugin 將 Ace WebView 運行時, JavaScript bridge, 輸入法適配, 內置語言服務和編輯器靜態資源從宿主 APK 中獨立出來. 插件以普通 Android APK 安裝, 並透過類型化 Editor API 在 AutoJs6 進程內運行.

******

### 功能

******

- 提供插件 ID `ace-editor`, 引擎 `editor` 和變體 `ace`, 支援透過 `org.autojs.plugin.INFO` 與 `org.autojs.plugin.EDITOR` 發現.
- 使用 Editor API 契約 7, 需要 AutoJs6 建置 5352 及以上和 Android API 24 及以上.
- 支援文本編輯, 撤銷/重做, 搜尋及取代, 正則表達式及全詞搜尋, 游標/選區導覽, 行操作, 斷點, 註釋切換和代碼格式化 (JavaScript, TypeScript, JSON, HTML, XML, SVG 與 CSS).
- 編輯器支援 "編輯 > 摺疊 > 全部展開/全部摺疊", 對整份文件的程式碼區塊生效, 支援巢狀摺疊和唯讀文件, 保持文字, 選取範圍及復原記錄不變.
- 長按行號 (使用滑鼠時右鍵點擊行號) 開啟 AutoJs6 的斷點選單, 可新增斷點, 條件斷點與日誌點, 或編輯, 啟用/停用與移除已有斷點; 需要 AutoJs6 6.8.1, 較早的版本中長按行號不會執行任何操作.
- 基於 Ace 1.44.0; 點擊, 雙擊/長按選詞, 拖動游標與選取範圍控點, 慣性捲動, 雙指縮放和拖動放大鏡等觸控操作由插件自己的流動端覆蓋層提供.
- 宿主的程式碼編輯器設定可開關向量邊欄圖示, 目前縮進參考線高亮, 編輯器滾動條及其自動隱藏, 選取範圍內的空白字元, 拖動放大鏡, 同名符號高亮和自動完成內嵌預覽; 拖動放大鏡與內嵌預覽預設關閉, 沒有這些設定的宿主按預設值執行.
- 內置 JavaScript/TypeScript 語言服務和 AutoJs6 類型聲明, 提供 completion, hover, diagnostics 和 signature help; JSON 僅提供語法診斷.
- 透過按需建立的 Pyright 1.1.413 WebWorker 內置 Python 3.12 語義分析: 類型補全, hover, signature help, 診斷和定義跳轉; 不相容的舊 WebView 會靜默保留 P2.
- 透過裝置內 LuaLS 3.18.2 伴生程序內置完全離線的 Lua 語義: 補全, hover, signature help, 診斷和定義跳轉在 arm64-v8a, armeabi-v7a 與 x86_64 預設開啟; 不支援的 ABI 與執行故障會靜默保留 P2.
- 支援 CRLF 保留, 增量文本同步, 大文本分塊載入, 超長行輕量模式, IME 適配, 運行健康監測和切回宿主原生編輯器的通知.
- 支援主題和顯示設定, 以及具備簽名目錄驗證, SHA-256/WOFF2 驗證, 下載, 緩存, 安裝和刪除功能的字體管理.
- 插件資訊, README 與 CHANGELOG 支援西班牙語/法語/俄語/阿拉伯語/日語/韓語/英語/簡體中文/香港繁體/台灣繁體.
- 可選擇裝置 ABI 對應的 APK 或 universal APK. Lua 語義分析支援 arm64-v8a, armeabi-v7a 和 x86_64; x86 保留編輯器和靜態補全.

******

### 程式語言支援

******

下表說明目前內置的語言能力. 語義支援包括類型補全, 類型診斷, hover 與簽名提示:

| 語言 | 語法高亮 | 關鍵字補全 | Snippets | 本地補全 | 語義支援 |
|---|---:|---:|---:|---:|---:|
| JavaScript | 支援 | 支援 | 支援 | 支援 | 支援 |
| JSX | 支援 | 無 | 無 | 支援 | 支援 |
| TypeScript | 支援 | 支援 | 支援 | 支援 | 支援 |
| TSX | 支援 | 支援 | 支援 | 支援 | 支援 |
| JSON | 支援 | 無 | 無 | 無 | 僅語法診斷 |
| Python | 支援 | 支援 | 支援 | 支援 | 支援 |
| Lua | 支援 | 支援 | 支援 | 支援 | 支援 |
| Java | 支援 | 支援 | 支援 | 支援 | 單文件診斷 |
| Kotlin | 支援 | 支援 | 支援 | P2+ | 無 |
| HTML | 支援 | 支援 | 支援 | 無 | 無 |
| XML / SVG | 支援 | 無 | 無 | 無 | 無 |
| CSS | 支援 | 支援 | 支援 | 無 | 無 |

Python 預設使用完全離線的 Pyright 1.1.413 Worker 和 Python 3.12 標準庫存根; 舊 WebView 不相容或執行失敗時會靜默降級至 P2. Lua 在 arm64-v8a, armeabi-v7a 與 x86_64 預設使用完全離線的 LuaLS 3.18.2 伴生程序; 原生運行時不可用或故障時會靜默降級至 P2. Java 結合互相隔離的標準庫與目前文件 P2 補全及 ECJ 單文件診斷. Kotlin 提供 P2+ 補全, 但沒有語義 Provider. Rhino 指令碼的 `class` 語法 (含繼承 Java 類別) 需要 AutoJs6 6.8.0 及以上版本執行. async 函式, async 產生器與 `for await` 的版本要求相同. HTML, XML (含 SVG) 與 CSS 只提供語法高亮與 Ace 模式自帶的補全 (HTML 的標籤名與屬性名, CSS 的屬性名) 與 HTML, CSS 的 Ace 代碼片段; HTML 中的腳本按 JavaScript 著色, 但沒有 JavaScript 的補全與診斷.

AutoJs6 的程式碼編輯器設定會展示同一份 9-mode 矩陣. 全域 LSP 開關控制所有語義服務, TypeScript/JavaScript, Python, Lua 與 Java 另有逐語言開關; Kotlin 保持可見但不可啟用. 文件類型列表會最先作為白名單判斷: 移除已識別後綴會停用該語言的語義, 加入自訂後綴只允許文件進入 LSP 路徑, 不會把它重新識別為其他語言或建立語義 Provider.

******

### 構建

******

需要 JDK 17 或更新版本和 Android SDK 37, 並使用項目隨附的 Gradle Wrapper:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Release 構建:

```powershell
.\gradlew.bat :app:assembleRelease
```

修改 Ace 資產, 流動端覆蓋層或橋接腳本後, 可單獨執行以下驗證:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

它們依次核對打包的 Ace 1.44.0 檔案與鎖定清單 (官方檔案不得修改), 以錄製的觸控場景重播流動端覆蓋層, 在固定版本的 jsdom 中執行編輯器頁面與橋接層測試, 並按 Ace 的類型聲明檢查橋接腳本. 這些任務都已掛到 `check` 上, 需要 Node.js.

構建參數和版本號來自 `version.properties`; 目前最低 SDK 為 24, 目標 SDK 為 37.

更新或新增 `autojs6/types/**/*.d.ts` 後, 可單獨執行:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

該任務會驗證聲明引用和 TypeScript 6 語法, 生成 `core`, `android`, `libraries`, `resources`, `main-app` 五組 LSP 資產及 manifest. `assemble` 和 `mergeAssets` 已自動依賴該任務, 因此正常構建無需額外執行; 外部腳本亦可直接調用. 生成結果只會寫入 `app/build/generated/aceLspAssets`, 不會覆蓋或刪除 `src/main/assets` 下的完整原始聲明. 若 Node 不在 `PATH`, 可傳入 `-Pautojs6.nodeExecutable=<node路徑>`.

修改 `tools/ace-lsp/generate-language-indices.mjs` 中維護的 Python, Lua, Java 或 Kotlin 靜態索引來源後, 可透過此任務重新生成提交入庫的資產:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

生成器固定各語言基線版本, 並在 `autojs6/indices` 下輸出可重複的獨立語言資產; 編輯器只在首次使用時載入目前語言. `verifyAutoJs6LanguageIndices` 會偵測過期產物, 且已接入正常驗證鏈.

修改固定版本的 Pyright Worker 原始碼後, 可透過此任務明確重新生成提交入庫的 Python 語義資產:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

透過以下任務驗證提交入庫的 Worker 版本, typeshed 與授權雜湊, 體積預算, 語義行為, 降級和生命週期:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

一般 APK 建置只會封裝已提交並驗證的 Worker, 不會下載或重新生成. 語義資產合計 4.822 MiB, 低於 8 MiB 可選交付門檻; 無法解析其 ES2022 語法的舊 WebView 會繼續使用 P2, 且不顯示錯誤對話框.

修改固定版本的 LuaLS 原始碼或構建鎖後, 可透過以下命令明確重新構建提交入庫的 Android 運行時:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

透過以下任務驗證提交入庫的 LuaLS 版本, 運行時與 ELF 雜湊, 授權清單, 語義行為, ABI 降級和生命週期:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

一般 APK 建置只會封裝已提交並驗證的 LuaLS 發行內容, 不會下載或重新構建. 其 7.900 MiB 負載低於 8 MiB 單語言交付門檻, 支援 arm64-v8a, armeabi-v7a 與 x86_64; 不支援的 ABI 會繼續使用 P2, 且不顯示錯誤對話框.

******

### 安裝

******

安裝構建後生成的 APK:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

隨後在 AutoJs6 插件中心啟用 `ace-editor`, 完全退出並重新啟動 AutoJs6. 安裝, 更新或回滾插件後都應重新啟動宿主.

生產環境應使用 AutoJs6 認可的受信任簽名. 同進程插件代碼繼承宿主進程的權限, 請勿安裝來源不明或未經審核的 APK.

******

### 發行歷史

******

# v2.51.0

###### 2026/12/05

* `新增` 行號欄支援長按行號開啟 AutoJs6 的斷點選單, 用於新增斷點, 條件斷點與日誌點, 或編輯, 啟用/停用與移除已有斷點; 使用滑鼠時右鍵點擊行號 (需要 AutoJs6 6.8.1, 較早的版本中長按行號不會執行任何操作)
* `新增` HTML, XML, SVG 與 CSS 文件按各自的語法高亮顯示 (此前顯示為純文字), 可以摺疊代碼塊與切換註釋, 換行時自動縮進, HTML 中的腳本與樣式分別按 JavaScript 與 CSS 著色; 輸入時 HTML 提示標籤名與屬性名, CSS 提示屬性名, 兩者還提供代碼片段 (例如 HTML 的 table, CSS 的 bg); 這些文件不提供 JavaScript 的補全與錯誤檢查
* `新增` pdf 的宣告與補全補充 3-Paper PDF 1.1.0 的方法 (AutoJs6 6.8.1): 輸入 pdf. 時提示表單讀取與填寫, 水印, 頁碼, 頁眉, 頁腳與印章, 文字層, 壓縮, 文檔資訊與大綱, 可搜尋 PDF 等方法 (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) 及其 Async 形態, 以及選項欄位與 PdfFormField 等結果類型, PdfDocument 也有這些方法; 插件為 1.0.x 時這些方法失敗於 UNSUPPORTED; outline 的返回值帶唯讀屬性 truncated, 大綱超出插件單次回應的上限而只返回前面一部分時為 true; 寫入檔案的結果在 warnings (英文提示) 旁另帶 warningCodes, 每條提示對應一個固定代碼 (Pdf.WarningCode), 方便按代碼顯示自己的文字 (插件為 1.0.x 時為 null); 同步 Node.js / Bun 的 pdf 宣告
* `新增` xlsx 的宣告與補全補充 3-Tally Sheet 1.1.0 的功能 (AutoJs6 6.8.1): 輸入 xlsx. 時提示模板填充 (fill) 與表格轉圖片 (renderImage) 及其 Async 形態, 工作表 (Sheet) 提示 renderImage 與圖表方法 (addChart, charts, updateChart, removeChart), Writer 提示 addChart, 以及選項欄位與 FillOptions, ChartSpec, ChartInfo 等類型, 檔案格式 Format 增加 ods; 插件為 1.0.x 時這些調用失敗於 UNSUPPORTED; SheetFileInfo 的 dateSystem 改為數字 1900 或 1904; 同步 Node.js / Bun 的 xlsx 宣告
* `新增` xlsx 的宣告與補全: XlsxError 的 maxScale 屬性 (表格轉圖片超出單張圖片的上限而失敗於 LIMIT_EXCEEDED 時能放下的最大 scale), fill 的 format 選項 (輸出格式, 優先於輸出路徑的副檔名); Node.js / Bun 的 xlsx 宣告同步, 其 XlsxError 另帶 cause, sheet 與 ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `新增` speech 的宣告與補全: 識別與 listen 的 timestamps 選項及語音段與 final 事件中帶時間的逐字結果 words, wake 的 autoYield 選項 (其他應用程式錄音時讓出麥克風), 喚醒會話的 pause 與 resume, 輸入 speech.resident. 時提示 pause, resume 與 paused, speech.resident.set 的 autoYield, 以及 paused / resumed 事件的原因 script 與 app 和錯誤碼 MICROPHONE_BUSY; Node.js / Bun 的 speech 宣告同步, 不含暫停與恢復 (只在 Rhino 中提供) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `修復` 深色主題下調試時停下的那一行底色過亮導致文字難以辨認的問題
* `修復` 刪除文件末尾的行後, 最後一行的斷點可能被錯誤新增或移除的問題
* `修復` app.intentToShell 方法宣告中的示例無法打開 AutoJs6 設置頁面 (包名與類別名稱已失效) 及 app.fileProviderAuthority 屬性的類型使用舊包名的問題
* `修復` 格式化代碼會把 ??= 與 |= 等運算符拆開 (變成 ?? = 與 | =) 導致代碼無法運行, 並改動模板字符串 (反引號字符串) 中各行縮進的問題; 格式化結果會改變代碼或出現語法錯誤時, 現在保留原代碼不變並提示原因 (顯示提示需要 AutoJs6 6.8.1)
* `修復` 對 Python, Lua 等文件格式化代碼會清除縮進的問題: 格式化代碼現在只處理 JavaScript, TypeScript, JSON, HTML, XML, SVG 與 CSS 文件, 其他文件保持不變並提示不支援格式化 (顯示提示需要 AutoJs6 6.8.1)
* `修復` 對省略了結束標籤的 HTML 格式化代碼 (例如列表項只寫 `<li>` 而不寫 `</li>`, HTML 允許這樣寫) 後各行越縮越深的問題: 現在按 HTML 的規則判斷這些元素在哪裡結束並據此縮進, 不會補上結束標籤; 無法判斷時 (例如有對不上的結束標籤) 仍按原來的方式縮進
* `修復` 打開 .txt 等純文字文件 (或編輯器不認識的文件類型) 時有時按 JavaScript 高亮並給出 JavaScript 補全 (快速切換文件時也可能按剛打開的上一個文件的語言), 含超長行的文件也可能沒有改用純文字顯示的問題

# v2.50.0

###### 2026/11/17

* `新增` settings.categories 與 settings.export 的插件分類宣告 (AutoJs6 6.8.1): 分類清單包含已發現的官方插件, kind 為 `'plugin'` 並帶 label, available 與 reason, export 接受 `plugin:` 加套件名稱的分類 id, skipped 的原因增加 `'unavailable'`, 含 Settings.PluginCategoryId, Settings.PluginUnavailableReason 類型
* `新增` ai.agent.status 返回的 AgentLinkStatus 增加可選屬性 reason (AutoJs6 6.8.1), 在 errorCode 為 `'PLUGIN_UNAVAILABLE'` 時說明連接未能建立的原因; 含 AgentUnavailableReason 類型
* `新增` 全域模組 camera / $camera 的宣告 (AutoJs6 6.8.1, 需要 3-Prism Camera 插件): 模組方法, CameraSession 工作階段, 選項, 幀中繼資料與 CameraError; 幀回呼中的影像只在回呼期間有效, 需要保留時呼叫 clone; isAvailable, capabilities, list 與 requestPermission 同時宣告回呼形式與 UI 執行緒的 Promise 形式; 同步 Node.js / Bun 的 camera 宣告
* `新增` speech 聲明補全 3-Macaw Speech 1.6.0 的新 API (AutoJs6 6.8.1): 引擎預熱 prepare, prepareAsync 與 release, listen / wake 的 keepLoaded 選項, wake 的 background 選項 (其他麥克風會話到來時暫停讓出) 與 paused / resumed 事件, 常駐喚醒 speech.resident (get, set, enable, disable, enabled, on, off), 以及錯誤碼 FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE 與 LEASE_NOT_FOUND
* `新增` 全局模組 alarms / $alarms 的宣告 (AutoJs6 6.8.1, 需要 3-Chime Alarm 插件, 僅 Rhino): 鬧鐘的新增, 查詢, 修改與刪除, 帶方法的鬧鐘快照, 選項與重複規則, 按事件名稱區分類型的事件 (on / once 的回呼參數與 currentEvent), 登記腳本, alarms.ringtones, 不需要插件的 alarms.system, 以及帶 hint 的 AlarmError
* `新增` alarms 宣告補全 3-Chime Alarm 1.1.0 的計時器 (alarms.timers) 與秒錶 (alarms.stopwatch) (AutoJs6 6.8.1): 輸入 alarms.timers. 或 alarms.stopwatch. 時提示開始, 暫停, 繼續, 加減時間, 重置, 取消與計圈等方法, 以及帶方法的計時器快照, TimerOptions, 時長類型 Duration (毫秒數或 `'25m'` 這樣的字串), StopwatchState 與 Lap, kind 為 `'timer'` 的事件
* `新增` alarms 宣告補全 3-Chime Alarm 1.2.0 的節假日 (alarms.holidays) 與響鈴前決定 (beforeRing) (AutoJs6 6.8.1): 輸入 alarms.holidays. 時提示地區列表, 判斷某天是否為節假日或工作日, 列出一年的節假日與補班日, 數據資訊與刷新 (refresh 與返回 Promise 的 refreshAsync) 等方法, 以及 HolidayRegion, HolidayEntry 與 HolidayInfo; beforeRing 事件對象提示 skip(reason?) 與 ring(overrides?) 方法及 RingOverrides 類型, 登記選項提示 leadSeconds
* `新增` 全局模組 video / $video 與 audio / $audio 的宣告與補全 (AutoJs6 6.8.1, 僅 Rhino): 輸入 video. 或 audio. 時提示 AutoJs6 內建的錄屏與錄音, 需要 3-Slate Studio 插件的各加工方法及其 Async 形態, 以及選項欄位, 錄製句柄, 多軌時間線, 字幕與 MediaStudioError; 同步 Node.js / Bun 的 video / audio 宣告
* `新增` 全域模組 pdf / $pdf 的宣告與補全 (AutoJs6 6.8.1, 需要 3-Paper PDF 插件): 輸入 pdf. 時提示文檔資訊, 文本提取, 大綱, 搜索, 渲染, 圖片, 合併, 拆分, 抽取, 刪除, 重排, 旋轉, 生成, 加密與解密等方法及其 Async 形態, 以及選項欄位, PdfDocument 文檔對象, PdfViewSession 檢視器工作階段與 PdfError; 同步 Node.js / Bun 的 pdf 宣告
* `新增` 全域模組 xlsx / $xlsx 的宣告與補全 (AutoJs6 6.8.1, 需要 3-Tally Sheet 插件): 輸入 xlsx. 時提示資訊, 讀取, 寫入, 追加, 轉換, 合併, 拆分, 去除重複, 重新計算, 加密, 解密, 格式偵測, 開啟, 新建, 串流寫入與檢視等方法及其 Async 形態, 以及選項欄位 (含寫入與追加的樣式, 欄寬, 列高, 合併儲存格, 凍結窗格與自動篩選), Workbook 活頁簿, Sheet 工作表, Writer 串流寫入器, SheetViewSession 檢視器工作階段與 XlsxError
* `新增` Node.js / Bun 的 xlsx 宣告 (AutoJs6 6.8.1, 需要 3-Tally Sheet 插件): 電子表格的讀取, 寫入, 轉換, 合併, 拆分, 去除重複, 加密與檢視, Workbook 與 Writer 對象; 同步自 Node.js / Bun 運行時插件
* `新增` 全局模組 debugging / $debugging 的宣告與補全 (AutoJs6 6.8.1, 僅 Rhino): 輸入 debugging. 時提示 isAttached, waitForAttach, breakpoint 與 on / once / off, on 的事件名 (attach, detach, pause, resume) 及其回調參數 (attach 的 frontend, pause 的 reason 與 threadName); 同步自 AutoJs6-TypeScript-Declarations
* `新增` images.getScreenCaptureOptions 返回的 ScreenCapturer.Options 增加 isShared (也可讀作 shared 屬性) 與 participants (AutoJs6 6.8.1), 分別表示屏幕捕獲會話是否由多個參與者共享及參與者數量; stopScreenCapture 說明共享會話在最後一個參與者退出後才釋放; 同步 Node.js / Bun 的 getScreenCaptureOptions 宣告 (返回值增加 shared 與 participants)
* `新增` http 模塊的 RequestBuilderOptions 增加 proxy 選項, ClientBuilderOptions 增加 proxy 屬性 (AutoJs6 6.8.1): 頂層 proxy 只對本次請求生效, client.proxy 保存到當前腳本的共享客戶端, 設為 null 恢復跟隨系統代理; 含 Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject 與 java.net.Proxy) 與 Http.ProxyObject ({ host, port, type }) 類型
* `優化` 捆綁聲明升級至 @sm003/autojs6-dts 4.88.0
* `優化` 編輯器字體下載中斷時自動重試, 重試及取消後再次下載都從中斷處繼續 (斷點續傳); 一個下載網址失敗時改用下一個網址, 已下載的部分無需重新下載

# v2.49.0

###### 2026/11/02

* `新增` Rhino 腳本可以補全 imgui 與 $imgui: 配合 AutoJs6 Plugin ImGui 1.18.x, 函數, 窗口會話和返回對象的成員都有補全與説明
* `優化` 捆綁聲明升級至 @sm003/autojs6-dts 4.87.0

##### 更多發行歷史可參閱

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-zh-Hant-HK.md)

******

### 資源結構

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` 提供插件資訊和編輯器介面本地化. README 與 CHANGELOG 由 `.python/generate_markdown.py` 根據 JSON 源文件生成, 各語言最新日誌亦會寫入 APK 的 `assets/doc` 目錄.

******

### 相關連結

******

- AutoJs6 項目: https://github.com/SuperMonster003/AutoJs6
- Ace 官方網站: https://ace.c9.io
- 第三方組件聲明: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- 項目許可證: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
