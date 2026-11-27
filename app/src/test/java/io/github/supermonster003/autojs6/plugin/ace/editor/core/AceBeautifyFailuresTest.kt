package io.github.supermonster003.autojs6.plugin.ace.editor.core

import org.junit.Assert.assertEquals
import org.junit.Test

/** AutoJs6 feedback-680 P36: the reason of a refused "Format code" as the host shows and logs it. */
class AceBeautifyFailuresTest {

    private val reasons = mapOf(
        "code-changed" to "the formatting changes line %s",
        "output-invalid" to "syntax error at line %s",
        "unsupported-language" to "no formatting for %s",
    )

    private fun localize(message: String) = AceBeautifyFailures.localize(message) { code, argument ->
        reasons[code]?.format(argument)
    }

    @Test
    fun aCodedFailureStartsWithTheLocalizedReasonAndKeepsThePageReason() {
        assertEquals(
            "Beautify failed: the formatting changes line 2\nthe result would change the code at line 2 (the operator \"??=\" split)",
            localize("Beautify failed: [code-changed:2] the result would change the code at line 2 (the operator \"??=\" split)"),
        )
        assertEquals(
            "Beautify failed: no formatting for .py\nformatting is not available for .py files",
            localize("Beautify failed: [unsupported-language:.py] formatting is not available for .py files"),
        )
        assertEquals(
            "Beautify failed: syntax error at line 3\nthe result would have a syntax error at line 3 (SyntaxError: x)",
            localize("Beautify failed: [output-invalid:3] the result would have a syntax error at line 3 (SyntaxError: x)"),
        )
    }

    @Test
    fun theFirstLineIsWhatAutoJs6ShowsInItsToast() {
        // AutoJs6 6.8.1 EditorFormatFailures.reportAceError: the text after the prefix, first line only.
        val message = localize("Beautify failed: [output-invalid:] the result would have a syntax error (SyntaxError: x)")
        assertEquals("syntax error at line ", message.removePrefix("Beautify failed:").trim().lineSequence().first())
    }

    @Test
    fun anEnglishPageReasonThatStartsWithTheLocalizedOneIsTheOnlyLine() {
        val english = { message: String ->
            AceBeautifyFailures.localize(message) { code, argument ->
                when (code) {
                    "code-changed" -> "the result would change the code at line $argument"
                    "unsupported-language" -> "formatting is not available for $argument files"
                    else -> null
                }
            }
        }
        assertEquals(
            "Beautify failed: the result would change the code at line 2 (the operator \"??=\" split)",
            english("Beautify failed: [code-changed:2] the result would change the code at line 2 (the operator \"??=\" split)"),
        )
        assertEquals(
            "Beautify failed: formatting is not available for .py files",
            english("Beautify failed: [unsupported-language:.py] formatting is not available for .py files"),
        )
    }

    @Test
    fun otherMessagesPassUnchanged() {
        assertEquals("Beautify failed: TypeError: x is undefined", localize("Beautify failed: TypeError: x is undefined"))
        assertEquals("Editor load failed: timeout", localize("Editor load failed: timeout"))
        assertEquals("ACE console: Uncaught Error", localize("ACE console: Uncaught Error"))
    }

    @Test
    fun anUnknownCodeKeepsOnlyThePageReason() {
        assertEquals(
            "Beautify failed: a template literal was lost while formatting",
            localize("Beautify failed: [engine-error] a template literal was lost while formatting"),
        )
    }

    @Test
    fun theHistoryDetailIsOneShortLine() {
        val detail = AceBeautifyFailures.historyDetail("{\"outcome\":\"applied\",\n \"syntaxCheck\":\"skipped\"}" + "x".repeat(600))
        assertEquals(400, detail!!.length)
        assertEquals(false, detail.contains('\n'))
        assertEquals(null, AceBeautifyFailures.historyDetail(null))
    }
}
