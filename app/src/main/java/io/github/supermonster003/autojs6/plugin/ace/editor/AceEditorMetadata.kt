package io.github.supermonster003.autojs6.plugin.ace.editor

/** Runtime-safe metadata. This object must not reference the compile-only editor API. */
internal object AceEditorMetadata {
    const val PLUGIN_ID = "ace-editor"
    const val ENGINE = "editor"
    const val VARIANT = "ace"
    const val CONTRACT_VERSION = 7
    const val REQUIRED_HOST_VERSION_CODE = 5352
    const val CAPABILITY_CONTRACT_VERSION = "contractVersion"

    val CAPABILITIES = listOf(
        "breakpoints",
        "codeActions",
        "codeFolding",
        "embeddedView",
        "definitionNavigation",
        "fonts",
        // AutoJs6 3-Probe Debugger P8.6: long presses on line numbers reach hosts that list the callback.
        "gutterLongPress",
        "projectDiagnostics",
        "projectRename",
        "semanticCompletion",
        "settings",
        "textMirror",
        "themes",
    )
}
