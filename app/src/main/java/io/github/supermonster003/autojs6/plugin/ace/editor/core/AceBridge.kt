package io.github.supermonster003.autojs6.plugin.ace.editor.core

import android.webkit.JavascriptInterface
import org.json.JSONObject

class AceBridge(
    private val editor: AceCodeEditor,
) {

    @JavascriptInterface
    fun notifyEvent(name: String?, payloadJson: String?) {
        editor.handleEvent(name.orEmpty(), payloadJson)
    }

    @JavascriptInterface
    fun notifyDefinitionNavigationRequested(payloadJson: String?) {
        editor.handleDefinitionNavigationRequested(payloadJson)
    }

    @JavascriptInterface
    fun notifyCurrentDocumentCodeActions(payloadJson: String?) {
        editor.handleCurrentDocumentCodeActions(payloadJson)
    }

    @JavascriptInterface
    fun notifyProjectRenameRequested(payloadJson: String?) {
        editor.handleProjectRenameRequested(payloadJson)
    }

    @JavascriptInterface
    fun notifyReady(stateJson: String?) {
        editor.handleReady(stateJson)
    }

    @JavascriptInterface
    fun notifyStateChanged(stateJson: String?) {
        editor.handleStateChanged(stateJson)
    }

    @JavascriptInterface
    fun notifyTextChanged(stateJson: String?) {
        editor.handleTextChanged(stateJson)
    }

    @JavascriptInterface
    fun notifyCursorChanged(lineText: String?, line: Int, column: Int, stateJson: String?) {
        editor.handleCursorChanged(lineText.orEmpty(), line, column, stateJson)
    }

    @JavascriptInterface
    fun notifyBreakpointChanged(line: Int, enabled: Boolean, stateJson: String?) {
        editor.handleBreakpointChanged(line, enabled, stateJson)
    }

    @JavascriptInterface
    fun notifyGutterLongPress(line: Int, stateJson: String?) {
        editor.handleGutterLongPress(line, stateJson)
    }

    @JavascriptInterface
    fun isGutterLongPressEnabled(): Boolean {
        return editor.bridgeGutterLongPressEnabled()
    }

    @JavascriptInterface
    fun notifyError(message: String?) {
        editor.handleError(message.orEmpty())
    }

    @JavascriptInterface
    fun getTheme(): String {
        return editor.bridgeTheme()
    }

    @JavascriptInterface
    fun isThemeDark(): Boolean {
        return editor.bridgeThemeIsDark()
    }

    @JavascriptInterface
    fun getThemeBackgroundColor(): Int {
        return editor.bridgeThemeBackgroundColor()
    }

    @JavascriptInterface
    fun getThemeForegroundColor(): Int {
        return editor.bridgeThemeForegroundColor()
    }

    @JavascriptInterface
    fun getFontFamily(): String {
        return editor.bridgeFontFamily()
    }

    @JavascriptInterface
    fun getFontDescriptor(): String {
        return editor.bridgeFontDescriptor()
    }

    @JavascriptInterface
    fun isFontLigaturesEnabled(): Boolean {
        return editor.bridgeFontLigaturesEnabled()
    }

    @JavascriptInterface
    fun isFontStylesEnabled(): Boolean {
        return editor.bridgeFontStylesEnabled()
    }

    @JavascriptInterface
    fun isWordWrapEnabled(): Boolean {
        return editor.bridgeWordWrapEnabled()
    }

    @JavascriptInterface
    fun getWordWrapIndentStyle(): String {
        return editor.bridgeWordWrapIndentStyle()
    }

    @JavascriptInterface
    fun isLineNumbersEnabled(): Boolean {
        return editor.bridgeLineNumbersEnabled()
    }

    @JavascriptInterface
    fun isPrintMarginEnabled(): Boolean {
        return editor.bridgePrintMarginEnabled()
    }

    @JavascriptInterface
    fun isIndentGuidesEnabled(): Boolean {
        return editor.bridgeIndentGuidesEnabled()
    }

    @JavascriptInterface
    fun isHighlightIndentGuidesEnabled(): Boolean {
        return editor.bridgeHighlightIndentGuidesEnabled()
    }

    @JavascriptInterface
    fun isSvgGutterIconsEnabled(): Boolean {
        return editor.bridgeSvgGutterIconsEnabled()
    }

    @JavascriptInterface
    fun isCustomScrollbarEnabled(): Boolean {
        return editor.bridgeCustomScrollbarEnabled()
    }

    @JavascriptInterface
    fun isWhitespacesInSelectionEnabled(): Boolean {
        return editor.bridgeWhitespacesInSelectionEnabled()
    }

    @JavascriptInterface
    fun isTouchMagnifierEnabled(): Boolean {
        return editor.bridgeTouchMagnifierEnabled()
    }

    @JavascriptInterface
    fun isScrollbarAutoHideEnabled(): Boolean {
        return editor.bridgeScrollbarAutoHideEnabled()
    }

    @JavascriptInterface
    fun isBreakpointMarkersEnabled(): Boolean {
        return editor.bridgeBreakpointMarkersEnabled()
    }

    @JavascriptInterface
    fun isFoldMarkersEnabled(): Boolean {
        return editor.bridgeFoldMarkersEnabled()
    }

    @JavascriptInterface
    fun getGutterWidthMode(): String {
        return editor.bridgeGutterWidthMode()
    }

    @JavascriptInterface
    fun getLspOptions(): String {
        return editor.bridgeLspOptions()
    }

    @JavascriptInterface
    fun getSmartHintOptions(): String {
        return editor.bridgeSmartHintOptions()
    }

    @JavascriptInterface
    fun isJavaDiagnosticsSupported(): Boolean {
        return editor.bridgeJavaDiagnosticsSupported()
    }

    @JavascriptInterface
    fun requestJavaDiagnostics(requestJson: String?): String {
        return editor.bridgeRequestJavaDiagnostics(requestJson.orEmpty())
    }

    @JavascriptInterface
    fun cancelJavaDiagnostics(requestId: String?): String {
        return editor.bridgeCancelJavaDiagnostics(requestId.orEmpty())
    }

    @JavascriptInterface
    fun getJavaDiagnosticsState(): String {
        return editor.bridgeJavaDiagnosticsState()
    }

    @JavascriptInterface
    fun startLspProcess(providerId: String?): String {
        return editor.bridgeStartLspProcess(providerId.orEmpty())
    }

    @JavascriptInterface
    fun sendLspProcessMessage(sessionId: String?, messageJson: String?): String {
        return editor.bridgeSendLspProcessMessage(sessionId.orEmpty(), messageJson.orEmpty())
    }

    @JavascriptInterface
    fun markLspProcessReady(sessionId: String?): String {
        return editor.bridgeMarkLspProcessReady(sessionId.orEmpty())
    }

    @JavascriptInterface
    fun stopLspProcess(sessionId: String?): String {
        return editor.bridgeStopLspProcess(sessionId.orEmpty())
    }

    @JavascriptInterface
    fun getPinchToZoomStrategy(): String {
        return editor.bridgePinchToZoomStrategy()
    }

    @JavascriptInterface
    fun shouldForceJsInitThrow(): Boolean {
        return AceEditorTestHooks.shouldForceJsInitThrow()
    }

    @JavascriptInterface
    fun showSoftInput() {
        editor.showSoftInput()
    }

    @JavascriptInterface
    fun hideSoftInput() {
        editor.hideSoftInput()
    }

    @JavascriptInterface
    fun startActionMode(
        left: Double,
        top: Double,
        right: Double,
        bottom: Double,
        hasSelection: Boolean,
        selectAll: Boolean,
    ) {
        editor.startActionMode(left, top, right, bottom, hasSelection, selectAll)
    }

    /** The insertion toolbar (paste, select all) at the cursor, without a selection (Roadmap-Ace-1.44.0.md A2-10). */
    @JavascriptInterface
    fun startInsertionActionMode(left: Double, top: Double, right: Double, bottom: Double) {
        editor.startActionMode(left, top, right, bottom, hasSelection = false, selectAll = false, insertion = true)
    }

    @JavascriptInterface
    fun finishActionMode() {
        editor.finishActionMode()
    }

    @JavascriptInterface
    fun performLongPressFeedback() {
        editor.performLongPressFeedback()
    }

    @JavascriptInterface
    fun handlePinchZoom(scaleFactor: Double, focusX: Double, focusY: Double, phase: String?) {
        editor.handleBridgePinchZoom(scaleFactor, focusX, focusY, phase.orEmpty())
    }

    @JavascriptInterface
    fun read(uri: String?): String {
        val requestedUri = uri.orEmpty()
        editor.bridgeProjectFileText(requestedUri)?.let { text ->
            return JSONObject()
                .put("ok", true)
                .put("uri", requestedUri)
                .put("projectFile", true)
                .put("text", text)
                .toString()
        }
        val normalized = normalizeEditorAssetUri(uri)
        if (normalized == null || !isAllowedReadAsset(normalized)) {
            return JSONObject()
                .put("ok", false)
                .put("uri", uri.orEmpty())
                .put("error", "Asset read is not allowed")
                .toString()
        }
        return runCatching {
            editor.pluginContext.assets.open("$EDITOR_ASSET_ROOT/$normalized").bufferedReader(Charsets.UTF_8).use { reader ->
                JSONObject()
                    .put("ok", true)
                    .put("uri", uri.orEmpty())
                    .put("asset", normalized)
                    .put("text", reader.readText())
                    .toString()
            }
        }.getOrElse { error ->
            JSONObject()
                .put("ok", false)
                .put("uri", uri.orEmpty())
                .put("asset", normalized)
                .put("error", error.message ?: error.javaClass.simpleName)
                .toString()
        }
    }

    @JavascriptInterface
    fun write(uri: String?, text: String?): String {
        return unavailableFileAccess(uri)
    }

    private fun unavailableFileAccess(uri: String?): String {
        return JSONObject()
            .put("ok", false)
            .put("uri", uri.orEmpty())
            .put("error", "File access is not available from the ACE editor bridge")
            .toString()
    }

    private fun normalizeEditorAssetUri(uri: String?): String? {
        var value = uri.orEmpty().trim().replace('\\', '/')
        if (value.isEmpty()) {
            return null
        }
        if (value.startsWith("./")) {
            value = value.removePrefix("./")
        }
        val androidAssetPrefix = "file:///android_asset/$EDITOR_ASSET_ROOT/"
        if (value.startsWith(androidAssetPrefix)) {
            value = value.removePrefix(androidAssetPrefix)
        }
        if (value.startsWith("$EDITOR_ASSET_ROOT/")) {
            value = value.removePrefix("$EDITOR_ASSET_ROOT/")
        }
        if (value.startsWith("/") || value.contains('\u0000')) {
            return null
        }
        val parts = value.split('/')
        if (parts.any { it.isEmpty() || it == "." || it == ".." }) {
            return null
        }
        return value
    }

    private fun isAllowedReadAsset(path: String): Boolean {
        if (path == "autojs6/types/lib.autojs6.extra.d.ts" || path in GENERATED_DECLARATION_ASSETS) {
            return true
        }
        if (!path.startsWith("autojs6/typescript/")) {
            return false
        }
        val name = path.removePrefix("autojs6/typescript/")
        return name.matches(Regex("[A-Za-z0-9_.-]+\\.d\\.ts"))
    }

    private companion object {
        const val EDITOR_ASSET_ROOT = "editor/ace-builds-1.44.0"
        val GENERATED_DECLARATION_ASSETS = setOf(
            "autojs6/types/generated/manifest.json",
            "autojs6/types/generated/lib.autojs6.core.d.ts",
            "autojs6/types/generated/lib.autojs6.android.d.ts",
            "autojs6/types/generated/lib.autojs6.libraries.d.ts",
            "autojs6/types/generated/lib.autojs6.resources.d.ts",
            "autojs6/types/generated/lib.autojs6.main-app.d.ts",
            "autojs6/types/generated/lib.autojs6.jsox-array.d.ts",
            "autojs6/types/generated/lib.autojs6.jsox-number.d.ts",
            "autojs6/types/generated/lib.autojs6.jsox-math.d.ts",
        )
    }
}
