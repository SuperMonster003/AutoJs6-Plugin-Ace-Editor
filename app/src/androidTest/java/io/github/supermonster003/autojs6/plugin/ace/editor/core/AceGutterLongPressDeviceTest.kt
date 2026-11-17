package io.github.supermonster003.autojs6.plugin.ace.editor.core

import android.os.Bundle
import android.util.Log
import androidx.test.ext.junit.runners.AndroidJUnit4
import java.util.Collections
import org.autojs.plugin.editor.api.EditorPluginCallback
import org.autojs.plugin.editor.api.EditorPluginContract
import org.autojs.plugin.editor.api.EditorPluginState
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

/**
 * AutoJs6 3-Probe Debugger P8.6: a finger resting on a line number reaches a host that lists the gutter long press
 * callback in its session extras (the host opens its breakpoint menu), with real touches injected like fingers. A
 * host that lists nothing (AutoJs6 6.8.0 and earlier) keeps the old behavior: the held touch does nothing. Taps on
 * the gutter toggle breakpoints and long presses in the text select words either way.
 *
 * Each case logs one line under the tag AutoJs6AceGutter: PASS or FAIL with the case name and the key values.
 */
@RunWith(AndroidJUnit4::class)
class AceGutterLongPressDeviceTest {

    private class RecordingHost : EditorPluginCallback {
        val longPresses: MutableList<Int> = Collections.synchronizedList(mutableListOf())

        override fun onGutterLongPress(line: Int, state: EditorPluginState) {
            longPresses += line
        }
    }

    @Test
    fun longPressOnALineNumberReachesAHostThatListsIt() {
        val host = RecordingHost()
        val extras = Bundle().apply {
            putStringArrayList(
                EditorPluginContract.EXTRA_HOST_CALLBACKS,
                arrayListOf(EditorPluginContract.HOST_CALLBACK_GUTTER_LONG_PRESS),
            )
        }
        AceDeviceTestHarness.open(DOCUMENT, extras = extras, hostCallback = host).use { editor ->
            editor.moveCursorTo(1, 2)
            editor.longPress(editor.gutterPoint(3))
            val reported = editor.waitFor(3_000L) { host.longPresses.isNotEmpty() }
            check(
                "long press reported",
                reported && host.longPresses.toList() == listOf(3),
                "rows=${host.longPresses.toList()}",
            )
            check("long press toggles nothing", !editor.hasBreakpoint(3), "breakpoint=${editor.hasBreakpoint(3)}")
            check("long press keeps the cursor", editor.cursor() == 1 to 2, "cursor=${editor.cursor()}")

            editor.tap(editor.gutterPoint(4))
            val toggled = editor.waitFor(2_000L) { editor.hasBreakpoint(4) }
            check("tap toggles", toggled && host.longPresses.size == 1, "breakpoint=$toggled rows=${host.longPresses.toList()}")

            editor.longPress(editor.point(6, 3))
            val selected = editor.waitFor(2_000L) { editor.selectedText().isNotEmpty() }
            check(
                "text long press selects a word",
                selected && host.longPresses.size == 1,
                "selected='${editor.selectedText()}' rows=${host.longPresses.toList()}",
            )
        }
    }

    @Test
    fun hostsThatListNothingKeepTheHeldTouch() {
        val host = RecordingHost()
        AceDeviceTestHarness.open(DOCUMENT, hostCallback = host).use { editor ->
            editor.longPress(editor.gutterPoint(3))
            Thread.sleep(1_000L)
            check("held touch reports nothing", host.longPresses.isEmpty(), "rows=${host.longPresses.toList()}")
            check("held touch toggles nothing", !editor.hasBreakpoint(3), "breakpoint=${editor.hasBreakpoint(3)}")
            editor.tap(editor.gutterPoint(4))
            val toggled = editor.waitFor(2_000L) { editor.hasBreakpoint(4) }
            check("tap toggles", toggled, "breakpoint=$toggled")
        }
    }

    private fun check(name: String, passed: Boolean, detail: String) {
        Log.i(TAG, "${if (passed) "PASS" else "FAIL"} $name: $detail")
        if (!passed) {
            assertTrue("$name: $detail", passed)
        }
    }

    private companion object {
        const val TAG = "AutoJs6AceGutter"
        val DOCUMENT = (0 until 30).joinToString("\n") { row -> "var value$row = alpha + beta; // line $row" }
    }
}
