package io.github.supermonster003.autojs6.plugin.ace.editor.core

import android.content.Context
import io.github.supermonster003.autojs6.plugin.ace.editor.R

/**
 * Reasons of a refused "Format code" (AutoJs6 feedback-680 P36). The page (autojs6_beautify.js) reports one as
 * `Beautify failed: [<code>:<argument>] <English reason>`. AutoJs6 6.8.1 shows the first line of such a message in its
 * toast ("Failed to format: <first line>") and logs all of it, so the first line becomes the localized reason and the
 * page's English reason follows on the next line; when the page's reason starts with the localized one (English), it is
 * the only line, detail included. Messages without a known code pass unchanged (an exception of ext/beautify stays
 * `Beautify failed: <error>`, as in 2.50.0). AutoJs6 6.8.0 ignores editor errors.
 */
internal object AceBeautifyFailures {

    const val PREFIX = "Beautify failed: "

    const val CODE_UNSUPPORTED_LANGUAGE = "unsupported-language"
    const val CODE_CODE_CHANGED = "code-changed"
    const val CODE_OUTPUT_INVALID = "output-invalid"

    private val CODED = Regex("""^Beautify failed: \[([a-z-]+)(?::([^\]]*))?] ?(.*)$""", RegexOption.DOT_MATCHES_ALL)

    /** Returns [message] with the localized reason that [reason] gives for its code, or unchanged without one. */
    fun localize(message: String, reason: (code: String, argument: String) -> String?): String {
        val match = CODED.matchEntire(message) ?: return message
        val (code, argument, detail) = match.destructured
        val localized = reason(code, argument)?.takeIf { it.isNotBlank() } ?: return PREFIX + detail
        return when {
            detail.isBlank() -> PREFIX + localized
            detail.startsWith(localized) -> PREFIX + detail
            else -> PREFIX + localized + "\n" + detail
        }
    }

    fun reasonOf(context: Context, code: String, argument: String): String? = when (code) {
        CODE_UNSUPPORTED_LANGUAGE ->
            context.getString(R.string.text_beautify_failure_unsupported_language, argument.ifBlank { "?" })
        CODE_CODE_CHANGED -> argument.toIntOrNull()?.takeIf { it > 0 }
            ?.let { context.getString(R.string.text_beautify_failure_code_changed, it) }
        CODE_OUTPUT_INVALID -> argument.toIntOrNull()?.takeIf { it > 0 }
            ?.let { context.getString(R.string.text_beautify_failure_output_invalid, it) }
            ?: context.getString(R.string.text_beautify_failure_output_invalid_unknown_line)
        else -> null
    }

    /** The detail of the runtime event history entry for the page's `beautifyReport` event. */
    fun historyDetail(payloadJson: String?): String? =
        payloadJson?.replace(Regex("\\s+"), " ")?.take(MAX_HISTORY_DETAIL)

    private const val MAX_HISTORY_DETAIL = 400
}
