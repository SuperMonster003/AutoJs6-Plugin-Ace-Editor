package io.github.supermonster003.autojs6.plugin.ace.editor

import org.autojs.plugin.editor.api.EditorPluginCallback
import org.autojs.plugin.editor.api.EditorPluginContract
import org.autojs.plugin.editor.api.EditorPluginCursor
import org.autojs.plugin.editor.api.EditorPluginSelection
import org.autojs.plugin.editor.api.EditorPluginState
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

/** AutoJs6 3-Probe Debugger P8.6: the gutter long press reaches only hosts that list it. */
class AceHostCallbacksTest {

    @Test
    fun gutterLongPressNeedsTheHostToListIt() {
        assertFalse("earlier hosts give no extras", AceHostCallbacks.handlesGutterLongPress(null as Collection<String>?))
        assertFalse(AceHostCallbacks.handlesGutterLongPress(emptyList()))
        assertFalse(AceHostCallbacks.handlesGutterLongPress(listOf("somethingElse")))
        assertTrue(AceHostCallbacks.handlesGutterLongPress(listOf("somethingElse", "gutterLongPress")))
    }

    @Test
    fun namesMatchTheEditorApi() {
        assertEquals("org.autojs.plugin.editor.HOST_CALLBACKS", EditorPluginContract.EXTRA_HOST_CALLBACKS)
        assertEquals("gutterLongPress", EditorPluginContract.HOST_CALLBACK_GUTTER_LONG_PRESS)
        assertTrue(EditorPluginContract.CAPABILITY_GUTTER_LONG_PRESS in AceEditorMetadata.CAPABILITIES)
    }

    @Test
    fun contractStaysLoadableOnEarlierHosts() {
        // AutoJs6 6.8.0 accepts editor contracts 1..7 and requires nothing newer for the gutter long press.
        assertEquals(7, AceEditorMetadata.CONTRACT_VERSION)
        assertEquals(5352, AceEditorMetadata.REQUIRED_HOST_VERSION_CODE)
    }

    @Test
    fun relayDeliversTheLineToTheHost() {
        val lines = mutableListOf<Int>()
        val host = object : EditorPluginCallback {
            override fun onGutterLongPress(line: Int, state: EditorPluginState) {
                lines += line
            }
        }
        assertTrue(AceGutterLongPressRelay.deliver(host, 12, state()))
        assertEquals(listOf(12), lines)
    }

    @Test
    fun relayReportsAHostWithoutTheMethod() {
        val host = object : EditorPluginCallback {
            override fun onGutterLongPress(line: Int, state: EditorPluginState) {
                throw NoSuchMethodError("onGutterLongPress")
            }
        }
        assertFalse(AceGutterLongPressRelay.deliver(host, 0, state()))
    }

    private fun state() = EditorPluginState(
        text = "",
        dirty = false,
        canUndo = false,
        canRedo = false,
        lineCount = 1,
        cursor = EditorPluginCursor.EMPTY,
        selection = EditorPluginSelection.EMPTY,
        selectedText = "",
        breakpoints = emptyList(),
        firstVisibleLine = 0,
        firstVisibleColumn = 0,
    )
}
