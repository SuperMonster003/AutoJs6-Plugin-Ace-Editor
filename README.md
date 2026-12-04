<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>集成语言服务的嵌入式 Ace 代码编辑器</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 语言 (Languages)

******

当前 README.md 支持以下语言:

- 简体中文 [zh-Hans] # 当前
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- [日本語 [ja]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ja.md)
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### 简介

******

AutoJs6 Ace Editor Plugin 将 Ace WebView 运行时, JavaScript bridge, 输入法适配, 内置语言服务和编辑器静态资源从宿主 APK 中独立出来. 插件以普通 Android APK 安装, 并通过类型化 Editor API 在 AutoJs6 进程内运行.

******

### 功能

******

- 提供插件 ID `ace-editor`, 引擎 `editor` 和变体 `ace`, 支持通过 `org.autojs.plugin.INFO` 与 `org.autojs.plugin.EDITOR` 发现.
- 使用 Editor API 契约 7, 需要 AutoJs6 构建 5352 及以上和 Android API 24 及以上.
- 支持文本编辑, 撤销/重做, 搜索替换, 正则与整词查找, 光标/选区导航, 行操作, 断点, 注释切换和代码格式化 (JavaScript, TypeScript, JSON, HTML, XML, SVG 与 CSS).
- 编辑器支持 "编辑 > 折叠 > 全部展开/全部折叠", 对整个文档的代码块生效, 支持嵌套折叠和只读文档, 保持文本, 选区及撤销历史不变.
- 长按行号 (使用鼠标时右键点击行号) 打开 AutoJs6 的断点菜单, 可添加断点, 条件断点与日志点, 或编辑, 启用/停用与移除已有断点; 需要 AutoJs6 6.8.1, 更早的版本中长按行号不做任何操作.
- 基于 Ace 1.44.0; 点击, 双击/长按选词, 拖动光标与选区手柄, 惯性滚动, 双指缩放和拖拽放大镜等触摸操作由插件自己的移动端覆盖层提供.
- 宿主的代码编辑器设置可开关矢量边栏图标, 当前缩进参考线高亮, 编辑器滚动条及其自动隐藏, 选区内空白符, 拖拽放大镜, 同名符号高亮和补全内联预览; 拖拽放大镜与内联预览默认关闭, 没有这些设置的宿主按默认值运行.
- 内置 JavaScript/TypeScript 语言服务和 AutoJs6 类型声明, 提供补全, hover, diagnostics 与 signature help; JSON 文件支持语法诊断.
- 通过按需创建的 Pyright 1.1.413 WebWorker 内置 Python 3.12 语义分析: 类型补全, hover, 签名帮助, 诊断和定义跳转; 不兼容的老 WebView 会静默保留 P2.
- 通过设备内 LuaLS 3.18.2 伴生进程内置完全离线的 Lua 语义: 补全, hover, 签名帮助, 诊断和定义跳转在 arm64-v8a, armeabi-v7a 与 x86_64 默认开启; 不支持的 ABI 与运行故障会静默保留 P2.
- 支持 CRLF 保留, 增量文本同步, 大文本分块加载, 超长行轻量模式, IME 适配, 运行健康监测和宿主原生编辑器回退通知.
- 支持主题与显示设置, 以及带签名目录校验, SHA-256/WOFF2 校验, 下载, 缓存, 安装和删除能力的字体管理.
- 插件信息, README 与 CHANGELOG 支持西班牙语/法语/俄语/阿拉伯语/日语/韩语/英语/简体中文/香港繁体/台湾繁体.
- 可选择设备 ABI 对应的 APK 或 universal APK. Lua 语义分析支持 arm64-v8a, armeabi-v7a 和 x86_64; x86 保留编辑器和静态补全.

******

### 编程语言支持

******

下表描述当前内置语言能力. 语义支持包括类型补全, 类型诊断, hover 与签名帮助:

| 语言 | 语法高亮 | 关键字补全 | Snippets | 本地补全 | 语义支持 |
|---|---:|---:|---:|---:|---:|
| JavaScript | 支持 | 支持 | 支持 | 支持 | 支持 |
| JSX | 支持 | 无 | 无 | 支持 | 支持 |
| TypeScript | 支持 | 支持 | 支持 | 支持 | 支持 |
| TSX | 支持 | 支持 | 支持 | 支持 | 支持 |
| JSON | 支持 | 无 | 无 | 无 | 仅语法诊断 |
| Python | 支持 | 支持 | 支持 | 支持 | 支持 |
| Lua | 支持 | 支持 | 支持 | 支持 | 支持 |
| Java | 支持 | 支持 | 支持 | 支持 | 单文件诊断 |
| Kotlin | 支持 | 支持 | 支持 | P2+ | 无 |
| HTML | 支持 | 支持 | 支持 | 无 | 无 |
| XML / SVG | 支持 | 无 | 无 | 无 | 无 |
| CSS | 支持 | 支持 | 支持 | 无 | 无 |

Python 默认使用完全离线的 Pyright 1.1.413 Worker 和 Python 3.12 标准库存根; 老 WebView 不兼容或运行失败时会静默降级至 P2. Lua 在 arm64-v8a, armeabi-v7a 与 x86_64 默认使用完全离线的 LuaLS 3.18.2 伴生进程; 原生运行时不可用或故障时会静默降级至 P2. Java 将相互隔离的标准库与当前文档 P2 补全和 ECJ 单文件诊断结合. Kotlin 提供 P2+ 补全, 但没有语义 Provider. Rhino 脚本的 `class` 语法 (含继承 Java 类) 需要 AutoJs6 6.8.0 及以上版本运行. async 函数, async 生成器与 `for await` 的版本要求相同. HTML, XML (含 SVG) 与 CSS 只提供语法高亮与 Ace 模式自带的补全 (HTML 的标签名与属性名, CSS 的属性名) 与 HTML, CSS 的 Ace 代码片段; HTML 中的脚本按 JavaScript 着色, 但没有 JavaScript 的补全与诊断.

AutoJs6 的代码编辑器设置会展示同一份 9-mode 矩阵. 全局 LSP 开关控制所有语义服务, TypeScript/JavaScript, Python, Lua 与 Java 另有逐语言开关; Kotlin 保持可见但不可启用. 文件类型列表最先作为白名单判断: 移除已识别后缀会关闭该语言的语义, 添加自定义后缀只允许文件进入 LSP 路径, 不会把它重新识别为其他语言或创建语义 Provider.

******

### 构建

******

需要 JDK 17 或更高版本和 Android SDK 37, 使用项目自带的 Gradle Wrapper:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Release 构建:

```powershell
.\gradlew.bat :app:assembleRelease
```

修改 Ace 资产, 移动端覆盖层或桥接脚本后, 可单独运行以下校验:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

它们依次核对打包的 Ace 1.44.0 文件与锁定清单 (官方文件不得修改), 用录制的触摸场景回放移动端覆盖层, 在固定版本的 jsdom 中运行编辑器页面与桥接层测试, 并按 Ace 的类型声明检查桥接脚本. 这些任务都已挂到 `check` 上, 需要 Node.js.

构建参数和版本号来自 `version.properties`, 当前最低 SDK 为 24, 目标 SDK 为 37.

更新或新增 `autojs6/types/**/*.d.ts` 后, 可单独执行:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

该任务会校验声明引用和 TypeScript 6 语法, 生成 `core`, `android`, `libraries`, `resources`, `main-app` 五组 LSP 资产及 manifest. `assemble` 和 `mergeAssets` 已自动依赖该任务, 因此正常构建无需额外执行; 外部脚本也可以直接调用它. 生成结果只写入 `app/build/generated/aceLspAssets`, 不会覆盖或删除 `src/main/assets` 下的完整原始声明. 若 Node 不在 `PATH`, 可传入 `-Pautojs6.nodeExecutable=<node路径>`.

修改 `tools/ace-lsp/generate-language-indices.mjs` 中维护的 Python, Lua, Java 或 Kotlin 静态索引源后, 可通过此任务重新生成提交入库的资产:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

生成器固定各语言基线版本, 并在 `autojs6/indices` 下输出可重复的独立语言资产; 编辑器只在首次使用时加载当前语言. `verifyAutoJs6LanguageIndices` 会检测过期产物, 且已接入正常验证链.

修改固定版本的 Pyright Worker 源码后, 可通过此任务显式重新生成提交入库的 Python 语义资产:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

通过以下任务校验提交入库的 Worker 版本, typeshed 与许可证哈希, 体积预算, 语义行为, 降级和生命周期:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

普通 APK 构建只打包已经提交并验证的 Worker, 不会下载或重新生成. 语义资产合计 4.822 MiB, 低于 8 MiB 可选交付阈值; 无法解析其 ES2022 语法的老 WebView 会继续使用 P2, 且不显示错误弹窗.

修改固定版本的 LuaLS 源码或构建锁后, 可通过以下命令显式重新构建提交入库的 Android 运行时:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

通过以下任务校验提交入库的 LuaLS 版本, 运行时与 ELF 哈希, 许可证清单, 语义行为, ABI 降级和生命周期:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

普通 APK 构建只打包已经提交并验证的 LuaLS 分发, 不会下载或重新构建. 其 7.900 MiB 负载低于 8 MiB 单语言交付阈值, 支持 arm64-v8a, armeabi-v7a 与 x86_64; 不支持的 ABI 会继续使用 P2, 且不显示错误弹窗.

******

### 安装

******

构建后安装生成的 APK:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

随后在 AutoJs6 插件中心启用 `ace-editor`, 完全退出并重新启动 AutoJs6. 安装, 更新或回滚插件后都应重启宿主.

生产环境应使用 AutoJs6 认可的受信任签名. 同进程插件代码继承宿主进程的权限, 不要安装来源不明或未经审核的 APK.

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

##### 更多发行历史可参阅

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-zh-Hans.md)

******

### 资源结构

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` 提供插件信息和编辑器界面本地化. README 与 CHANGELOG 由 `.python/generate_markdown.py` 根据 JSON 源文件生成, 各语言最新日志同时写入 APK 的 `assets/doc` 目录.

******

### 相关链接

******

- AutoJs6 项目: https://github.com/SuperMonster003/AutoJs6
- Ace 官方网站: https://ace.c9.io
- 第三方组件声明: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- 项目许可证: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
