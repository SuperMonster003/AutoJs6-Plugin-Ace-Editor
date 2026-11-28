package io.github.supermonster003.autojs6.plugin.ace.editor.core

import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.util.Log
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import io.github.supermonster003.autojs6.plugin.ace.editor.R
import java.util.Collections
import org.autojs.plugin.editor.api.EditorPluginCallback
import org.json.JSONArray
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

/**
 * AutoJs6 feedback-680 P36: "Format code" (autojs6/autojs6_beautify.js) in a real WebView, started through the
 * session's beautifyCode() as a host's menu starts it.
 *
 * - Every syntax sample of androidTest/assets/beautify-samples (the host's feedback-680 P33 samples s*.js and the P36
 *   samples) keeps its template literals, and a sample the WebView parses still parses after formatting. A WebView
 *   that cannot parse a sample (the old WebView of the API 24 and 29 images has no `??=`, `?.` or private methods)
 *   formats it without the syntax check, and the report says why.
 * - A result with a syntax error (p36-03) and a language without formatting (Python) leave the text, the cursor and
 *   the history as they were; the host's onError gets "Beautify failed: <localized reason>" (see AceBeautifyFailures).
 * - The 100 KB sample is formatted with the checks and with ext/beautify alone (2.50.0), three times each, with the
 *   language service off so that its work in the page does not mix into the times.
 * - AutoJs6 feedback-680 P38: every HTML, XML and CSS sample (p38-*) is formatted with the same non-whitespace
 *   characters, the parts that must stay as written unchanged as this WebView reads them (beautify-kept-parts.js), at
 *   least one indented line, the check passed and a second run that changes nothing, and the editor's mode as it was
 *   (formatting never sets one). The three p38-*-refused-* samples are refused with the text, the cursor and the
 *   history kept and the localized reason.
 * - AutoJs6 feedback-680 P39: the p39-* samples go the same way: HTML that leaves out optional end tags (its
 *   indentation no longer grows with every such element) and SVG, formatted as XML. The editor shows each of these
 *   files in its mode (html, xml, css) before and after formatting (AceDocumentModeDeviceTest checks the modes).
 *
 * The page can be busy for many seconds on a loaded emulator (the language service builds its first program in the
 * page), so the page calls here wait up to [PAGE_TIMEOUT_S] seconds. Each case logs one line under the tag
 * AutoJs6AceBeautify: PASS or FAIL with the case name and the key values; the timing logs
 * AUTOJS6_ACE_BEAUTIFY_TIMING=<json>.
 */
@RunWith(AndroidJUnit4::class)
class AceBeautifyDeviceTest {

    private class RecordingHost : EditorPluginCallback {
        val errors: MutableList<String> = Collections.synchronizedList(mutableListOf())
        val reports: MutableList<JSONObject> = Collections.synchronizedList(mutableListOf())

        override fun onEvent(name: String, payload: Bundle?) {
            if (name == "beautifyReport") payload?.getString("json")?.let { reports += JSONObject(it) }
        }

        override fun onError(message: String, detail: String?) {
            errors += message
        }
    }

    private val pluginContext = InstrumentationRegistry.getInstrumentation().targetContext

    @Test
    fun everySyntaxSampleKeepsItsTemplatesAndStillParses() {
        val host = RecordingHost()
        val names = sampleNames().filter { it.startsWith("s") || it == "p36-01-operators.js" || it == "p36-02-templates.js" }
        assertEquals(names.joinToString(), 21, names.size)
        open("", JS_PATH, host).use { harness ->
            val webView = webViewLabel(harness)
            val failures = mutableListOf<String>()
            for (name in names) {
                setText(harness, sample(name))
                val before = text(harness)
                val templatesBefore = templates(harness)
                val parsedBefore = parses(harness)
                host.errors.clear()
                val report = beautify(harness, host)
                val after = text(harness)
                val problems = mutableListOf<String>()
                val outcome = report?.optString("outcome") ?: "no report"
                if (outcome != "applied" && outcome != "unchanged") problems += "outcome $outcome"
                if (beautifyErrors(host).isNotEmpty()) problems += "errors ${beautifyErrors(host)}"
                if (report != null && report.optString("tokenCheck") != "passed") problems += "token check ${report.optString("tokenCheck")}"
                if (templates(harness).toString() != templatesBefore.toString()) problems += "template literals changed"
                val syntaxCheck = report?.optString("syntaxCheck").orEmpty()
                if (parsedBefore && !parses(harness)) problems += "the result does not parse"
                if (parsedBefore && syntaxCheck != "passed") problems += "syntax check $syntaxCheck although the original parses"
                if (outcome == "applied" && after == before) problems += "applied without a change"
                val detail = "outcome=$outcome syntaxCheck=$syntaxCheck parsedBefore=$parsedBefore " +
                    "templates=${templatesBefore.length()} joined=${report?.optInt("joinedOperators")} " +
                    "formatMs=${report?.optInt("formatMs")} checkMs=${report?.optInt("checkMs")} " +
                    "skip=${report?.optString("syntaxSkipReason")?.take(90)} webView=$webView"
                log(problems.isEmpty(), name, if (problems.isEmpty()) detail else "${problems.joinToString("; ")}; $detail")
                if (problems.isNotEmpty()) failures += "$name: ${problems.joinToString("; ")}"
            }
            assertTrue(failures.joinToString("\n"), failures.isEmpty())
        }
    }

    @Test
    fun aResultWithASyntaxErrorKeepsTheTextTheCursorAndTheHistory() {
        val host = RecordingHost()
        open(sample("p36-03-refused-block-after-call.js"), JS_PATH, host).use { harness ->
            val before = text(harness)
            harness.evaluate("window.editor.clearSelection(), window.editor.moveCursorTo(5, 3), true", PAGE_TIMEOUT_S)
            val undoDepth = undoDepth(harness)
            val report = beautify(harness, host)
            val message = waitForError(harness, host)
            val localized = pluginContext.getString(R.string.text_beautify_failure_output_invalid, 7)
            val cursor = harness.evaluateJson("window.editor.getCursorPosition()", PAGE_TIMEOUT_S)
            val passed = text(harness) == before && cursor.getInt("row") == 5 && cursor.getInt("column") == 3 &&
                undoDepth(harness) == undoDepth && report?.optString("outcome") == "refused:output-invalid" &&
                message != null && message.startsWith(AceBeautifyFailures.PREFIX + localized) &&
                message.contains("the result would have a syntax error at line 7 (") &&
                harness.hostEvents().any { it.contains("beautify") && it.contains("refused:output-invalid") }
            log(passed, "refused-output-invalid", "message=${message?.replace('\n', '|')} cursor=$cursor " +
                "undo=$undoDepth/${undoDepth(harness)} webView=${webViewLabel(harness)}")
            assertTrue("message=$message report=$report", passed)
        }
    }

    @Test
    fun aLanguageWithoutFormattingKeepsTheText() {
        val host = RecordingHost()
        val python = InstrumentationRegistry.getInstrumentation().context.assets.open("ace-language-samples/sample.py")
            .bufferedReader().use { it.readText() }
        open(python, "/data/local/tmp/autojs6-device-test.py", host).use { harness ->
            assertTrue(harness.waitFor(30_000L) {
                harness.evaluateString("window.editor.session.getMode().\$id", PAGE_TIMEOUT_S) == "ace/mode/python"
            })
            val before = text(harness)
            val undoDepth = undoDepth(harness)
            val report = beautify(harness, host)
            val message = waitForError(harness, host)
            val expected = AceBeautifyFailures.localize(
                "Beautify failed: [unsupported-language:.py] formatting is not available for .py files",
            ) { code, argument -> AceBeautifyFailures.reasonOf(pluginContext, code, argument) }
            val passed = text(harness) == before && undoDepth(harness) == undoDepth && message == expected &&
                report?.optString("outcome") == "refused:unsupported-language"
            log(passed, "refused-unsupported-language", "message=${message?.replace('\n', '|')}")
            assertTrue("message=$message report=$report", passed)
        }
    }

    @Test
    fun formattingOneHundredKilobytesWithTheChecksAndWithout() {
        val host = RecordingHost()
        val code = sample("l1-100k.js")
        open(code, JS_PATH, host, mapOf(AceEditorLspPreferences.KEY_ACE_LSP_ENABLED to false)).use { harness ->
            val checked = JSONArray()
            val upstream = JSONArray()
            var lastReport: JSONObject? = null
            repeat(3) {
                // The whole pipeline without applying it: tokens, ext/beautify on a copy, both checks.
                val run = harness.evaluateJson(
                    "(function() { var started = performance.now(); var result = window.AutoJsAceBeautify.format(" +
                        "window.editor.session, { modeId: 'ace/mode/javascript', documentPath: '$JS_PATH' }); " +
                        "return { ms: performance.now() - started, report: result.report, ok: result.ok }; })()",
                    PAGE_TIMEOUT_S,
                )
                checked.put(Math.round(run.getDouble("ms")))
                lastReport = run.getJSONObject("report")
                // What 2.50.0 did: ext/beautify on a session of the same text (its tokens included).
                upstream.put(
                    Math.round(
                        harness.evaluate(
                            "(function() { var EditSession = ace.require('ace/edit_session').EditSession; " +
                                "var session = new EditSession(window.editor.getValue(), window.editor.session.getMode()); " +
                                "session.setUseWorker(false); var started = performance.now(); " +
                                "ace.require('ace/ext/beautify').beautify(session); var ms = performance.now() - started; " +
                                "session.destroy(); return ms; })()",
                            PAGE_TIMEOUT_S,
                        ).toDouble(),
                    ),
                )
            }
            val started = SystemClock.uptimeMillis()
            val report = beautify(harness, host, timeoutMs = PAGE_TIMEOUT_S * 1000L)
            val roundTripMs = SystemClock.uptimeMillis() - started
            val record = JSONObject().apply {
                put("device", "${Build.MANUFACTURER} ${Build.MODEL}")
                put("sdk", Build.VERSION.SDK_INT)
                put("webView", webViewLabel(harness))
                put("length", code.length)
                put("checkedMs", checked)
                put("upstreamMs", upstream)
                put("formatMs", lastReport?.optInt("formatMs"))
                put("checkMs", lastReport?.optInt("checkMs"))
                put("syntaxCheck", lastReport?.optString("syntaxCheck"))
                put("beautifyCodeRoundTripMs", roundTripMs)
                put("outcome", report?.optString("outcome"))
            }
            Log.i(TAG, "$TIMING_PREFIX$record")
            val passed = report?.optString("outcome") == "applied" && beautifyErrors(host).isEmpty()
            log(passed, "timing-100k", record.toString())
            assertTrue(record.toString(), passed)
        }
    }

    @Test
    fun everyMarkupSampleKeepsWhatMustStayAndFormatsOnce() {
        val failures = mutableListOf<String>()
        for ((extension, kind) in MARKUP_KINDS) {
            val names = sampleNames(".$extension").filter { (it.startsWith("p38-") || it.startsWith("p39-")) && !it.contains("-refused-") }
            assertTrue("$extension: ${names.joinToString()}", names.size >= if (extension == "svg") 3 else 6)
            val host = RecordingHost()
            open("", markupPath(extension), host).use { harness ->
                val webView = webViewLabel(harness)
                val shown = MARKUP_MODES.getValue(kind)
                assertTrue("$extension shows ${modeId(harness)}", harness.waitFor(30_000L) { modeId(harness) == shown })
                for (name in names) {
                    setText(harness, sample(name))
                    val before = text(harness)
                    val modeBefore = modeId(harness)
                    val keptBefore = keptParts(harness, kind)
                    host.errors.clear()
                    val report = beautify(harness, host)
                    val after = text(harness)
                    val keptAfter = keptParts(harness, kind)
                    val again = beautify(harness, host)
                    val problems = mutableListOf<String>()
                    val outcome = report?.optString("outcome") ?: "no report"
                    if (outcome != "applied") problems += "outcome $outcome"
                    if (beautifyErrors(host).isNotEmpty()) problems += "errors ${beautifyErrors(host)}"
                    if (after.replace(WHITESPACE, "") != before.replace(WHITESPACE, "")) problems += "non-whitespace characters changed"
                    if (keptAfter.toString() != keptBefore.toString()) problems += "a part kept as written changed"
                    if (after.lines().none { INDENTED.matches(it) }) problems += "no indented line"
                    if (again?.optString("outcome") != "unchanged" || text(harness) != after) {
                        problems += "a second run gave ${again?.optString("outcome")}"
                    }
                    val syntaxCheck = report?.optString("syntaxCheck").orEmpty()
                    val importSkipped = kind == "css" && syntaxCheck == "skipped" && before.contains("@import")
                    if (syntaxCheck != "passed" && !importSkipped) problems += "syntax check $syntaxCheck"
                    val mode = modeId(harness)
                    if (mode != modeBefore) problems += "the editor's mode changed from $modeBefore to $mode"
                    if (mode != shown) problems += "the editor shows $mode"
                    val detail = "outcome=$outcome again=${again?.optString("outcome")} syntaxCheck=$syntaxCheck " +
                        "parser=${report?.optString("syntaxParser")} kept=${report?.optInt("kept")} " +
                        "parts=${keptBefore.length()} implied=${report?.optInt("impliedEnds")} " +
                        "lines=${before.lines().size}->${after.lines().size} " +
                        "formatMs=${report?.optInt("formatMs")} checkMs=${report?.optInt("checkMs")} " +
                        "skip=${report?.optString("syntaxSkipReason")?.take(90)} mode=$mode webView=$webView"
                    log(problems.isEmpty(), name, if (problems.isEmpty()) detail else "${problems.joinToString("; ")}; $detail")
                    if (problems.isNotEmpty()) failures += "$name: ${problems.joinToString("; ")}"
                }
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    @Test
    fun aMarkupOrCssResultThatWouldChangeThePageKeepsTheTextTheCursorAndTheHistory() {
        val failures = mutableListOf<String>()
        for ((name, pageMessage) in REFUSED_MARKUP) {
            val host = RecordingHost()
            val extension = name.substringAfterLast('.')
            open(sample(name), markupPath(extension), host).use { harness ->
                val shown = MARKUP_MODES.getValue(MARKUP_KINDS.getValue(extension))
                harness.waitFor(30_000L) { modeId(harness) == shown }
                val before = text(harness)
                val modeBefore = modeId(harness)
                harness.evaluate("window.editor.clearSelection(), window.editor.moveCursorTo(0, 2), true", PAGE_TIMEOUT_S)
                val undoDepth = undoDepth(harness)
                val report = beautify(harness, host)
                val message = waitForError(harness, host)
                val expected = AceBeautifyFailures.localize(pageMessage) { code, argument ->
                    AceBeautifyFailures.reasonOf(pluginContext, code, argument)
                }
                val cursor = harness.evaluateJson("window.editor.getCursorPosition()", PAGE_TIMEOUT_S)
                val passed = text(harness) == before && cursor.getInt("row") == 0 && cursor.getInt("column") == 2 &&
                    undoDepth(harness) == undoDepth && report?.optString("outcome") == "refused:code-changed" &&
                    message == expected && modeId(harness) == modeBefore
                log(passed, name, "outcome=${report?.optString("outcome")} message=${message?.replace('\n', '|')} " +
                    "cursor=$cursor undo=$undoDepth/${undoDepth(harness)} mode=$modeBefore webView=${webViewLabel(harness)}")
                if (!passed) failures += "$name: message=$message expected=$expected report=$report"
            }
        }
        assertTrue(failures.joinToString("\n"), failures.isEmpty())
    }

    private fun open(
        document: String,
        documentPath: String,
        host: RecordingHost,
        preferences: Map<String, Any?> = emptyMap(),
    ): AceDeviceTestHarness {
        val harness = AceDeviceTestHarness.open(
            document,
            documentPath = documentPath,
            preferences = preferences,
            hostCallback = host,
            warmUpTouches = false,
        )
        // Wait until the page answers again (the language service's first program build runs in it).
        harness.evaluate("1", PAGE_TIMEOUT_S)
        return harness
    }

    private fun setText(harness: AceDeviceTestHarness, text: String) {
        harness.evaluate("window.AutoJsAce.setText(${JSONObject.quote(text)}), true", PAGE_TIMEOUT_S)
        SystemClock.sleep(200)
    }

    private fun text(harness: AceDeviceTestHarness): String = harness.evaluateString("window.editor.getValue()", PAGE_TIMEOUT_S)

    private fun undoDepth(harness: AceDeviceTestHarness): Int =
        harness.evaluate("(window.editor.session.getUndoManager().\$undoStack || []).length", PAGE_TIMEOUT_S).toDouble().toInt()

    private fun beautify(harness: AceDeviceTestHarness, host: RecordingHost, timeoutMs: Long = 60_000L): JSONObject? {
        val count = host.reports.size
        harness.session { it.beautifyCode() }
        harness.waitFor(timeoutMs) { host.reports.size > count }
        // The text change and the error reach the page and the host after the report.
        harness.evaluate("1", PAGE_TIMEOUT_S)
        SystemClock.sleep(300)
        return host.reports.getOrNull(count)
    }

    /** The first formatting error; other plugin errors (a language service that failed to load, say) are not counted. */
    private fun waitForError(harness: AceDeviceTestHarness, host: RecordingHost): String? {
        harness.waitFor(10_000L) { beautifyErrors(host).isNotEmpty() }
        return beautifyErrors(host).firstOrNull()
    }

    private fun beautifyErrors(host: RecordingHost): List<String> =
        synchronized(host.errors) { host.errors.filter { it.startsWith(AceBeautifyFailures.PREFIX) } }

    /** The template literals of the editor's text as Ace's tokenizer sees them (nested ones inside the outer one). */
    private fun templates(harness: AceDeviceTestHarness): JSONArray = harness.evaluateArray(
        "(function() { var EditSession = ace.require('ace/edit_session').EditSession; " +
            "var session = new EditSession(window.editor.getValue(), window.editor.session.getMode()); " +
            "session.setUseWorker(false); var literals = []; var depth = 0; var current = ''; " +
            "for (var row = 0; row < session.getLength(); row++) { var tokens = session.getTokens(row); " +
            "for (var i = 0; i < tokens.length; i++) { var token = tokens[i]; " +
            "if (token.type === 'string.quasi.start' && depth++ === 0) current = ''; " +
            "if (depth > 0) current += token.value; " +
            "if (token.type === 'string.quasi.end' && --depth === 0) literals.push(current); } " +
            "if (depth > 0) current += '\\n'; } session.destroy(); return literals; })()",
        PAGE_TIMEOUT_S,
    )

    /** Whether this WebView parses the editor's text as a function body (or an async one, for top-level await). */
    private fun parses(harness: AceDeviceTestHarness): Boolean = harness.evaluate(
        "!!(function(text) { if (text.slice(0, 2) === '#!') text = '//' + text.slice(2); " +
            "try { new Function(text); return true; } catch (e) {} " +
            "try { var AsyncFunction = eval('(async function() {}).constructor'); new AsyncFunction(text); return true; } " +
            "catch (e) {} return false; })(window.editor.getValue())",
        PAGE_TIMEOUT_S,
    ) == "true"

    private fun modeId(harness: AceDeviceTestHarness): String =
        harness.evaluateString("window.editor.session.getMode().\$id", PAGE_TIMEOUT_S)

    /** The parts of the editor's text that formatting must keep as written, read by this WebView (see the asset). */
    private fun keptParts(harness: AceDeviceTestHarness, kind: String): JSONArray {
        val script = InstrumentationRegistry.getInstrumentation().context.assets.open(KEPT_PARTS)
            .bufferedReader().use { it.readText() }
        return harness.evaluateArray("($script)(window.editor.getValue(), ${JSONObject.quote(kind)})", PAGE_TIMEOUT_S)
    }

    private fun webViewLabel(harness: AceDeviceTestHarness): String =
        Regex("""Chrome/([0-9.]+)""").find(harness.evaluateString("navigator.userAgent", PAGE_TIMEOUT_S))?.groupValues?.get(1) ?: "?"

    private fun sampleNames(extension: String = ".js"): List<String> =
        InstrumentationRegistry.getInstrumentation().context.assets.list(SAMPLES)!!.filter { it.endsWith(extension) }.sorted()

    private fun markupPath(kind: String): String = "/data/local/tmp/autojs6-device-test.$kind"

    private fun sample(name: String): String =
        InstrumentationRegistry.getInstrumentation().context.assets.open("$SAMPLES/$name").bufferedReader().use { it.readText() }

    private fun log(passed: Boolean, name: String, detail: String) {
        Log.i(TAG, "${if (passed) "PASS" else "FAIL"} $name: $detail")
    }

    private companion object {
        const val TAG = "AutoJs6AceBeautify"
        const val TIMING_PREFIX = "AUTOJS6_ACE_BEAUTIFY_TIMING="
        const val SAMPLES = "beautify-samples"
        const val JS_PATH = "/data/local/tmp/autojs6-device-test.js"
        const val PAGE_TIMEOUT_S = 120L
        const val KEPT_PARTS = "beautify-kept-parts.js"

        /** File extension -> the kind of keptParts (beautify-kept-parts.js); SVG is XML (P39). */
        val MARKUP_KINDS = linkedMapOf("html" to "html", "xml" to "xml", "svg" to "xml", "css" to "css")
        val MARKUP_MODES = mapOf("html" to "ace/mode/html", "xml" to "ace/mode/xml", "css" to "ace/mode/css")
        val WHITESPACE = Regex("""\s+""")
        val INDENTED = Regex("""^\s+\S.*""")

        /** The page's message for each sample that must be refused (tools/ace-lsp/verify-ace-bridge.mjs checks the same). */
        val REFUSED_MARKUP = mapOf(
            "p38-c90-refused-nesting.css" to
                "Beautify failed: [code-changed:3] the result would change the code at line 3 (whitespace added in CSS)",
            "p38-h90-refused-inline-script.html" to
                "Beautify failed: [code-changed:1] the result would change the code at line 1 (whitespace added in the page text)",
            "p38-x90-refused-unclosed.xml" to
                "Beautify failed: [code-changed:4] the result would change the code at line 4 (whitespace changed in the text)",
        )
    }
}
