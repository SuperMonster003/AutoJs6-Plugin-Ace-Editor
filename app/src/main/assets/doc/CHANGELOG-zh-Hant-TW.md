******

### 發行歷史

******

# v2.51.0

###### 2026/12/05

* `新增` 行號欄支援長按行號開啟 AutoJs6 的中斷點選單, 用於新增中斷點, 條件中斷點與記錄點, 或編輯, 啟用/停用與移除現有中斷點; 使用滑鼠時按右鍵點選行號 (需要 AutoJs6 6.8.1, 較早的版本中長按行號不會執行任何動作)
* `新增` HTML, XML, SVG 與 CSS 檔案依各自的語法醒目提示顯示 (此前顯示為純文字), 可以摺疊程式碼區塊與切換註解, 換行時自動縮排, HTML 中的指令碼與樣式分別依 JavaScript 與 CSS 著色; 輸入時 HTML 提示標籤名稱與屬性名稱, CSS 提示屬性名稱, 兩者還提供程式碼片段 (例如 HTML 的 table, CSS 的 bg); 這些檔案不提供 JavaScript 的補全與錯誤檢查
* `新增` pdf 的宣告與補全補充 3-Paper PDF 1.1.0 的方法 (AutoJs6 6.8.1): 輸入 pdf. 時提示表單讀取與填寫, 浮水印, 頁碼, 頁首, 頁尾與印章, 文字層, 壓縮, 文件資訊與大綱, 可搜尋 PDF 等方法 (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) 及其 Async 形式, 以及選項欄位與 PdfFormField 等結果型別, PdfDocument 也有這些方法; 外掛為 1.0.x 時這些方法失敗於 UNSUPPORTED; outline 的傳回值帶唯讀屬性 truncated, 大綱超出外掛單次回應的上限而只傳回前面一部分時為 true; 寫入檔案的結果在 warnings (英文提示) 旁另帶 warningCodes, 每則提示對應一個固定代碼 (Pdf.WarningCode), 方便依代碼顯示自己的文字 (外掛為 1.0.x 時為 null); 同步 Node.js / Bun 的 pdf 宣告
* `新增` xlsx 的宣告與補全補充 3-Tally Sheet 1.1.0 的功能 (AutoJs6 6.8.1): 輸入 xlsx. 時提示範本填入 (fill) 與表格轉圖片 (renderImage) 及其 Async 形式, 工作表 (Sheet) 提示 renderImage 與圖表方法 (addChart, charts, updateChart, removeChart), Writer 提示 addChart, 以及選項欄位與 FillOptions, ChartSpec, ChartInfo 等型別, 檔案格式 Format 增加 ods; 外掛為 1.0.x 時這些呼叫失敗於 UNSUPPORTED; SheetFileInfo 的 dateSystem 改為數字 1900 或 1904; 同步 Node.js / Bun 的 xlsx 宣告
* `新增` xlsx 的宣告與補全: XlsxError 的 maxScale 屬性 (表格轉圖片超出單張圖片的上限而失敗於 LIMIT_EXCEEDED 時能容納的最大 scale), fill 的 format 選項 (輸出格式, 優先於輸出路徑的副檔名); Node.js / Bun 的 xlsx 宣告同步, 其 XlsxError 另帶 cause, sheet 與 ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `新增` speech 的宣告與補全: 辨識與 listen 的 timestamps 選項及語音段與 final 事件中附時間的逐字結果 words, wake 的 autoYield 選項 (其他應用程式錄音時讓出麥克風), 喚醒工作階段的 pause 與 resume, 輸入 speech.resident. 時提示 pause, resume 與 paused, speech.resident.set 的 autoYield, 以及 paused / resumed 事件的原因 script 與 app 和錯誤碼 MICROPHONE_BUSY; Node.js / Bun 的 speech 宣告同步, 不含暫停與繼續 (只在 Rhino 中提供) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `修復` 深色主題下除錯時停下的那一行底色過亮導致文字難以辨識的問題
* `修復` 刪除文件末尾的行後, 最後一行的中斷點可能被錯誤新增或移除的問題
* `修復` app.intentToShell 方法宣告中的範例無法開啟 AutoJs6 設定頁面 (套件名稱與類別名稱已失效) 及 app.fileProviderAuthority 屬性的型別使用舊套件名稱的問題
* `修復` 格式化程式碼會把 ??= 與 |= 等運算子拆開 (變成 ?? = 與 | =) 導致程式碼無法執行, 並改動模板字串 (反引號字串) 中各行縮排的問題; 格式化結果會改變程式碼或出現語法錯誤時, 現在保留原程式碼不變並提示原因 (顯示提示需要 AutoJs6 6.8.1)
* `修復` 對 Python, Lua 等檔案格式化程式碼會清除縮排的問題: 格式化程式碼現在只處理 JavaScript, TypeScript, JSON, HTML, XML, SVG 與 CSS 檔案, 其他檔案保持不變並提示不支援格式化 (顯示提示需要 AutoJs6 6.8.1)
* `修復` 對省略了結束標籤的 HTML 格式化程式碼 (例如清單項目只寫 `<li>` 而不寫 `</li>`, HTML 允許這樣寫) 後各行越縮越深的問題: 現在依 HTML 的規則判斷這些元素在哪裡結束並據此縮排, 不會補上結束標籤; 無法判斷時 (例如有對不上的結束標籤) 仍依原來的方式縮排
* `修復` 開啟 .txt 等純文字檔案 (或編輯器不認識的檔案類型) 時有時依 JavaScript 醒目提示並給出 JavaScript 補全 (快速切換檔案時也可能依剛開啟的上一個檔案的語言), 含超長行的檔案也可能沒有改用純文字顯示的問題

# v2.50.0

###### 2026/11/17

* `新增` settings.categories 與 settings.export 的外掛分類宣告 (AutoJs6 6.8.1): 分類清單包含已發現的官方外掛, kind 為 `'plugin'` 並帶 label, available 與 reason, export 接受 `plugin:` 加套件名稱的分類 id, skipped 的原因增加 `'unavailable'`, 含 Settings.PluginCategoryId, Settings.PluginUnavailableReason 型別
* `新增` ai.agent.status 回傳的 AgentLinkStatus 增加選用屬性 reason (AutoJs6 6.8.1), 在 errorCode 為 `'PLUGIN_UNAVAILABLE'` 時說明連線未能建立的原因; 含 AgentUnavailableReason 型別
* `新增` 全域模組 camera / $camera 的宣告 (AutoJs6 6.8.1, 需要 3-Prism Camera 外掛): 模組方法, CameraSession 工作階段, 選項, 影格中繼資料與 CameraError; 影格回呼中的影像只在回呼期間有效, 需要保留時呼叫 clone; isAvailable, capabilities, list 與 requestPermission 同時宣告回呼形式與 UI 執行緒的 Promise 形式; 同步 Node.js / Bun 的 camera 宣告
* `新增` speech 宣告補全 3-Macaw Speech 1.6.0 的新 API (AutoJs6 6.8.1): 引擎預先載入 prepare, prepareAsync 與 release, listen / wake 的 keepLoaded 選項, wake 的 background 選項 (其他麥克風工作階段到來時暫停讓出) 與 paused / resumed 事件, 常駐喚醒 speech.resident (get, set, enable, disable, enabled, on, off), 以及錯誤碼 FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE 與 LEASE_NOT_FOUND
* `新增` 全域性模組 alarms / $alarms 的宣告 (AutoJs6 6.8.1, 需要 3-Chime Alarm 外掛, 僅 Rhino): 鬧鐘的新增, 查詢, 修改與刪除, 帶方法的鬧鐘快照, 選項與重複規則, 按事件名稱區分型別的事件 (on / once 的回呼參數與 currentEvent), 登記指令碼, alarms.ringtones, 不需要外掛的 alarms.system, 以及帶 hint 的 AlarmError
* `新增` alarms 宣告補全 3-Chime Alarm 1.1.0 的計時器 (alarms.timers) 與碼錶 (alarms.stopwatch) (AutoJs6 6.8.1): 輸入 alarms.timers. 或 alarms.stopwatch. 時提示開始, 暫停, 繼續, 加減時間, 重設, 取消與計圈等方法, 以及帶方法的計時器快照, TimerOptions, 時長型別 Duration (毫秒數或 `'25m'` 這樣的字串), StopwatchState 與 Lap, kind 為 `'timer'` 的事件
* `新增` alarms 宣告補全 3-Chime Alarm 1.2.0 的節假日 (alarms.holidays) 與響鈴前決定 (beforeRing) (AutoJs6 6.8.1): 輸入 alarms.holidays. 時提示地區清單, 判斷某天是否為節假日或工作日, 列出一年的節假日與補班日, 資料資訊與更新 (refresh 與傳回 Promise 的 refreshAsync) 等方法, 以及 HolidayRegion, HolidayEntry 與 HolidayInfo; beforeRing 事件物件提示 skip(reason?) 與 ring(overrides?) 方法及 RingOverrides 型別, 登記選項提示 leadSeconds
* `新增` 全域模組 video / $video 與 audio / $audio 的宣告與補全 (AutoJs6 6.8.1, 僅 Rhino): 輸入 video. 或 audio. 時提示 AutoJs6 內建的螢幕錄影與錄音, 需要 3-Slate Studio 外掛的各處理方法及其 Async 形式, 以及選項欄位, 錄製控制代碼, 多軌時間軸, 字幕與 MediaStudioError; 同步 Node.js / Bun 的 video / audio 宣告
* `新增` 全域模組 pdf / $pdf 的宣告與補全 (AutoJs6 6.8.1, 需要 3-Paper PDF 外掛): 輸入 pdf. 時提示文件資訊, 文字擷取, 大綱, 搜尋, 渲染, 影像, 合併, 分割, 抽取, 刪除, 重新排序, 旋轉, 產生, 加密與解密等方法及其 Async 形式, 以及選項欄位, PdfDocument 文件物件, PdfViewSession 檢視器工作階段與 PdfError; 同步 Node.js / Bun 的 pdf 宣告
* `新增` 全域模組 xlsx / $xlsx 的宣告與補全 (AutoJs6 6.8.1, 需要 3-Tally Sheet 外掛): 輸入 xlsx. 時提示資訊, 讀取, 寫入, 附加, 轉換, 合併, 分割, 移除重複, 重新計算, 加密, 解密, 格式偵測, 開啟, 新建, 串流寫入與檢視等方法及其 Async 形式, 以及選項欄位 (含寫入與附加的樣式, 欄寬, 列高, 合併儲存格, 凍結窗格與自動篩選), Workbook 活頁簿, Sheet 工作表, Writer 串流寫入器, SheetViewSession 檢視器工作階段與 XlsxError
* `新增` Node.js / Bun 的 xlsx 宣告 (AutoJs6 6.8.1, 需要 3-Tally Sheet 外掛): 試算表的讀取, 寫入, 轉換, 合併, 分割, 移除重複, 加密與檢視, Workbook 與 Writer 物件; 同步自 Node.js / Bun 執行環境外掛
* `新增` 全域模組 debugging / $debugging 的宣告與補全 (AutoJs6 6.8.1, 僅 Rhino): 輸入 debugging. 時提示 isAttached, waitForAttach, breakpoint 與 on / once / off, on 的事件名稱 (attach, detach, pause, resume) 及其回呼參數 (attach 的 frontend, pause 的 reason 與 threadName); 同步自 AutoJs6-TypeScript-Declarations
* `新增` images.getScreenCaptureOptions 回傳的 ScreenCapturer.Options 增加 isShared (也可讀作 shared 屬性) 與 participants (AutoJs6 6.8.1), 分別表示螢幕捕獲工作階段是否由多個參與者共用以及參與者數量; stopScreenCapture 說明共用的工作階段在最後一個參與者結束後才釋放; 同步 Node.js / Bun 的 getScreenCaptureOptions 宣告 (回傳值增加 shared 與 participants)
* `新增` http 模組的 RequestBuilderOptions 增加 proxy 選項, ClientBuilderOptions 增加 proxy 屬性 (AutoJs6 6.8.1): 頂層 proxy 只對本次請求生效, client.proxy 儲存到目前指令碼的共用客戶端, 設為 null 恢復跟隨系統代理; 含 Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject 與 java.net.Proxy) 與 Http.ProxyObject ({ host, port, type }) 型別
* `優化` 捆綁宣告升級至 @sm003/autojs6-dts 4.88.0
* `優化` 編輯器字型下載中斷時自動重試, 重試及取消後再次下載都從中斷處繼續 (續傳); 一個下載網址失敗時改用下一個網址, 已下載的部分無需重新下載

# v2.49.0

###### 2026/11/02

* `新增` Rhino 指令碼可以補全 imgui 與 $imgui: 配合 AutoJs6 Plugin ImGui 1.18.x, 函式, 視窗會話和返回物件的成員都有補全與說明
* `優化` 捆綁宣告升級至 @sm003/autojs6-dts 4.87.0

# v2.48.0

###### 2026/11/01

* `新增` Node.js 與 Bun 指令碼的補全跟隨 Node.js Runtime 2.1.0 與 Bun Runtime 0.22.0: app, shell, 系統資訊, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events 等模組與 AutoJs6 指令碼一致的成員及其返回物件
* `新增` Python, Lua, Java 和 Kotlin 指令碼可以補全 AutoJs6 語言執行時的 API; Python 懸停顯示 54 個常量的字面值
* `新增` Java 的引數, 欄位和區域性變數按宣告型別 (或 new / 強制轉換的初始值的型別) 補全成員
* `新增` Flow 物件的 await() 與 sync(timeout) 進入 Node.js 與 Bun 的補全
* `新增` plugins.tools.call / callAsync 補全官方外掛的 15 個工具名, 其他工具名仍可使用
* `修復` ocr.detect 與 barcode / qrcode detect 的結果沒有成員補全的問題
* `修復` 部分引數與返回型別和 AutoJs6 指令碼模組不一致的問題 (engines.stopAllAndToast, util.deprecate, Flow 的選擇器條件, 可傳 null 的引數與任務選項)
* `優化` 捆綁宣告升級至 @sm003/autojs6-dts 4.86.0
* `優化` OCR 宣告補全 extras, useCls, PP-OCRv3 的 variant / profile 與 mergeLine 的說明; 靜態索引補全 55 個 compose 元件工廠與 util.versionCodes
* `優化` Node.js 和 Bun 指令碼的 speech.models.list 結果可以補全 updateAvailable 和 latestVersionCode (需要 3-Macaw Speech 1.4.0 或以上)

# v2.47.0

###### 2026/10/29

* `新增` speech 宣告補全 diarize, detectLanguage 與 tag 及其 Async 形式: 語者分離 (誰在何時說話, 可依已註冊的聲紋辨認), 語言辨識與音訊標籤 (AudioSet 的 527 個標籤), 選項可帶 onProgress 進度回呼, 含 Speech.Diarization, Speech.LanguageDetection 與 Speech.Tagging 等結果型別 (AutoJs6 6.8.0 起, 需要 3-Macaw Speech 1.3.0)
* `新增` speech 宣告補全 speech.speaker 語者辨識: enroll, verify, identify 及其 Async 形式, list 與 remove, 以及錯誤碼 SPEAKER_NOT_FOUND 與 AUDIO_TOO_SHORT (AutoJs6 6.8.0 起, 需要 3-Macaw Speech 1.3.0)
* `優化` Speech.Feature 增加 'speaker', 'diarization', 'languageId' 與 'audioTagging'; Speech.Kind 增加 'speaker', 'segment', 'langid' 與 'tagger' 四種模型類別, models.list, setDefault 與 getDefault 可使用這些類別

# v2.46.0

###### 2026/10/29

* `新增` 選擇器宣告補全 normalize 與 prefer: 全域函式, 鏈式方法與物件選擇器的鍵, 含 Selector.NormalizeOptions 與 Selector.PreferKey 型別 (AutoJs6 6.8.0 起)
* `新增` auto 宣告補全 clearFlags 方法, setFlags 的 ! 前綴與 noFastPath / noRefreshOnHit 旗標; explain 可傳入羅盤與結果型別, 結果含 target / trail / result 等欄位; stats 補全 fastPath 與 queries.refinds (AutoJs6 6.8.0 起)
* `優化` pickup / detect 的結果型別 Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams 改由 AutoJs6 的節點方法登錄表產生, 包含全部 206 個可呼叫的方法名稱及帶參數的多載, 並補全 ## / $$ / .. 與陣列形式的結果型別

# v2.45.0

###### 2026/10/24

* `新增` sqlite 宣告補全 onDowngrade 回呼: 開啟資料庫時請求的 version 低於現有版本時呼叫 (AutoJs6 6.8.0 起), 未實作時降級不執行任何操作, 保留資料表與資料

# v2.44.0

###### 2026/10/23

* `新增` memory 宣告補全橋接工作階段: Snapshot.bridgeSessions 提供 Node.js, Bun, QuickJS, Lua 與 Python 各外掛引擎已結束但未回收的橋接工作階段數, RetainedRuntime.engine 區分 rhino 與 node, 含 Memory.BridgeSessions 與 Memory.RetainedEngine 型別
* `優化` speech 宣告補全 punctuation 選項: 模型自帶標點 (SenseVoice) 時保留, 串流模型的結果由已安裝的標點模型補上標點 (3-Macaw Speech 1.2.0 起, 中文與英文), false 去掉所有標點

# v2.43.0

###### 2026/10/22

* `新增` settings.export 與 settings.categories 宣告: 將 AutoJs6 設定依分類匯出為設定封存檔 (不含憑證) 並列出分類與項目數, 含 Settings.CategoryId, Settings.ExportResult 與 Settings.Category 型別

# v2.42.0

###### 2026/10/22

* `新增` Node.js/Bun/Worker 的 ai.agent 宣告與補全, 包含任務控制, 事件, 註冊指令碼通道和非同步傳回值

# v2.41.1

###### 2026/10/22

* `優化` speech 宣告說明 WAV 以外的音訊檔案: 外掛宣告 audioDecode 功能時 (3-Macaw Speech 1.2.0 起) recognize, recognizeAsync 與 detectVoice 接受 MP3, AAC, Ogg, FLAC 等裝置能解碼的格式與影片檔案的音軌; Speech.Feature 增加 'audioDecode'

# v2.41.0

###### 2026/10/22

* `新增` Node.js, Bun 與 Worker 的 AI 文字生成, 串流結果, 模型目錄及持續工作階段, 支援取消與 3-Stone AI 對打包應用程式的個別授權

# v2.40.0

###### 2026/10/21

* `新增` Node.js, Bun 與 Worker 的 Flow within/scope 範圍繼承, 羅盤導覽和結果投影, 以及 press/swipe/gesture/gestures 手勢多載

# v2.39.0

###### 2026/10/21

* `新增` memory 模組的型別宣告, 用於讀取 AutoJs6 處理程序的記憶體診斷資料: 記憶體快照, 強制回收, 已結束未回收的指令碼執行時, hprof 堆積傾印與 LeakCanary 監視 (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 Flow 進階點擊, 捲動, 輸入, 清單擷取與真實事件等待, 支援監聽就緒, 快照驗證和取消 (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 flow 非同步鏈與條件/穩定性等待, 支援分支取消, 單一步驟重試及宿主介面快照

# v2.36.0

###### 2026/10/21

* `修復` Bun 能力名稱型別遺漏 tts.control, speech.control 和 epub.control 的問題
* `優化` 程式碼提示: 郵件帳戶連線, 郵件操作, 附件與信箱監聽, 支援取消及 Worker 結束清理

# v2.35.0

###### 2026/10/21

* `修復` 切換 Node.js/Bun/Rhino 執行環境指令時, 語意補全可能退回基本提示的問題
* `優化` 程式碼補全 - Node.js/Bun/Worker: EPUB 書籍讀取, 資源匯出, 搜尋及含事件的閱讀器工作階段

# v2.34.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 speech 語音辨識與模型管理介面, 支援 WAV/PCM, 聽寫與喚醒工作階段, 模型安裝/匯入, 語音合成及取消清理

# v2.33.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的文字轉語音介面, 支援引擎與音色查詢, 朗讀, 靜音工作, 音訊檔案合成和工作事件

# v2.32.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java 回呼代理, 子類別產生和 JAR/DEX 載入, 支援 Promise 回傳值, 父類別呼叫及執行結束清理

# v2.31.1

###### 2026/10/20

* `修復` speech 辨識結果的型別缺少 language 屬性, 工作階段結束原因缺少 overflow, detectVoice 結果誤列 modelId 與 warnings
* `優化` speech 與 speech.models 宣告為各方法, 選項, 事件和結果補充說明, 預設值與取值範圍, 錯誤碼與功能名稱提供字面值補全

# v2.31.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java/Android 物件互操作, 支援公開建構函式和成員, 陣列, 精確 long 值, 明確多載及應用程式 Context 控制代碼

# v2.30.1

###### 2026/10/19

* `修復` 全域相容函式 Tap, Swipe, KeyCode 等的型別註解未說明 setDefaultOptions({ adb: true }) 後改經 Shizuku 執行

# v2.30.0

###### 2026/10/19

* `新增` Node.js/Bun 的 Android 物件輔助介面及 Worker 封裝, 支援 Paint, ColorStateList, 主題色和 FileProvider URI
* `新增` Node.js/Bun 的持久日曆與 IntentTask API, 支援每日, 每週, 每月, 每年, 單次, 倒數計時和廣播工作

# v2.29.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的裝置控制及對話方塊 API, 支援亮度, 音量和獨立視窗清理

# v2.28.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的宿主事件及通知 API, 支援獨立訂閱與通知清理

# v2.27.0

###### 2026/10/19

* `新增` Bun, Node.js 及 Worker 的宿主 Shell API, 支援串流輸入輸出, Shizuku 授權與程序清理

# v2.26.1

###### 2026/10/19

* `修復` shell/shizuku 程序介面的型別宣告與補全遺漏, 包含事件參數及管道 Shell 建構式

# v2.26.0

###### 2026/10/19

* `新增` Bun 與 Node.js Worker 的感測器取樣及訂閱 API, 支援取消和監聽器自動釋放

# v2.25.0

###### 2026/10/19

* `新增` Node.js Worker 與 Bun 的 database/sqlite API, 支援參數化查詢, 交易和資料庫持久化

# v2.24.0

###### 2026/10/19

* `新增` Bun 檔案與持久化儲存 API, 支援獨立授權的宿主檔案讀寫及 Node.js 儲存互通

# v2.23.0

###### 2026/10/19

* `新增` Bun 無障礙, 應用程式操作與剪貼簿 API 對齊 Node.js 對應介面, 支援獨立授權和打包應用程式

# v2.22.0

###### 2026/10/18

* `新增` Node.js/Bun 的 WebView 螢幕共享適配, 前景服務背景錄音及原生背景攝影機錄影, 包括 Node Worker 封裝

# v2.21.0

###### 2026/10/18

* `新增` WebView getUserMedia/MediaRecorder 串流音訊與影片, 支援等待網頁 Promise, 明確申請 Android 媒體權限及 Worker 生命週期管理

# v2.20.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 影片拍攝與前景 AAC/M4A 錄音, 支援媒體參數, 可設定選擇等待時限及暫存檔案清理

# v2.19.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 完整照片拍攝, 儲存和目錄選擇, 文件位元組讀取, blob/data 分塊下載及所選位置輸出

# v2.18.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView HTTP(S) 下載, 系統檔案選擇及非同步 WebViewClient/WebChromeClient 回呼, 支援原生導覽和資源規則

# v2.17.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 頁面載入與 JavaScript 回傳值, Drawer 側欄, Toolbar 導覽與選單, ViewPager 頁面及非同步原生事件

# v2.16.0

###### 2026/10/18

* `新增` Node.js/Bun 支援常用 XML 表單與版面配置元件及原生 View 非同步屬性代理, 包含循序賦值, 錯誤復原與 Worker 呼叫

# v2.15.0

###### 2026/10/18

* `新增` Node.js/Bun 支援執行所屬 View 控制代碼, 非同步 AndroidView 工廠與 XML Compose 容器掛載, 同步支援 Worker 清理及打包應用程式

# v2.14.0

###### 2026/10/18

* `新增` Node.js/Bun UI 與 Compose 支援原生版面配置, 資料元件, 響應式狀態及視窗事件, 提供獨立授權與視窗自動清理

# v2.13.0

###### 2026/10/17

* `新增` Node.js/Bun images 支援進階濾鏡, 色彩空間轉換, 多點尋色, 圓形偵測, 相似度指標及 URL 載入
* `新增` Node.js/Bun images 支援 SIFT/ORB 特徵擷取與比對, 回傳場景座標和 ObjectFrame 幾何資訊, 並管理執行內的 Mat/特徵控制代碼
* `新增` Node.js/Bun images 支援 PNG 量化和壓縮, 提供品質/記憶體度量, 二進位結果及檔案描述元輸出

# v2.12.0

###### 2026/10/17

* `新增` Node.js 主執行緒與 Worker 支援 H.264 MP4 螢幕錄影, 麥克風/播放/混合 AAC 音訊, 錄製期間並行截圖及 Worker 未儲存錄影清理 (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `新增` Bun screenRecorder 支援 H.264 MP4 螢幕錄製, 可選麥克風/應用程式播放/混合 AAC 音軌及錄製期間擷取畫面, 包含獨立音訊授權和取消清理 (API / TypeScript / Ace)
* `修復` 可選屬性補全彈出視窗只顯示宣告修飾詞而缺少型別的問題

# v2.10.0

###### 2026/10/17

* `新增` Node.js Worker 支援 pinyin, pinyin4j, 主控台視窗和座標換算, 共用父執行狀態並保留原生輸出串流 (API / TypeScript / Ace)
* `新增` Bun screenRecorder 支援無聲 H.264 MP4 螢幕錄製檔案, 獨立授權, 固定輸出尺寸, 明確完成及取消清理 (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `新增` Node.js Worker 支援透過父執行環境呼叫 OpenCC 與影像模組, 包含 CJS, ESM, 巢狀 Worker 和影像二進位傳輸 (API / TypeScript / Ace)
* `新增` Bun 支援獨立授權的螢幕擷取, Android 錄製權限申請, 逾時/取消清理和重新申請 (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `新增` Node.js 和 Bun 的 OpenCC 與影像型別宣告及補全, 提供準確的非同步回傳型別並區分各執行環境 API

# v2.7.0

###### 2026/10/17

* `新增` Rhino speech 與 speech.models 宣告及補全, 涵蓋工作階段, 事件, 模型管理與具型別結果, 與 Node.js/Bun 保持隔離

# v2.6.0

###### 2026/10/17

* `新增` 依執行階段隔離 Node.js 和 Bun 智慧提示, 避免混入 Rhino 全域與 JSOX 原型擴充
* `修復` 長補全簽章在螢幕內自動換行, 無需橫向拖曳即可查看 Promise 回傳型別, 保持程式碼與候選清單可見

# v2.5.0

###### 2026/10/16

* `新增` plugins.tools 目錄輸出的補全與提示: ToolOutput.kind, 呼叫選項 outputs 的目錄路徑, 以及呼叫結果 outputs 項目中的 kind, files, conflicts 與 conflictCount

# v2.4.0

###### 2026/10/16

* `新增` files.batchRename (Batch Rename 外掛 1.1.0) 新成員的智慧提示, 包括 preview / presets / importPresets 及其 Async 形態, deleteHistory / clearHistory, 拼音, 相片中繼資料與命名預設選項

# v2.3.0

###### 2026/10/16

* `新增` plugins.tools 的智慧提示, 用於呼叫 AutoJs6 外掛自我描述的工具, 包括 list / providers / call / callAsync, 呼叫選項, 工具資訊與結果物件

# v2.2.0

###### 2026/10/15

* `新增` files.batchRename (Batch Rename 外掛) 的智慧提示, 包括 plan / apply / undo / history 及其 Async 形態, 選項, 方案與結果物件

# v2.1.0

###### 2026/10/15

* `新增` gallery 模組 (3-Maple Image 外掛) 的智慧提示, 包括 pick / view / edit / convert 及其 Async 形態, 選項, 結果物件與檢視器工作階段

# v2.0.4

###### 2026/10/15

* `修復` 首次開啟補全清單時, 文件提示遮擋候選項目的問題

# v2.0.3

###### 2026/10/15

* `新增` 透過 jsox 明確啟用 Array, Number 與 Math 擴充後的智慧提示
* `修復` 指令碼 API, 巢狀成員與別名的提示遺漏, 以及預設宣告群組下常用回傳物件型別不完整的問題

# v2.0.2

###### 2026/10/14

* `修復` 輸入法尚未就緒等情況下點按編輯器沒有彈出鍵盤後, 再次點按也不再彈出鍵盤的問題

# v2.0.1

###### 2026/10/14

* `修復` 在較慢的裝置上快速修改 Java, Lua 或 Python 檔案後, 診斷有時仍停留在修改前的內容, 直到下一次修改才更新的問題

# v2.0.0

###### 2026/10/14

* `提示` 新增的編輯器選項在 AutoJs6 程式碼編輯器設定中開關, 沒有這些設定的舊版 AutoJs6 會使用預設值
* `新增` TSX 檔案使用獨立的語法醒目提示, JSX 標籤與屬性可正確著色
* `新增` 向量邊欄圖示, 目前縮排參考線醒目提示及選取範圍內空白字元顯示 (預設開啟)
* `新增` 編輯器捲軸, 用於標示錯誤與警告位置, 停止捲動後自動隱藏 (預設開啟)
* `新增` 同名符號醒目提示, 用於標示游標所在符號的其他出現位置並區分讀取與寫入 (預設開啟)
* `新增` 拖曳放大鏡, 用於拖曳游標或選取範圍控點時放大手指下的文字 (預設關閉)
* `新增` 補全內嵌預覽, 用於在游標後以灰色顯示第一個候選的剩餘部分, 按 TAB 接受 (預設關閉)
* `修復` 在 AutoJs6 中編輯 Lua 檔案時補全, 診斷等語意功能無法使用的問題
* `修復` 在 AutoJs6 中編輯 Java 檔案時診斷只回報編譯器故障的問題
* `修復` 深色主題下選取文字與同詞醒目提示疊加的底色過亮導致文字難以辨識的問題
* `修復` 雙指縮放會清除已選取的文字, 縮放後立即點兩下無法選取字詞的問題
* `優化` 稍慢的點按也能移動游標, 拖曳後停住再放開手指不再慣性捲動
* `優化` 點兩下選取字詞後游標落在離手指較近的一端
* `優化` 點在游標上或長按空白處時顯示貼上/全選工具列
* `優化` 點按行號欄不再把游標移到該行行首, 有診斷的行也能在圖示旁設定中斷點
* `優化` 外接滑鼠與觸控筆的滑鼠模式可在編輯器中點按定位, 點兩下選取字詞與拖曳選取
* `優化` 補全彈出視窗, 說明框, 參數提示與懸停文件不再遮住游標所在行
* `優化` 參數提示與懸停文件的字型大小隨編輯器字型大小縮放
* `優化` 補全彈出視窗在語言服務回應較慢時顯示載入狀態, 手動觸發補全且沒有候選時顯示 "沒有建議"
* `優化` Gboard 等輸入法連同句點一起送出字詞時也能彈出成員補全
* `優化` Python 與 Lua 補全候選依語言服務提供的順序排列
* `優化` 支援 Gboard 文字編輯面板與空白鍵滑動移動游標
* `優化` 超長行截斷處的按鈕可用手指點按以切換自動換行, 超長行輕量模式下超過 4096 字元的行也改用該按鈕截斷
* `相依性` 內建 Ace 編輯器由 `1.4.12` 升級至 `1.44.0`

# v1.32.0

###### 2026/10/13

* `新增` 編輯器支援 "編輯 > 摺疊 > 全部展開/全部摺疊", 對整份文件的程式碼區塊生效, 支援巢狀摺疊和唯讀文件, 保持文字, 選取範圍及復原記錄不變

# v1.31.0

###### 2026/10/12

* `優化` 型別宣告與補全: device.getAndroidId 支援 useSystemId 布林參數, 在 Android 8.0+ 上透過 Shizuku/Root 取得執行應用所屬 Android 使用者的系統值, 權限或讀取失敗時擲出例外, 舊系統忽略此參數

# v1.30.0

###### 2026/10/08

* `優化` compose.memo 的 TypeScript 宣告, 自動完成及參數檢查

# v1.29.0

###### 2026/10/08

* `優化` 3-Block Compose V2 元件的 TypeScript / TSX 屬性, 插槽和事件宣告

# v1.28.0

###### 2026/10/07

* `提示` 需要配套 AutoJs6 6.8.0 / 5321 主程式及支援對話方塊的 3-Block Compose 版本; TSX 另需 TypeScript Engine 0.6.6. 非 UI 指令碼須預先取得懸浮視窗權限, 此呼叫不會自動申請
* `新增` autojs6-dts 4.34.0: compose.dialog 建立獨立對話方塊或底部彈層工作階段, 提供 cancelable/佈景主題選項, TSX 根節點和 AndroidView 內容的型別補全

# v1.27.0

###### 2026/10/07

* `優化` 靜態索引與內建簽章支援重載方法: 從捆綁宣告收錄 146 個重載 (如 app.startActivity), lib.autojs6.d.ts 同步輸出全部重載宣告, 內建 ECMAScript 簽章增加 splice / replace / JSON.stringify / Array.from / Math.max 等
* `優化` Python / Lua 參數提示保留伺服器回傳的全部簽章並支援切換; 智慧提示在非同步參數提示未回傳時不再誤彈補全
* `優化` 懸停文件框支援觸控捲動與選取文字

# v1.26.0

###### 2026/10/07

* `提示` 互操作需要相符的 AutoJs6 6.8.0 / 5320 宿主與支援 AndroidView 擴充的 3-Block Compose 建置; TSX 另需 TypeScript Engine 0.6.5. 基礎 V1 轉譯最低宿主仍為 5316
* `新增` 宿主 "智慧提示" 設定生效: 自動補全觸發方式, 補全最少觸發字元數, 補全觸發延遲, 參數提示觸發方式與方向鍵切換重載開關, 修改後即時套用; 即時補全改由插件依設定排程 (需要 AutoJs6 6.8.0 宿主)
* `新增` autojs6-dts 4.33.0: XML `<compose>` 容器與 compose.attach 可在 UI 頁面或舊浮動視窗內嵌入獨立 Compose 工作階段; compose.AndroidView 可承載現有 Android View 或同步工廠傳回的 View
* `優化` 重載切換支援硬體鍵盤 Alt+Up / Alt+Down (未顯示多重載參數提示時保持 Ace 預設的移動行), 宿主多功能鍵盤上下鍵 (可在設定中關閉) 及提示視窗右上角的上下按鈕
* `優化` 參數提示在編輯區點按後恢復顯示 (捲動後不恢復), ESC 同時隱藏參數提示與符號文件

# v1.25.0

###### 2026/10/07

* `新增` AutoJs6 declarations 4.32.0: colors 的 OKLab/OKLCH 轉換, 對比度調整, 和諧色, 色階, 衍生配色, 夜間對應色, 色覺缺陷模擬, 圖片主要顏色擷取與 oklab 偵測演算法補全, 以及 colors.theme 主題色控制 (需要 AutoJs6 6.8.0)
* `新增` AutoJs6 declarations 4.32.0: terminal / $terminal 的工作階段, 開啟與執行選項, 環境, 外掛狀態和錯誤型別補全 (需要 3-Shell Terminal 外掛)

# v1.24.0

###### 2026/10/07

* `新增` 智慧提示統一觸發: 宿主多功能鍵盤 TAB 鍵長按與硬體鍵盤 Ctrl+Space / Alt+Space 依游標上下文顯示程式碼補全, 參數提示或符號文件, 參數提示已顯示時切換重載方法; Ctrl+Shift+Space 顯示或切換參數提示, Ctrl+Q 顯示符號文件 (需要支援編輯器契約 6 的 AutoJs6 6.8.0 宿主, 舊宿主下 TAB 長按保持原有行為)
* `優化` 參數提示支援重載方法: 顯示重載序號並可點按切換, 同一呼叫內保持手動選擇, 實參超出形參時高亮 rest 參數, 優先顯示目前參數的文件

# v1.23.0

###### 2026/10/05

* `提示` TSX 需要相符的 AutoJs6 6.8.0 / 5319 本機宿主與內建 Compose 宣告的配套 TypeScript Engine 建置; 單獨安裝轉譯器不會增加 TSX 支援
* `新增` autojs6-dts 4.31.0: TSX 支援 `<compose.Column>`, `<compose:Text>`, 節點工廠參照, Fragment, 插槽及響應式回呼; 同一棵樹不能混用 Compose 與舊 XML 節點
* `優化` 外掛程式中心圖示採用統一工作台調整後的尺寸, 位置, 明暗圖稿與圓形底色, 保留可重建原稿和參數
* `優化` Android 系統應用程式資訊圖示與圖示工作台共用圖稿及明暗底色, 保留外掛程式中心透明圖稿與現有啟動器選項

# v1.22.0

###### 2026/10/03

* `新增` AutoJs6 declarations 4.30.0: 3-Block Compose 的節點, 狀態, Modifier, 主題, 工作階段與浮動視窗補全, 包含元件事件參數和型別化錯誤 (需要配套本機宿主及 3-Block Compose 外掛)

# v1.21.0

###### 2026/10/02

* `優化` AutoJs6 declarations 4.29.0: 選擇器新增 minDepth / maxDepth / minIndexInParent / maxIndexInParent (含邊界, 需要主程式 6.8.0+), 並補充缺失的 childCount / minChildCount / maxChildCount 宣告

# v1.20.0

###### 2026/10/02

* `優化` AutoJs6 declarations 4.28.0: Installer 來源/套件名稱前綴設定檔, 明確指定的選項優先與三個可空重設欄位, sourceDeleteRequested 及批次共用來源保留, 需要主程式 5312+ 及外掛對應能力

# v1.19.0

###### 2026/10/02

* `優化` AutoJs6 declarations 4.27.0: Installer 進階安裝選項, 擁有權與 DexOpt 觀察結果, optimizing 階段, V3 能力協商及本機簽章/封鎖清單界限

# v1.18.1

###### 2026/10/02

* `優化` AutoJs6 declarations 4.26.1: 明確安裝器持久預設界限: Dhizuku API 26-33, Root/system 身分與 user 0, 自動授權篩選, 本機設定回執和未確認寫入

# v1.18.0

###### 2026/10/02

* `優化` AutoJs6 declarations 4.26.0: installer P8: Dhizuku 授權, notification 安裝, preferred/persistent 預設模式及外掛能力限制

# v1.17.0

###### 2026/10/01

* `優化` AutoJs6 declarations 4.25.0: installer / $installer 指令碼介面, 同步與非同步安裝, 工作階段事件, 來源檢查, 解除安裝與授權方式, 包含預設互動和取消語義

# v1.16.1

###### 2026/09/29

* `優化` AutoJs6 宣告 4.24.1: 3-Stove Agent 按需連線與外掛中心統一啟用的 JSDoc, 同步等待首次連線的工作執行緒要求, status 唯讀和任務不重播, 無型別簽章變更

# v1.16.0

###### 2026/09/29

* `優化` AutoJs6 型別宣告 4.24.0: AgentRunOptions 的 plan 選項 (計畫模式), AgentInputEvent 的 plan 類型與 steps 欄位, AgentRun.respond 接受 1 到 8 條字串組成的陣列以回應計畫審閱

# v1.15.0

###### 2026/09/26

* `優化` AutoJs6 型別宣告 4.23.0: 本機或外部 MCP 伺服器的所選工具, 按伺服器設定風險等級, mcp 工具群組預設關閉

# v1.14.0

###### 2026/09/26

* `優化` 隨附 AutoJs6 宣告 4.22.0, 補充預設關閉的 Agent script_dynamic 工具組及每份原始碼個別確認的編輯器提示

# v1.13.1

###### 2026/09/25

* `修復` 64 位裝置安裝 32 位 APK 時 Lua 語言服務誤報原生檔案大小不符的問題
* `優化` 內建 AutoJs6 宣告 4.21.1, 在編輯器提示中說明 Agent 預設, 工具權限, 預算和記憶範圍

# v1.13.0

###### 2026/09/24

* `優化` AutoJs6 宣告 4.21.0 與 ai.agent 任務 API 補全, 包括 AgentRun 成員, 事件型別及任務選項

# v1.12.1

###### 2026/09/23

* `優化` 內建 AutoJs6 宣告更新至 4.20.0, 同步 ai.agent.result/context 與執行上下文型別的編輯器補全

# v1.12.0

###### 2026/09/21

* `優化` 內建 AutoJs6 宣告更新至 `4.19.0`: 新增 Readium EPUB Reader 外掛的 `epub` / `$epub` 全域物件與 `Internal.Epub` 命名空間 (開啟書籍與便捷層的同步及 `Async` 形態, `Book` 的中繼資料, 目錄, 閱讀順序, 正文擷取, 封面與資源匯出及搜尋成員, `ReaderSession` 事件與控制方法, 閱讀偏好, 位置物件, 結果文件與錯誤代碼), 編輯器補全與型別檢查隨之涵蓋 EPUB API
* `優化` 編輯器補全索引 `autojs6_indices.js` 與聚合宣告 `lib.autojs6.d.ts` 由宿主 `tools/ace-completion` 按內建宣告 `4.19.0` 再生成, 新增 `epub` 模組的補全與簽名提示; 四個驗證指令碼與補全器測試全部通過
* `優化` 內建 AutoJs6 宣告 `4.19.0` 補充 Readium EPUB Reader 外掛 1.1.0 的螢光標示與筆記 (EPUB 契約版本 2): `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` 與 `ReaderSession` 的 `highlight` 事件 (`HighlightEvent`); 補全索引 `autojs6_indices.js` 與聚合宣告 `lib.autojs6.d.ts` 由宿主 `tools/ace-completion` 再生成, 四個驗證指令碼與補全器測試全部通過

# v1.11.0

###### 2026/09/20

* `優化` 內建 AutoJs6 宣告更新至 `4.18.0`: 新增 Angus Mail 外掛的 `mail` / `$mail` 全域物件與 `Internal.Mail` 命名空間 (用戶端與轉發方法的同步及 `Async` 形態, 監聽事件, 郵件 / 附件 / 地址物件, 帳戶選項與服務商預設, 搜尋條件, 結果文件與錯誤代碼), 編輯器補全與型別檢查隨之涵蓋郵件 API
* `優化` 編輯器補全索引 `autojs6_indices.js` 與聚合宣告 `lib.autojs6.d.ts` 由宿主 `tools/ace-completion` 按內建宣告 `4.18.0` 再生成: 新增 `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager` 與 `workManager` 模組的補全與簽名提示, 宣告索引 `index.d.ts` 與 `BUNDLED_DECLARATIONS.md` 恢復為匯入指令碼生成的形態; 四個驗證指令碼與補全器測試全部通過

# v1.10.0

###### 2026/09/19

* `修復` AGP 9.1 建置時的 SDK XML v4 解析警告及 JVM 單元測試組裝工作誤觸發 APK 原生程式庫對齊檢查的問題 (共用建置外掛 1.8.3)
* `優化` 內建 AutoJs6 宣告更新至 `4.17.0`: Level / LogConfigurator / LogManager 代理改為指向內建的 `org.autojs.autojs.core.console.log` 類別, 第三方程式庫宣告不再包含宿主已移除的程式庫 (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava)

# v1.9.0

###### 2026/09/16

* `新增` 座標點擊 API 與 Flow 工作堆疊宣告, 同步 LSP 補全與索引

# v1.8.0

###### 2026/09/16

* `新增` Flow 可選步驟, 有界迴圈與穩定快照的型別宣告和 LSP 補全

# v1.7.2

###### 2026/09/16

* `優化` 繼 compileSdk 之後將 targetSdk 提升到 37 (Android 17), 外掛程式行為不受新目標版本影響

# v1.7.1

###### 2026/09/15

* `優化` 將 compileSdk 提升到 37 (Android 17), targetSdk 保持 36, 待依賴目標版本的行為驗證後再提升

# v1.7.0

###### 2026/09/15

* `優化` 同步 AutoJs6 4.16.0 宣告中的 images.matchFeatures 圖片參數與 RANSAC 選項, ObjectFrame 幾何屬性與比對統計, 以及 ImageFeatures 的 count 與 method, 更新資源與相依性宣告並重新產生 LSP 分組

# v1.6.0

###### 2026/09/14

* `優化` 同步 AutoJs6 4.15.0 宣告中的 images.matchTemplate scales 選項, 範本比對項幾何屬性及 MatchingResult 輔助方法, 更新資源與相依性宣告並重新產生 LSP 分組

# v1.5.0

###### 2026/09/14

* `優化` 同步 AutoJs6 4.14.0 宣告中的 images.countPointsByColor, images.getMeanColor, images.readPixels 及 colors.distance / invert / blend / contrast 系列方法, 更新資源與相依性宣告並重新產生 LSP 分組

# v1.4.0

###### 2026/09/14

* `優化` 同步 AutoJs6 4.13.0 宣告中的 LaunchConfig.requiresSharedStorage, 更新資源與相依性宣告並重新產生 LSP 分組

# v1.3.0

###### 2026/09/13

* `新增` `pangu` 文字間距宣告與補全, 涵蓋 `spaceText`, `hasProperSpacing` 與具型別的模組匯入; 同步 AutoJs6 宣告 4.12.0 並重新產生 LSP 分組

# v1.2.0

###### 2026/09/13

* `修復` 修復 Lua 工作區路徑, TypeScript 相依快照和語言伺服器測試終止操作的 Android 7 相容性
* `修復` 在通知訂閱者之前清理失敗的字型下載及暫存檔案租約
* `優化` 校驗發行簽章設定, 預期 APK 集合與可重現文件
* `優化` 可選擇裝置 ABI 對應的 APK 或 universal APK. Lua 語意分析支援 arm64-v8a, armeabi-v7a 和 x86_64; x86 保留編輯器和靜態補全.

# v1.1.28

###### 2026/09/13

* `修復` `runtime.requestPermissions` 通用權限名稱的型別宣告與陣列範例, 支援 `access_local_network`; 同步 AutoJs6 宣告 4.11.1 並重新產生 LSP 分組

# v1.1.27

###### 2026/09/13

* `優化` `device.pageSize` 唯讀數值宣告與補全, 同步 AutoJs6 宣告 4.11.0 並重新產生 LSP 分組

# v1.1.26

###### 2026/09/12

* `優化` OCR 宣告與補全支援引擎自動選擇, 實際模式讀取, tap 重設及單次呼叫模式選項; 同步 AutoJs6 4.10.0 宣告並重新產生 LSP 分組

# v1.1.25

###### 2026/09/11

* `優化` 建置階段校驗 64 位原生函式庫的 16 KB 頁面大小對齊, 檢查 manifest 契約並輸出 JSON 報告

# v1.1.24

###### 2026/09/10

* `優化` MediaInfo 查詢宣告與補全涵蓋 streamNumber, countGet, infoKind 和查詢能力

# v1.1.23

###### 2026/09/08

* `新增` 內建 AutoJs6 `4.8.1` 控制台宣告更新: 恢復 `console.rawInput` / `console.input`, 新增 `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` 方法及對應的 `console.build` 選項, JSX 新增 `<console>` / `<globalconsole>` 元素及屬性宣告; 主應用宣告由 AutoJs6 6.8.0 (5279) 重新產生

# v1.1.22

###### 2026/09/07

* `新增` 內建 AutoJs6 `4.8.0` 無障礙自動化宣告及重新產生的 LSP 分組: `Flow` 鏈式物件與 `flow` 命名空間, 工具集 (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle` 等), 事件驅動等待, `auto.explain` / `auto.dump` / `auto.stats`, 字串選擇器 `select(syntax)` 與 `findIterator`, 主應用宣告由 AutoJs6 6.8.0 (5278) 重新產生

# v1.1.21

###### 2026/09/01

* `新增` 內建 AutoJs6 `4.7.0` Pinyin 宣告及重新產生的 LSP 分組: `customDictionary` 支援僅目前呼叫生效的自訂讀音覆寫, `compare` 回傳數值排序結果, `compact` 回傳候選矩陣笛卡兒積, 並同步共用外掛 API 型別

# v1.1.20

###### 2026/09/01

* `優化` 同步內建主應用宣告及產生的 LSP 分組中的 Previewer 命名

# v1.1.19

###### 2026/09/01

* `修復` Ace WebView 在主機端主題與首份文件生效前可能短暫顯示純白背景, 尤其會在深色編輯器主題下產生明顯閃爍; 首次畫面現在由主題已套用, 文件已提交與穩定繪製訊號共同放行, 不依賴固定延遲
* `優化` 將約 1.3 MiB 的完整 AutoJs6 自動完成索引移出首次畫面的同步路徑, 在第一個可見程式碼畫面後的閒置時段載入並無縫取代基礎索引; 五個 Android 9-15 環境均恢復 400 個全域項目與 80 個模組
* `優化` 統一 README 版式與 Gradle 平台版本管理方式
* `優化` 精簡外掛描述並規範多語言資源中的標點符號

# v1.1.18

###### 2026/08/31

* `新增` 內建 AutoJs6 `4.6.0` 資源安全的 PNG 量化宣告及重新產生的主應用程式 LSP 分組: 可設定的 `maxPixels` 與 `maxMemoryBytes` 預算超限時回傳帶詳細資料的型別化錯誤, 結果公開 `peakWorkingMemoryBytes`, 取消 API 涵蓋明確要求與指令碼結束
* `新增` Python, Lua, Java 與 Kotlin 離線 P1 語言支援: 依副檔名路由 Ace mode, 提供語法醒目提示, 本語言關鍵字, snippets 與文件單字補全; Lua 額外啟用 worker 語法診斷, 四種語言都與 AutoJs6/TypeScript 候選嚴格隔離
* `新增` Python, Lua, Java 與 Kotlin 離線 P2 補全: 依需求載入固定版本的標準函式庫索引, 並擷取目前文件的 import, 函式, 類別, 方法, 參數和變數; 嚴格維持跨語言隔離及現有 JavaScript/TypeScript 行為
* `新增` 新增可插拔八能力語意 Provider, 通用 JSON-RPC/LSP 核心及 WebWorker/裝置內 stdio 雙傳輸; TypeScript 已零回歸遷移, provider 故障時自動降級至 P2, 四門新語言語意開關預設關閉
* `新增` 透過固定版本的 Pyright 1.1.413 Worker 和 271 個 typeshed 檔案內建完全離線的 Python 3.12 語意: 型別補全, hover, signature help, 診斷和定義跳轉現預設開啟, 不相容的舊 WebView 與執行失敗會靜默降級至 P2
* `新增` 透過固定版本的 LuaLS 3.18.2 裝置內伴生程序內建完全離線的 Lua 語意: 補全, hover, signature help, 診斷和定義跳轉在 arm64-v8a, armeabi-v7a 與 x86_64 預設開啟; 原生資產缺少或損壞, 不支援的 ABI 與程序崩潰會靜默降級至 P2, 並以有限退避恢復
* `新增` 透過固定版本的 ECJ 3.26.0 與裁剪的 Android API 36 stubs 內建完全離線的 Java 單檔診斷: 語法錯誤與未解析符號現預設獲得精確範圍標註; JDT Code Assist 依賴 ART 上不可用的 Eclipse Workspace/OSGi 執行環境, 因此補全繼續使用 P2
* `新增` Kotlin P2+ 離線補全: 擴充 Kotlin 2.2.21 執行個體 API, 依目前檔案提供保守型別提示, 支援 safe-call 並重用 Java/Android 索引; 裝置內 compiler 因體積, ART 執行, 記憶體與最低 SDK 驗證未通過, 因此不內建 Kotlin compiler 或語意執行環境
* `新增` 在 AutoJs6 程式碼編輯器設定中顯示同一份 9-mode 語言支援矩陣, 並為 TypeScript/JavaScript, Python, Lua 與 Java 提供逐語言語意開關; Kotlin 以 P2+ 無法使用狀態保持可見, 檔案類型自訂明確作為允許清單而非語言重新分類

# v1.1.17

###### 2026/08/31

* `新增` 內建 AutoJs6 `4.5.0` 色彩正確的 PNG 量化宣告及重新產生的主應用程式 LSP 分組: `images.quantizeToFile` 直接寫入檔案並回傳大小與品質指標, `preserveAlpha` 控制透明或不透明輸出

# v1.1.16

###### 2026/08/30

* `新增` 內建 AutoJs6 `4.4.0` PNG 量化結果宣告及重新產生的主應用程式 LSP 分組: `images.quantize` 回傳編碼位元組, 大小, 實際品質與量化誤差; 明確品質下限無法滿足時公開型別化 `QualityTooLowException`

# v1.1.15

###### 2026/08/30

* `新增` 內建 AutoJs6 `4.3.0` PNG 量化選項宣告及重新產生的主應用程式/資源 LSP 分組: `Images.PngQuantizationOptions` 涵蓋調色盤大小, 速度, 品質範圍, 抖動與 posterize, 並保留數字 `quality` 相容性

# v1.1.14

###### 2026/08/29

* `新增` 新增透過 F2 與行動版 `重新命名` 觸發的專案範圍 TypeScript 符號重新命名: Ace 從精確專案快照產生有界跨檔案編輯並請求 AutoJs6 contract 5 授權, 預覽, 衝突檢查, 原子發佈, 回復及全部磁碟寫入均完全由 Host 負責
* `新增` 新增 TypeScript 自動匯入與拼字快速修正, 可透過 Ctrl/Command+. 或行動裝置 `快速修正` 觸發: Ace 僅接受目前緩衝區內的有序編輯, 請求 AutoJs6 6.8.0 (5276) 進行 contract 4 授權, 並將核准結果作為一次可復原修改套用
* `新增` TypeScript 跨檔案智慧現已涵蓋專案原始碼及凍結相依性宣告中的補全, hover, 簽章說明及定義跳轉; F12, Ctrl/Command+點擊和行動裝置 `移至定義` 會傳送 contract 3 目標, 由 AutoJs6 6.8.0 (5276) 在開啟及定位前獨立複驗
* `新增` 新增由主機提供的 TypeScript 專案診斷: Ace 現會驗證並載入完整的有界原始碼快照, 解析專案檔案間的 import, 並依執行前編譯的相同規則標示缺少的模組; 需要 AutoJs6 6.8.0 (5276) 或更新版本
* `新增` TypeScript 專案型別層現在會在繼續編輯前偵測原生 addon 訊號與安裝生命週期 hook, 發布與主機及編譯器一致的穩定相依性邊界錯誤和純 JavaScript/WASM 替代指引
* `新增` Ace 依賴型別權威已同步 resolver policy revision 3, 並包含 lodash 4.17.21 與 `@types/lodash` 4.17.25 覆蓋, 確保執行階段套件未內建宣告時 Rhino 與 Node 的診斷仍保持一致
* `新增` 新增與 TypeScript 編譯器共用的凍結專案相依型別層: Ace 現可解析 package `types`/`typings`, TypeScript 6 `typesVersions`, 巢狀宣告及已安裝 `@types`, 並在 Rhino 和 Node profile 提供一致的 dayjs 補全, hover 與 strict 診斷
* `新增` 內建 AutoJs6 `4.2.0` R8 宣告與產生的 LSP 群組: `ScriptRuntime.loadJarWithR8` 的 6 個多載支援經驗證的 mapping/seeds/usage/retrace metadata 匯出, `retraceR8Stack` 透過通訊協定 1.1 執行溯源綁定的堆疊還原, 外掛選擇失敗時禁止回退

# v1.1.13

###### 2026/08/26

* `新增` 內建 AutoJs6 `4.1.0` 最終僅經外掛的 AI 宣告: 省略選擇器時使用官方 3-Stone AI 預設目標, 所有請求只接受外掛 `target` 路由和標準 `timeout`, 並移除主機端直連設定, 認證和過渡事件型別

# v1.1.12

###### 2026/08/26

* `新增` 內建 AutoJs6 統一 AI 目標宣告: `ai.catalog`, `target` 精確路由, 本機與線上目標, 完整回應及工作階段中繼資料, reasoning 輸出和穩定的禁止回退錯誤; 同時移除所有未發布的舊 AI 目錄 API 與相容別名

# v1.1.11

###### 2026/08/25

* `新增` 在 AutoJs6 宣告與產生的 LSP 群組中內建 `ScriptRuntime.loadJarWithR8` 的 3 個明確多載, 涵蓋 keep rules, 有序 classpath 與 consumer-rule ordinal 綁定

# v1.1.10

###### 2026/08/24

* `新增` Ace TypeScript 診斷與編譯外掛的 TypeScript 6.0.3 revision-2 Rhino/Node profile 對齊 (ES2018, strict, CommonJS/Node10 或 NodeNext), 支援 Node 專案路由並預設啟用 .mts/.cts 及其宣告檔, 同時保留靜態回退

# v1.1.9

###### 2026/08/21

* `新增` `ai.ask`/`ai.chat`/`ai.stream` 與持久 `ai.session` 的明確 backend profile 型別宣告, 涵蓋 `cpu`/`gpu`/`npu`, `ai.catalog` 裝置可用性, 穩定不可用原因及禁止 CPU 回退語意

# v1.1.8

###### 2026/08/21

* `新增` `ai.ask`/`ai.chat`/`ai.stream` 與持久 `ai.session` 的原生結構化 JSON 型別宣告, 涵蓋 `structuredJson`, JSON 物件 `responseSchema` 及固定工作階段 schema

# v1.1.7

###### 2026/08/21

* `新增` 新增 `ai.session` 持久本機會話型別宣告, 涵蓋固定會話選項, 每輪僅接收新提示詞的 `ask`/`chat`/`stream` 方法, 生命週期狀態及明確關閉語意

# v1.1.6

###### 2026/08/21

* `新增` 完善 AutoJs6 本機 AI 外掛型別宣告, 涵蓋多角色訊息歷程, 官方與第三方選擇器, 生成參數, 精確用量及串流負載, 以及 `ai.catalog` 模型探索

# v1.1.5

###### 2026/08/21

* `新增` 同步 AutoJs6 YOLO 獨立外掛目標偵測型別宣告, 包含明確 Provider 元件, 工作階段與偵測選項, 偵測結果和穩定錯誤代碼

# v1.1.4

###### 2026/08/20

* `新增` 同步 AutoJs6 AI 外掛的 `Ask`, `Chat` 和 `Stream` 型別宣告, 包含官方/第三方外掛選擇, 本機生成參數, 路由回應和串流事件型別

# v1.1.1

###### 2026/07/28

* `修復` 修復可選宣告群組的靜態成員補全, 包括 `App.CHROME` 和大型 `R.string.text_*` 資源集; Ace 截斷的候選清單現在會在前綴變更時以防彈跳方式重新整理
* `修復` 修復一般大型文件被誤判為超長行並切換到純文字模式, 導致 JavaScript 語法醒目提示, 自動完成和語意服務失效的問題; 真正的超長單行仍會啟用安全模式
* `修復` 修復 Ace 簽章/參數提示氣泡總是使用淺色背景的問題, 現在會隨編輯器主題動態套用背景色和前景色; 切換主題時也會個別重新整理已開啟的自動完成候選選單
* `修復` 修復系統文字選取 ActionMode 無法跟隨 Ace 配色的問題, 現改用編輯器自有且可感知調色盤的選取工具列, 讓選取操作, 按壓狀態和更多面板在各 Android 版本中均跟隨目前的 Ace 配色

# v1.1.0

###### 2026/07/27

* `新增` 保留完整原始宣告, 並支援選擇 AutoJs6 LSP 宣告群組: `core` 一律啟用, `android`, `libraries`, `resources` 和 `main-app` 預設關閉; 選擇 `libraries` 會同時啟用 `android`, 選擇 `main-app` 會同時啟用 `android`, `libraries` 和 `resources`
* `新增` 提供 `:app:generateAutoJs6LspDeclarations` Gradle 工作, 用於驗證宣告並產生五個 LSP 群組及其 manifest; 一般資產合併會自動呼叫該工作, 外部指令碼也可直接呼叫
* `相依性` 內建 TypeScript 語言服務和標準函式庫宣告由 `4.2.4` 升級至 `6.0.3`

# v1.0.0

###### 2026/07/21

* `新增` Ace 編輯器獨立外掛, 外掛 ID 為 `ace-editor`, 引擎為 `editor`, 變體為 `ace`
* `新增` 供宿主透過受 `org.autojs.permission.PLUGIN` 保護的 `org.autojs.plugin.INFO` 和 `org.autojs.plugin.EDITOR` 元件發現外掛, Editor API 合約為 1, 最低宿主 build 為 `5234`
* `新增` Ace `1.4.12` 編輯功能, 包含復原/重做, 尋找與取代, 規則運算式與全字詞搜尋, 游標與選取範圍導覽, 行操作, 中斷點, 註解切換和程式碼格式化
* `新增` 內建 JavaScript/TypeScript 語言服務及 AutoJs6 型別宣告, 支援 completion, hover, diagnostics 和 signature help; JSON 僅提供語法診斷
* `新增` 增量文字同步, 保留 CRLF, 大型文字分塊載入, 超長行輕量模式和 IME 調整
* `新增` 主題與顯示設定, 以及具備簽章目錄和檔案完整性驗證的字型下載, 快取, 安裝與移除功能
* `新增` WebView 執行狀況監控, 心跳偵測和切回宿主原生編輯器的通知
* `新增` 外掛資訊, README 和 CHANGELOG 的西班牙文/法文/俄文/阿拉伯文/日文/韓文/英文/簡體中文/香港繁體/台灣繁體在地化
