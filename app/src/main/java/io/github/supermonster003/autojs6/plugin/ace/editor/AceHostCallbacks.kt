package io.github.supermonster003.autojs6.plugin.ace.editor

import android.os.Bundle
import org.autojs.plugin.editor.api.EditorPluginCallback
import org.autojs.plugin.editor.api.EditorPluginContract
import org.autojs.plugin.editor.api.EditorPluginState

/**
 * Optional host callbacks that the editor API gained without a new contract version (AutoJs6 3-Probe Debugger P8.6).
 * A plugin declaring a newer contract would be refused by every earlier host (AutoJs6 6.8.0 accepts 1..7), so the host
 * names the callbacks it handles in `EditorPluginSessionConfig.extras` under
 * [EditorPluginContract.EXTRA_HOST_CALLBACKS]; earlier hosts name none and their callback interface lacks the methods.
 * The constants are inlined at compile time; no class of the editor API that earlier hosts lack is referenced here.
 * zh-CN: 编辑器 API 不升契约版本追加的可选宿主回调 (AutoJs6 3-Probe Debugger P8.6). 声明更新契约的插件会被此前所有宿主拒绝
 * (AutoJs6 6.8.0 接受 1..7), 所以宿主在 `EditorPluginSessionConfig.extras` 的 [EditorPluginContract.EXTRA_HOST_CALLBACKS]
 * 下列出它处理的回调; 旧宿主一个也不列, 它的回调接口也没有这些方法. 常量在编译时内联, 这里不引用旧宿主没有的 API 类.
 */
internal object AceHostCallbacks {

    /** Whether the host lists [EditorPluginContract.HOST_CALLBACK_GUTTER_LONG_PRESS]. zh-CN: 宿主是否列出行号长按回调. */
    fun handlesGutterLongPress(extras: Bundle?): Boolean =
        handlesGutterLongPress(runCatching { extras?.getStringArrayList(EditorPluginContract.EXTRA_HOST_CALLBACKS) }.getOrNull())

    fun handlesGutterLongPress(hostCallbacks: Collection<String>?): Boolean =
        hostCallbacks?.contains(EditorPluginContract.HOST_CALLBACK_GUTTER_LONG_PRESS) == true
}

/**
 * The only caller of [EditorPluginCallback.onGutterLongPress]. Kept apart so that, on hosts without the method, only
 * this small class holds the unresolved reference and is loaded only after the host listed the callback.
 * zh-CN: [EditorPluginCallback.onGutterLongPress] 的唯一调用处. 单独成类, 在没有该方法的宿主上只有这个小类带着无法解析的引用,
 * 并且只在宿主列出该回调之后才加载.
 */
internal object AceGutterLongPressRelay {

    /**
     * Tells the host; false when its callback lacks the method after all, the session then stops reporting long presses.
     * zh-CN: 告知宿主; 宿主回调实际没有该方法时返回 false, 会话随即停止上报长按.
     */
    fun deliver(callback: EditorPluginCallback, line: Int, state: EditorPluginState): Boolean = try {
        callback.onGutterLongPress(line, state)
        true
    } catch (_: LinkageError) {
        false
    }
}
