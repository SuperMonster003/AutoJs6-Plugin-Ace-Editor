******

### 发行历史

******

# v2.51.0

###### 2026/12/05

* `新增` 行号栏支持长按行号打开 AutoJs6 的断点菜单, 用于添加断点, 条件断点与日志点, 或编辑, 启用/停用与移除已有断点; 使用鼠标时右键点击行号 (需要 AutoJs6 6.8.1, 更早的版本中长按行号不做任何操作)
* `新增` HTML, XML, SVG 与 CSS 文件按各自的语法高亮显示 (此前显示为纯文本), 可以折叠代码块与切换注释, 换行时自动缩进, HTML 中的脚本与样式分别按 JavaScript 与 CSS 着色; 输入时 HTML 提示标签名与属性名, CSS 提示属性名, 两者还提供代码片段 (例如 HTML 的 table, CSS 的 bg); 这些文件不提供 JavaScript 的补全与错误检查
* `新增` pdf 的声明与补全补充 3-Paper PDF 1.1.0 的方法 (AutoJs6 6.8.1): 输入 pdf. 时提示表单读取与填写, 水印, 页码, 页眉, 页脚与印章, 文本层, 压缩, 文档信息与大纲, 可搜索 PDF 等方法 (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) 及其 Async 形态, 以及选项字段与 PdfFormField 等结果类型, PdfDocument 也有这些方法; 插件为 1.0.x 时这些方法失败于 UNSUPPORTED; outline 的返回值带只读属性 truncated, 大纲超出插件单次应答的上限而只返回前面一部分时为 true; 写文件的结果在 warnings (英文提示) 旁另带 warningCodes, 每条提示对应一个固定代码 (Pdf.WarningCode), 便于按代码显示自己的文字 (插件为 1.0.x 时为 null); 同步 Node.js / Bun 的 pdf 声明
* `新增` xlsx 的声明与补全补充 3-Tally Sheet 1.1.0 的功能 (AutoJs6 6.8.1): 输入 xlsx. 时提示模板填充 (fill) 与表格转图片 (renderImage) 及其 Async 形态, 工作表 (Sheet) 提示 renderImage 与图表方法 (addChart, charts, updateChart, removeChart), Writer 提示 addChart, 以及选项字段与 FillOptions, ChartSpec, ChartInfo 等类型, 文件格式 Format 增加 ods; 插件为 1.0.x 时这些调用失败于 UNSUPPORTED; SheetFileInfo 的 dateSystem 改为数字 1900 或 1904; 同步 Node.js / Bun 的 xlsx 声明
* `新增` xlsx 的声明与补全: XlsxError 的 maxScale 属性 (表格转图片超出单张图片的上限而失败于 LIMIT_EXCEEDED 时能放下的最大 scale), fill 的 format 选项 (输出格式, 优先于输出路径的扩展名); Node.js / Bun 的 xlsx 声明同步, 其 XlsxError 另带 cause, sheet 与 ref (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `新增` speech 的声明与补全: 识别与 listen 的 timestamps 选项及语音段与 final 事件中带时间的逐字结果 words, wake 的 autoYield 选项 (其他应用录音时让出麦克风), 唤醒会话的 pause 与 resume, 输入 speech.resident. 时提示 pause, resume 与 paused, speech.resident.set 的 autoYield, 以及 paused / resumed 事件的原因 script 与 app 和错误码 MICROPHONE_BUSY; Node.js / Bun 的 speech 声明同步, 不含暂停与恢复 (只在 Rhino 中提供) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `修复` 暗色主题下调试时停下的那一行底色过亮导致文字难以辨认的问题
* `修复` 删除文档末尾的行后, 最后一行的断点可能被错误添加或移除的问题
* `修复` app.intentToShell 方法声明中的示例无法打开 AutoJs6 设置页面 (包名与类名已失效) 及 app.fileProviderAuthority 属性的类型使用旧包名的问题
* `修复` 格式化代码会把 ??= 与 |= 等运算符拆开 (变成 ?? = 与 | =) 导致代码无法运行, 并改动模板字符串 (反引号字符串) 中各行缩进的问题; 格式化结果会改变代码或出现语法错误时, 现在保留原代码不变并提示原因 (显示提示需要 AutoJs6 6.8.1)
* `修复` 对 Python, Lua 等文件格式化代码会清除缩进的问题: 格式化代码现在只处理 JavaScript, TypeScript, JSON, HTML, XML, SVG 与 CSS 文件, 其他文件保持不变并提示不支持格式化 (显示提示需要 AutoJs6 6.8.1)
* `修复` 对省略了结束标签的 HTML 格式化代码 (例如列表项只写 `<li>` 而不写 `</li>`, HTML 允许这样写) 后各行越缩越深的问题: 现在按 HTML 的规则判断这些元素在哪里结束并据此缩进, 不会补上结束标签; 无法判断时 (例如有对不上的结束标签) 仍按原来的方式缩进
* `修复` 打开 .txt 等纯文本文件 (或编辑器不认识的文件类型) 时有时按 JavaScript 高亮并给出 JavaScript 补全 (快速切换文件时也可能按刚打开的上一个文件的语言), 含超长行的文件也可能没有改用纯文本显示的问题

# v2.50.0

###### 2026/11/17

* `新增` settings.categories 与 settings.export 的插件分类声明 (AutoJs6 6.8.1): 分类列表包含已发现的官方插件, kind 为 `'plugin'` 并带 label, available 与 reason, export 接受 `plugin:` 加包名的分类 id, skipped 的原因增加 `'unavailable'`, 含 Settings.PluginCategoryId, Settings.PluginUnavailableReason 类型
* `新增` ai.agent.status 返回的 AgentLinkStatus 增加可选属性 reason (AutoJs6 6.8.1), 在 errorCode 为 `'PLUGIN_UNAVAILABLE'` 时说明连接未能建立的原因; 含 AgentUnavailableReason 类型
* `新增` 全局模块 camera / $camera 的声明 (AutoJs6 6.8.1, 需要 3-Prism Camera 插件): 模块方法, CameraSession 会话, 选项, 帧元数据与 CameraError; 帧回调中的图像只在回调期间有效, 需要保留时调用 clone; isAvailable, capabilities, list 与 requestPermission 同时声明回调形式与 UI 线程的 Promise 形式; 同步 Node.js / Bun 的 camera 声明
* `新增` speech 声明补全 3-Macaw Speech 1.6.0 的新 API (AutoJs6 6.8.1): 引擎预热 prepare, prepareAsync 与 release, listen / wake 的 keepLoaded 选项, wake 的 background 选项 (其他麦克风会话到来时暂停让出) 与 paused / resumed 事件, 常驻唤醒 speech.resident (get, set, enable, disable, enabled, on, off), 以及错误码 FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE 与 LEASE_NOT_FOUND
* `新增` 全局模块 alarms / $alarms 的声明 (AutoJs6 6.8.1, 需要 3-Chime Alarm 插件, 仅 Rhino): 闹钟的新建, 查询, 修改与删除, 带方法的闹钟快照, 选项与重复规则, 按事件名区分类型的事件 (on / once 的回调参数与 currentEvent), 登记脚本, alarms.ringtones, 不需要插件的 alarms.system, 以及带 hint 的 AlarmError
* `新增` alarms 声明补全 3-Chime Alarm 1.1.0 的计时器 (alarms.timers) 与秒表 (alarms.stopwatch) (AutoJs6 6.8.1): 输入 alarms.timers. 或 alarms.stopwatch. 时提示开始, 暂停, 继续, 加减时间, 重置, 取消与计圈等方法, 以及带方法的计时器快照, TimerOptions, 时长类型 Duration (毫秒数或 `'25m'` 这样的字符串), StopwatchState 与 Lap, kind 为 `'timer'` 的事件
* `新增` alarms 声明补全 3-Chime Alarm 1.2.0 的节假日 (alarms.holidays) 与响铃前决定 (beforeRing) (AutoJs6 6.8.1): 输入 alarms.holidays. 时提示地区列表, 判断某天是否为节假日或工作日, 列出一年的节假日与补班日, 数据信息与刷新 (refresh 与返回 Promise 的 refreshAsync) 等方法, 以及 HolidayRegion, HolidayEntry 与 HolidayInfo; beforeRing 事件对象提示 skip(reason?) 与 ring(overrides?) 方法及 RingOverrides 类型, 登记选项提示 leadSeconds
* `新增` 全局模块 video / $video 与 audio / $audio 的声明与补全 (AutoJs6 6.8.1, 仅 Rhino): 输入 video. 或 audio. 时提示 AutoJs6 自带的录屏与录音, 需要 3-Slate Studio 插件的各加工方法及其 Async 形态, 以及选项字段, 录制句柄, 多轨时间线, 字幕与 MediaStudioError; 同步 Node.js / Bun 的 video / audio 声明
* `新增` 全局模块 pdf / $pdf 的声明与补全 (AutoJs6 6.8.1, 需要 3-Paper PDF 插件): 输入 pdf. 时提示文档信息, 文本提取, 大纲, 搜索, 渲染, 图片, 合并, 拆分, 抽取, 删除, 重排, 旋转, 生成, 加密与解密等方法及其 Async 形态, 以及选项字段, PdfDocument 文档对象, PdfViewSession 查看器会话与 PdfError; 同步 Node.js / Bun 的 pdf 声明
* `新增` 全局模块 xlsx / $xlsx 的声明与补全 (AutoJs6 6.8.1, 需要 3-Tally Sheet 插件): 输入 xlsx. 时提示信息, 读取, 写入, 追加, 转换, 合并, 拆分, 去重, 重算, 加密, 解密, 格式探测, 打开, 新建, 流式写入与查看等方法及其 Async 形态, 以及选项字段 (含写入与追加的样式, 列宽, 行高, 合并单元格, 冻结窗格与自动筛选), Workbook 工作簿, Sheet 工作表, Writer 流式写入器, SheetViewSession 查看器会话与 XlsxError
* `新增` Node.js / Bun 的 xlsx 声明 (AutoJs6 6.8.1, 需要 3-Tally Sheet 插件): 电子表格的读取, 写入, 转换, 合并, 拆分, 去重, 加密与查看, Workbook 与 Writer 对象; 同步自 Node.js / Bun 运行时插件
* `新增` 全局模块 debugging / $debugging 的声明与补全 (AutoJs6 6.8.1, 仅 Rhino): 输入 debugging. 时提示 isAttached, waitForAttach, breakpoint 与 on / once / off, on 的事件名 (attach, detach, pause, resume) 及其回调参数 (attach 的 frontend, pause 的 reason 与 threadName); 同步自 AutoJs6-TypeScript-Declarations
* `新增` images.getScreenCaptureOptions 返回的 ScreenCapturer.Options 增加 isShared (也可读作 shared 属性) 与 participants (AutoJs6 6.8.1), 分别表示屏幕捕获会话是否由多个参与者共享与参与者数量; stopScreenCapture 说明共享会话在最后一个参与者退出后才释放; 同步 Node.js / Bun 的 getScreenCaptureOptions 声明 (返回值增加 shared 与 participants)
* `新增` http 模块的 RequestBuilderOptions 增加 proxy 选项, ClientBuilderOptions 增加 proxy 属性 (AutoJs6 6.8.1): 顶层 proxy 只对本次请求生效, client.proxy 保存到当前脚本的共享客户端, 设为 null 恢复跟随系统代理; 含 Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject 与 java.net.Proxy) 与 Http.ProxyObject ({ host, port, type }) 类型
* `优化` 捆绑声明升级至 @sm003/autojs6-dts 4.88.0
* `优化` 编辑器字体下载中断时自动重试, 重试及取消后再次下载都从中断处继续 (断点续传); 一个下载地址失败时改用下一个地址, 已下载的部分无需重新下载

# v2.49.0

###### 2026/11/02

* `新增` Rhino 脚本可以补全 imgui 与 $imgui: 配合 AutoJs6 Plugin ImGui 1.18.x, 函数, 窗口会话和返回对象的成员都有补全与说明
* `优化` 捆绑声明升级至 @sm003/autojs6-dts 4.87.0

# v2.48.0

###### 2026/11/01

* `新增` Node.js 与 Bun 脚本的补全跟随 Node.js Runtime 2.1.0 与 Bun Runtime 0.22.0: app, shell, 系统信息, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events 等模块与 AutoJs6 脚本一致的成员及其返回对象
* `新增` Python, Lua, Java 和 Kotlin 脚本可以补全 AutoJs6 语言运行时的 API; Python 悬停显示 54 个常量的字面值
* `新增` Java 的参数, 字段和局部变量按声明类型 (或 new / 强制转换的初始值的类型) 补全成员
* `新增` Flow 对象的 await() 与 sync(timeout) 进入 Node.js 与 Bun 的补全
* `新增` plugins.tools.call / callAsync 补全官方插件的 15 个工具名, 其他工具名仍可使用
* `修复` ocr.detect 与 barcode / qrcode detect 的结果没有成员补全的问题
* `修复` 部分参数与返回类型和 AutoJs6 脚本模块不一致的问题 (engines.stopAllAndToast, util.deprecate, Flow 的选择器条件, 可传 null 的参数与任务选项)
* `优化` 捆绑声明升级至 @sm003/autojs6-dts 4.86.0
* `优化` OCR 声明补全 extras, useCls, PP-OCRv3 的 variant / profile 与 mergeLine 的说明; 静态索引补全 55 个 compose 组件工厂与 util.versionCodes
* `优化` Node.js 和 Bun 脚本的 speech.models.list 结果可以补全 updateAvailable 和 latestVersionCode (需要 3-Macaw Speech 1.4.0 或以上)

# v2.47.0

###### 2026/10/29

* `新增` speech 声明补全 diarize, detectLanguage 与 tag 及其 Async 形态: 说话人分离 (谁在何时说话, 可按已注册的声纹认人), 语种识别与音频标签 (AudioSet 的 527 个标签), 选项可带 onProgress 进度回调, 含 Speech.Diarization, Speech.LanguageDetection 与 Speech.Tagging 等结果类型 (AutoJs6 6.8.0 起, 需要 3-Macaw Speech 1.3.0)
* `新增` speech 声明补全 speech.speaker 说话人识别: enroll, verify, identify 及其 Async 形态, list 与 remove, 以及错误码 SPEAKER_NOT_FOUND 与 AUDIO_TOO_SHORT (AutoJs6 6.8.0 起, 需要 3-Macaw Speech 1.3.0)
* `优化` Speech.Feature 增加 'speaker', 'diarization', 'languageId' 与 'audioTagging'; Speech.Kind 增加 'speaker', 'segment', 'langid' 与 'tagger' 四种模型类别, models.list, setDefault 与 getDefault 可使用这些类别

# v2.46.0

###### 2026/10/29

* `新增` 选择器声明补全 normalize 与 prefer: 全局函数, 链式方法与对象选择器的键, 含 Selector.NormalizeOptions 与 Selector.PreferKey 类型 (AutoJs6 6.8.0 起)
* `新增` auto 声明补全 clearFlags 方法, setFlags 的 ! 前缀与 noFastPath / noRefreshOnHit 标志; explain 可传入罗盘与结果类型, 结果含 target / trail / result 等字段; stats 补全 fastPath 与 queries.refinds (AutoJs6 6.8.0 起)
* `优化` pickup / detect 的结果类型 Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams 改由 AutoJs6 的节点方法注册表生成, 包含全部 206 个可调用的方法名及带参数的重载, 并补全 ## / $$ / .. 与数组形式的结果类型

# v2.45.0

###### 2026/10/24

* `新增` sqlite 声明补全 onDowngrade 回调: 打开数据库时请求的 version 低于现有版本时调用 (AutoJs6 6.8.0 起), 未实现时降级不执行任何操作, 保留表与数据

# v2.44.0

###### 2026/10/23

* `新增` memory 声明补全桥接会话: Snapshot.bridgeSessions 给出 Node.js, Bun, QuickJS, Lua 与 Python 各插件引擎已结束但未回收的桥接会话数, RetainedRuntime.engine 区分 rhino 与 node, 含 Memory.BridgeSessions 与 Memory.RetainedEngine 类型
* `优化` speech 声明补全 punctuation 选项: 模型自带标点 (SenseVoice) 时保留, 流式模型的结果由已安装的标点模型补上标点 (3-Macaw Speech 1.2.0 起, 中文与英文), false 去掉所有标点

# v2.43.0

###### 2026/10/22

* `新增` settings.export 与 settings.categories 声明: 将 AutoJs6 设置按分类导出为设置归档 (不含凭据) 并列出分类与条目数, 含 Settings.CategoryId, Settings.ExportResult 与 Settings.Category 类型

# v2.42.0

###### 2026/10/22

* `新增` Node.js/Bun/Worker 的 ai.agent 声明与补全, 包含任务控制, 事件, 注册脚本通道和异步返回值

# v2.41.1

###### 2026/10/22

* `优化` speech 声明说明 WAV 以外的音频文件: 插件声明 audioDecode 功能时 (3-Macaw Speech 1.2.0 起) recognize, recognizeAsync 与 detectVoice 接受 MP3, AAC, Ogg, FLAC 等设备能解码的格式与视频文件的音轨; Speech.Feature 增加 'audioDecode'

# v2.41.0

###### 2026/10/22

* `新增` Node.js, Bun 和 Worker 的 AI 文本生成, 流式结果, 模型目录与持久会话, 支持取消及 3-Stone AI 对打包应用的逐应用授权

# v2.40.0

###### 2026/10/21

* `新增` Node.js, Bun 与 Worker 的 Flow within/scope 范围继承, 罗盘导航和结果投影, 以及 press/swipe/gesture/gestures 手势重载

# v2.39.0

###### 2026/10/21

* `新增` memory 模块的类型声明, 用于读取 AutoJs6 进程的内存诊断数据: 内存快照, 强制回收, 已结束未回收的脚本运行时, hprof 堆转储与 LeakCanary 监视 (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 Flow 高级点击, 滚动, 输入, 列表采集与真实事件等待, 支持监听就绪, 快照校验和取消 (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `新增` Node.js, Bun 及 Worker 的 flow 异步链与条件/稳定性等待, 支持分支取消, 单步骤重试及宿主界面快照

# v2.36.0

###### 2026/10/21

* `修复` Bun 能力名称类型遗漏 tts.control, speech.control 和 epub.control 的问题
* `优化` 代码提示: 邮件账户连接, 邮件操作, 附件与邮箱监听, 支持取消及 Worker 退出清理

# v2.35.0

###### 2026/10/21

* `修复` 切换 Node.js/Bun/Rhino 运行时指令时, 语义补全可能退回基础提示的问题
* `优化` 代码补全 - Node.js/Bun/Worker: EPUB 书籍读取, 资源导出, 搜索及带事件的阅读器会话

# v2.34.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 speech 语音识别与模型管理接口, 支持 WAV/PCM, 听写与唤醒会话, 模型安装/导入, 语音合成和取消清理

# v2.33.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的文字转语音接口, 支持引擎与音色查询, 朗读, 静音任务, 音频文件合成和任务事件

# v2.32.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java 回调代理, 子类生成和 JAR/DEX 加载, 支持 Promise 返回值, 父类调用及执行结束清理

# v2.31.1

###### 2026/10/20

* `修复` speech 识别结果的类型缺少 language 属性, 会话结束原因缺少 overflow, detectVoice 结果误列 modelId 与 warnings
* `优化` speech 与 speech.models 声明为各方法, 选项, 事件和结果补充说明, 默认值与取值范围, 错误码与功能名提供字面量补全

# v2.31.0

###### 2026/10/20

* `新增` Node.js/Bun/Worker 的 Java/Android 对象互操作, 支持公开构造器和成员, 数组, 精确 long 值, 显式重载及应用 Context 句柄

# v2.30.1

###### 2026/10/19

* `修复` 全局兼容函数 Tap, Swipe, KeyCode 等的类型注释未说明 setDefaultOptions({ adb: true }) 后改经 Shizuku 执行

# v2.30.0

###### 2026/10/19

* `新增` Node.js/Bun 的 Android 对象辅助接口及 Worker 封装, 支持 Paint, ColorStateList, 主题色和 FileProvider URI
* `新增` Node.js/Bun 的持久日历与 IntentTask API, 支持每日, 每周, 每月, 每年, 一次性, 倒计时和广播任务

# v2.29.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的设备控制和对话框 API, 支持亮度, 音量和独立窗口清理

# v2.28.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的宿主事件和通知 API, 支持独立订阅与通知清理

# v2.27.0

###### 2026/10/19

* `新增` Bun, Node.js 及 Worker 的宿主 Shell API, 支持流式输入输出, Shizuku 授权与进程清理

# v2.26.1

###### 2026/10/19

* `修复` shell/shizuku 进程接口的类型声明与补全缺漏, 包含事件参数及管道 Shell 构造器

# v2.26.0

###### 2026/10/19

* `新增` Bun 与 Node.js Worker 的传感器采样及订阅 API, 支持取消和监听器自动释放

# v2.25.0

###### 2026/10/19

* `新增` Node.js Worker 与 Bun 的 database/sqlite API, 支持参数化查询, 事务和数据库持久化

# v2.24.0

###### 2026/10/19

* `新增` Bun 文件与持久化存储 API, 支持独立授权的宿主文件读写及 Node.js 存储互通

# v2.23.0

###### 2026/10/19

* `新增` Bun 无障碍, 应用操作与剪贴板 API 对齐 Node.js 对应接口, 支持独立授权和打包应用

# v2.22.0

###### 2026/10/18

* `新增` Node.js/Bun 的 WebView 屏幕共享适配, 前台服务后台录音及原生后台摄像头录像, 包括 Node Worker 封装

# v2.21.0

###### 2026/10/18

* `新增` WebView getUserMedia/MediaRecorder 流式音视频, 支持等待网页 Promise, 显式申请 Android 媒体权限及 Worker 生命周期管理

# v2.20.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 视频拍摄与前台 AAC/M4A 录音, 支持媒体参数, 可配置选择等待时限和临时文件清理

# v2.19.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 完整照片拍摄, 保存和目录选择, 文档字节读取, blob/data 分块下载及所选位置输出

# v2.18.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView HTTP(S) 下载, 系统文件选择及异步 WebViewClient/WebChromeClient 回调, 支持原生导航和资源规则

# v2.17.0

###### 2026/10/18

* `新增` Node.js/Bun: WebView 页面加载与 JavaScript 返回值, Drawer 侧栏, Toolbar 导航与菜单, ViewPager 页面及异步原生事件

# v2.16.0

###### 2026/10/18

* `新增` Node.js/Bun 支持常用 XML 表单与布局组件及原生 View 异步属性代理, 包含顺序赋值, 错误恢复与 Worker 调用

# v2.15.0

###### 2026/10/18

* `新增` Node.js/Bun 支持执行所属 View 句柄, 异步 AndroidView 工厂与 XML Compose 容器挂载, 同步支持 Worker 清理及打包应用

# v2.14.0

###### 2026/10/18

* `新增` Node.js/Bun UI 与 Compose 支持原生布局, 数据组件, 响应式状态及窗口事件, 提供独立授权与窗口自动清理

# v2.13.0

###### 2026/10/17

* `新增` Node.js/Bun images 支持高级滤镜, 颜色空间转换, 多点找色, 圆检测, 相似度指标及 URL 载入
* `新增` Node.js/Bun images 支持 SIFT/ORB 特征提取与匹配, 返回场景坐标和 ObjectFrame 几何信息, 并管理执行内的 Mat/特征句柄
* `新增` Node.js/Bun images 支持 PNG 量化和压缩, 提供质量/内存度量, 二进制结果及文件描述符输出

# v2.12.0

###### 2026/10/17

* `新增` Node.js 主线程与 Worker 支持 H.264 MP4 录屏, 麦克风/播放/混合 AAC 音频, 录制期间并行截图及 Worker 未保存录屏清理 (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `新增` Bun screenRecorder 支持 H.264 MP4 录屏, 可选麦克风/应用播放/混合 AAC 音轨及录制期间截图, 包含独立音频授权和取消清理 (API / TypeScript / Ace)
* `修复` 可选属性补全弹窗只显示声明修饰符而缺少类型的问题

# v2.10.0

###### 2026/10/17

* `新增` Node.js Worker 支持 pinyin, pinyin4j, 控制台窗口和坐标换算, 共享父执行状态并保留原生输出流 (API / TypeScript / Ace)
* `新增` Bun screenRecorder 支持无声 H.264 MP4 录屏文件, 独立授权, 固定输出尺寸, 显式收尾及取消清理 (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `新增` Node.js Worker 支持通过父运行时调用 OpenCC 与图像模块, 包含 CJS, ESM, 嵌套 Worker 和图像二进制传输 (API / TypeScript / Ace)
* `新增` Bun 支持独立授权的屏幕截图, Android 录屏权限申请, 超时/取消清理和重新申请 (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `新增` Node.js 和 Bun 的 OpenCC 与图像类型声明和补全, 提供准确的异步返回类型并区分各运行时 API

# v2.7.0

###### 2026/10/17

* `新增` Rhino speech 与 speech.models 声明和补全, 覆盖会话, 事件, 模型管理与类型化结果, 与 Node.js/Bun 保持隔离

# v2.6.0

###### 2026/10/17

* `新增` 按运行时隔离 Node.js 和 Bun 智能提示, 避免混入 Rhino 全局与 JSOX 原型扩展
* `修复` 长补全签名在屏幕内自动换行, 无需横向拖动即可查看 Promise 返回类型, 保持代码与候选列表可见

# v2.5.0

###### 2026/10/16

* `新增` plugins.tools 目录输出的补全与提示: ToolOutput.kind, 调用选项 outputs 的目录路径, 以及调用结果 outputs 项中的 kind, files, conflicts 与 conflictCount

# v2.4.0

###### 2026/10/16

* `新增` files.batchRename (Batch Rename 插件 1.1.0) 新成员的智能提示, 包括 preview / presets / importPresets 及其 Async 形态, deleteHistory / clearHistory, 拼音, 照片元数据与命名预设选项

# v2.3.0

###### 2026/10/16

* `新增` plugins.tools 的智能提示, 用于调用 AutoJs6 插件自描述的工具, 包括 list / providers / call / callAsync, 调用选项, 工具信息与结果对象

# v2.2.0

###### 2026/10/15

* `新增` files.batchRename (Batch Rename 插件) 的智能提示, 包括 plan / apply / undo / history 及其 Async 形态, 选项, 方案与结果对象

# v2.1.0

###### 2026/10/15

* `新增` gallery 模块 (3-Maple Image 插件) 的智能提示, 包括 pick / view / edit / convert 及其 Async 形态, 选项, 结果对象与查看器会话

# v2.0.4

###### 2026/10/15

* `修复` 首次打开补全列表时, 文档提示遮挡候选项的问题

# v2.0.3

###### 2026/10/15

* `新增` 通过 jsox 显式启用 Array, Number 和 Math 扩展后的智能提示
* `修复` 脚本 API, 嵌套成员和别名的提示遗漏, 以及默认声明组下常用返回对象类型不完整的问题

# v2.0.2

###### 2026/10/14

* `修复` 输入法尚未就绪等情况下点击编辑器没有弹出键盘后, 再次点击也不再弹出键盘的问题

# v2.0.1

###### 2026/10/14

* `修复` 在较慢的设备上快速修改 Java, Lua 或 Python 文件后, 诊断有时仍停留在修改前的内容, 直到下一次修改才更新的问题

# v2.0.0

###### 2026/10/14

* `提示` 新增的编辑器选项在 AutoJs6 代码编辑器设置中开关, 没有这些设置的旧版 AutoJs6 按默认值运行
* `新增` TSX 文件使用独立的语法高亮, JSX 标签与属性可正确着色
* `新增` 矢量边栏图标, 当前缩进参考线高亮及选区内空白符显示 (默认开启)
* `新增` 编辑器滚动条, 用于标记错误与警告位置, 停止滚动后自动隐藏 (默认开启)
* `新增` 同名符号高亮, 用于标记光标所在符号的其他出现位置并区分读取与写入 (默认开启)
* `新增` 拖拽放大镜, 用于拖动光标或选区手柄时放大手指下的文字 (默认关闭)
* `新增` 补全内联预览, 用于在光标后以灰色显示首个候选的剩余部分, 按 TAB 接受 (默认关闭)
* `修复` 在 AutoJs6 中编辑 Lua 文件时补全, 诊断等语义功能不可用的问题
* `修复` 在 AutoJs6 中编辑 Java 文件时诊断只报告编译器故障的问题
* `修复` 暗色主题下选中文字与同词高亮叠加的底色过亮导致文字难以辨认的问题
* `修复` 双指缩放会清除已选中的文字, 缩放后立即双击无法选词的问题
* `优化` 稍慢的点击也能移动光标, 拖动后停住再抬手不再惯性滚动
* `优化` 双击选词后光标落在离手指较近的一端
* `优化` 点在光标上或长按空白处时显示粘贴/全选工具条
* `优化` 点击行号栏不再把光标移到该行行首, 有诊断的行也能在图标旁设置断点
* `优化` 外接鼠标与触控笔的鼠标模式可在编辑器中点击定位, 双击选词与拖动选择
* `优化` 补全弹窗, 说明框, 参数提示与悬停文档不再遮挡光标所在行
* `优化` 参数提示与悬停文档的字号随编辑器字号缩放
* `优化` 补全弹窗在语言服务响应较慢时显示加载状态, 手动触发补全且无候选时显示 "无建议"
* `优化` Gboard 等输入法连同点号一起提交单词时也能弹出成员补全
* `优化` Python 与 Lua 补全候选按语言服务给出的顺序排列
* `优化` 适配 Gboard 文字编辑面板与空格键滑动移动光标
* `优化` 超长行截断处的按钮可用手指点击以切换自动换行, 超长行轻量模式下超过 4096 字符的行也改用该按钮截断
* `依赖` 升级内置 Ace 编辑器版本 1.4.12 -> 1.44.0

# v1.32.0

###### 2026/10/13

* `新增` 编辑器支持 "编辑 > 折叠 > 全部展开/全部折叠", 对整个文档的代码块生效, 支持嵌套折叠和只读文档, 保持文本, 选区及撤销历史不变

# v1.31.0

###### 2026/10/12

* `优化` 类型声明与补全: device.getAndroidId 支持 useSystemId 布尔参数, 在 Android 8.0+ 上通过 Shizuku/Root 获取运行应用所属 Android 用户的系统值, 权限或读取失败时抛出异常, 旧系统忽略此参数

# v1.30.0

###### 2026/10/08

* `优化` compose.memo 的 TypeScript 声明, 补全及参数检查

# v1.29.0

###### 2026/10/08

* `优化` 3-Block Compose V2 组件的 TypeScript / TSX 属性, 插槽和事件声明

# v1.28.0

###### 2026/10/07

* `提示` 需要配套 AutoJs6 6.8.0 / 5321 宿主及支持对话框的 3-Block Compose 构建; TSX 另需 TypeScript Engine 0.6.6. 非 UI 脚本须预先具有悬浮窗权限, 此调用不会自动申请
* `新增` autojs6-dts 4.34.0: compose.dialog 创建独立对话框或底部弹层会话, 提供 cancelable/主题选项, TSX 根节点和 AndroidView 内容的类型补全

# v1.27.0

###### 2026/10/07

* `优化` 静态索引与内置签名支持重载方法: 从捆绑声明收录 146 个重载 (如 app.startActivity), lib.autojs6.d.ts 同步输出全部重载声明, 内置 ECMAScript 签名增加 splice / replace / JSON.stringify / Array.from / Math.max 等
* `优化` Python / Lua 参数提示保留服务器返回的全部签名并支持切换; 智能提示在异步参数提示未返回时不再误弹补全
* `优化` 悬停文档框支持触屏滚动与选择文本

# v1.26.0

###### 2026/10/07

* `提示` 互操作需要匹配的 AutoJs6 6.8.0 / 5320 宿主与支持 AndroidView 扩展的 3-Block Compose 构建; TSX 还需 TypeScript Engine 0.6.5. 基础 V1 渲染最低宿主仍为 5316
* `新增` 宿主 "智能提示" 设置生效: 自动补全触发方式, 补全最少触发字符数, 补全触发延迟, 参数提示触发方式与方向键切换重载开关, 修改后即时应用; 实时补全改由插件按设置调度 (需要 AutoJs6 6.8.0 宿主)
* `新增` autojs6-dts 4.33.0: XML `<compose>` 容器与 compose.attach 可在 UI 页面或旧悬浮窗内嵌入独立 Compose 会话; compose.AndroidView 可承载现有 Android View 或同步工厂返回的 View
* `优化` 重载切换支持硬件键盘 Alt+Up / Alt+Down (未显示多重载参数提示时保持 Ace 默认的移动行), 宿主多功能键盘上下键 (可在设置中关闭) 及提示窗口右上角的上下按钮
* `优化` 参数提示在编辑区点按后恢复显示 (滚动后不恢复), ESC 同时隐藏参数提示与符号文档

# v1.25.0

###### 2026/10/07

* `新增` AutoJs6 declarations 4.32.0: colors 的 OKLab/OKLCH 转换, 对比度调整, 和谐色, 色阶, 派生配色, 夜间对应色, 色觉缺陷模拟, 图像主要颜色提取与 oklab 检测算法补全, 以及 colors.theme 主题色控制 (需要 AutoJs6 6.8.0)
* `新增` AutoJs6 declarations 4.32.0: terminal / $terminal 的会话, 打开与执行选项, 环境, 插件状态和错误类型补全 (需要 3-Shell Terminal 插件)

# v1.24.0

###### 2026/10/07

* `新增` 智能提示统一触发: 宿主多功能键盘 TAB 键长按与硬件键盘 Ctrl+Space / Alt+Space 按光标上下文显示代码补全, 参数提示或符号文档, 参数提示已显示时切换重载方法; Ctrl+Shift+Space 显示或切换参数提示, Ctrl+Q 显示符号文档 (需要支持编辑器契约 6 的 AutoJs6 6.8.0 宿主, 旧宿主下 TAB 长按保持原有行为)
* `优化` 参数提示支持重载方法: 显示重载序号并可点按切换, 同一调用内保持手动选择, 实参超出形参时高亮 rest 参数, 优先显示当前参数的文档

# v1.23.0

###### 2026/10/05

* `提示` TSX 需要匹配的 AutoJs6 6.8.0 / 5319 本地宿主与内置 Compose 声明的配套 TypeScript Engine 构建; 单独安装渲染器不会增加 TSX 支持
* `新增` autojs6-dts 4.31.0: TSX 支持 `<compose.Column>`, `<compose:Text>`, 节点工厂引用, Fragment, 插槽及响应式回调; 同一棵树不能混用 Compose 与旧 XML 节点
* `优化` 插件中心图标采用统一工作台调整后的尺寸, 位置, 亮暗图稿与圆形底色, 保留可重建原稿和参数
* `优化` Android 系统应用信息图标与图标工作台共用图稿和亮暗底色, 保留插件中心透明图稿及现有启动器选项

# v1.22.0

###### 2026/10/03

* `新增` AutoJs6 declarations 4.30.0: 3-Block Compose 的节点, 状态, Modifier, 主题, 会话与悬浮窗补全, 包含组件事件参数和类型化错误 (需要配套本地宿主及 3-Block Compose 插件)

# v1.21.0

###### 2026/10/02

* `优化` AutoJs6 declarations 4.29.0: 选择器新增 minDepth / maxDepth / minIndexInParent / maxIndexInParent (含边界, 需要宿主 6.8.0+), 并补充缺失的 childCount / minChildCount / maxChildCount 声明

# v1.20.0

###### 2026/10/02

* `优化` AutoJs6 declarations 4.28.0: Installer 来源/包名前缀配置, 显式选项优先与三个可空重置字段, sourceDeleteRequested 及批量共享来源保留, 需要宿主 5312+ 和插件对应能力

# v1.19.0

###### 2026/10/02

* `优化` AutoJs6 declarations 4.27.0: Installer 高级安装选项, 所有权与 DexOpt 观察结果, optimizing 阶段, V3 能力协商及本地签名/黑名单边界

# v1.18.1

###### 2026/10/02

* `优化` AutoJs6 declarations 4.26.1: 明确安装器持久默认边界: Dhizuku API 26-33, Root/system 身份与 user 0, 自动授权筛选, 本地配置回执和未确认写入

# v1.18.0

###### 2026/10/02

* `优化` AutoJs6 declarations 4.26.0: installer P8: Dhizuku 授权, notification 安装, preferred/persistent 默认模式及插件能力限制

# v1.17.0

###### 2026/10/01

* `优化` AutoJs6 declarations 4.25.0: installer / $installer 脚本接口, 同步与异步安装, 会话事件, 来源检查, 卸载与授权方式, 包含默认交互和取消语义

# v1.16.1

###### 2026/09/29

* `优化` AutoJs6 声明 4.24.1: 3-Stove Agent 按需连接与插件中心统一启用的 JSDoc, 同步等待首次连接的工作线程要求, status 只读和任务不重放, 无类型签名变化

# v1.16.0

###### 2026/09/29

* `优化` AutoJs6 类型声明 4.24.0: AgentRunOptions 的 plan 选项 (计划模式), AgentInputEvent 的 plan 类型与 steps 字段, AgentRun.respond 接受 1 到 8 条字符串组成的数组以回应计划审阅

# v1.15.0

###### 2026/09/26

* `优化` AutoJs6 类型声明 4.23.0: 本机或外部 MCP 服务器的选定工具, 按服务器设置风险等级, mcp 工具组默认关闭

# v1.14.0

###### 2026/09/26

* `优化` 附带 AutoJs6 声明 4.22.0, 补充默认关闭的 Agent script_dynamic 工具组及每份源码单独确认的编辑器提示

# v1.13.1

###### 2026/09/25

* `修复` 64 位设备安装 32 位 APK 时 Lua 语言服务误报原生文件大小不匹配的问题
* `优化` 内置 AutoJs6 声明 4.21.1, 在编辑器提示中说明 Agent 预设, 工具权限, 预算和记忆范围

# v1.13.0

###### 2026/09/24

* `优化` AutoJs6 声明 4.21.0 与 ai.agent 任务 API 补全, 包括 AgentRun 成员, 事件类型及任务选项

# v1.12.1

###### 2026/09/23

* `优化` 内置 AutoJs6 声明更新至 4.20.0, 同步 ai.agent.result/context 与执行上下文类型的编辑器补全

# v1.12.0

###### 2026/09/21

* `优化` 内置 AutoJs6 声明升级至 4.19.0, 补全及类型检查支持 epub/$epub 的书籍读取, 内容提取, 搜索及阅读器控制
* `优化` 编辑器补全索引 autojs6_indices.js 与聚合声明 lib.autojs6.d.ts 由宿主 `tools/ace-completion` 按内置声明 `4.19.0` 再生成, 新增 epub 模块的补全与签名提示; 四个校验脚本与补全器测试全部通过
* `优化` EPUB 补全支持高亮与笔记查询及标注变更事件 (配套 AutoJs6 声明 4.19.0 及 Readium EPUB Reader 1.1.0)

# v1.11.0

###### 2026/09/20

* `优化` 内置 AutoJs6 声明升级至 4.18.0, 补全及类型检查支持 mail/$mail 的账户, 收发邮件及监听接口
* `优化` 补全索引同步 AutoJs6 声明 4.18.0, 补充 mail/ai/tts/flow/pangu/settings/yolo/powerManager/workManager 的补全及签名提示

# v1.10.0

###### 2026/09/19

* `修复` AGP 9.1 构建时的 SDK XML v4 解析警告, 以及 JVM 单元测试误触发 APK 原生库对齐检查的问题 (共享构建插件 1.8.3)
* `优化` 内置 AutoJs6 声明升级至 4.17.0, 日志类型改用宿主内置实现, 移除宿主已不再使用的第三方库声明

# v1.9.0

###### 2026/09/16

* `新增` 坐标点击 API 与 Flow 任务栈声明, 同步 LSP 补全与索引

# v1.8.0

###### 2026/09/16

* `新增` Flow 可选步骤, 有界循环与稳定快照的类型声明和 LSP 补全

# v1.7.2

###### 2026/09/16

* `优化` targetSdk 升级至 37 (Android 17)

# v1.7.1

###### 2026/09/15

* `优化` compileSdk 升级至 37 (Android 17), targetSdk 保持 36

# v1.7.0

###### 2026/09/15

* `优化` 同步 AutoJs6 4.16.0 声明中的 images.matchFeatures 图片参数与 RANSAC 选项, ObjectFrame 几何属性与匹配统计, 以及 ImageFeatures 的 count 与 method, 更新资源与依赖声明并重新生成 LSP 分组

# v1.6.0

###### 2026/09/14

* `优化` 同步 AutoJs6 4.15.0 声明中的 images.matchTemplate scales 选项, 模板匹配项几何属性及 MatchingResult 辅助方法, 更新资源与依赖声明并重新生成 LSP 分组

# v1.5.0

###### 2026/09/14

* `优化` 内置 AutoJs6 声明升级至 4.14.0, 补充图像像素统计, 均色, 像素读取及颜色距离, 反色, 混合和对比度接口

# v1.4.0

###### 2026/09/14

* `优化` 同步 AutoJs6 4.13.0 声明中的 LaunchConfig.requiresSharedStorage, 更新资源与依赖声明并重新生成 LSP 分组

# v1.3.0

###### 2026/09/13

* `新增` pangu 文本间距声明与补全, 覆盖 spaceText, hasProperSpacing 与带类型的模块导入; 同步 AutoJs6 声明 4.12.0 并重新生成 LSP 分组

# v1.2.0

###### 2026/09/13

* `修复` Lua 工作区路径, TypeScript 依赖快照和语言服务器测试终止操作的 Android 7 兼容性
* `修复` 在通知订阅者之前清理失败的字体下载及临时文件租约
* `优化` 完善发行签名, APK 变体及生成文档一致性校验
* `优化` 可选择设备 ABI 对应的 APK 或 universal APK. Lua 语义分析支持 arm64-v8a, armeabi-v7a 和 x86_64; x86 保留编辑器和静态补全

# v1.1.28

###### 2026/09/13

* `修复` runtime.requestPermissions 通用权限名的类型声明与数组示例, 支持 access_local_network; 同步 AutoJs6 声明 4.11.1 并重新生成 LSP 分组

# v1.1.27

###### 2026/09/13

* `优化` device.pageSize 只读数值声明与补全, 同步 AutoJs6 声明 4.11.0 并重新生成 LSP 分组

# v1.1.26

###### 2026/09/12

* `优化` OCR 声明与补全支持引擎自动选择, 实际模式读取, tap 重置及单次调用模式选项; 同步 AutoJs6 4.10.0 声明并重新生成 LSP 分组

# v1.1.25

###### 2026/09/11

* `优化` 构建阶段校验 64 位原生库的 16 KB 内存页对齐及 Manifest 配置, 并输出校验报告

# v1.1.24

###### 2026/09/10

* `优化` MediaInfo 查询声明与补全覆盖 streamNumber, countGet, infoKind 和查询能力

# v1.1.23

###### 2026/09/08

* `新增` 内置 AutoJs6 声明 4.8.1, 补充控制台输入, 时间格式, 颜色及布局选项, JSX 支持 console/globalconsole 元素 (来源: AutoJs6 6.8.0/5279)

# v1.1.22

###### 2026/09/07

* `新增` 内置 AutoJs6 声明 4.8.0, 支持 Flow 链式自动化, 事件等待, 选择器及诊断接口的补全 (来源: AutoJs6 6.8.0/5278)

# v1.1.21

###### 2026/09/01

* `新增` 内置 AutoJs6 `4.7.0` Pinyin 声明及重新生成的 LSP 分组: customDictionary 支持仅当前调用生效的自定义读音覆盖, compare 返回数值排序结果, compact 返回候选矩阵笛卡尔积, 并同步共享插件 API 类型

# v1.1.20

###### 2026/09/01

* `优化` 同步内置主应用声明及生成的 LSP 分组中的 Previewer 命名

# v1.1.19

###### 2026/09/01

* `修复` Ace WebView 在宿主主题与首份文档生效前可能短暂暴露纯白背景, 尤其会在深色编辑器主题下产生明显闪烁; 首屏现由主题已应用, 文档已提交及稳定绘制信号共同放行, 不依赖固定延迟
* `优化` 将约 1.3 MiB 的完整 AutoJs6 补全索引移出首屏同步路径, 在首个可见代码帧后的空闲时段加载并无缝替换基础索引; 五个 Android 9-15 环境均恢复 400 个全局项与 80 个模块
* `优化` 统一 README 版式与 Gradle 平台版本管理方式
* `优化` 精简插件描述并规范多语言资源中的标点符号

# v1.1.18

###### 2026/08/31

* `新增` 内置 AutoJs6 `4.6.0` 资源安全的 PNG 量化声明及重新生成的主应用 LSP 分组: 可配置的 maxPixels 与 maxMemoryBytes 预算超限时返回带详情的类型化错误, 结果公开 peakWorkingMemoryBytes, 取消 API 覆盖显式请求与脚本退出
* `新增` Python, Lua, Java 与 Kotlin 离线 P1 语言支持: 按扩展名路由 Ace mode, 提供语法高亮, 本语言关键字, snippets 与文档单词补全; Lua 额外启用 worker 语法诊断, 四门语言均与 AutoJs6/TypeScript 候选严格隔离
* `新增` Python, Lua, Java 与 Kotlin 离线 P2 补全: 按需加载固定版本的标准库索引, 并提取当前文档的 import, 函数, 类, 方法, 参数和变量; 严格保持跨语言隔离及现有 JavaScript/TypeScript 行为
* `新增` 可插拔八能力语义 Provider, 通用 JSON-RPC/LSP 核心及 WebWorker/设备内 stdio 双传输; TypeScript 已零回归迁移, provider 故障时自动降级至 P2, 四门新语言语义开关默认关闭
* `新增` 通过固定版本的 Pyright 1.1.413 Worker 和 271 个 typeshed 文件内置完全离线的 Python 3.12 语义: 类型补全, hover, 签名帮助, 诊断和定义跳转现默认开启, 不兼容的老 WebView 与运行故障会静默降级至 P2
* `新增` 内置 LuaLS 3.18.2 离线补全, 悬浮信息, 签名, 诊断及定义跳转, 支持 arm64-v8a/armeabi-v7a/x86_64 (不可用时退回静态补全)
* `新增` 基于 ECJ 3.26.0 及 Android API 36 存根的 Java 单文件诊断, 支持语法及未解析符号标注 (补全仍使用静态索引)
* `新增` Kotlin 离线补全, 支持 Kotlin 2.2.21 实例接口, 当前文件类型提示及安全调用, 复用 Java/Android 索引 (不内置 Kotlin 编译器)
* `新增` 在 AutoJs6 代码编辑器设置中展示同一份 9-mode 语言支持矩阵, 并为 TypeScript/JavaScript, Python, Lua 与 Java 提供逐语言语义开关; Kotlin 以 P2+ 不可用状态保持可见, 文件类型自定义明确作为白名单而非语言重分类

# v1.1.17

###### 2026/08/31

* `新增` 内置 AutoJs6 `4.5.0` 色彩正确的 PNG 量化声明及重新生成的主应用 LSP 分组: images.quantizeToFile 直接写入文件并返回大小与质量指标, preserveAlpha 控制透明或不透明输出

# v1.1.16

###### 2026/08/30

* `新增` 内置 AutoJs6 `4.4.0` PNG 量化结果声明及重新生成的主应用 LSP 分组: images.quantize 返回编码字节, 大小, 实际质量与量化误差; 显式质量下限无法满足时公开类型化 QualityTooLowException

# v1.1.15

###### 2026/08/30

* `新增` 内置 AutoJs6 `4.3.0` PNG 量化选项声明及重新生成的主应用/资源 LSP 分组: Images.PngQuantizationOptions 覆盖调色板大小, 速度, 质量区间, 抖动与 posterize, 并保留数字 quality 兼容性

# v1.1.14

###### 2026/08/29

* `新增` 通过 F2 与移动端 "重命名" 触发的项目范围 TypeScript 符号重命名: Ace 从精确项目快照生成有界跨文件编辑并请求 AutoJs6 contract 5 授权, 预览, 冲突检查, 原子发布, 回滚及全部磁盘写入均完全由宿主负责
* `新增` TypeScript 自动导入与拼写快速修复, 可通过 Ctrl/Command+. 或移动端 "快速修复" 触发: Ace 仅接受当前缓冲区内的有序编辑, 请求 AutoJs6 6.8.0 (5276) 进行 contract 4 授权, 并将批准结果作为一次可撤销修改应用
* `新增` TypeScript 跨文件智能已覆盖项目源码和冻结依赖声明中的补全, hover, 签名帮助及定义跳转; F12, Ctrl/Command+点击和移动端 "转到定义" 会发送 contract 3 目标, 由 AutoJs6 6.8.0 (5276) 在打开和定位前独立复验
* `新增` 宿主提供的 TypeScript 项目诊断: Ace 会校验并加载完整的有界源码快照, 解析项目文件间的 import, 并按运行前编译的相同规则标出缺失模块; 需要 AutoJs6 6.8.0 (5276) 或更高版本
* `新增` TypeScript 项目类型层会在继续编辑前检测原生 addon 信号和安装生命周期 hook, 发布与宿主及编译器一致的稳定依赖边界错误和纯 JavaScript/WASM 替代指引
* `新增` Ace 依赖类型权威已同步 resolver policy revision 3, 并包含 lodash 4.17.21 与 `@types/lodash` 4.17.25 覆盖, 确保运行时包未内置声明时 Rhino 与 Node 的诊断仍保持一致
* `新增` 项目依赖类型解析, 支持 types/typings, TypeScript 6 typesVersions, 嵌套声明及已安装的 @types, 与编译插件保持一致
* `新增` 内置 AutoJs6 4.2.0 的 R8 类型声明, 支持 loadJarWithR8 产物导出及 retraceR8Stack 调用栈还原

# v1.1.13

###### 2026/08/26

* `新增` 内置 AutoJs6 `4.1.0` 最终插件唯一 AI 声明: 省略选择器时使用官方 3-Stone AI 默认目标, 所有请求只接受插件 target 路由和标准 timeout, 并移除宿主侧直连配置, 凭据和过渡事件类型

# v1.1.12

###### 2026/08/26

* `新增` 内置 AutoJs6 统一 AI 目标声明: ai.catalog, target 精确路由, 本机与在线目标, 完整响应及会话元数据, reasoning 输出和稳定的禁止回退错误; 同时移除所有未发布的旧 AI 目录 API 与兼容别名

# v1.1.11

###### 2026/08/25

* `新增` 在 AutoJs6 声明与生成的 LSP 分组中内置 ScriptRuntime.loadJarWithR8 的 3 个显式重载, 覆盖 keep rules, 有序 classpath 与 consumer-rule ordinal 绑定

# v1.1.10

###### 2026/08/24

* `新增` TypeScript 诊断与编译插件的 6.0.3 revision-2 配置同步, 支持 Rhino/Node 项目及 .mts/.cts 文件 (保留静态回退)

# v1.1.9

###### 2026/08/21

* `新增` ai.ask/ai.chat/ai.stream 与持久 ai.session 的显式 backend profile 类型声明, 覆盖 cpu/gpu/npu, ai.catalog 设备可用性, 稳定不可用原因及禁止 CPU 回退语义

# v1.1.8

###### 2026/08/21

* `新增` ai.ask/ai.chat/ai.stream 与持久 ai.session 的原生结构化 JSON 类型声明, 覆盖 structuredJson, JSON 对象 responseSchema 及固定会话 schema

# v1.1.7

###### 2026/08/21

* `新增` ai.session 持久本机会话类型声明, 覆盖固定会话选项, 每轮仅接收新提示词的 ask/chat/stream 方法, 生命周期状态及显式关闭语义

# v1.1.6

###### 2026/08/21

* `新增` 完善 AutoJs6 本机 AI 插件类型声明, 覆盖多角色消息历史, 官方与第三方选择器, 生成参数, 精确用量及流式负载, 以及 ai.catalog 模型发现

# v1.1.5

###### 2026/08/21

* `新增` 同步 AutoJs6 YOLO 独立插件目标检测类型声明, 包括显式 Provider 组件, 会话与检测选项, 检测结果和稳定错误代码

# v1.1.4

###### 2026/08/20

* `新增` 同步 AutoJs6 AI 插件的 Ask, Chat 和 Stream 类型声明, 包括官方/第三方插件选择, 本地生成参数, 路由响应和流式事件类型

# v1.1.1

###### 2026/07/28

* `修复` 可选声明组的静态成员补全, 包括 App.CHROME 和大型 `R.string.text_*` 资源集; Ace 截断候选列表会随前缀变化进行防抖刷新
* `修复` 普通大文档被误判为超长行并切换到纯文本模式, 导致 JavaScript 高亮, 补全和语义服务失效的问题; 真正的超长单行仍会启用安全模式
* `修复` Ace 签名/参数提示气泡始终使用亮色背景的问题, 会随编辑器主题动态应用背景色和前景色; 切换主题时也会单独刷新已存在的自动补全候选菜单
* `修复` 系统文本选择 ActionMode 无法跟随 Ace 配色的问题, 现改用编辑器自有且可感知调色板的选择工具栏, 使选择操作, 按压状态和更多面板在各 Android 版本中均跟随当前 Ace 配色

# v1.1.0

###### 2026/07/27

* `新增` AutoJs6 声明分组选择, core 默认启用, android/libraries/resources/main-app 可按需开启并自动选中依赖分组 (保留完整声明)
* `新增` 提供 `:app:generateAutoJs6LspDeclarations` Gradle 任务, 用于校验声明并生成五个 LSP 分组及其 manifest; 常规资产合并会自动调用该任务, 外部脚本也可直接调用
* `依赖` 升级内置 TypeScript 语言服务及标准库声明版本 4.2.4 -> 6.0.3

# v1.0.0

###### 2026/07/21

* `新增` Ace 编辑器独立插件, 插件 ID 为 `ace-editor`, 引擎为 editor, 变体为 ace
* `新增` 支持通过受 org.autojs.permission.PLUGIN 保护的 org.autojs.plugin.INFO 和 org.autojs.plugin.EDITOR 组件发现插件, Editor API 合约为 1, 最低宿主 build 为 `5234`
* `新增` Ace `1.4.12` 编辑能力, 包括撤销/重做, 搜索替换, 正则与整词查找, 光标与选区导航, 行操作, 断点, 注释切换和代码格式化
* `新增` 内置 JavaScript/TypeScript 语言服务与 AutoJs6 类型声明, 支持补全, hover, diagnostics 和 signature help, 并为 JSON 文件提供语法诊断
* `新增` 增量文本同步, CRLF 保留, 大文本分块加载, 超长行轻量模式和 IME 适配
* `新增` 主题与显示设置, 以及带签名目录和文件完整性校验的字体下载, 缓存, 安装与删除功能
* `新增` WebView 运行健康监测, 心跳检测和宿主原生编辑器回退通知
* `新增` 插件信息, README 和 CHANGELOG 的西班牙语/法语/俄语/阿拉伯语/日语/韩语/英语/简体中文/香港繁体/台湾繁体本地化
