package io.github.supermonster003.autojs6.plugin.ace.editor.core

import android.graphics.Bitmap
import android.graphics.Color
import android.os.Bundle
import android.os.SystemClock
import android.util.Log
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.util.Collections
import org.autojs.plugin.editor.api.EditorPluginCallback
import org.json.JSONObject
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

/**
 * AutoJs6 feedback-680 P39: the mode the editor shows for a document path, in a real WebView (the page loads its mode
 * files asynchronously there; jsdom does not show the race below).
 *
 * - A file without a display mode (`.txt`, `.md`, no extension) shows as plain text, opened cold or switched to. Before
 *   2.51.0 the page compared the target mode with the mode in effect, not with the one still loading: the page's first
 *   mode (JavaScript) or a mode requested a moment earlier finished loading afterwards and took over (Q222).
 * - `.html` / `.htm`, `.xml` / `.svg` and `.css` show their modes (Q219, Q223) without a worker, without the AutoJs6
 *   static completions and without a semantic language; their console stays free of errors. A line longer than the
 *   long line safety limit still shows plain text.
 * - The other routed extensions keep their modes.
 *
 * - HTML, SVG and CSS samples are highlighted in the light and the dark theme (screenshots for a look at the colors).
 *
 * Each case logs one line under the tag AutoJs6AceDocumentMode: PASS or FAIL with the case name and the key values
 * (for a plain-text file also what the page offered while it showed it: AutoJs6 completions, JavaScript keywords,
 * the semantic language).
 */
@RunWith(AndroidJUnit4::class)
class AceDocumentModeDeviceTest {

    private class RecordingHost : EditorPluginCallback {
        val errors: MutableList<String> = Collections.synchronizedList(mutableListOf())

        override fun onEvent(name: String, payload: Bundle?) = Unit

        override fun onError(message: String, detail: String?) {
            errors += message
        }
    }

    @Test
    fun aFileWithoutADisplayModeOpensAsPlainText() {
        val failures = mutableListOf<String>()
        for (name in listOf("notes.txt", "README.md", "Makefile")) {
            val host = RecordingHost()
            open("files.read\nfunction\n", "$DIRECTORY/$name", host).use { harness ->
                // The page's first mode is JavaScript; wait until it has loaded so a late switch would have happened.
                awaitModule(harness, "ace/mode/javascript")
                SystemClock.sleep(SETTLE_MS)
                val mode = modeId(harness)
                val detail = "mode=$mode pending=${pendingModeId(harness)} ${offers(harness)}"
                record(mode == TEXT, "cold-$name", detail, failures)
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    @Test
    fun switchingToAFileWithoutADisplayModeShowsPlainText() {
        val failures = mutableListOf<String>()
        val host = RecordingHost()
        open("print(1)\n", "$DIRECTORY/start.js", host).use { harness ->
            awaitMode(harness, "ace/mode/javascript")
            // Plain text first (JavaScript has loaded, so this switch is immediate), then a mode that is still loading
            // when the next path arrives: Python, then Lua (neither loaded yet). Before the fix the plain text target
            // equalled the mode in effect (still plain text), nothing switched, and the loading mode took over.
            harness.session { it.setDocumentPath("$DIRECTORY/first.txt") }
            awaitMode(harness, TEXT)
            for ((loading, path) in listOf("python" to "notes.txt", "lua" to "README.md")) {
                harness.session {
                    it.setDocumentPath("$DIRECTORY/next.${if (loading == "python") "py" else "lua"}")
                    it.setDocumentPath("$DIRECTORY/$path")
                }
                awaitModule(harness, "ace/mode/$loading")
                SystemClock.sleep(SETTLE_MS)
                val mode = modeId(harness)
                record(mode == TEXT, "switch-$loading-then-$path", "mode=$mode pending=${pendingModeId(harness)} ${offers(harness)}", failures)
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    @Test
    fun markupAndCssFilesShowTheirModesWithoutWorkerOrLanguageService() {
        val failures = mutableListOf<String>()
        for ((name, expected) in MARKUP) {
            val host = RecordingHost()
            val extension = name.substringAfterLast('.')
            open(MARKUP_TEXT.getValue(extension), "$DIRECTORY/$name", host).use { harness ->
                val mode = awaitMode(harness, expected)
                awaitModule(harness, "ace/mode/javascript")
                SystemClock.sleep(SETTLE_MS)
                val state = harness.evaluateJson(
                    "(function() { var s = window.editor.session; var lsp = window.AutoJsAce.getLspState() || {}; " +
                        "return { mode: s.getMode().\$id, worker: !!s.\$worker, useWorker: s.getUseWorker(), " +
                        "language: window.AutoJsAceLanguageRouting.languageIdForSession(s), " +
                        "semantic: String(lsp.semanticLanguage || ''), fold: s.getFoldWidget(0) || '', " +
                        "snippetFile: String(s.getMode().snippetFileId || ''), " +
                        "snippets: (function() { var map = window.ace.require('ace/snippets').snippetManager.snippetNameMap; " +
                        "var names = map[String(s.getMode().\$id).split('/').pop()] || {}; " +
                        "return ['table', 'bg'].filter(function(n) { return !!names[n]; }).join(','); })() }; })()",
                    PAGE_TIMEOUT_S,
                )
                val comment = toggledComment(harness)
                val static = staticCompletions(harness)
                val consoleErrors = consoleErrors(harness, host)
                val problems = mutableListOf<String>()
                if (state.optString("mode") != expected) problems += "mode ${state.optString("mode")}"
                if (state.optBoolean("worker") || state.optBoolean("useWorker")) problems += "worker on"
                if (state.optString("language") != "text") problems += "language ${state.optString("language")}"
                if (state.optString("semantic").isNotEmpty()) problems += "semantic language ${state.optString("semantic")}"
                if (state.optString("fold") != "start") problems += "no fold widget on the first line"
                if (!comment.startsWith(if (extension == "css") "/*" else "<!--")) problems += "toggle comment gave '$comment'"
                if (static != 0) problems += "$static AutoJs6 completions"
                // The snippet files of ace-builds for HTML and CSS load in the page (Q224 B); XML names none.
                val snippet = SNIPPETS[extension]
                val snippetFile = state.optString("snippetFile")
                if (snippet == null && snippetFile.isNotEmpty()) problems += "snippet file $snippetFile"
                if (snippet != null && (snippetFile != snippet.first || state.optString("snippets") != snippet.second)) {
                    problems += "snippets ${state.optString("snippets")} from '$snippetFile'"
                }
                if (consoleErrors.isNotEmpty()) problems += "console errors $consoleErrors"
                record(problems.isEmpty(), "markup-$name", "${problems.joinToString("; ")} mode=$mode state=$state comment=$comment", failures)
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    @Test
    fun aLongLineShowsPlainTextInEveryMode() {
        val failures = mutableListOf<String>()
        for (name in listOf("long.js", "long.html", "long.css")) {
            val host = RecordingHost()
            val line = buildString(LONG_LINE + 16) {
                append(if (name.endsWith(".css")) "a{b:" else if (name.endsWith(".html")) "<p>" else "var a = '")
                while (length < LONG_LINE) append("0123456789abcdef")
            }
            open("$line\n", "$DIRECTORY/$name", host).use { harness ->
                awaitModule(harness, "ace/mode/javascript")
                SystemClock.sleep(SETTLE_MS)
                val mode = modeId(harness)
                val safety = harness.evaluate("!!window.editor.session.\$autojs6LongLineSafetyMode", PAGE_TIMEOUT_S) == "true"
                record(mode == TEXT && safety, "long-line-$name", "mode=$mode safety=$safety pending=${pendingModeId(harness)}", failures)
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    @Test
    fun theOtherExtensionsKeepTheirModes() {
        val failures = mutableListOf<String>()
        for ((name, expected) in ROUTED) {
            open("x\n", "$DIRECTORY/$name", RecordingHost()).use { harness ->
                val mode = awaitMode(harness, expected)
                awaitModule(harness, "ace/mode/javascript")
                SystemClock.sleep(SETTLE_MS)
                val settled = modeId(harness)
                record(settled == expected, "cold-$name", "mode=$mode settled=$settled", failures)
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    /**
     * HTML, SVG and CSS samples in the plugin's default light and dark themes: the rendered text layer must show several
     * token classes (highlighted, not plain text), and a screenshot of each goes to the plugin's external files
     * (`document-mode/<sample>-<light|dark>.png`) for a look at the colors.
     */
    @Test
    fun markupFilesInTheLightAndTheDarkTheme() {
        val failures = mutableListOf<String>()
        for ((sample, expected) in THEMED_SAMPLES) {
            val text = InstrumentationRegistry.getInstrumentation().context.assets.open("beautify-samples/$sample")
                .bufferedReader().use { it.readText() }
            for ((label, dark) in listOf("light" to false, "dark" to true)) {
                val host = RecordingHost()
                open(text, "$DIRECTORY/$sample", host).use { harness ->
                    val mode = awaitMode(harness, expected)
                    harness.onEditor {
                        it.setTheme(if (dark) DARK_THEME else LIGHT_THEME, dark, if (dark) DARK_BACKGROUND else LIGHT_BACKGROUND, null)
                    }
                    val theme = if (dark) DARK_THEME else LIGHT_THEME
                    harness.waitFor(MODE_TIMEOUT_MS) { harness.evaluateString("window.editor.getTheme()", PAGE_TIMEOUT_S) == theme }
                    SystemClock.sleep(SETTLE_MS)
                    val rendered = harness.evaluateJson(
                        "(function() { var classes = {}; " +
                            "Array.prototype.forEach.call(document.querySelectorAll('.ace_text-layer span'), function(s) { " +
                            "if (s.className) classes[s.className] = true; }); " +
                            "return { classes: Object.keys(classes).length, " +
                            "dark: document.querySelector('.ace_editor').classList.contains('ace_dark'), " +
                            "theme: window.editor.getTheme() }; })()",
                        PAGE_TIMEOUT_S,
                    )
                    screenshot("${sample.substringBeforeLast('.')}-${sample.substringAfterLast('.')}-$label")
                    val problems = mutableListOf<String>()
                    if (mode != expected) problems += "mode $mode"
                    if (rendered.optInt("classes") < 4) problems += "${rendered.optInt("classes")} token classes rendered"
                    if (rendered.optBoolean("dark") != dark) problems += "ace_dark ${rendered.optBoolean("dark")}"
                    if (rendered.optString("theme") != theme) problems += "theme ${rendered.optString("theme")}"
                    val consoleErrors = consoleErrors(harness, host)
                    if (consoleErrors.isNotEmpty()) problems += "console errors $consoleErrors"
                    record(problems.isEmpty(), "theme-$sample-$label", "${problems.joinToString("; ")} mode=$mode rendered=$rendered", failures)
                }
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    private fun screenshot(name: String) {
        val image = InstrumentationRegistry.getInstrumentation().uiAutomation.takeScreenshot()
        checkNotNull(image) { "Unable to capture the editor screen" }
        val directory = File(InstrumentationRegistry.getInstrumentation().targetContext.getExternalFilesDir(null), "document-mode")
            .apply { mkdirs() }
        File(directory, "$name.png").outputStream().use { image.compress(Bitmap.CompressFormat.PNG, 100, it) }
        image.recycle()
    }

    private fun open(document: String, documentPath: String, host: RecordingHost): AceDeviceTestHarness {
        val harness = AceDeviceTestHarness.open(document, documentPath = documentPath, hostCallback = host, warmUpTouches = false)
        harness.evaluate("1", PAGE_TIMEOUT_S)
        return harness
    }

    private fun modeId(harness: AceDeviceTestHarness): String =
        harness.evaluateString("window.editor.session.getMode().\$id", PAGE_TIMEOUT_S)

    private fun pendingModeId(harness: AceDeviceTestHarness): String =
        harness.evaluateString("String(window.editor.session.\$modeId || '')", PAGE_TIMEOUT_S)

    private fun awaitMode(harness: AceDeviceTestHarness, expected: String): String {
        harness.waitFor(MODE_TIMEOUT_MS) { modeId(harness) == expected }
        return modeId(harness)
    }

    /** Waits until the mode's file has loaded into the page (whether or not the session uses it). */
    private fun awaitModule(harness: AceDeviceTestHarness, module: String) {
        harness.waitFor(MODE_TIMEOUT_MS) {
            harness.evaluate("(function() { try { return !!ace.require('$module'); } catch (e) { return false; } })()", PAGE_TIMEOUT_S) == "true"
        }
    }

    /** What the page offers in a document: AutoJs6 completions after "files.", JavaScript keywords for "fu", the semantic language. */
    private fun offers(harness: AceDeviceTestHarness): String {
        val keywords = harness.evaluate(
            "(function() { var result = -1; var c = ace.require('ace/ext/language_tools').keyWordCompleter; " +
                "c.getCompletions(window.editor, window.editor.session, { row: 1, column: 2 }, 'fu', function(e, items) { " +
                "result = (items || []).filter(function(i) { return (i.value || i.caption) === 'function'; }).length; }); " +
                "return result; })()",
            PAGE_TIMEOUT_S,
        )
        val semantic = harness.evaluateString("String((window.AutoJsAce.getLspState() || {}).semanticLanguage || '')", PAGE_TIMEOUT_S)
        val language = harness.evaluateString("window.AutoJsAceLanguageRouting.languageIdForSession(window.editor.session)", PAGE_TIMEOUT_S)
        return "language=$language autojs6Completions=${staticCompletions(harness)} functionKeyword=$keywords semantic=${semantic.ifEmpty { "-" }}"
    }

    /** AutoJs6 static completions after "files." on the first line (0 when the language has none). */
    private fun staticCompletions(harness: AceDeviceTestHarness): Int {
        harness.evaluate(
            "window.__autojs6StaticCompletions = -1; window.AutoJsAceCompleter.getActiveCompleter().getCompletions(" +
                "window.editor, window.editor.session, { row: 0, column: 6 }, '', function(e, items) { " +
                "window.__autojs6StaticCompletions = (items || []).length; }); true",
            PAGE_TIMEOUT_S,
        )
        harness.waitFor(10_000L) { harness.evaluate("window.__autojs6StaticCompletions", PAGE_TIMEOUT_S) != "-1" }
        return harness.evaluate("window.__autojs6StaticCompletions", PAGE_TIMEOUT_S).toDouble().toInt()
    }

    /** The first line after "Toggle comment", undone again. */
    private fun toggledComment(harness: AceDeviceTestHarness): String = harness.evaluateString(
        "(function() { var e = window.editor; e.clearSelection(); e.moveCursorTo(0, 0); e.toggleCommentLines(); " +
            "var line = e.session.getLine(0).trim(); e.undo(); return line; })()",
        PAGE_TIMEOUT_S,
    )

    /** Console errors the page reported (host errors and the runtime event history). */
    private fun consoleErrors(harness: AceDeviceTestHarness, host: RecordingHost): List<String> =
        synchronized(host.errors) { host.errors.filter { it.startsWith("ACE console") } } +
            harness.hostEvents().filter { it.contains("console_error") }

    private fun record(passed: Boolean, name: String, detail: String, failures: MutableList<String>) {
        Log.i(TAG, "${if (passed) "PASS" else "FAIL"} $name: ${detail.trim()}")
        if (!passed) failures += "$name: ${detail.trim()}"
    }

    private companion object {
        const val TAG = "AutoJs6AceDocumentMode"
        const val DIRECTORY = "/data/local/tmp/autojs6-mode"
        const val TEXT = "ace/mode/text"
        const val PAGE_TIMEOUT_S = 120L
        const val MODE_TIMEOUT_MS = 30_000L
        const val SETTLE_MS = 1_500L
        const val LONG_LINE = 70 * 1024
        // The plugin's default themes (AceEditorPluginSession) and the editor's default backgrounds (AceCodeEditor).
        const val LIGHT_THEME = "ace/theme/textmate"
        const val DARK_THEME = "ace/theme/tomorrow_night"
        val LIGHT_BACKGROUND = Color.rgb(247, 248, 250)
        val DARK_BACKGROUND = Color.rgb(30, 30, 30)
        val THEMED_SAMPLES = linkedMapOf(
            "p38-h01-page.html" to "ace/mode/html",
            "p39-s01-icon.svg" to "ace/mode/xml",
            "p38-c02-media.css" to "ace/mode/css",
        )

        val MARKUP = linkedMapOf(
            "page.html" to "ace/mode/html",
            "page.htm" to "ace/mode/html",
            "layout.xml" to "ace/mode/xml",
            "icon.svg" to "ace/mode/xml",
            "style.css" to "ace/mode/css",
        )
        val MARKUP_TEXT = mapOf(
            "html" to "<div>\n    <p>files.read</p>\n    <script>var a = `x`;</script>\n</div>\n",
            "htm" to "<ul>\n    <li>one</li>\n</ul>\n",
            "xml" to "<vertical>\n    <text text=\"a\"/>\n</vertical>\n",
            "svg" to "<svg xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"1\">a</text>\n</svg>\n",
            "css" to "a {\n    color: red;\n}\n",
        )
        /** The snippet file each extension's mode names and the snippets it must have loaded (none for XML). */
        val SNIPPETS = mapOf(
            "html" to ("ace/snippets/html" to "table"),
            "htm" to ("ace/snippets/html" to "table"),
            "css" to ("ace/snippets/css" to "bg"),
        )
        val ROUTED = linkedMapOf(
            "a.js" to "ace/mode/javascript",
            "a.jsx" to "ace/mode/jsx",
            "a.ts" to "ace/mode/typescript",
            "a.tsx" to "ace/mode/tsx",
            "a.json" to "ace/mode/json",
            "a.py" to "ace/mode/python",
            "a.lua" to "ace/mode/lua",
            "A.java" to "ace/mode/java",
            "a.kt" to "ace/mode/kotlin",
        )
    }
}
