Ace Editor gives AutoJs6 a code editor based on Ace, with language services such as completion and diagnostics and touch-friendly operations. The plugin has no icon or interface of its own; once it is enabled, open a script in AutoJs6 to use it.

### Getting started

1. Make sure this plugin is enabled in the AutoJs6 Plugin Center.
2. Exit AutoJs6 completely and start it again; do this after installing, updating or rolling back the plugin.
3. Open a script in AutoJs6 and the editor is Ace. If JsDroidEditor was chosen before, set "Editor engine" to "Ace" in "Code editor settings".

### Main features

- **Editing**: undo and redo, find and replace (with regular expressions and whole words), line operations, comment toggling, code formatting (JavaScript, TypeScript, JSON, HTML, XML, SVG and CSS) and code folding.
- **Touch operations**: tap, double-tap or long press to select a word, drag the cursor and selection handles, fling scrolling and pinch zoom; the drag magnifier is off by default and can be turned on in the settings.
- **Code assistance**: built-in JavaScript / TypeScript language services and AutoJs6 type declarations provide completion, hover text, diagnostics and signature help; JSON files get syntax diagnostics.
- **Other languages**: Python and Lua provide offline completion, diagnostics and go to definition; Java and Kotlin provide completion, and Java also has single-file diagnostics; HTML, XML, SVG and CSS get syntax highlighting.
- **Breakpoints**: a long press on a line number (a right-click with a mouse) opens the breakpoint menu of AutoJs6, which requires AutoJs6 6.8.1 or later.
- **Appearance and fonts**: theme, text size and the editor font are set in "Code editor settings" of AutoJs6, and fonts can be downloaded and deleted.
- **Large files**: large texts load in chunks and very long lines use a lightweight mode; when Ace cannot run, AutoJs6 switches to JsDroidEditor and says so.

### Requirements

- Android 7.0 or later, AutoJs6 6.8.0 or later.
- Python semantic analysis needs a recent WebView; Lua semantic analysis supports arm64-v8a, armeabi-v7a and x86_64 devices. Otherwise these two languages get basic completion only.
- The plugin runs inside the AutoJs6 process and inherits its permissions; install plugins only from trusted sources such as the Plugin Center.

### FAQ

**Why the editor is still JsDroidEditor**

After installing, updating or enabling the plugin, exit AutoJs6 completely and start it again. If JsDroidEditor was chosen in "Editor engine", AutoJs6 keeps that choice; change it to "Ace" by hand.

**What to do when Ace fails and the editor switches to JsDroidEditor**

When Ace fails or the plugin is unavailable, AutoJs6 uses JsDroidEditor so that editing is not interrupted. Choose "Copy Ace diagnostics" under "More" in the editor menu and attach it to your report.

**Why Python or Lua has no type information**

With an old WebView, an unsupported device architecture or a language service that fails, these two languages get keyword, snippet and local completion only, without an error popup. Also check in "Code editor settings" that the language service of that language is turned on.

**Why there is no launcher icon**

The plugin has no interface of its own and runs only in the editor of AutoJs6.

See the [project homepage](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor) for other information.
