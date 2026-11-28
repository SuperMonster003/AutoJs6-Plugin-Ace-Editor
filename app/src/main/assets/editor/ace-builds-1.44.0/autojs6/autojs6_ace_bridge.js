(function(global) {
    "use strict";

    var bridge = global.autojs || {};
    // Typed for tools/ace-lsp/typecheck-ace-bridge.mjs (Roadmap-Ace-1.44.0.md A6-2).
    /** @type {import("ace-builds").Ace.Editor} */
    var editor = null;
    /** @type {import("ace-builds").Ace.EditSession} */
    var session = null;
    /** @type {typeof import("ace-builds-internal/range").Range} */
    var Range = null;
    var staticCompleter = null;
    var lspCompletionCompleter = null;
    var lspCompletionRefreshController = null;
    var lspClient = null;
    var lastPublishedLspStateJson = "";
    var lspWarmUpHandle = null;
    var lspWarmUpUsesIdleCallback = false;
    var deferredStaticIndexHandle = null;
    var deferredStaticIndexUsesIdleCallback = false;
    var deferredStaticIndexState = {
        status: "idle",
        durationMs: 0,
        globalCount: 0,
        moduleCount: 0,
        error: ""
    };
    var tooltipController = null;
    var signatureHelpController = null;
    var dirty = false;
    var suppressChange = false;
    var documentLongLineSafetyMode = false;
    var documentPath = "file:///autojs6/current.js";
    var documentAceMode = "ace/mode/javascript";
    var preferredWordWrapEnabled = false;
    var breakpoints = [];
    var lineNumbersEnabled = true;
    var breakpointMarkersEnabled = true;
    var foldMarkersEnabled = true;
    var indentGuidesEnabled = true;
    // Ace 1.44.0 display options (Roadmap-Ace-1.44.0.md A5-1 to A5-4); the host exposes them in A7.
    var highlightIndentGuidesEnabled = true;
    var foldRequestSerial = 0;
    var pendingFoldRequest = null;
    var gutterWidthMode = "dynamic";
    var debugMarker = null;
    var storedReplacement = "";
    var scrollNotifyTimer = null;
    var stateNotifyTimer = null;
    var stateNotifyEventName = "";
    var textNotifyTimer = null;
    var textNotifyIncludeText = false;
    var cursorNotifyTimer = null;
    var cursorNotifySuppressionDepth = 0;
    var actionModeNotifyTimer = null;
    var memberCompletionRestartTimer = null;
    var liveCompletionTimer = null;
    var smartHintOptions = null;
    // True while the last completion request came from Ctrl-Space or the TAB long press (see installCompletionPopupStates).
    var explicitCompletionRequested = false;
    // True between an IME compositionstart and compositionend (see installCompletionPopupStates).
    var imeCompositionActive = false;
    // Same-symbol highlights (see installSymbolHighlights).
    var symbolHighlightGroup = null;
    var symbolHighlightTimer = null;
    var symbolHighlightSerial = 0;
    // At most one highlight request is in flight; a cursor move meanwhile is served when it returns.
    var symbolHighlightInFlight = false;
    var symbolHighlightPendingPosition = null;
    var fontMetricsRefreshTimer = null;
    var fontMetricsRefreshFrameScheduled = false;
    var fontMetricsReadySerial = 0;
    var bundledFontLoadPending = false;
    var bundledFontLoadSettled = false;
    var bundledFontLoadTimer = null;
    var lastActionModeSelectedText = "";
    var nativeActionModeActive = false;
    var selectionMenuSuppressed = false;
    var textMutationSelectionMenuSuppressUntil = 0;
    var lastStateNotifyAt = 0;
    var lastTextNotifyAt = 0;
    var lastCursorNotifyAt = 0;
    var resizeScheduled = false;
    var resizeFallbackTimer = null;
    var resizeReason = "";
    var cursorRevealSuppressUntil = 0;
    var firstPaintNotified = false;
    var firstPaintRequestStartedAt = 0;
    var firstPaintStableFrames = 0;
    var firstPaintLastSignature = "";
    var firstPaintBlocked = false;
    var firstPaintBlockReason = "";
    var lastSelectionBrowseScrollAt = 0;
    var lastSelectionChangedAt = 0;
    var lastSelectionActionModeStartedAt = 0;
    var lastTouchClientX = -1;
    var lastTouchClientY = -1;
    var lastTouchAt = 0;
    var currentFontSizeSp = 14;
    var bridgePinchZoomActive = false;
    var bridgePinchZoomStartDistance = 0;
    var bridgePinchZoomBaseFontSizeSp = 14;
    var bridgePinchZoomCurrentFontSizeSp = 14;
    var bridgePinchZoomLastFocus = { x: 0, y: 0 };
    var bridgePinchZoomAnchor = null;
    var bridgePinchZoomSelectionRange = null;
    var bridgePinchPostTouchSuppressUntil = 0;
    var bridgePinchSelectionSuppressUntil = 0;
    var bridgePinchKeptSelectionRange = null;
    var bridgePinchActionModeTimer = null;
    var bridgePinchImeSuppressUntil = 0;
    var bridgePinchImeRestoreTimer = null;
    var bridgePinchImeElement = null;
    var bridgePinchImeElementWasReadOnly = false;
    var programmaticScrollUntil = 0;
    var foldTapCandidate = null;
    // Touch behavior of the Ace 1.4.12 Auto.js build on top of Ace 1.44.0 (autojs6/mobile/).
    var mobileOverlay = null;
    var touchMagnifierEnabled = false;
    // Whether the host handles long presses on the gutter (3-Probe Debugger P8.6), read once while the page starts.
    var gutterLongPressEnabled = false;
    // When a finger last touched the editor; a context menu right after it did not come from a mouse.
    var lastTouchStartTime = 0;
    // A finger drags the cursor or the selection anchor (reported by the overlay).
    var touchHandleDragActive = false;
    var scrollbarAutoHideEnabled = true;
    var scrollbarDragActive = false;
    var scrollbarHideTimers = { v: null, h: null };
    var gutterFoldClickSuppressUntil = 0;
    var imeTextInputSelectionWindow = {
        installed: false,
        element: null,
        value: "",
        start: -1,
        end: -1
    };
    var imeTextInputSelectionSyncing = false;
    var lastImeTextInputSelectionNotifyAt = 0;
    var imeTextInputSelectionSuppressUntil = 0;
    var imeTextInputSelectionSuppressReason = "";
    var BUNDLED_FONT_FAMILY = '"Iosevka", monospace';
    var SYSTEM_FONT_FAMILY = "monospace";
    var DEFAULT_FONT_FAMILY = BUNDLED_FONT_FAMILY;
    var fontDescriptorRequestSerial = 0;
    var installedFontLoads = Object.create(null);
    var activeInstalledFontFace = null;
    var pendingFontDescriptorLoad = null;
    var STATE_NOTIFY_THROTTLE_MS = 100;
    var TEXT_NOTIFY_THROTTLE_MS = 100;
    var CURSOR_NOTIFY_THROTTLE_MS = 50;
    var ACTION_MODE_NOTIFY_THROTTLE_MS = 0;
    var SELECTION_BROWSE_REVEAL_SUPPRESS_MS = 1600;
    var ACTION_MODE_SCROLL_SUPPRESS_GRACE_MS = 650;
    var TEXT_MUTATION_SELECTION_MENU_SUPPRESS_MS = 1200;
    var TOUCH_ANCHOR_MAX_AGE_MS = 2500;
    var FOLD_TAP_TOUCH_SLOP_SQUARED = 100;
    var IME_TEXT_INPUT_PROGRAMMATIC_SELECTION_SUPPRESS_MS = 800;
    var FIRST_PAINT_STABLE_FRAME_COUNT = 3;
    var FIRST_PAINT_MAX_WAIT_MS = 1800;
    var BUNDLED_FONT_LOAD_TIMEOUT_MS = 5000;
    var FONT_LOAD_TIMEOUT_MS = 30000;
    // Ace truncates a rendered line at Text.MAX_LINE_LENGTH (10000) and appends an
    // expand button, which renders the whole line on demand. Text mode emits the
    // whole line as one token, so lines of a wrongly decoded file longer than the
    // trigger are clipped harder here (Roadmap-Ace-1.44.0.md A6-4 evaluates relying
    // on MAX_LINE_LENGTH alone).
    // Characters rendered per line in the long line safety mode (Roadmap-Ace-1.44.0.md A6-4).
    var LONG_LINE_SAFETY_RENDER_LIMIT = 4096;
    var BUNDLED_FONT_LOAD_PROBE = '14px "Iosevka"';
    var INSTALLED_FONT_URL_PREFIX = "https://appassets.androidplatform.net/autojs6-fonts/";
    var PINCH_CURSOR_REVEAL_SUPPRESS_MS = 3000;
    var PINCH_IME_SUPPRESS_MS = 1800;
    var PINCH_POST_TOUCH_SUPPRESS_MS = 650;
    var PINCH_CURSOR_RESTORE_MS = 700;
    var MIN_FONT_SIZE_SP = 1;
    var MAX_FONT_SIZE_SP = 96;
    var DARK_ACE_THEMES = {
        "ace/theme/ambiance": true,
        "ace/theme/chaos": true,
        "ace/theme/clouds_midnight": true,
        "ace/theme/cobalt": true,
        "ace/theme/dracula": true,
        "ace/theme/gob": true,
        "ace/theme/gruvbox": true,
        "ace/theme/idle_fingers": true,
        "ace/theme/kr_theme": true,
        "ace/theme/merbivore": true,
        "ace/theme/merbivore_soft": true,
        "ace/theme/mono_industrial": true,
        "ace/theme/monokai": true,
        "ace/theme/nord_dark": true,
        "ace/theme/pastel_on_dark": true,
        "ace/theme/solarized_dark": true,
        "ace/theme/terminal": true,
        "ace/theme/tomorrow_night": true,
        "ace/theme/tomorrow_night_blue": true,
        "ace/theme/tomorrow_night_bright": true,
        "ace/theme/tomorrow_night_eighties": true,
        "ace/theme/twilight": true,
        "ace/theme/vibrant_ink": true,
        "ace/theme/visual_studio_dark": true
    };

    function cleanDocumentFileName(fileName) {
        return String(fileName || "").replace(/[?#].*$/, "").toLowerCase();
    }

    function resolveAceMode(fileName) {
        var clean = cleanDocumentFileName(fileName);
        if (/\.json$/.test(clean)) {
            return "ace/mode/json";
        }
        if (/\.py$/.test(clean)) {
            return "ace/mode/python";
        }
        if (/\.lua$/.test(clean)) {
            return "ace/mode/lua";
        }
        if (/\.java$/.test(clean)) {
            return "ace/mode/java";
        }
        if (/\.(?:kt|kts)$/.test(clean)) {
            return "ace/mode/kotlin";
        }
        if (/\.tsx$/.test(clean)) {
            return "ace/mode/tsx";
        }
        if (/\.(?:ts|mts|cts)$/.test(clean)) {
            return "ace/mode/typescript";
        }
        if (/\.jsx$/.test(clean)) {
            return "ace/mode/jsx";
        }
        if (/\.(?:js|mjs|cjs)$/.test(clean)) {
            return "ace/mode/javascript";
        }
        // Highlighting only (AutoJs6 feedback-680 P39): no worker and no language service, see
        // shouldUseAceWorkerForMode and languageIdForMode. SVG is XML.
        if (/\.(?:html|htm)$/.test(clean)) {
            return "ace/mode/html";
        }
        if (/\.(?:xml|svg)$/.test(clean)) {
            return "ace/mode/xml";
        }
        if (/\.css$/.test(clean)) {
            return "ace/mode/css";
        }
        return "ace/mode/text";
    }

    function aceModeId(activeSession) {
        try {
            var mode = activeSession && typeof activeSession.getMode === "function" ?
                activeSession.getMode() : null;
            return String(mode && mode.$id || "");
        } catch (ignore) {
            return "";
        }
    }

    // The mode the session shows or is loading. setMode sets $modeId at once and the mode itself only when its file
    // has loaded, and a load that finishes applies its mode unless $modeId has changed since. Comparing with the mode
    // in effect would skip a switch while another load is still running: the page's first mode (JavaScript) or a mode
    // asked for a moment earlier then took over a plain-text document (AutoJs6 feedback-680 P39, Q222).
    function pendingAceModeId(activeSession) {
        var pending = activeSession && activeSession.$modeId;
        return pending ? String(pending) : aceModeId(activeSession);
    }

    function isJavaScriptFamilyMode(modeId) {
        modeId = String(modeId || "");
        return modeId === "ace/mode/javascript" ||
            modeId === "ace/mode/jsx" ||
            modeId === "ace/mode/typescript" ||
            modeId === "ace/mode/tsx";
    }

    function isJavaScriptFamilySession(activeSession) {
        return isJavaScriptFamilyMode(aceModeId(activeSession));
    }

    function languageIdForMode(modeId) {
        modeId = String(modeId || "");
        if (modeId === "ace/mode/javascript" || modeId === "ace/mode/jsx") {
            return "javascript";
        }
        if (modeId === "ace/mode/typescript" || modeId === "ace/mode/tsx") {
            return "typescript";
        }
        if (modeId === "ace/mode/python") {
            return "python";
        }
        if (modeId === "ace/mode/lua") {
            return "lua";
        }
        if (modeId === "ace/mode/java") {
            return "java";
        }
        if (modeId === "ace/mode/kotlin") {
            return "kotlin";
        }
        if (modeId === "ace/mode/json") {
            return "json";
        }
        return "text";
    }

    function languageIdForSession(activeSession) {
        return languageIdForMode(aceModeId(activeSession));
    }

    function supportsStaticIndexMode(modeId) {
        var language = languageIdForMode(modeId);
        return language === "javascript" || language === "typescript" ||
            language === "python" || language === "lua" ||
            language === "java" || language === "kotlin";
    }

    function supportsStaticIndexSession(activeSession) {
        return supportsStaticIndexMode(aceModeId(activeSession));
    }

    // Lua and JSON use Ace's syntax workers (JSON since Roadmap-Ace-1.44.0.md A4-3; the LSP client prefers the
    // json worker's annotations over its JSON.parse fallback once the worker answers).
    function shouldUseAceWorkerForMode(modeId) {
        return modeId === "ace/mode/lua" || modeId === "ace/mode/json";
    }

    function applyDocumentWorkerPolicy(modeId) {
        if (!session || typeof session.setUseWorker !== "function") {
            return false;
        }
        var enabled = !documentLongLineSafetyMode && shouldUseAceWorkerForMode(modeId);
        session.setUseWorker(enabled);
        return enabled;
    }

    function applyDocumentAceMode() {
        documentAceMode = resolveAceMode(documentPath);
        if (!session || typeof session.setMode !== "function") {
            return documentAceMode;
        }
        var targetMode = documentLongLineSafetyMode ? "ace/mode/text" : documentAceMode;
        if (documentLongLineSafetyMode || !shouldUseAceWorkerForMode(targetMode)) {
            // Off before the mode changes: a mode that is already loaded starts its worker inside setMode, and the
            // HTML, XML and CSS workers are not shipped.
            applyDocumentWorkerPolicy(targetMode);
        }
        if (pendingAceModeId(session) !== targetMode) {
            session.setMode(targetMode);
        }
        applyDocumentWorkerPolicy(targetMode);
        return targetMode;
    }

    function setDocumentPath(path) {
        var nextPath = String(path || "file:///autojs6/current.js");
        if (nextPath !== documentPath) {
            cancelPendingFoldRequest();
        }
        documentPath = nextPath;
        return applyDocumentAceMode();
    }

    global.AutoJsAceLanguageRouting = {
        apiRuntimeForSession: function(activeSession) {
            var symbols = global.AutoJsAceLocalSymbols;
            var state = lspClient && typeof lspClient.getState === "function" ? lspClient.getState() : {};
            return symbols.resolveApiRuntime(activeSession && activeSession.getValue ? activeSession.getValue() : "",
                documentPath, state.typescriptProfile);
        },
        resolveAceMode: resolveAceMode,
        isJavaScriptFamilyMode: isJavaScriptFamilyMode,
        isJavaScriptFamilySession: isJavaScriptFamilySession,
        languageIdForMode: languageIdForMode,
        languageIdForSession: languageIdForSession,
        supportsStaticIndexMode: supportsStaticIndexMode,
        supportsStaticIndexSession: supportsStaticIndexSession,
        shouldUseAceWorkerForMode: shouldUseAceWorkerForMode
    };

    function callBridge(name, args) {
        try {
            if (bridge && typeof bridge[name] === "function") {
                return bridge[name].apply(bridge, args || []);
            }
        } catch (error) {
            notifyError("Bridge call failed: " + name + ": " + error);
        }
        return null;
    }

    function callBridgeBoolean(name, defaultValue) {
        var value = callBridge(name);
        if (value === null || typeof value === "undefined") {
            return !!defaultValue;
        }
        return value === true || String(value).toLowerCase() === "true";
    }

    function callBridgeString(name, defaultValue) {
        var value = callBridge(name);
        if (value === null || typeof value === "undefined") {
            return String(defaultValue || "");
        }
        return String(value);
    }

    function notifyError(message) {
        try {
            if (bridge && typeof bridge.notifyError === "function") {
                bridge.notifyError(String(message || "Unknown ACE error"));
            }
        } catch (ignore) {
            // Keep the editor usable even if the native bridge is not ready.
        }
    }

    function notifyFatalError(payload) {
        payload = payload || {};
        if (!payload.message) {
            payload.message = "Unknown ACE fatal error";
        }
        try {
            callBridge("notifyEvent", ["fatalError", JSON.stringify(payload)]);
        } finally {
            notifyError(payload.message);
        }
    }

    function notifyCompletionError(message, error) {
        var payload = {
            message: String(message || "ACE completion error"),
            stack: error && error.stack ? String(error.stack) : ""
        };
        callBridge("notifyEvent", ["completionError", JSON.stringify(payload)]);
        notifyError(payload.message);
    }

    function notifyLspError(message, error) {
        var payload = {
            message: String(message || "ACE LSP error"),
            stack: error && error.stack ? String(error.stack) : ""
        };
        callBridge("notifyEvent", ["lspError", JSON.stringify(payload)]);
        notifyError(payload.message);
    }

    function notifyRecoverableError(source, error) {
        var payload = {
            message: String(source || "ACE recoverable error") + ": " + String(error && error.message ? error.message : error),
            source: String(source || ""),
            stack: error && error.stack ? String(error.stack) : ""
        };
        callBridge("notifyEvent", ["recoverableError", JSON.stringify(payload)]);
        notifyError(payload.message);
    }

    function isDarkAceTheme(theme) {
        var themeName = String(theme || "").toLowerCase();
        return Object.prototype.hasOwnProperty.call(DARK_ACE_THEMES, themeName)
            ? DARK_ACE_THEMES[themeName]
            : themeName.indexOf("night") >= 0 || themeName.indexOf("dark") >= 0;
    }

    function applyThemeClass(theme, explicitDark) {
        var dark = typeof explicitDark === "boolean" ? explicitDark : isDarkAceTheme(theme);
        document.documentElement.classList.toggle("ace-theme-dark", dark);
        document.body.classList.toggle("ace-theme-dark", dark);
        return dark;
    }

    function androidColorChannels(color) {
        if (color === null || typeof color === "undefined" || color === "") {
            return null;
        }
        var numeric = Number(color);
        if (!isFinite(numeric)) {
            return null;
        }
        var argb = numeric >>> 0;
        return {
            alpha: (argb >>> 24) & 255,
            red: (argb >>> 16) & 255,
            green: (argb >>> 8) & 255,
            blue: argb & 255
        };
    }

    function cssColorFromAndroid(color, fallback) {
        var channels = androidColorChannels(color);
        if (!channels) {
            return fallback;
        }
        if (channels.alpha === 255) {
            return "rgb(" + channels.red + ", " + channels.green + ", " + channels.blue + ")";
        }
        var alpha = Math.round(channels.alpha / 255 * 1000) / 1000;
        return "rgba(" + channels.red + ", " + channels.green + ", " + channels.blue + ", " + alpha + ")";
    }

    function cssColorFromAndroidWithOpacity(color, opacity, fallback) {
        var channels = androidColorChannels(color);
        if (!channels) {
            return fallback;
        }
        var alpha = Math.round(channels.alpha / 255 * opacity * 1000) / 1000;
        return "rgba(" + channels.red + ", " + channels.green + ", " + channels.blue + ", " + alpha + ")";
    }

    function applyThemePalette(backgroundColor, foregroundColor, isDark) {
        if (!document || !document.documentElement || !document.documentElement.style) {
            return;
        }
        var rootStyle = document.documentElement.style;
        var fallbackBackground = isDark ? "#1e1e1e" : "#f7f8fa";
        var fallbackForeground = isDark ? "#ebebeb" : "#172033";
        rootStyle.setProperty(
            "--autojs6-theme-background",
            cssColorFromAndroid(backgroundColor, fallbackBackground)
        );
        rootStyle.setProperty(
            "--autojs6-theme-foreground",
            cssColorFromAndroid(foregroundColor, fallbackForeground)
        );
        rootStyle.setProperty(
            "--autojs6-theme-border",
            cssColorFromAndroidWithOpacity(
                foregroundColor,
                0.2,
                isDark ? "rgba(235, 235, 235, 0.2)" : "rgba(23, 32, 51, 0.2)"
            )
        );
        rootStyle.setProperty(
            "--autojs6-theme-muted-foreground",
            cssColorFromAndroidWithOpacity(
                foregroundColor,
                0.72,
                isDark ? "rgba(235, 235, 235, 0.72)" : "rgba(23, 32, 51, 0.72)"
            )
        );
        rootStyle.setProperty(
            "--autojs6-theme-caption-foreground",
            cssColorFromAndroidWithOpacity(
                foregroundColor,
                0.88,
                isDark ? "rgba(235, 235, 235, 0.88)" : "rgba(23, 32, 51, 0.88)"
            )
        );
        rootStyle.setProperty(
            "--autojs6-theme-shadow",
            isDark ? "rgba(0, 0, 0, 0.42)" : "rgba(15, 23, 42, 0.2)"
        );
        if (document.documentElement.classList) {
            document.documentElement.classList.add("autojs6-theme-applied");
        }
        if (document.body && document.body.classList) {
            document.body.classList.add("autojs6-theme-applied");
        }
    }

    // The bridge only ever uses Ace's popup Autocomplete (Autocomplete.for), never InlineAutocomplete.
    function popupCompleter() {
        return /** @type {import("ace-builds").Ace.Autocomplete} */ (editor && editor.completer);
    }

    function refreshAutocompletePopupTheme(theme) {
        var completer = popupCompleter();
        var popup = completer && completer.popup;
        if (!popup || typeof popup.setTheme !== "function") {
            return;
        }
        try {
            popup.setTheme(theme);
        } catch (error) {
            notifyRecoverableError("autocompleteTheme", error);
        }
    }

    function applyEditorTheme(theme, explicitDark, backgroundColor, foregroundColor) {
        var nextTheme = theme || "ace/theme/textmate";
        var dark = applyThemeClass(nextTheme, explicitDark);
        applyThemePalette(backgroundColor, foregroundColor, dark);
        editor.setTheme(nextTheme);
        refreshAutocompletePopupTheme(nextTheme);
        return nextTheme;
    }

    function applyFontFamily(fontFamily) {
        var resolved = fontFamily || DEFAULT_FONT_FAMILY;
        if (document && document.documentElement && document.documentElement.style) {
            document.documentElement.style.setProperty("--autojs6-editor-font-family", resolved);
        }
        return resolved;
    }

    function normalizeFontDescriptor(value) {
        var descriptor = value;
        if (typeof descriptor === "string") {
            if (!descriptor.trim()) {
                throw new Error("Font descriptor is empty");
            }
            descriptor = JSON.parse(descriptor);
        }
        if (!descriptor || typeof descriptor !== "object" || Array.isArray(descriptor)) {
            throw new Error("Font descriptor must be a JSON object");
        }

        var source = String(descriptor.source || descriptor.type || "").trim().toLowerCase();
        if (source !== "system" && source !== "bundled" && source !== "installed") {
            throw new Error("Unsupported font descriptor source: " + source);
        }

        var normalized = {
            source: source,
            id: String(descriptor.id || "").trim(),
            family: String(descriptor.family || descriptor.fontFamily || "").trim(),
            url: String(descriptor.url || "").trim(),
            sha256: String(descriptor.sha256 || descriptor.digest || "").trim().toLowerCase(),
            format: String(descriptor.format || "woff2").trim().toLowerCase()
        };

        if (source === "system") {
            normalized.id = normalized.id || "system_monospace";
            normalized.family = "monospace";
            normalized.url = "";
            normalized.sha256 = "";
            return normalized;
        }

        if (source === "bundled") {
            normalized.id = normalized.id || "iosevka";
            if (normalized.id !== "iosevka") {
                throw new Error("Unsupported bundled font: " + normalized.id);
            }
            normalized.family = "Iosevka";
            normalized.url = "";
            normalized.sha256 = "";
            return normalized;
        }

        if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/.test(normalized.id)) {
            throw new Error("Installed font id is missing or invalid");
        }
        if (!normalized.url || normalized.url.length > 4096 || /[\u0000-\u001f\u007f]/.test(normalized.url)) {
            throw new Error("Installed font URL is missing or invalid");
        }
        if (normalized.format !== "woff2") {
            throw new Error("Unsupported installed font format: " + normalized.format);
        }
        if (!/^[a-f0-9]{64}$/.test(normalized.sha256)) {
            throw new Error("Installed font SHA-256 is invalid");
        }
        var expectedUrl = INSTALLED_FONT_URL_PREFIX + encodeURIComponent(normalized.id) + "/" + normalized.sha256 + ".woff2";
        if (normalized.url !== expectedUrl) {
            throw new Error("Installed font URL does not match its verified virtual asset route");
        }
        if (!normalized.family) {
            normalized.family = normalized.id;
        }
        return normalized;
    }

    function fontDescriptorInitialFamily(descriptor) {
        return descriptor && descriptor.source === "system" ? SYSTEM_FONT_FAMILY : DEFAULT_FONT_FAMILY;
    }

    function fontAliasHash(value) {
        var hash = 2166136261;
        var text = String(value || "");
        for (var i = 0; i < text.length; i += 1) {
            hash ^= text.charCodeAt(i);
            hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
        }
        return ("00000000" + (hash >>> 0).toString(16)).slice(-8);
    }

    function installedFontAlias(descriptor) {
        var safeId = descriptor.id.replace(/[^A-Za-z0-9_]/g, "_").slice(0, 48) || "font";
        var identity = [descriptor.id, descriptor.sha256, descriptor.url].join("\n");
        return "AutoJs6Font_" + safeId + "_" + fontAliasHash(identity);
    }

    function cssString(value) {
        return '"' + String(value || "")
            .replace(/\\/g, "\\\\")
            .replace(/"/g, '\\"') + '"';
    }

    function installedFontCacheKey(descriptor) {
        return [descriptor.id, descriptor.sha256, descriptor.url].join("\n");
    }

    function installedFontDecodeError(error) {
        var message = String(error && error.message ? error.message : error || "Installed font decoding failed");
        var wrapped = new Error(message);
        wrapped.autojs6InvalidateInstalledFontCache = true;
        return wrapped;
    }

    function loadInstalledFont(descriptor) {
        if (typeof global.FontFace !== "function" || !document.fonts || typeof document.fonts.add !== "function") {
            throw new Error("This WebView does not support dynamic FontFace loading");
        }

        var cacheKey = installedFontCacheKey(descriptor);
        var cached = installedFontLoads[cacheKey];
        if (cached) {
            return cached.promise;
        }

        var alias = installedFontAlias(descriptor);
        var source = "url(" + cssString(descriptor.url) + ') format("woff2")';
        var face = new global.FontFace(alias, source, {
            style: "normal",
            weight: "400"
        });
        var entry = {
            alias: alias,
            face: face,
            promise: null
        };
        installedFontLoads[cacheKey] = entry;
        try {
            var loadResult = face.load();
            entry.promise = new Promise(function(resolve, reject) {
                var settled = false;
                var timeout = global.setTimeout(function() {
                    if (settled) {
                        return;
                    }
                    settled = true;
                    if (installedFontLoads[cacheKey] === entry) {
                        delete installedFontLoads[cacheKey];
                    }
                    reject(new Error("Timed out while loading installed font"));
                }, FONT_LOAD_TIMEOUT_MS);

                Promise.resolve(loadResult).then(function() {
                    if (settled) {
                        return;
                    }
                    settled = true;
                    global.clearTimeout(timeout);
                    resolve(entry);
                }, function(error) {
                    if (settled) {
                        return;
                    }
                    settled = true;
                    global.clearTimeout(timeout);
                    if (installedFontLoads[cacheKey] === entry) {
                        delete installedFontLoads[cacheKey];
                    }
                    reject(installedFontDecodeError(error));
                });
            });
        } catch (error) {
            delete installedFontLoads[cacheKey];
            throw error;
        }
        return entry.promise;
    }

    function replaceActiveInstalledFontFace(nextFace) {
        if (
            activeInstalledFontFace &&
            activeInstalledFontFace !== nextFace &&
            document.fonts &&
            typeof document.fonts.delete === "function"
        ) {
            try {
                document.fonts.delete(activeInstalledFontFace);
            } catch (ignore) {
                // The loaded face can remain registered without affecting the selected family.
            }
        }
        activeInstalledFontFace = nextFace || null;
    }

    function ensureBundledFontLoaded() {
        if (bundledFontLoadSettled || bundledFontLoadPending) {
            return;
        }
        if (!document.fonts || typeof document.fonts.load !== "function") {
            bundledFontLoadSettled = true;
            return;
        }

        bundledFontLoadPending = true;
        var completed = false;
        var finish = function(error) {
            if (completed) {
                return;
            }
            completed = true;
            bundledFontLoadPending = false;
            bundledFontLoadSettled = true;
            if (bundledFontLoadTimer !== null) {
                global.clearTimeout(bundledFontLoadTimer);
                bundledFontLoadTimer = null;
            }
            if (error) {
                notifyRecoverableError("bundledFontLoad", error);
                return;
            }
            scheduleFontMetricsRefresh("bundled_font_ready");
        };

        var loadResult;
        try {
            loadResult = document.fonts.load(BUNDLED_FONT_LOAD_PROBE);
        } catch (error) {
            finish(error);
            return;
        }
        bundledFontLoadTimer = global.setTimeout(function() {
            finish(new Error("Timed out while loading bundled Iosevka font"));
        }, BUNDLED_FONT_LOAD_TIMEOUT_MS);
        Promise.resolve(loadResult).then(function() {
            finish(null);
        }, finish);
    }

    function applyFontFamilyAndRefresh(fontFamily, reason) {
        var resolved = applyFontFamily(fontFamily);
        if (editor && editor.setOption) {
            editor.setOption("fontFamily", resolved);
            forceRendererCoordinateRefresh(reason || "font_family_changed");
            scheduleFontMetricsRefresh(reason || "font_family_changed");
            scheduleResize(reason || "font_family_changed");
        }
        return resolved;
    }

    function notifyFontChanged(descriptor, cssFamily, alias) {
        callBridge("notifyEvent", [
            "fontChanged",
            JSON.stringify({
                id: descriptor.id,
                source: descriptor.source,
                family: descriptor.family,
                cssFamily: cssFamily,
                alias: alias || ""
            })
        ]);
    }

    function notifyFontLoadError(descriptor, error) {
        var message = String(error && error.message ? error.message : error || "Unknown font load error");
        callBridge("notifyEvent", [
            "fontLoadError",
            JSON.stringify({
                id: descriptor && descriptor.id ? descriptor.id : "",
                source: descriptor && descriptor.source ? descriptor.source : "",
                sha256: descriptor && descriptor.sha256 ? descriptor.sha256 : "",
                error: message,
                recoverable: true,
                invalidateInstalledCache: !!(
                    error && error.autojs6InvalidateInstalledFontCache === true
                )
            })
        ]);
        notifyRecoverableError("fontLoad", error || new Error(message));
    }

    function commitFontDescriptor(descriptor, entry) {
        var cssFamily;
        var alias = "";
        if (descriptor.source === "system") {
            replaceActiveInstalledFontFace(null);
            cssFamily = SYSTEM_FONT_FAMILY;
        } else if (descriptor.source === "bundled") {
            ensureBundledFontLoaded();
            replaceActiveInstalledFontFace(null);
            cssFamily = BUNDLED_FONT_FAMILY;
        } else {
            if (!entry || !entry.face || !entry.alias) {
                throw new Error("Installed font did not finish loading");
            }
            document.fonts.add(entry.face);
            replaceActiveInstalledFontFace(entry.face);
            alias = entry.alias;
            cssFamily = '"' + alias + '", ' + BUNDLED_FONT_FAMILY;
        }
        cssFamily = applyFontFamilyAndRefresh(cssFamily, "font_descriptor_changed");
        notifyStateChanged("fontFamilyChanged");
        notifyFontChanged(descriptor, cssFamily, alias);
        return true;
    }

    function applyFontLoadFallback(descriptor, error) {
        try {
            ensureBundledFontLoaded();
            replaceActiveInstalledFontFace(null);
            applyFontFamilyAndRefresh(BUNDLED_FONT_FAMILY, "font_load_fallback");
            notifyStateChanged("fontFamilyFallback");
        } catch (fallbackError) {
            notifyRecoverableError("fontFallback", fallbackError);
        }
        notifyFontLoadError(descriptor, error);
        return false;
    }

    function clearPendingFontDescriptorLoad(requestSerial) {
        if (pendingFontDescriptorLoad && pendingFontDescriptorLoad.requestSerial === requestSerial) {
            pendingFontDescriptorLoad = null;
        }
    }

    function fallbackWhilePendingFontLoadsForFirstPaint() {
        if (!pendingFontDescriptorLoad) {
            return false;
        }
        if (pendingFontDescriptorLoad.firstPaintFallbackApplied) {
            return false;
        }
        pendingFontDescriptorLoad.firstPaintFallbackApplied = true;
        try {
            ensureBundledFontLoaded();
            replaceActiveInstalledFontFace(null);
            applyFontFamilyAndRefresh(BUNDLED_FONT_FAMILY, "font_first_paint_fallback");
            notifyStateChanged("fontFamilyFirstPaintFallback");
        } catch (error) {
            notifyRecoverableError("fontFirstPaintFallback", error);
        }
        return true;
    }

    function setFontDescriptor(value) {
        var requestSerial = ++fontDescriptorRequestSerial;
        pendingFontDescriptorLoad = null;
        var descriptor;
        try {
            descriptor = normalizeFontDescriptor(value);
        } catch (error) {
            return Promise.resolve(applyFontLoadFallback(null, error));
        }

        if (descriptor.source !== "installed") {
            try {
                return Promise.resolve(commitFontDescriptor(descriptor, null));
            } catch (error) {
                return Promise.resolve(applyFontLoadFallback(descriptor, error));
            }
        }

        var loadPromise;
        try {
            loadPromise = loadInstalledFont(descriptor);
        } catch (error) {
            return Promise.resolve(applyFontLoadFallback(descriptor, error));
        }
        pendingFontDescriptorLoad = {
            requestSerial: requestSerial,
            descriptor: descriptor
        };
        return loadPromise.then(function(entry) {
            if (requestSerial !== fontDescriptorRequestSerial) {
                return false;
            }
            clearPendingFontDescriptorLoad(requestSerial);
            try {
                return commitFontDescriptor(descriptor, entry);
            } catch (error) {
                return applyFontLoadFallback(descriptor, error);
            }
        }, function(error) {
            if (requestSerial !== fontDescriptorRequestSerial) {
                return false;
            }
            clearPendingFontDescriptorLoad(requestSerial);
            return applyFontLoadFallback(descriptor, error);
        });
    }

    function applyFontLigaturesEnabled(enabled) {
        var enabledValue = enabled === true || String(enabled).toLowerCase() === "true";
        if (document && document.documentElement && document.documentElement.style) {
            document.documentElement.style.setProperty(
                "--autojs6-editor-font-ligatures",
                enabledValue ? "normal" : "none"
            );
            document.documentElement.style.setProperty(
                "--autojs6-editor-font-feature-settings",
                enabledValue ? "\"liga\" 1, \"calt\" 1" : "\"liga\" 0, \"calt\" 0"
            );
        }
        return enabledValue;
    }

    function applyFontStylesEnabled(enabled) {
        var enabledValue = enabled === true || String(enabled).toLowerCase() === "true";
        var disabled = !enabledValue;
        if (document && document.documentElement && document.documentElement.classList) {
            document.documentElement.classList.toggle("autojs6-font-styles-disabled", disabled);
        }
        if (document && document.body && document.body.classList) {
            document.body.classList.toggle("autojs6-font-styles-disabled", disabled);
        }
        setEditorContainerClass("autojs6-font-styles-disabled", disabled);
        return enabledValue;
    }

    function notifyFirstPaint() {
        if (firstPaintNotified) {
            return;
        }
        firstPaintNotified = true;
        document.body.classList.add("ace-ready");
        callBridge("notifyEvent", ["firstPaint", lightweightStateJson()]);
        schedulePostFirstPaintWork();
    }

    function schedulePostFirstPaintWork() {
        afterTwoFrames(function() {
            loadDeferredStaticIndexAfterFirstPaint();
            warmUpLspAfterFirstPaint();
        });
    }

    function deferredStaticIndexNow() {
        return global.performance && typeof global.performance.now === "function" ?
            global.performance.now() : Date.now();
    }

    function publishDeferredStaticIndexEvent(name) {
        callBridge("notifyEvent", [name, JSON.stringify(deferredStaticIndexState)]);
    }

    function installDeferredStaticIndex(startedAt) {
        if (!global.AutoJsAceIndices || !global.AutoJsAceCompleter ||
            typeof global.AutoJsAceCompleter.replaceJavaScriptIndex !== "function") {
            throw new Error("Deferred AutoJs6 completion index is unavailable");
        }
        var source = global.AutoJsAceCompleter.replaceJavaScriptIndex(global.AutoJsAceIndices);
        if (!source) {
            throw new Error("Deferred AutoJs6 completion index could not be installed");
        }
        deferredStaticIndexState.status = "ready";
        deferredStaticIndexState.durationMs = Math.max(0, deferredStaticIndexNow() - startedAt);
        deferredStaticIndexState.globalCount = (source.globals || []).length;
        deferredStaticIndexState.moduleCount = Object.keys(source.modules || {}).length;
        deferredStaticIndexState.error = "";
        publishDeferredStaticIndexEvent("deferredStaticIndexReady");
    }

    function loadDeferredStaticIndex() {
        deferredStaticIndexHandle = null;
        deferredStaticIndexUsesIdleCallback = false;
        if (deferredStaticIndexState.status !== "scheduled") {
            return;
        }
        deferredStaticIndexState.status = "loading";
        var startedAt = deferredStaticIndexNow();
        var script = document.createElement("script");
        script.src = "./autojs6/autojs6_indices.js";
        script.async = true;
        script.onload = function() {
            try {
                installDeferredStaticIndex(startedAt);
            } catch (error) {
                deferredStaticIndexState.status = "failed";
                deferredStaticIndexState.durationMs = Math.max(0, deferredStaticIndexNow() - startedAt);
                deferredStaticIndexState.error = String(error && (error.message || error) || error);
                publishDeferredStaticIndexEvent("deferredStaticIndexError");
                notifyRecoverableError("deferredStaticIndexInstall", error);
            }
        };
        script.onerror = function() {
            var error = new Error("Deferred AutoJs6 completion index failed to load");
            deferredStaticIndexState.status = "failed";
            deferredStaticIndexState.durationMs = Math.max(0, deferredStaticIndexNow() - startedAt);
            deferredStaticIndexState.error = error.message;
            publishDeferredStaticIndexEvent("deferredStaticIndexError");
            notifyRecoverableError("deferredStaticIndexLoad", error);
        };
        document.head.appendChild(script);
    }

    function loadDeferredStaticIndexAfterFirstPaint() {
        if (deferredStaticIndexState.status !== "idle") {
            return;
        }
        deferredStaticIndexState.status = "scheduled";
        if (typeof global.requestIdleCallback === "function") {
            deferredStaticIndexUsesIdleCallback = true;
            deferredStaticIndexHandle = global.requestIdleCallback(loadDeferredStaticIndex, { timeout: 1200 });
        } else {
            deferredStaticIndexHandle = setTimeout(loadDeferredStaticIndex, 0);
        }
    }

    function warmUpLspAfterFirstPaint() {
        if (!lspClient || typeof lspClient.warmUp !== "function" || lspWarmUpHandle !== null) {
            return;
        }
        var run = function() {
            lspWarmUpHandle = null;
            lspWarmUpUsesIdleCallback = false;
            try {
                lspClient.warmUp(function(ok, state) {
                    publishLspState(state);
                });
            } catch (error) {
                notifyRecoverableError("lspWarmUp", error);
            }
        };
        if (typeof global.requestIdleCallback === "function") {
            lspWarmUpUsesIdleCallback = true;
            lspWarmUpHandle = global.requestIdleCallback(run, { timeout: 1500 });
        } else {
            lspWarmUpHandle = setTimeout(run, 250);
        }
    }

    function publishLspState(state) {
        if (!state && lspClient && typeof lspClient.getState === "function") {
            state = lspClient.getState();
        }
        if (state) {
            var json = JSON.stringify(state);
            if (json !== lastPublishedLspStateJson) {
                lastPublishedLspStateJson = json;
                callBridge("notifyEvent", ["lspStateChanged", json]);
            }
        }
        return state || null;
    }

    function refreshLspAndPublish(reason) {
        if (lspCompletionRefreshController) {
            lspCompletionRefreshController.cancel();
        }
        return publishLspState(
            lspClient && lspClient.refresh ? lspClient.refresh(reason || "") : null
        );
    }

    function getLspStateAndPublish() {
        return publishLspState(lspClient && lspClient.getState ? lspClient.getState() : null);
    }

    function supportsLspCapability(capability) {
        if (!lspClient) {
            return false;
        }
        if (typeof lspClient.supportsCapability === "function") {
            return lspClient.supportsCapability(String(capability || ""));
        }
        var state = typeof lspClient.getState === "function" ? lspClient.getState() : null;
        return !!(state && Array.isArray(state.capabilities) &&
            state.capabilities.indexOf(String(capability || "")) >= 0);
    }

    function requestDefinitionNavigation(pos) {
        if (!supportsLspCapability("definition") ||
            typeof lspClient.getDefinition !== "function") {
            return false;
        }
        var position = pos || editor.getCursorPosition();
        var lspState = typeof lspClient.getState === "function" ? lspClient.getState() : null;
        if (lspState &&
            (lspState.semanticLanguage === "python" || lspState.semanticLanguage === "lua") &&
            typeof lspClient.getDefinitionAsync === "function") {
            lspClient.getDefinitionAsync(position, function(error, target) {
                publishLspState();
                if (!error) {
                    publishDefinitionNavigationTarget(target);
                }
            });
            return true;
        }
        return publishDefinitionNavigationTarget(lspClient.getDefinition(position));
    }

    function publishDefinitionNavigationTarget(target) {
        publishLspState();
        if (!target || typeof target.uri !== "string" || !target.uri ||
            target.uri.length > 4096 ||
            !isFinite(Number(target.line)) || !isFinite(Number(target.column)) ||
            !isFinite(Number(target.endLine)) || !isFinite(Number(target.endColumn))) {
            return false;
        }
        var currentState = lspClient && typeof lspClient.getState === "function" ?
            lspClient.getState() : null;
        if (currentState && target.uri === currentState.documentUri) {
            jumpTo(Number(target.line), Number(target.column));
            return true;
        }
        callBridge("notifyDefinitionNavigationRequested", [JSON.stringify(target)]);
        return true;
    }

    function requestCurrentDocumentCodeAction(pos) {
        if (!editor || (typeof editor.getReadOnly === "function" && editor.getReadOnly()) ||
            !lspClient || typeof lspClient.getCodeActions !== "function") {
            return false;
        }
        if (!supportsLspCapability("codeActions")) {
            return false;
        }
        var actions = lspClient.getCodeActions(pos || editor.getCursorPosition()) || [];
        publishLspState();
        if (!actions.length || actions.length > 16) {
            return false;
        }
        var payload = JSON.stringify({
            baseLength: session && typeof session.getValue === "function" ?
                String(session.getValue() || "").length : -1,
            actions: actions
        });
        if (!payload || payload.length > 300000) {
            return false;
        }
        callBridge("notifyCurrentDocumentCodeActions", [payload]);
        return true;
    }

    function requestProjectRename(pos) {
        if (!editor || (typeof editor.getReadOnly === "function" && editor.getReadOnly()) ||
            !lspClient || typeof lspClient.getRename !== "function") {
            return false;
        }
        if (!supportsLspCapability("rename")) {
            return false;
        }
        var candidate = lspClient.getRename(pos || editor.getCursorPosition());
        publishLspState();
        if (!candidate || typeof candidate.symbolName !== "string" ||
            !Array.isArray(candidate.files) || candidate.files.length < 2 ||
            candidate.files.length > 128) {
            return false;
        }
        var payload = JSON.stringify({
            baseLength: session && typeof session.getValue === "function" ?
                String(session.getValue() || "").length : -1,
            symbolName: candidate.symbolName,
            files: candidate.files
        });
        if (!payload || payload.length > 1000000) {
            return false;
        }
        callBridge("notifyProjectRenameRequested", [payload]);
        return true;
    }

    function destroyLspClient() {
        if (memberCompletionRestartTimer !== null) {
            clearTimeout(memberCompletionRestartTimer);
            memberCompletionRestartTimer = null;
        }
        if (lspCompletionRefreshController) {
            lspCompletionRefreshController.destroy();
            lspCompletionRefreshController = null;
        }
        if (lspWarmUpHandle !== null) {
            if (lspWarmUpUsesIdleCallback && typeof global.cancelIdleCallback === "function") {
                global.cancelIdleCallback(lspWarmUpHandle);
            } else {
                clearTimeout(lspWarmUpHandle);
            }
            lspWarmUpHandle = null;
            lspWarmUpUsesIdleCallback = false;
        }
        if (lspClient && typeof lspClient.destroy === "function") {
            lspClient.destroy();
            publishLspState(lspClient.getState ? lspClient.getState() : null);
        }
    }

    function afterTwoFrames(callback) {
        var raf = global.requestAnimationFrame || function(run) { return setTimeout(run, 16); };
        raf(function() {
            raf(callback);
        });
    }

    function colorLuminance(color) {
        color = String(color || "").toLowerCase();
        if (!color || color === "transparent") {
            return 0;
        }
        var match = /rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)(?:\s*,\s*([0-9.]+))?\s*\)/.exec(color);
        if (!match) {
            return null;
        }
        var alpha = match[4] === undefined ? 1 : Number(match[4]);
        if (alpha === 0) {
            return 0;
        }
        var r = Number(match[1]) || 0;
        var g = Number(match[2]) || 0;
        var b = Number(match[3]) || 0;
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    function isDarkCssColor(color) {
        var luminance = colorLuminance(color);
        return luminance === null ? true : luminance < 150;
    }

    function computedStyleOf(node) {
        if (!node || !global.getComputedStyle) {
            return null;
        }
        try {
            return global.getComputedStyle(node);
        } catch (ignore) {
            return null;
        }
    }

    function isVisibleElement(node) {
        if (!node || !node.getBoundingClientRect) {
            return false;
        }
        var rect = node.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    function isFirstPaintThemeReady(container, gutter) {
        if (!document || !document.body || !document.body.classList ||
            !document.body.classList.contains("autojs6-theme-applied")) {
            return false;
        }
        if (!document.body.classList.contains("ace-theme-dark")) {
            return true;
        }
        var editorStyle = computedStyleOf(container);
        if (editorStyle && !isDarkCssColor(editorStyle.backgroundColor)) {
            return false;
        }
        if (!isVisibleElement(gutter)) {
            return true;
        }
        var gutterStyle = computedStyleOf(gutter);
        return !gutterStyle || isDarkCssColor(gutterStyle.backgroundColor);
    }

    function firstPaintReadinessSnapshot() {
        var container = editor && editor.container;
        var renderer = editor && editor.renderer;
        if (!container || !renderer || !container.querySelector || !container.getBoundingClientRect) {
            return { ready: false, signature: "missing-editor" };
        }
        var scroller = container.querySelector(".ace_scroller");
        var textLayer = container.querySelector(".ace_text-layer");
        var gutter = container.querySelector(".ace_gutter");
        var rect = container.getBoundingClientRect();
        var scrollerRect = scroller && scroller.getBoundingClientRect ? scroller.getBoundingClientRect() : { width: 0, height: 0, left: 0 };
        var gutterRect = gutter && gutter.getBoundingClientRect ? gutter.getBoundingClientRect() : { width: 0, height: 0 };
        var lineHeight = Number(renderer.lineHeight) || 0;
        var characterWidth = Number(renderer.characterWidth) || 0;
        var themeReady = isFirstPaintThemeReady(container, gutter);
        var ready = rect.width > 0 &&
            rect.height > 0 &&
            scrollerRect.width > 0 &&
            scrollerRect.height > 0 &&
            !!textLayer &&
            lineHeight > 0 &&
            characterWidth > 0 &&
            themeReady &&
            !pendingFontDescriptorLoad &&
            !bundledFontLoadPending;
        var containerStyle = computedStyleOf(container);
        var gutterStyle = computedStyleOf(gutter);
        return {
            ready: ready,
            signature: [
                Math.round(rect.width),
                Math.round(rect.height),
                Math.round(scrollerRect.left),
                Math.round(scrollerRect.width),
                Math.round(gutterRect.width),
                Math.round(lineHeight),
                Math.round(characterWidth),
                pendingFontDescriptorLoad ? "font-loading" : "font-ready",
                bundledFontLoadPending ? "bundled-font-loading" : "bundled-font-ready",
                container.className,
                containerStyle && containerStyle.backgroundColor || "",
                gutterStyle && gutterStyle.backgroundColor || ""
            ].join("|")
        };
    }

    function requestFirstPaintCheck(reason) {
        if (firstPaintNotified || firstPaintBlocked) {
            return;
        }
        var snapshot = firstPaintReadinessSnapshot();
        var now = Date.now();
        if (snapshot.ready && snapshot.signature === firstPaintLastSignature) {
            firstPaintStableFrames += 1;
        } else {
            firstPaintStableFrames = snapshot.ready ? 1 : 0;
            firstPaintLastSignature = snapshot.signature;
        }
        if (firstPaintStableFrames >= FIRST_PAINT_STABLE_FRAME_COUNT) {
            notifyFirstPaint();
            return;
        }
        if (firstPaintRequestStartedAt > 0 && now - firstPaintRequestStartedAt >= FIRST_PAINT_MAX_WAIT_MS) {
            fallbackWhilePendingFontLoadsForFirstPaint();
            if (!bundledFontLoadPending) {
                callBridge("notifyEvent", [
                    "firstPaintForced",
                    JSON.stringify({
                        reason: String(reason || ""),
                        signature: String(snapshot.signature || "")
                    })
                ]);
                notifyFirstPaint();
                return;
            }
        }
        var raf = global.requestAnimationFrame || function(run) { return setTimeout(run, 16); };
        raf(function() {
            requestFirstPaintCheck(reason);
        });
    }

    function requestFirstPaint(reason) {
        if (firstPaintNotified || firstPaintBlocked) {
            return false;
        }
        scheduleResize(reason || "first_paint");
        firstPaintRequestStartedAt = Date.now();
        firstPaintStableFrames = 0;
        firstPaintLastSignature = "";
        afterTwoFrames(function() {
            requestFirstPaintCheck(reason || "first_paint");
        });
        return true;
    }

    function setFirstPaintBlocked(blocked, reason) {
        firstPaintBlocked = blocked === true || String(blocked).toLowerCase() === "true";
        firstPaintBlockReason = firstPaintBlocked ? String(reason || "presentation_blocked") : "";
        if (firstPaintBlocked) {
            firstPaintRequestStartedAt = 0;
            firstPaintStableFrames = 0;
            firstPaintLastSignature = "";
        }
        return firstPaintBlocked;
    }

    function clampRow(row) {
        var length = session ? session.getLength() : 1;
        return Math.max(0, Math.min(Number(row) || 0, Math.max(0, length - 1)));
    }

    function getLine(row) {
        return session ? session.getLine(clampRow(row)) || "" : "";
    }

    function getBreakpoints() {
        return breakpoints.slice(0).sort(function(a, b) { return a - b; });
    }

    function getUndoManager() {
        return session ? session.getUndoManager() : null;
    }

    function isReadOnly() {
        return !!(editor && editor.getReadOnly && editor.getReadOnly());
    }

    function getScrollState() {
        var renderer = editor ? editor.renderer : null;
        return {
            firstVisibleLine: renderer && renderer.getFirstVisibleRow ? renderer.getFirstVisibleRow() : 0,
            firstVisibleColumn: renderer ? Math.max(0, renderer.scrollLeft || 0) : 0
        };
    }

    function buildState(includeText) {
        var position = editor ? editor.getCursorPosition() : { row: 0, column: 0 };
        var undoManager = getUndoManager();
        var selection = getSelectionState(includeText !== false);
        var readOnly = isReadOnly();
        var state = {
            dirty: dirty,
            readOnly: readOnly,
            canUndo: !readOnly && !!(undoManager && undoManager.hasUndo && undoManager.hasUndo()),
            canRedo: !readOnly && !!(undoManager && undoManager.hasRedo && undoManager.hasRedo()),
            lineCount: session ? session.getLength() : 1,
            cursor: {
                row: position.row || 0,
                column: position.column || 0
            },
            selection: selection,
            selectedText: selection.text,
            completionPopupOpen: isCompletionPopupOpen(),
            signatureHelpVisible: isSignatureHelpVisible(),
            signatureCount: getSignatureHelpCount(),
            scroll: getScrollState(),
            breakpoints: getBreakpoints()
        };
        if (includeText !== false) {
            state.text = session ? session.getValue() : "";
        }
        return state;
    }

    function positionToIndex(position) {
        return session ? session.doc.positionToIndex(position, 0) : 0;
    }

    function indexToPosition(index) {
        if (!session) {
            return { row: 0, column: 0 };
        }
        index = Math.max(0, Math.min(Number(index) || 0, session.getValue().length));
        return session.doc.indexToPosition(index, 0);
    }

    function getSelectionState(includeText) {
        if (!editor || !session) {
            return {
                startOffset: 0,
                endOffset: 0,
                startLine: 0,
                startColumn: 0,
                endLine: 0,
                endColumn: 0,
                text: ""
            };
        }
        var range = editor.getSelectionRange();
        var startOffset = positionToIndex(range.start);
        var endOffset = positionToIndex(range.end);
        return {
            startOffset: startOffset,
            endOffset: endOffset,
            startLine: range.start.row,
            startColumn: range.start.column,
            endLine: range.end.row,
            endColumn: range.end.column,
            text: includeText === false ? "" : session.getTextRange(range)
        };
    }

    function cloneEditorSelectionRange() {
        if (!editor || !editor.getSelectionRange) {
            return null;
        }
        var range = editor.getSelectionRange();
        return range && range.clone ? range.clone() : range;
    }

    function restoreEditorSelectionRange(range, reason) {
        if (!range || !editor || !editor.selection || !editor.selection.setRange) {
            return false;
        }
        cursorRevealSuppressUntil = Math.max(cursorRevealSuppressUntil, Date.now() + PINCH_CURSOR_REVEAL_SUPPRESS_MS);
        try {
            editor.selection.setRange(range.clone ? range.clone() : range, false);
            resetImeTextInputSelectionWindow(reason || "selection_restore");
            notifyCursorChanged();
            notifySelectionChanged();
            return true;
        } catch (ignore) {
            return false;
        }
    }

    function hasActiveSelection() {
        return !!getSelectionState().text;
    }

    function setNativeActionModeActive(active) {
        active = !!active;
        if (nativeActionModeActive === active) {
            return;
        }
        nativeActionModeActive = active;
        if (document && document.body && document.body.classList) {
            document.body.classList.toggle("autojs6-native-action-mode", active);
        }
    }

    function setSelectionMenuSuppressed(suppressed) {
        suppressed = !!suppressed;
        if (selectionMenuSuppressed === suppressed) {
            return;
        }
        selectionMenuSuppressed = suppressed;
        if (document && document.body && document.body.classList) {
            document.body.classList.toggle("autojs6-selection-menu-suppressed", suppressed);
        }
    }

    function finishNativeActionMode(eventName) {
        var hadHostActionMode = nativeActionModeActive || !!lastActionModeSelectedText;
        if (actionModeNotifyTimer !== null) {
            clearTimeout(actionModeNotifyTimer);
            actionModeNotifyTimer = null;
        }
        setNativeActionModeActive(false);
        if (lastActionModeSelectedText) {
            lastActionModeSelectedText = "";
            dispatchSelectionActionModeState(eventName || "selectionActionModeFinished");
        }
        if (hadHostActionMode) {
            callBridge("finishActionMode");
        }
    }

    function suppressSelectionActionModeMenu(reason) {
        if (!hasActiveSelection()) {
            setSelectionMenuSuppressed(shouldSuppressSelectionActionModeAfterTextMutation());
            finishNativeActionMode("selectionActionModeFinished");
            return;
        }
        var alreadySuppressed = selectionMenuSuppressed &&
            !nativeActionModeActive &&
            !lastActionModeSelectedText;
        setSelectionMenuSuppressed(true);
        finishNativeActionMode("selectionActionModeSuppressed");
        if (!alreadySuppressed) {
            callBridge("notifyEvent", [
                "selectionActionModeSuppressed",
                JSON.stringify({ reason: String(reason || "") })
            ]);
        }
    }

    function markTextMutationSelectionMenuSuppressed(reason) {
        textMutationSelectionMenuSuppressUntil = Math.max(
            textMutationSelectionMenuSuppressUntil,
            Date.now() + TEXT_MUTATION_SELECTION_MENU_SUPPRESS_MS
        );
    }

    function suppressTextMutationSelectionMenu(reason) {
        markTextMutationSelectionMenuSuppressed(reason || "ime_text_mutation");
        suppressSelectionActionModeMenu(reason || "ime_text_mutation");
    }

    function shouldSuppressSelectionActionModeAfterTextMutation() {
        return Date.now() <= textMutationSelectionMenuSuppressUntil;
    }

    function markBridgePinchSelectionSuppressed(durationMs) {
        extendBridgePinchSelectionSuppression(durationMs);
        setSelectionMenuSuppressed(true);
        finishNativeActionMode("selectionActionModeSuppressed");
    }

    function extendBridgePinchSelectionSuppression(durationMs) {
        bridgePinchSelectionSuppressUntil = Math.max(
            bridgePinchSelectionSuppressUntil,
            Date.now() + (Number(durationMs) || 1200)
        );
    }

    function shouldSuppressSelectionActionModeForPinch() {
        return bridgePinchZoomActive || Date.now() <= bridgePinchSelectionSuppressUntil;
    }

    // A pinch keeps the selection made before it (maintainer test V8, 2026-10-14): the selection the pinch restores
    // when it ends was cleared as a selection made during the pinch, and since every clear extended the suppression,
    // double taps right after the pinch were cleared as well. Selections the pinch did not start with are still
    // cleared; the first single-finger touch after the pinch ends the suppression.
    function isPinchKeptSelection() {
        var kept = bridgePinchKeptSelectionRange;
        var current = editor && editor.getSelectionRange ? editor.getSelectionRange() : null;
        return !!(kept && current && !kept.isEmpty() && kept.isEqual(current));
    }

    function releaseBridgePinchSelectionSuppression() {
        bridgePinchSelectionSuppressUntil = 0;
        bridgePinchKeptSelectionRange = null;
        if (bridgePinchActionModeTimer !== null) {
            clearTimeout(bridgePinchActionModeTimer);
            bridgePinchActionModeTimer = null;
        }
    }

    // The selection toolbar, hidden while zooming, comes back for a kept selection once the suppression ends.
    function schedulePinchSelectionActionModeRestore() {
        if (bridgePinchActionModeTimer !== null) {
            clearTimeout(bridgePinchActionModeTimer);
        }
        bridgePinchActionModeTimer = setTimeout(function() {
            bridgePinchActionModeTimer = null;
            if (bridgePinchZoomActive || shouldSuppressSelectionActionModeForPinch() || !isPinchKeptSelection()) {
                return;
            }
            bridgePinchKeptSelectionRange = null;
            notifySelectionChanged();
        }, Math.max(0, bridgePinchSelectionSuppressUntil - Date.now()) + 50);
    }

    function extendBridgePinchImeSuppression(durationMs) {
        bridgePinchImeSuppressUntil = Math.max(
            bridgePinchImeSuppressUntil,
            Date.now() + (Number(durationMs) || PINCH_IME_SUPPRESS_MS)
        );
    }

    function shouldSuppressImeForPinch() {
        return Date.now() <= bridgePinchImeSuppressUntil;
    }

    function restoreBridgePinchImeElementIfReady() {
        if (shouldSuppressImeForPinch()) {
            scheduleBridgePinchImeRestore();
            return;
        }
        if (bridgePinchImeElement) {
            try {
                bridgePinchImeElement.readOnly = bridgePinchImeElementWasReadOnly;
                if (!bridgePinchImeElementWasReadOnly) {
                    bridgePinchImeElement.removeAttribute("readonly");
                }
            } catch (ignore) {
                // The textarea may have been replaced during editor teardown.
            }
        }
        bridgePinchImeElement = null;
        bridgePinchImeElementWasReadOnly = false;
        bridgePinchImeRestoreTimer = null;
    }

    function scheduleBridgePinchImeRestore() {
        if (bridgePinchImeRestoreTimer !== null) {
            clearTimeout(bridgePinchImeRestoreTimer);
        }
        bridgePinchImeRestoreTimer = setTimeout(restoreBridgePinchImeElementIfReady, Math.max(
            16,
            bridgePinchImeSuppressUntil - Date.now() + 16
        ));
    }

    function suppressBridgePinchIme(durationMs) {
        extendBridgePinchImeSuppression(durationMs);
        var element = getImeTextInputElement();
        if (element) {
            if (bridgePinchImeElement !== element) {
                if (bridgePinchImeElement) {
                    try {
                        bridgePinchImeElement.readOnly = bridgePinchImeElementWasReadOnly;
                        if (!bridgePinchImeElementWasReadOnly) {
                            bridgePinchImeElement.removeAttribute("readonly");
                        }
                    } catch (ignore0) {
                        // The previous textarea may have been detached.
                    }
                }
                bridgePinchImeElement = element;
                bridgePinchImeElementWasReadOnly = !!element.readOnly;
            }
            try {
                element.readOnly = true;
                element.setAttribute("readonly", "readonly");
                if (typeof element.blur === "function") {
                    element.blur();
                }
            } catch (ignore) {
                // Keep pinch handling non-fatal if WebView refuses textarea mutation.
            }
        }
        try {
            var activeElement = /** @type {HTMLElement} */ (document && document.activeElement);
            if (activeElement && activeElement !== document.body && typeof activeElement.blur === "function") {
                activeElement.blur();
            }
        } catch (ignore2) {
            // Best-effort IME suppression.
        }
        scheduleBridgePinchImeRestore();
    }

    function releaseBridgePinchImeSuppression(reason) {
        if (bridgePinchImeRestoreTimer !== null) {
            clearTimeout(bridgePinchImeRestoreTimer);
            bridgePinchImeRestoreTimer = null;
        }
        bridgePinchImeSuppressUntil = 0;
        restoreBridgePinchImeElementIfReady();
        callBridge("notifyEvent", [
            "pinchImeSuppressionReleased",
            JSON.stringify({ reason: String(reason || "user_touch") })
        ]);
    }

    function releaseBridgePinchImeSuppressionForUserTouch(event) {
        if (bridgePinchZoomActive || !event || !event.touches || event.touches.length !== 1) {
            return;
        }
        releaseBridgePinchPostTouchSuppression("single_touch");
        releaseBridgePinchSelectionSuppression();
        if (shouldSuppressImeForPinch()) {
            releaseBridgePinchImeSuppression("single_touch");
        }
    }

    function markBridgePinchPostTouchSuppressed(durationMs) {
        bridgePinchPostTouchSuppressUntil = Math.max(
            bridgePinchPostTouchSuppressUntil,
            Date.now() + (Number(durationMs) || PINCH_POST_TOUCH_SUPPRESS_MS)
        );
    }

    function shouldSuppressPostPinchTouchEvent(event) {
        if (bridgePinchZoomActive || !event) {
            return false;
        }
        if (Date.now() > bridgePinchPostTouchSuppressUntil) {
            return false;
        }
        return event.type !== "touchstart";
    }

    function releaseBridgePinchPostTouchSuppression(reason) {
        var hadSuppression = Date.now() <= bridgePinchPostTouchSuppressUntil ||
            bridgePinchZoomAnchor !== null ||
            bridgePinchZoomSelectionRange !== null;
        bridgePinchPostTouchSuppressUntil = 0;
        bridgePinchZoomAnchor = null;
        bridgePinchZoomSelectionRange = null;
        if (!hadSuppression) {
            return;
        }
        callBridge("notifyEvent", [
            "pinchPostTouchSuppressionReleased",
            JSON.stringify({ reason: String(reason || "user_touch") })
        ]);
    }

    function restorePinchZoomSelection(reason) {
        return restoreEditorSelectionRange(
            bridgePinchZoomSelectionRange,
            reason || "pinch_selection_restore"
        );
    }

    function schedulePinchZoomSelectionRestore(reason) {
        var range = bridgePinchZoomSelectionRange;
        if (!range) {
            return;
        }
        [0, 32, 96, 192, 384].forEach(function(delay) {
            setTimeout(function() {
                if (bridgePinchZoomSelectionRange === range) {
                    restorePinchZoomSelection(reason || "pinch_selection_restore");
                }
            }, delay);
        });
        setTimeout(function() {
            if (bridgePinchZoomSelectionRange === range) {
                bridgePinchZoomSelectionRange = null;
            }
        }, PINCH_CURSOR_RESTORE_MS);
    }

    function suppressPostPinchTouchEvent(event) {
        if (!shouldSuppressPostPinchTouchEvent(event)) {
            return false;
        }
        restorePinchZoomSelection("post_pinch_touch");
        restorePinchZoomAnchor(bridgePinchZoomLastFocus);
        stopDomTouchEvent(event);
        callBridge("notifyEvent", [
            "postPinchTouchSuppressed",
            JSON.stringify({ type: String(event.type || "") })
        ]);
        return true;
    }

    function clearSelectionForPinch(reason) {
        markBridgePinchSelectionSuppressed(1400);
        try {
            if (editor && editor.clearSelection) {
                editor.clearSelection();
            }
        } catch (ignore) {
            // Selection cleanup is best-effort; native action mode remains suppressed.
        }
        callBridge("notifyEvent", [
            "selectionClearedForPinch",
            JSON.stringify({ reason: String(reason || "pinch_zoom") })
        ]);
        notifyCursorChanged();
        notifyStateChanged("pinchSelectionSuppressed");
    }

    // The host cancels touch interactions as soon as a single finger starts moving (AceCodeEditor, "single_finger_scroll")
    // without knowing what the finger is on: a finger scrolling the completion popup, a documentation tooltip or the
    // signature box closed the box it was scrolling (found by AceManualCoverageDeviceTest; DevTools touches, which
    // bypass the host, could not show it). Such a cancel now leaves the boxes open when the touch started in one.
    var touchStartedInFloatingBox = false;
    var FLOATING_BOX_CLASSES = ["ace_autocomplete", "ace_tooltip", "autojs6_hover_tooltip", "autojs6_signature_tooltip"];

    function isInFloatingBox(target) {
        for (var node = target; node && node.nodeType === 1; node = node.parentNode) {
            for (var i = 0; i < FLOATING_BOX_CLASSES.length; i++) {
                if (node.classList && node.classList.contains(FLOATING_BOX_CLASSES[i])) {
                    return true;
                }
            }
        }
        return false;
    }

    function installFloatingBoxTouchTracking() {
        document.addEventListener("touchstart", function(event) {
            touchStartedInFloatingBox = isInFloatingBox(event.target);
        }, true);
    }

    function cancelAceMobileTouchInteraction(reason) {
        reason = String(reason || "touch_cancel");
        foldTapCandidate = null;
        var keepFloatingBoxes = reason === "single_finger_scroll" && touchStartedInFloatingBox;
        try {
            // A touch drag of the cursor holds the flag on purpose (setTouchHandleDragActive); the host also cancels
            // when a single finger starts moving.
            if (editor && editor.$mouseHandler && !touchHandleDragActive) {
                editor.$mouseHandler.isMousePressed = false;
            }
            if (editor && editor.renderer && !touchHandleDragActive) {
                editor.renderer.$isMousePressed = false;
            }
        } catch (ignore) {
            // Best-effort reset for ACE mobile touch state held inside private handlers.
        }
        try {
            if (!keepFloatingBoxes && editor && editor.completer && editor.completer.detach) {
                editor.completer.detach();
            }
        } catch (ignore2) {
            // Completion is transient UI; keep touch cancellation non-fatal.
        }
        try {
            if (mobileOverlay) {
                mobileOverlay.cancel(reason);
            }
        } catch (ignoreOverlay) {
            // The overlay only holds timers and the magnifier.
        }
        try {
            if (tooltipController && !keepFloatingBoxes) {
                tooltipController.hide();
            }
            if (signatureHelpController && !keepFloatingBoxes) {
                signatureHelpController.hide();
            }
        } catch (ignore3) {
            // Tooltip/signature helpers are optional.
        }
        suppressSelectionActionModeMenu(reason);
        if (reason.indexOf("pinch") >= 0) {
            markBridgePinchSelectionSuppressed(1400);
        }
        callBridge("notifyEvent", [
            "aceTouchInteractionCancelled",
            JSON.stringify({ reason: reason })
        ]);
    }

    function stopDomTouchEvent(event) {
        if (!event) {
            return;
        }
        if (event.cancelable !== false && event.preventDefault) {
            event.preventDefault();
        }
        if (event.stopPropagation) {
            event.stopPropagation();
        }
        if (event.stopImmediatePropagation) {
            event.stopImmediatePropagation();
        }
    }

    function touchFromEvent(event) {
        return (event && event.touches && event.touches[0]) ||
            (event && event.changedTouches && event.changedTouches[0]) ||
            null;
    }

    function clientPointFromDomEvent(event) {
        return touchFromEvent(event) || event || null;
    }

    var nonPassiveCaptureTouchOptions = null;

    function getNonPassiveCaptureTouchOptions() {
        if (nonPassiveCaptureTouchOptions !== null) {
            return nonPassiveCaptureTouchOptions;
        }
        nonPassiveCaptureTouchOptions = true;
        try {
            var options = { capture: true };
            Object.defineProperty(options, "passive", {
                get: function() {
                    nonPassiveCaptureTouchOptions = { capture: true, passive: false };
                    return false;
                }
            });
            var probe = function() {};
            global.addEventListener("autojs6-passive-probe", probe, options);
            global.removeEventListener("autojs6-passive-probe", probe, options);
        } catch (ignore) {
            nonPassiveCaptureTouchOptions = true;
        }
        return nonPassiveCaptureTouchOptions;
    }

    function installTouchDragScroller(element, scrollBy) {
        if (!element || element.$autojs6TouchDragScrollerInstalled || !element.addEventListener) {
            return;
        }
        element.$autojs6TouchDragScrollerInstalled = true;
        var state = null;
        var options = getNonPassiveCaptureTouchOptions();

        function onTouchStart(event) {
            if (!event || !event.touches || event.touches.length !== 1) {
                state = null;
                return;
            }
            var touch = touchFromEvent(event);
            if (!touch) {
                state = null;
                return;
            }
            state = {
                startX: Number(touch.clientX) || 0,
                startY: Number(touch.clientY) || 0,
                lastX: Number(touch.clientX) || 0,
                lastY: Number(touch.clientY) || 0,
                moved: false
            };
        }

        function onTouchMove(event) {
            if (!state) {
                return;
            }
            var touch = touchFromEvent(event);
            if (!touch) {
                return;
            }
            var x = Number(touch.clientX) || 0;
            var y = Number(touch.clientY) || 0;
            var totalDx = x - state.startX;
            var totalDy = y - state.startY;
            if (!state.moved && Math.max(Math.abs(totalDx), Math.abs(totalDy)) < 6) {
                return;
            }
            var dx = state.lastX - x;
            var dy = state.lastY - y;
            state.lastX = x;
            state.lastY = y;
            state.moved = true;
            if (scrollBy(dx, dy, event) !== false) {
                stopDomTouchEvent(event);
            }
        }

        function onTouchEnd(event) {
            if (state && state.moved) {
                stopDomTouchEvent(event);
            }
            state = null;
        }

        element.addEventListener("touchstart", onTouchStart, options);
        element.addEventListener("touchmove", onTouchMove, options);
        element.addEventListener("touchend", onTouchEnd, options);
        element.addEventListener("touchcancel", onTouchEnd, options);
    }

    function installAcePopupTouchScroller(popup) {
        if (!popup || !popup.container || !popup.renderer) {
            return;
        }
        popup.container.style.touchAction = "none";
        popup.container.style.webkitUserSelect = "none";
        popup.container.style.overflowX = "auto";
        popup.container.style.overflowY = "hidden";
        popup.container.style.maxWidth = "calc(100vw - 16px)";
        // The popup is an Ace editor with Ace's own touch handler: a finger pressed near the selected row dragged the
        // selection along (its "cursor" mode), a long press selected the row under it, and other drags scrolled the
        // popup a second time. Without it a tap still selects and inserts the row through the browser's emulated mouse
        // events, and a drag only scrolls (manual test V5 (d)).
        if (global.AutoJsAceMobile && typeof global.AutoJsAceMobile.removeUpstreamTouchListeners === "function") {
            global.AutoJsAceMobile.removeUpstreamTouchListeners(popup);
        }
        installTouchDragScroller(popup.container, function(dx, dy) {
            // The documentation box belongs to the selected row; while a finger scrolls the list it stayed where the
            // row had been and covered other rows, which then took the next tap (found by AceManualCoverageDeviceTest on
            // narrow screens). Selecting a row shows it again.
            var completer = popupCompleter();
            if (dy && completer && completer.popup === popup && typeof completer.hideDocTooltip === "function") {
                completer.hideDocTooltip();
            }
            var scrolled = false;
            var beforeLeft = popup.container.scrollLeft;
            popup.container.scrollLeft += dx;
            scrolled = popup.container.scrollLeft !== beforeLeft;
            if (popup.renderer && typeof popup.renderer.scrollBy === "function") {
                popup.renderer.scrollBy(0, dy);
                scrolled = true;
            } else if (popup.container.scrollHeight > popup.container.clientHeight) {
                var beforeTop = popup.container.scrollTop;
                popup.container.scrollTop += dy;
                scrolled = scrolled || popup.container.scrollTop !== beforeTop;
            }
            if (popup.container.scrollWidth > popup.container.clientWidth) {
                return true;
            }
            return scrolled;
        });
    }

    function fitDocTooltipToViewport(node) {
        if (!node || !node.getBoundingClientRect) {
            return;
        }
        var doc = /** @type {HTMLElement} */ (document && document.documentElement || {});
        var viewportWidth = Math.max(Number(global.innerWidth) || 0, Number(doc.clientWidth) || 0, 320);
        var viewportHeight = Math.max(Number(global.innerHeight) || 0, Number(doc.clientHeight) || 0, 240);
        var edge = 8;
        node.style.boxSizing = "border-box";
        node.style.maxWidth = Math.max(160, viewportWidth - edge * 2) + "px";
        node.style.maxHeight = Math.max(96, Math.round(viewportHeight * 0.45)) + "px";

        var rect = node.getBoundingClientRect();
        if (rect.left < edge || rect.right > viewportWidth - edge || node.scrollWidth > node.clientWidth) {
            node.style.left = edge + "px";
            node.style.right = edge + "px";
        }

        rect = node.getBoundingClientRect();
        if (rect.top < edge) {
            node.style.top = edge + "px";
            node.style.bottom = "";
        } else if (rect.bottom > viewportHeight - edge) {
            node.style.top = "";
            node.style.bottom = edge + "px";
        }
        keepDocTooltipClear(node, edge);
    }

    // Ace puts the documentation of the selected completion beside the popup. On a phone there is rarely room beside
    // it, and the tooltip widened to the screen width covered the popup (Roadmap-Ace-1.44.0.md A2-10, manual test B11).
    // A tooltip that would overlap the popup, the cursor row or the signature help spans the screen width and moves to
    // the far side of the popup, as Ace prefers, or else to the other side of the cursor row; it stays hidden when
    // neither has room for a few lines. Moving it to the cursor side of the popup covered the line being typed
    // (manual test C11).
    var DOC_TOOLTIP_MIN_HEIGHT_PX = 72;

    function keepDocTooltipClear(node, edge) {
        var completer = popupCompleter();
        var popup = completer && completer.popup;
        // Ace's popup is "top down" when it opens below the cursor row.
        var popupBelowRow = !popup || popup.isTopdown !== false;
        keepFloatingBoxClear(node, {
            candidates: popupBelowRow ? ["belowPopup", "aboveRow"] : ["abovePopup", "belowRow"],
            minHeight: DOC_TOOLTIP_MIN_HEIGHT_PX,
            avoidSignatureHelp: true,
            spanWidth: edge
        });
    }

    // Floating boxes (the documentation of the selected completion, signature help, hover documentation) must not cover
    // the cursor's screen row, and should not cover the completion popup, which Ace opens next to that row (manual test
    // C11). A box overlapping one of them moves vertically to the first candidate place with room for all of it:
    // "belowRow" / "aboveRow" next to the cursor row, "belowPopup" / "abovePopup" next to the popup, each past any
    // other obstacle in the way. Without room for all of it, it takes the candidate with the most room when that holds
    // minHeight (scrolling inside) and is hidden otherwise. With spanWidth it spans the screen width minus that margin.
    var FLOATING_BOX_GAP_PX = 4;
    var FLOATING_BOX_EDGE_PX = 8;
    var FLOATING_BOX_MIN_HEIGHT_PX = 40;

    function keepFloatingBoxClear(box, options) {
        var rect = visibleElementRect(box);
        if (!rect) {
            return false;
        }
        options = options || {};
        var doc = /** @type {HTMLElement} */ (document && document.documentElement || {});
        var viewportWidth = Math.max(Number(global.innerWidth) || 0, Number(doc.clientWidth) || 0, 320);
        var viewportHeight = Math.max(Number(global.innerHeight) || 0, Number(doc.clientHeight) || 0, 240);
        var row = cursorRowRect();
        var popupRect = completionPopupRect();
        var obstacles = [row, popupRect];
        if (options.avoidSignatureHelp) {
            obstacles.push(visibleElementRect(document.querySelector(".autojs6_signature_tooltip")));
        }
        obstacles = obstacles.filter(function(obstacle) {
            return !!obstacle;
        });
        var overlapsObstacle = obstacles.some(function(obstacle) {
            return rect.left < obstacle.right && rect.right > obstacle.left &&
                rect.top < obstacle.bottom && rect.bottom > obstacle.top;
        });
        if (!overlapsObstacle) {
            return true;
        }
        var left = rect.left;
        var right = rect.right;
        if (options.spanWidth !== undefined) {
            left = options.spanWidth;
            right = viewportWidth - options.spanWidth;
        }
        var blocking = obstacles.filter(function(obstacle) {
            return left < obstacle.right && right > obstacle.left;
        });
        var height = rect.height;
        var best = null;
        var references = { belowRow: row, aboveRow: row, belowPopup: popupRect, abovePopup: popupRect };
        var candidates = options.candidates || ["belowRow", "aboveRow", "belowPopup", "abovePopup"];
        for (var i = 0; i < candidates.length; i++) {
            var reference = references[candidates[i]];
            if (!reference) {
                continue;
            }
            var downward = candidates[i].indexOf("below") === 0;
            var space = freeVerticalSpace(
                downward ? reference.bottom + FLOATING_BOX_GAP_PX : reference.top - FLOATING_BOX_GAP_PX,
                downward,
                blocking,
                viewportHeight
            );
            if (space.size >= height) {
                best = space;
                break;
            }
            if (!best || space.size > best.size) {
                best = space;
            }
        }
        var minHeight = Number(options.minHeight) || 0;
        if (!best || best.size < Math.min(height, Math.max(minHeight, 1))) {
            box.style.display = "none";
            return false;
        }
        var placedHeight = Math.min(height, best.size);
        if (options.spanWidth !== undefined) {
            box.style.left = left + "px";
            box.style.right = options.spanWidth + "px";
        }
        box.style.maxHeight = Math.floor(best.size) + "px";
        box.style.top = Math.round(best.downward ? best.anchor : best.anchor - placedHeight) + "px";
        box.style.bottom = "";
        return true;
    }

    // The room from an anchor towards the bottom (downward) or the top of the viewport, after sliding the anchor past the
    // obstacles it lies in.
    function freeVerticalSpace(anchor, downward, obstacles, viewportHeight) {
        var gap = FLOATING_BOX_GAP_PX;
        for (var moved = true; moved;) {
            moved = false;
            for (var i = 0; i < obstacles.length; i++) {
                if (anchor > obstacles[i].top - gap && anchor < obstacles[i].bottom + gap) {
                    anchor = downward ? obstacles[i].bottom + gap : obstacles[i].top - gap;
                    moved = true;
                }
            }
        }
        var limit = downward ? viewportHeight - FLOATING_BOX_EDGE_PX : FLOATING_BOX_EDGE_PX;
        for (var j = 0; j < obstacles.length; j++) {
            if (downward && obstacles[j].top - gap >= anchor) {
                limit = Math.min(limit, obstacles[j].top - gap);
            } else if (!downward && obstacles[j].bottom + gap <= anchor) {
                limit = Math.max(limit, obstacles[j].bottom + gap);
            }
        }
        return { anchor: anchor, downward: downward, size: Math.max(0, downward ? limit - anchor : anchor - limit) };
    }

    // The cursor's screen row across the viewport width, or null before the editor has rendered.
    function cursorRowRect() {
        var renderer = editor && editor.renderer;
        var lineHeight = renderer ? Number(renderer.lineHeight) || 0 : 0;
        if (!(lineHeight > 0) || typeof renderer.textToScreenCoordinates !== "function") {
            return null;
        }
        var cursor = editor.getCursorPosition();
        var point = renderer.textToScreenCoordinates(cursor.row, cursor.column);
        var top = (Number(point && point.pageY) || 0) - (Number(global.pageYOffset) || 0);
        return { left: -Infinity, right: Infinity, top: top, bottom: top + lineHeight };
    }

    function completionPopupRect() {
        var completer = popupCompleter();
        var popup = completer && completer.popup;
        return popup && popup.isOpen ? visibleElementRect(popup.container) : null;
    }

    function visibleElementRect(element) {
        if (!element || typeof element.getBoundingClientRect !== "function" ||
            element.style && element.style.display === "none") {
            return null;
        }
        var rect = element.getBoundingClientRect();
        return rect && rect.width > 0 && rect.height > 0 ? rect : null;
    }

    function installDocTooltipTouchScroller(node) {
        if (!node) {
            return;
        }
        node.style.boxSizing = "border-box";
        node.style.maxWidth = "calc(100vw - 16px)";
        node.style.maxHeight = "45vh";
        node.style.overflow = "auto";
        // Preserve line breaks while showing long qualified signatures and their
        // Promise return types without requiring an undiscoverable horizontal drag.
        node.style.whiteSpace = "pre-wrap";
        node.style.overflowWrap = "anywhere";
        node.style.wordBreak = "break-word";
        node.style.touchAction = "pan-x pan-y";
        node.style.webkitOverflowScrolling = "touch";
        fitDocTooltipToViewport(node);
        installTouchDragScroller(node, function(dx, dy) {
            var beforeLeft = node.scrollLeft;
            var beforeTop = node.scrollTop;
            node.scrollLeft += dx;
            node.scrollTop += dy;
            return node.scrollLeft !== beforeLeft ||
                node.scrollTop !== beforeTop ||
                node.scrollWidth > node.clientWidth ||
                node.scrollHeight > node.clientHeight;
        });
    }

    function installDiagnosticsTooltipTouchScroller(node) {
        if (!node) {
            return;
        }
        node.style.boxSizing = "border-box";
        node.style.maxWidth = "calc(100vw - 16px)";
        node.style.maxHeight = "45vh";
        node.style.overflow = "auto";
        node.style.touchAction = "pan-x pan-y";
        node.style.webkitOverflowScrolling = "touch";
        installTouchDragScroller(node, function(dx, dy) {
            var beforeLeft = node.scrollLeft;
            var beforeTop = node.scrollTop;
            node.scrollLeft += dx;
            node.scrollTop += dy;
            return node.scrollLeft !== beforeLeft ||
                node.scrollTop !== beforeTop ||
                node.scrollWidth > node.clientWidth ||
                node.scrollHeight > node.clientHeight;
        });
    }

    function installDiagnosticsTooltipTouchScrollers() {
        if (!document || !document.querySelectorAll) {
            return;
        }
        var nodes = document.querySelectorAll(".error_widget");
        for (var i = 0; i < nodes.length; i += 1) {
            installDiagnosticsTooltipTouchScroller(nodes[i]);
        }
    }

    function scheduleDiagnosticsTooltipTouchScrollers() {
        var run = function() {
            installDiagnosticsTooltipTouchScrollers();
        };
        setTimeout(run, 0);
        setTimeout(run, 80);
    }

    function hideAceTooltipNodes() {
        if (!document || !document.querySelectorAll) {
            return;
        }
        var nodes = document.querySelectorAll(".ace_tooltip");
        for (var i = 0; i < nodes.length; i += 1) {
            /** @type {HTMLElement} */ (nodes[i]).style.display = "none";
        }
    }

    function scheduleAceTooltipHide() {
        hideAceTooltipNodes();
        setTimeout(hideAceTooltipNodes, 0);
        setTimeout(hideAceTooltipNodes, 80);
        setTimeout(hideAceTooltipNodes, 240);
    }

    // Popup states of the Ace 1.44.0 autocomplete (Roadmap-Ace-1.44.0.md A5-5): a loading row when the providers
    // have not answered within stickySelectionDelay, and a "no suggestions" row for explicit requests only, so that
    // live completion does not open an empty popup on every keystroke.
    function installCompletionPopupStates() {
        try {
            var autocomplete = global.ace && global.ace.require && global.ace.require("ace/autocomplete");
            var Autocomplete = autocomplete && autocomplete.Autocomplete;
            if (!Autocomplete || typeof Autocomplete["for"] !== "function") {
                return false;
            }
            Object.defineProperty(Autocomplete, "completionsForLoading", {
                configurable: true,
                enumerable: false,
                get: function() {
                    return [{ caption: currentSmartHintOptions().completionLoadingText, value: "" }];
                }
            });
            var completer = Autocomplete["for"](editor);
            completer.showLoadingState = true;
            completer.stickySelectionDelay = 500;
            // A finger sliding over the list must not change the selected row.
            completer.setSelectOnHover = false;
            completer.emptyMessage = function() {
                return explicitCompletionRequested ? currentSmartHintOptions().completionEmptyText : "";
            };
            installInlineCompletionPreviewGuards(completer);
            applyInlineCompletionPreview(currentSmartHintOptions().inlineCompletionPreview);
            return true;
        } catch (error) {
            notifyRecoverableError("completionPopupStates", error);
            return false;
        }
    }

    // Inline completion preview (Roadmap-Ace-1.44.0.md A5-7, host option, default off): the selected popup row is
    // previewed as ghost text after the cursor. TAB accepts it like the popup row (acceptCompletionOrInsertTab) and
    // ESC detaches the popup, which removes it. During an IME composition the ghost text would sit where the
    // composition text is drawn, so it is hidden until compositionend.
    function hideInlineCompletionPreview() {
        var completer = editor && editor.completer;
        if (completer && completer.inlineRenderer && typeof completer.inlineRenderer.hide === "function") {
            completer.inlineRenderer.hide();
        }
        if (editor && typeof editor.removeGhostText === "function") {
            editor.removeGhostText();
        }
    }

    function applyInlineCompletionPreview(enabled) {
        var completer = popupCompleter();
        if (!completer) {
            return false;
        }
        completer.inlineEnabled = !!enabled;
        if (!enabled) {
            hideInlineCompletionPreview();
        }
        return completer.inlineEnabled;
    }

    function installInlineCompletionPreviewGuards(completer) {
        if (completer.$autojs6InlinePreviewGuarded) {
            return;
        }
        completer.$autojs6InlinePreviewGuarded = true;
        var updateGhostText = completer.$updateGhostText;
        if (typeof updateGhostText === "function") {
            completer.$updateGhostText = function() {
                if (imeCompositionActive) {
                    hideInlineCompletionPreview();
                    return;
                }
                return updateGhostText.apply(this, arguments);
            };
        }
        var compositionStart = editor.onCompositionStart;
        var compositionEnd = editor.onCompositionEnd;
        editor.onCompositionStart = function() {
            imeCompositionActive = true;
            hideInlineCompletionPreview();
            return compositionStart.apply(this, arguments);
        };
        editor.onCompositionEnd = function() {
            imeCompositionActive = false;
            var result = compositionEnd.apply(this, arguments);
            restoreInlineCompletionPreview(completer);
            return result;
        };
    }

    // A composition usually ends without changing the text (the IME commits what it composed), so no popup update
    // follows that would draw the preview hidden while composing; it stayed away until the next key (Sogou and Baidu
    // compose English words too; found by AceImeReplayDeviceTest).
    function restoreInlineCompletionPreview(completer) {
        setTimeout(function() {
            var popup = completer.popup;
            if (imeCompositionActive || !completer.inlineEnabled || !completer.activated || !popup || !popup.isOpen) {
                return;
            }
            var item = popup.getData(popup.getRow());
            if (item) {
                completer.$updateGhostText(item);
            }
        }, 0);
    }

    // Same-symbol highlights (Roadmap-Ace-1.44.0.md A5-8): 150 ms after the cursor settles on an identifier, the
    // occurrences reported by the language service are drawn with Ace's MarkerGroup (from ext-language_tools).
    // Edits, selections, mode changes and the long line safety mode clear them. Read-only documents highlight too.
    var SYMBOL_HIGHLIGHT_DELAY_MS = 150;
    // A provider that never answers must not block later highlight requests.
    var SYMBOL_HIGHLIGHT_TIMEOUT_MS = 5000;
    var SYMBOL_HIGHLIGHT_CLASS = "autojs6_symbol_highlight";
    var SYMBOL_IDENTIFIER_CHAR = /[A-Za-z0-9_$\u00C0-\uFFFF]/;

    function clearSymbolHighlights() {
        symbolHighlightSerial++;
        symbolHighlightPendingPosition = null;
        if (symbolHighlightTimer !== null) {
            clearTimeout(symbolHighlightTimer);
            symbolHighlightTimer = null;
        }
        if (symbolHighlightGroup && symbolHighlightGroup.markers && symbolHighlightGroup.markers.length) {
            symbolHighlightGroup.setMarkers([]);
        }
    }

    function isCursorOnIdentifier(pos) {
        var line = String(session.getLine(pos.row) || "");
        return SYMBOL_IDENTIFIER_CHAR.test(line.charAt(pos.column)) ||
            SYMBOL_IDENTIFIER_CHAR.test(line.charAt(pos.column - 1));
    }

    function ensureSymbolHighlightGroup() {
        if (!symbolHighlightGroup) {
            var markerGroup = global.ace.require("ace/marker_group");
            if (!markerGroup || typeof markerGroup.MarkerGroup !== "function") {
                return null;
            }
            symbolHighlightGroup = new markerGroup.MarkerGroup(session);
        }
        return symbolHighlightGroup;
    }

    function drawSymbolHighlights(highlights) {
        var group = ensureSymbolHighlightGroup();
        if (!group) {
            return;
        }
        group.setMarkers(highlights.map(function(item) {
            return {
                range: new Range(item.start.row, item.start.column, item.end.row, item.end.column),
                className: item.kind === "write" ?
                    SYMBOL_HIGHLIGHT_CLASS + " " + SYMBOL_HIGHLIGHT_CLASS + "_write" :
                    SYMBOL_HIGHLIGHT_CLASS
            };
        }));
    }

    function scheduleSymbolHighlights() {
        clearSymbolHighlights();
        // While a finger drags the cursor, a highlight request (the TypeScript service runs on this thread) would
        // stall the drag whenever the cursor rests on an identifier; the final position is asked for on release.
        if (!editor || !session || documentLongLineSafetyMode || !currentSmartHintOptions().symbolHighlight ||
            touchHandleDragActive || !editor.selection.isEmpty()) {
            return;
        }
        var pos = editor.getCursorPosition();
        if (!isCursorOnIdentifier(pos)) {
            return;
        }
        symbolHighlightTimer = setTimeout(function() {
            symbolHighlightTimer = null;
            requestSymbolHighlights(pos);
        }, SYMBOL_HIGHLIGHT_DELAY_MS);
    }

    function requestSymbolHighlights(pos) {
        if (!lspClient || typeof lspClient.getDocumentHighlightsAsync !== "function") {
            return;
        }
        if (symbolHighlightInFlight) {
            symbolHighlightPendingPosition = pos;
            return;
        }
        var serial = symbolHighlightSerial;
        symbolHighlightInFlight = true;
        var finished = false;
        var timeout = setTimeout(function() {
            if (!finished) {
                finished = true;
                symbolHighlightInFlight = false;
            }
        }, SYMBOL_HIGHLIGHT_TIMEOUT_MS);
        lspClient.getDocumentHighlightsAsync(pos, function(error, highlights) {
            if (finished) {
                return;
            }
            finished = true;
            clearTimeout(timeout);
            symbolHighlightInFlight = false;
            var pending = symbolHighlightPendingPosition;
            symbolHighlightPendingPosition = null;
            if (serial === symbolHighlightSerial && !error && Array.isArray(highlights) && highlights.length) {
                drawSymbolHighlights(highlights);
            } else if (pending && serial !== symbolHighlightSerial) {
                // The cursor moved while waiting; ask again for the latest position.
                requestSymbolHighlights(pending);
            }
        });
    }

    // A finger dragging the cursor or the selection anchor is handled like Ace's own mouse capture (captureMouse): the
    // pressed flags keep the renderer from moving the hidden textarea to every new cursor position and the text input
    // from reading its selection changes as soft keyboard arrow keys (detectArrowKeys). With the soft keyboard up the
    // browser scrolled the moved, focused textarea into view, which shifted the editor under the finger and moved the
    // dragged cursor back a column or two. The flags are cleared shortly after the lift, once the selectionchange of
    // the last move has been handled, and the textarea then follows the cursor again.
    var TOUCH_HANDLE_DRAG_RELEASE_MS = 50;
    var touchHandleDragReleaseTimer = null;

    function setTouchHandleDragActive(active) {
        active = !!active;
        if (touchHandleDragActive === active) {
            return;
        }
        touchHandleDragActive = active;
        var mouseHandler = editor && editor.$mouseHandler;
        if (touchHandleDragReleaseTimer !== null) {
            clearTimeout(touchHandleDragReleaseTimer);
            touchHandleDragReleaseTimer = null;
        }
        var renderer = editor && editor.renderer;
        if (active) {
            if (mouseHandler) {
                mouseHandler.isMousePressed = true;
            }
            if (renderer) {
                renderer.$isMousePressed = true;
            }
            return;
        }
        touchHandleDragReleaseTimer = setTimeout(function() {
            touchHandleDragReleaseTimer = null;
            if (touchHandleDragActive) {
                return;
            }
            if (mouseHandler) {
                mouseHandler.isMousePressed = false;
            }
            if (renderer) {
                renderer.$isMousePressed = false;
                if (renderer.$keepTextAreaAtCursor && typeof renderer.$moveTextAreaToCursor === "function") {
                    renderer.$moveTextAreaToCursor();
                }
            }
        }, TOUCH_HANDLE_DRAG_RELEASE_MS);
        if (editor && session) {
            scheduleSymbolHighlights();
        }
    }

    function installSymbolHighlights() {
        try {
            editor.selection.on("changeCursor", scheduleSymbolHighlights);
            editor.selection.on("changeSelection", scheduleSymbolHighlights);
            session.on("change", clearSymbolHighlights);
            session.on("changeMode", clearSymbolHighlights);
            return true;
        } catch (error) {
            notifyRecoverableError("symbolHighlights", error);
            return false;
        }
    }

    function installCompletionPopupTouchScrollPatch() {
        try {
            if (!global.ace || typeof global.ace.require !== "function") {
                return;
            }
            var autocomplete = global.ace.require("ace/autocomplete");
            var Autocomplete = autocomplete && autocomplete.Autocomplete;
            var prototype = Autocomplete && Autocomplete.prototype;
            if (!prototype || prototype.$autojs6TouchScrollPatched) {
                return;
            }

            var originalInit = prototype.$init;
            if (typeof originalInit === "function") {
                prototype.$init = function() {
                    var popup = originalInit.apply(this, arguments);
                    installAcePopupTouchScroller(popup);
                    return popup;
                };
            }

            var originalShowDocTooltip = prototype.showDocTooltip;
            if (typeof originalShowDocTooltip === "function") {
                prototype.showDocTooltip = function() {
                    var result = originalShowDocTooltip.apply(this, arguments);
                    installDocTooltipTouchScroller(this.tooltipNode);
                    var completer = this;
                    var node = this.tooltipNode;
                    var raf = global.requestAnimationFrame || function(run) { return setTimeout(run, 16); };
                    // The first WebView layout can still report only the popup's border here. Ace applies the row
                    // height in its renderer frame; fit again once that frame has completed, using the final list size.
                    raf(function() {
                        raf(function() {
                            if (completer.tooltipNode === node && node && node.parentNode &&
                                completer.popup && completer.popup.isOpen) {
                                fitDocTooltipToViewport(node);
                            }
                        });
                    });
                    return result;
                };
            }

            prototype.$autojs6TouchScrollPatched = true;
        } catch (error) {
            notifyRecoverableError("completionTouchScroll", error);
        }
    }

    function resetAceBuiltInBodyZoom() {
        if (!document || !document.body || !document.body.style) {
            return;
        }
        if (document.body.style.zoom && document.body.style.zoom !== "1") {
            document.body.style.zoom = "1";
            if (editor && editor.renderer && editor.renderer.onResize) {
                editor.renderer.onResize(true);
            }
        }
    }

    function suppressAceBuiltInPinchZoom(event) {
        if (!event || !event.touches || event.touches.length < 2) {
            return false;
        }
        var distance = pinchDistanceFromTouches(event.touches);
        var focus = pinchFocusFromTouches(event.touches);
        if (!distance || distance <= 0) {
            return false;
        }
        resetAceBuiltInBodyZoom();
        if (!bridgePinchZoomActive && !isBridgePinchZoomEnabled()) {
            stopDomTouchEvent(event);
            return true;
        }
        if (!bridgePinchZoomActive || event.type === "touchstart") {
            startBridgePinchZoom(distance, focus);
        } else {
            bridgePinchZoomLastFocus = focus;
            applyBridgePinchZoom(distance / bridgePinchZoomStartDistance, focus);
        }
        stopDomTouchEvent(event);
        return true;
    }

    function suppressAceBuiltInGestureZoom(event) {
        resetAceBuiltInBodyZoom();
        stopDomTouchEvent(event);
        return true;
    }

    function pinchDistanceFromTouches(touches) {
        if (!touches || touches.length < 2) {
            return 0;
        }
        var dx = Number(touches[0].clientX) - Number(touches[1].clientX);
        var dy = Number(touches[0].clientY) - Number(touches[1].clientY);
        return Math.sqrt(dx * dx + dy * dy);
    }

    function pinchFocusFromTouches(touches) {
        if (!touches || touches.length < 2) {
            return bridgePinchZoomLastFocus;
        }
        return {
            x: (Number(touches[0].clientX) + Number(touches[1].clientX)) / 2,
            y: (Number(touches[0].clientY) + Number(touches[1].clientY)) / 2
        };
    }

    function isBridgePinchZoomEnabled() {
        return callBridgeString("getPinchToZoomStrategy", "change_text_size") !== "disabled";
    }

    function rendererViewportRect() {
        var renderer = editor && editor.renderer;
        var element = renderer && (renderer.scroller || renderer.container);
        return element && element.getBoundingClientRect ? element.getBoundingClientRect() : null;
    }

    function rendererCharacterWidth() {
        var renderer = editor && editor.renderer;
        var width = renderer && Number(renderer.characterWidth);
        if (!width && renderer && renderer.layerConfig) {
            width = Number(renderer.layerConfig.characterWidth);
        }
        return width > 0 ? width : 1;
    }

    function rendererLineHeight() {
        var renderer = editor && editor.renderer;
        var height = renderer && Number(renderer.lineHeight);
        if (!height && renderer && renderer.layerConfig) {
            height = Number(renderer.layerConfig.lineHeight);
        }
        return height > 0 ? height : 1;
    }

    function rendererTextPadding() {
        var renderer = editor && editor.renderer;
        return renderer ? Number(renderer.$padding) || 0 : 0;
    }

    function capturePinchZoomAnchor(focus) {
        var rect = rendererViewportRect();
        var x = Number(focus && focus.x);
        var y = Number(focus && focus.y);
        if (!rect || !isFinite(x) || !isFinite(y)) {
            return null;
        }
        return {
            screenColumn: (x + currentScrollLeft() - rect.left - rendererTextPadding()) / rendererCharacterWidth(),
            screenRow: (y + currentScrollTop() - rect.top) / rendererLineHeight()
        };
    }

    function restorePinchZoomAnchor(focus) {
        var rect = rendererViewportRect();
        var anchor = bridgePinchZoomAnchor;
        var x = Number(focus && focus.x);
        var y = Number(focus && focus.y);
        if (!rect || !anchor || !isFinite(x) || !isFinite(y)) {
            return false;
        }
        scrollToPosition(
            anchor.screenColumn * rendererCharacterWidth() + rendererTextPadding() + rect.left - x,
            anchor.screenRow * rendererLineHeight() + rect.top - y
        );
        return true;
    }

    function schedulePinchZoomAnchorRestore(focus) {
        var anchor = bridgePinchZoomAnchor;
        var focusCopy = focus ? { x: Number(focus.x), y: Number(focus.y) } : null;
        if (!anchor || !focusCopy || !isFinite(focusCopy.x) || !isFinite(focusCopy.y)) {
            return;
        }
        var restore = function() {
            if (bridgePinchZoomAnchor === anchor) {
                restorePinchZoomAnchor(focusCopy);
            }
        };
        if (global && global.requestAnimationFrame) {
            global.requestAnimationFrame(restore);
        } else {
            setTimeout(restore, 16);
        }
    }

    function startBridgePinchZoom(distance, focus) {
        bridgePinchZoomActive = true;
        bridgePinchZoomStartDistance = distance;
        bridgePinchZoomBaseFontSizeSp = currentFontSizeSp;
        bridgePinchZoomCurrentFontSizeSp = currentFontSizeSp;
        bridgePinchZoomLastFocus = focus;
        bridgePinchZoomAnchor = capturePinchZoomAnchor(focus);
        bridgePinchZoomSelectionRange = cloneEditorSelectionRange();
        bridgePinchKeptSelectionRange = bridgePinchZoomSelectionRange;
        bridgePinchPostTouchSuppressUntil = 0;
        cursorRevealSuppressUntil = Math.max(cursorRevealSuppressUntil, Date.now() + PINCH_CURSOR_REVEAL_SUPPRESS_MS);
        suppressBridgePinchIme(PINCH_IME_SUPPRESS_MS);
        cancelAceMobileTouchInteraction("pinch_zoom_begin");
        markBridgePinchSelectionSuppressed(1600);
        notifyBridgePinchZoom("begin", currentFontSizeSp, focus);
    }

    function applyBridgePinchZoom(scale, focus) {
        if (!bridgePinchZoomActive || !scale || scale <= 0) {
            return;
        }
        extendBridgePinchImeSuppression(PINCH_IME_SUPPRESS_MS);
        extendBridgePinchSelectionSuppression(1600);
        var targetSize = clampFontSizeSp(bridgePinchZoomBaseFontSizeSp * scale);
        if (Math.abs(targetSize - bridgePinchZoomCurrentFontSizeSp) < 0.025) {
            restorePinchZoomAnchor(focus);
            return;
        }
        bridgePinchZoomCurrentFontSizeSp = applyFontSizeSpKeepingFocusForPinch(targetSize, focus);
    }

    function notifyBridgePinchZoom(phase, fontSizeSp, focus) {
        focus = focus || bridgePinchZoomLastFocus || { x: 0, y: 0 };
        callBridge("handlePinchZoom", [
            Number(fontSizeSp) || currentFontSizeSp || 14,
            Number(focus.x) || 0,
            Number(focus.y) || 0,
            String(phase || "")
        ]);
    }

    function finishBridgePinchZoom(event) {
        if (bridgePinchZoomActive) {
            var finalSize = Math.round(bridgePinchZoomCurrentFontSizeSp);
            if (Math.abs(finalSize - bridgePinchZoomCurrentFontSizeSp) >= 0.001) {
                bridgePinchZoomCurrentFontSizeSp = applyFontSizeSpKeepingFocusForPinch(finalSize, bridgePinchZoomLastFocus);
            }
            notifyBridgePinchZoom(
                event && event.type === "touchcancel" ? "cancel" : "end",
                bridgePinchZoomCurrentFontSizeSp,
                bridgePinchZoomLastFocus
            );
            bridgePinchZoomActive = false;
            cursorRevealSuppressUntil = Math.max(cursorRevealSuppressUntil, Date.now() + PINCH_CURSOR_REVEAL_SUPPRESS_MS);
            suppressBridgePinchIme(PINCH_IME_SUPPRESS_MS);
            markBridgePinchPostTouchSuppressed(PINCH_POST_TOUCH_SUPPRESS_MS);
            // Long enough for the deferred selection and anchor restores (schedulePinchZoomSelectionRestore).
            markBridgePinchSelectionSuppressed(PINCH_CURSOR_RESTORE_MS);
            restorePinchZoomSelection("pinch_zoom_end");
            stopDomTouchEvent(event);
            resetAceBuiltInBodyZoom();
            restorePinchZoomAnchor(bridgePinchZoomLastFocus);
            schedulePinchZoomAnchorRestore(bridgePinchZoomLastFocus);
            schedulePinchZoomSelectionRestore("pinch_zoom_end_deferred");
            schedulePinchSelectionActionModeRestore();
            setTimeout(function(anchor) {
                if (bridgePinchZoomAnchor === anchor) {
                    bridgePinchZoomAnchor = null;
                }
            }, 160, bridgePinchZoomAnchor);
            return;
        }
        resetAceBuiltInBodyZoom();
    }

    function installAceBuiltInPinchZoomSuppression() {
        if (!editor || !editor.container || !editor.container.addEventListener) {
            return;
        }
        resetAceBuiltInBodyZoom();
        ["touchstart", "touchmove"].forEach(function(type) {
            editor.container.addEventListener(type, suppressAceBuiltInPinchZoom, true);
        });
        editor.container.addEventListener("touchstart", releaseBridgePinchImeSuppressionForUserTouch, true);
        ["touchend", "touchcancel"].forEach(function(type) {
            editor.container.addEventListener(type, finishBridgePinchZoom, true);
        });
        ["touchend", "touchcancel", "mousedown", "mouseup", "click", "dblclick", "contextmenu"].forEach(function(type) {
            editor.container.addEventListener(type, suppressPostPinchTouchEvent, true);
        });
        if (document && document.addEventListener) {
            document.addEventListener("gesturestart", suppressAceBuiltInGestureZoom, true);
            document.addEventListener("gesturechange", suppressAceBuiltInGestureZoom, true);
            document.addEventListener("gestureend", finishBridgePinchZoom, true);
        }
    }

    function rememberTouchAnchor(event) {
        var touch = touchFromEvent(event);
        if (!touch) {
            return;
        }
        lastTouchClientX = Number(touch.clientX);
        lastTouchClientY = Number(touch.clientY);
        lastTouchAt = Date.now();
    }

    function isRecentTouchAnchor() {
        return lastTouchClientX >= 0 &&
            lastTouchClientY >= 0 &&
            Date.now() - lastTouchAt <= TOUCH_ANCHOR_MAX_AGE_MS;
    }

    function installAceMobileTouchCancellation() {
        if (!document || !document.addEventListener) {
            return;
        }
        document.addEventListener("touchcancel", function(event) {
            rememberTouchAnchor(event);
            cancelAceMobileTouchInteraction("dom_touchcancel");
        }, true);
        if (global && global.addEventListener) {
            global.addEventListener("blur", function() {
                cancelAceMobileTouchInteraction("window_blur");
            });
        }
    }

    function getActionModeFallbackRect() {
        var width = Math.max(
            1,
            Number(global.innerWidth) ||
                Number(document.documentElement && document.documentElement.clientWidth) ||
                Number(editor && editor.container && editor.container.clientWidth) ||
                1
        );
        var height = Math.max(
            1,
            Number(global.innerHeight) ||
                Number(document.documentElement && document.documentElement.clientHeight) ||
                Number(editor && editor.container && editor.container.clientHeight) ||
                1
        );
        var lineHeight = editor && editor.renderer && editor.renderer.lineHeight || 20;
        var centerX = Math.max(0, Math.round(width / 2));
        var centerY = Math.max(0, Math.round(height / 2));
        var left = Math.max(0, Math.min(width - 1, centerX - 1));
        var top = Math.max(0, Math.min(height - 1, centerY - 1));
        return {
            left: left,
            top: top,
            right: Math.max(left + 1, Math.min(width, left + 2)),
            bottom: Math.max(top + 1, Math.min(height, top + lineHeight))
        };
    }

    function getSelectionScreenRect() {
        var fallback = getActionModeFallbackRect();
        if (isRecentTouchAnchor()) {
            return {
                left: Math.max(0, lastTouchClientX),
                top: Math.max(0, lastTouchClientY),
                right: Math.max(1, lastTouchClientX + 1),
                bottom: Math.max(1, lastTouchClientY + (editor && editor.renderer && editor.renderer.lineHeight || 20))
            };
        }
        if (!editor || !editor.renderer || !editor.renderer.textToScreenCoordinates) {
            return fallback;
        }
        var range = editor.getSelectionRange();
        if (!range) {
            return fallback;
        }
        var renderer = editor.renderer;
        var start = renderer.textToScreenCoordinates(range.start.row, range.start.column);
        var end = renderer.textToScreenCoordinates(range.end.row, range.end.column);
        var lineHeight = renderer.lineHeight ||
            (renderer.layerConfig && renderer.layerConfig.lineHeight) ||
            20;
        var startX = Number(start && start.pageX);
        var startY = Number(start && start.pageY);
        var endX = Number(end && end.pageX);
        var endY = Number(end && end.pageY);
        if (!isFinite(startX) || !isFinite(startY)) {
            return fallback;
        }
        if (!isFinite(endX) || !isFinite(endY)) {
            endX = startX;
            endY = startY;
        }
        var left = Math.min(startX, endX);
        var top = Math.min(startY, endY);
        var right = Math.max(startX, endX);
        var bottom = Math.max(startY, endY) + lineHeight;
        if (right <= left) {
            right = left + 1;
        }
        if (bottom <= top) {
            bottom = top + lineHeight;
        }
        return {
            left: left,
            top: top,
            right: right,
            bottom: bottom
        };
    }

    function updateActionModeFromSelection() {
        actionModeNotifyTimer = null;
        var selection = getSelectionState();
        if (!selection.text) {
            setSelectionMenuSuppressed(false);
            finishNativeActionMode("selectionActionModeFinished");
            return;
        }
        if (shouldSuppressSelectionActionModeAfterTextMutation()) {
            suppressSelectionActionModeMenu("text_mutation_action_mode");
            return;
        }
        if (selectionMenuSuppressed) {
            finishNativeActionMode("selectionActionModeSuppressed");
            return;
        }
        var rect = getSelectionScreenRect();
        lastActionModeSelectedText = selection.text;
        lastSelectionActionModeStartedAt = Date.now();
        setNativeActionModeActive(true);
        dispatchSelectionActionModeState("selectionActionModeStarted");
        callBridge("startActionMode", [
            rect.left,
            rect.top,
            rect.right,
            rect.bottom,
            true,
            false
        ]);
    }

    function scheduleActionModeSelectionUpdate() {
        if (actionModeNotifyTimer !== null) {
            clearTimeout(actionModeNotifyTimer);
            actionModeNotifyTimer = null;
        }
        if (ACTION_MODE_NOTIFY_THROTTLE_MS <= 0) {
            updateActionModeFromSelection();
            return;
        }
        actionModeNotifyTimer = setTimeout(updateActionModeFromSelection, ACTION_MODE_NOTIFY_THROTTLE_MS);
    }

    function stateJson(includeText) {
        return JSON.stringify(buildState(includeText));
    }

    function fullStateJson() {
        return stateJson(true);
    }

    function lightweightStateJson() {
        return stateJson(false);
    }

    function dispatchStateChanged(eventName) {
        var json = lightweightStateJson();
        callBridge("notifyStateChanged", [json]);
    }

    function flushStateChanged() {
        var eventName = stateNotifyEventName || "stateChanged";
        stateNotifyTimer = null;
        stateNotifyEventName = "";
        lastStateNotifyAt = Date.now();
        dispatchStateChanged(eventName);
    }

    function notifyStateChanged(eventName) {
        stateNotifyEventName = eventName || stateNotifyEventName || "stateChanged";
        var now = Date.now();
        var elapsed = now - lastStateNotifyAt;
        if (elapsed >= STATE_NOTIFY_THROTTLE_MS && stateNotifyTimer === null) {
            flushStateChanged();
            return;
        }
        if (stateNotifyTimer === null) {
            stateNotifyTimer = setTimeout(flushStateChanged, Math.max(0, STATE_NOTIFY_THROTTLE_MS - elapsed));
        }
    }

    function dispatchSelectionActionModeState(eventName) {
        if (stateNotifyTimer !== null) {
            clearTimeout(stateNotifyTimer);
            stateNotifyTimer = null;
        }
        stateNotifyEventName = "";
        lastStateNotifyAt = Date.now();
        dispatchStateChanged(eventName || "selectionActionMode");
    }

    function notifyScrollChanged() {
        var now = Date.now();
        if (
            hasActiveSelection() &&
            now > programmaticScrollUntil &&
            now - lastSelectionChangedAt > ACTION_MODE_SCROLL_SUPPRESS_GRACE_MS &&
            now - lastSelectionActionModeStartedAt > ACTION_MODE_SCROLL_SUPPRESS_GRACE_MS
        ) {
            lastSelectionBrowseScrollAt = Date.now();
            suppressSelectionActionModeMenu("browse_scroll");
        }
        if (scrollNotifyTimer !== null) {
            clearTimeout(scrollNotifyTimer);
        }
        scrollNotifyTimer = setTimeout(function() {
            scrollNotifyTimer = null;
            notifyStateChanged("scrollChanged");
        }, 80);
    }

    function wrapScrollMethod(owner, methodName) {
        if (!owner || typeof owner[methodName] !== "function" || owner[methodName].__autojs6ScrollHooked) {
            return;
        }
        var original = owner[methodName];
        var wrapped = function() {
            var result = original.apply(this, arguments);
            notifyScrollChanged();
            return result;
        };
        wrapped.__autojs6ScrollHooked = true;
        wrapped.__autojs6Original = original;
        owner[methodName] = wrapped;
    }

    function installScrollChangeHooks() {
        wrapScrollMethod(session, "setScrollTop");
        wrapScrollMethod(session, "setScrollLeft");
        if (editor && editor.renderer) {
            wrapScrollMethod(editor.renderer, "scrollToY");
            wrapScrollMethod(editor.renderer, "scrollToX");
        }
        wrapScrollMethod(editor, "scrollToLine");
    }

    function wrapCursorRevealMethod(owner, methodName) {
        if (!owner || typeof owner[methodName] !== "function" || owner[methodName].__autojs6CursorRevealGuarded) {
            return;
        }
        var original = owner[methodName];
        var wrapped = function() {
            if (Date.now() <= cursorRevealSuppressUntil) {
                return;
            }
            return original.apply(this, arguments);
        };
        wrapped.__autojs6CursorRevealGuarded = true;
        wrapped.__autojs6Original = original;
        owner[methodName] = wrapped;
    }

    function installCursorRevealSuppression() {
        var renderer = editor && editor.renderer;
        wrapCursorRevealMethod(renderer, "scrollCursorIntoView");
        wrapCursorRevealMethod(renderer, "scrollSelectionIntoView");
        wrapCursorRevealMethod(editor, "scrollToLine");
    }

    function dispatchTextChanged(includeText) {
        var json = stateJson(includeText === true);
        callBridge("notifyTextChanged", [json]);
    }

    function flushTextChanged() {
        var includeText = textNotifyIncludeText;
        textNotifyTimer = null;
        textNotifyIncludeText = false;
        lastTextNotifyAt = Date.now();
        dispatchTextChanged(includeText);
    }

    function notifyTextChanged(includeText) {
        if (includeText === true) {
            if (textNotifyTimer !== null) {
                clearTimeout(textNotifyTimer);
                textNotifyTimer = null;
            }
            textNotifyIncludeText = false;
            lastTextNotifyAt = Date.now();
            dispatchTextChanged(true);
            return;
        }
        textNotifyIncludeText = textNotifyIncludeText || includeText === true;
        var now = Date.now();
        var elapsed = now - lastTextNotifyAt;
        if (elapsed >= TEXT_NOTIFY_THROTTLE_MS && textNotifyTimer === null) {
            flushTextChanged();
            return;
        }
        if (textNotifyTimer === null) {
            textNotifyTimer = setTimeout(flushTextChanged, Math.max(0, TEXT_NOTIFY_THROTTLE_MS - elapsed));
        }
    }

    function notifyChangeDelta(delta) {
        if (!delta) {
            return false;
        }
        callBridge("notifyEvent", [
            "changeDelta",
            JSON.stringify({
                action: String(delta.action || ""),
                start: delta.start || { row: 0, column: 0 },
                end: delta.end || { row: 0, column: 0 },
                lines: delta.lines || []
            })
        ]);
        return true;
    }

    function dispatchCursorChanged() {
        if (!editor || cursorNotifySuppressionDepth > 0) {
            return;
        }
        var position = editor.getCursorPosition();
        var json = lightweightStateJson();
        callBridge("notifyCursorChanged", [
            "",
            position.row || 0,
            position.column || 0,
            json
        ]);
    }

    function flushCursorChanged() {
        cursorNotifyTimer = null;
        if (cursorNotifySuppressionDepth > 0) {
            return;
        }
        lastCursorNotifyAt = Date.now();
        dispatchCursorChanged();
    }

    function notifyCursorChanged() {
        if (cursorNotifySuppressionDepth > 0) {
            return;
        }
        var now = Date.now();
        var elapsed = now - lastCursorNotifyAt;
        if (elapsed >= CURSOR_NOTIFY_THROTTLE_MS && cursorNotifyTimer === null) {
            flushCursorChanged();
            return;
        }
        if (cursorNotifyTimer === null) {
            cursorNotifyTimer = setTimeout(flushCursorChanged, Math.max(0, CURSOR_NOTIFY_THROTTLE_MS - elapsed));
        }
    }

    function isAndroidUserAgent() {
        return typeof navigator !== "undefined" && /Android/i.test(String(navigator.userAgent || ""));
    }

    function getImeTextInputElement() {
        var textInput = editor && editor.textInput;
        if (!textInput || typeof textInput.getElement !== "function") {
            return null;
        }
        var element = textInput.getElement();
        if (
            !element ||
            typeof element.selectionStart !== "number" ||
            typeof element.selectionEnd !== "number"
        ) {
            return null;
        }
        return element;
    }

    function syncImeTextInputSelectionWindow(reason) {
        var element = getImeTextInputElement();
        if (!element) {
            imeTextInputSelectionWindow.element = null;
            imeTextInputSelectionWindow.value = "";
            imeTextInputSelectionWindow.start = -1;
            imeTextInputSelectionWindow.end = -1;
            return false;
        }
        var value = String(element.value || "");
        var start = Math.max(0, Math.min(Number(element.selectionStart) || 0, value.length));
        var end = Math.max(0, Math.min(Number(element.selectionEnd) || 0, value.length));
        imeTextInputSelectionWindow.element = element;
        imeTextInputSelectionWindow.value = value;
        imeTextInputSelectionWindow.start = start;
        imeTextInputSelectionWindow.end = end;
        if (reason === "editor_ready" || reason === "selectionchange_large_delta") {
            callBridge("notifyEvent", [
                "imeTextInputSelectionWindow",
                JSON.stringify({
                    reason: String(reason),
                    start: start,
                    end: end,
                    length: value.length
                })
            ]);
        }
        return true;
    }

    // A textarea caret that does not match the cursor right after focusing or touching the editor comes from the browser,
    // not from the IME. Caret changes after programmatic cursor moves need no window: the textarea then shows the cursor
    // itself, which handleImeTextInputSelectionChange ignores, and suppressing them dropped the IME's next real move
    // (Roadmap-Ace-1.44.0.md A2-10, manual test C4).
    function shouldSuppressImeTextInputSelectionAfterReset(reason) {
        reason = String(reason || "");
        return reason === "touch_cursor" ||
            reason === "init" ||
            reason.indexOf("focus") >= 0;
    }

    // Cursor moves after which an IME composition no longer describes the text around the cursor.
    function shouldEndImeCompositionOnReset(reason) {
        reason = String(reason || "");
        return reason === "move_cursor" ||
            reason === "ime_caret" ||
            reason === "select_range" ||
            reason === "jump_to" ||
            reason === "shortcut_insert" ||
            reason === "selection_restore";
    }

    // Ends an IME composition the way Ace 1.44.0 does when a command moves the cursor (the Editor "beforeEndOperation"
    // listener of TextInput). Ace expects a composition to start at the cursor and keeps its textarea unchanged while one
    // is open, so after a move that Ace did not run as a command (bridge calls, IME caret moves), the next composition
    // update replaced or moved text around the old position. Gboard marks the word under the cursor as a composition
    // after every cursor move, so this happened on most moves (Roadmap-Ace-1.44.0.md A2-10, manual test C4).
    function endImeComposition(reason) {
        var textInput = editor && editor.textInput;
        if (!textInput || !textInput.inComposition || typeof textInput.onCompositionEnd !== "function") {
            return false;
        }
        var element = getImeTextInputElement();
        textInput.lastValue = "";
        if (element) {
            element.value = "";
        }
        textInput.onCompositionEnd();
        if (typeof textInput.resetSelection === "function") {
            textInput.resetSelection();
        }
        callBridge("notifyEvent", [
            "imeCompositionEnded",
            JSON.stringify({ reason: String(reason || "") })
        ]);
        return true;
    }

    function clearImeTextInputSelectionSuppression() {
        imeTextInputSelectionSuppressUntil = 0;
        imeTextInputSelectionSuppressReason = "";
    }

    function suppressNextImeTextInputSelectionChange(reason) {
        if (!isAndroidUserAgent()) {
            return;
        }
        if (!shouldSuppressImeTextInputSelectionAfterReset(reason)) {
            return;
        }
        imeTextInputSelectionSuppressReason = String(reason || "");
        imeTextInputSelectionSuppressUntil =
            Date.now() + IME_TEXT_INPUT_PROGRAMMATIC_SELECTION_SUPPRESS_MS;
    }

    function resetImeTextInputSelectionWindow(reason) {
        if (!isAndroidUserAgent()) {
            return false;
        }
        var textInput = editor && editor.textInput;
        suppressNextImeTextInputSelectionChange(reason);
        imeTextInputSelectionSyncing = true;
        try {
            if (textInput && textInput.inComposition && shouldEndImeCompositionOnReset(reason)) {
                endImeComposition(reason);
            } else if (textInput && typeof textInput.resetSelection === "function") {
                textInput.resetSelection();
            }
        } catch (error) {
            notifyRecoverableError("imeTextInputSelectionWindow", error);
        } finally {
            syncImeTextInputSelectionWindow(reason || "reset");
            imeTextInputSelectionSyncing = false;
        }
        return imeTextInputSelectionWindow.element !== null;
    }

    function focusEditor(reason) {
        if (!editor) {
            return false;
        }
        if (shouldSuppressImeForPinch()) {
            suppressBridgePinchIme(PINCH_IME_SUPPRESS_MS);
            callBridge("notifyEvent", [
                "focusSuppressedForPinch",
                JSON.stringify({ reason: String(reason || "focus") })
            ]);
            return false;
        }
        editor.focus();
        resetImeTextInputSelectionWindow(reason || "focus");
        scrollCursorIntoViewSafely(reason || "focus");
        notifyCursorChanged();
        return typeof editor.isFocused === "function" ? editor.isFocused() : true;
    }

    function handleImeTextInputSelectionChange() {
        if (!isAndroidUserAgent() || imeTextInputSelectionSyncing) {
            return;
        }
        var element = getImeTextInputElement();
        if (!element || document.activeElement !== element) {
            return;
        }
        // While a finger drags the cursor, the textarea selection follows the cursor; reading that as an IME cursor
        // move moved the dragged cursor one more column, which the next move took back (Roadmap-Ace-1.44.0.md A2-10).
        if (touchHandleDragActive || touchHandleDragReleaseTimer !== null) {
            syncImeTextInputSelectionWindow("touch_drag");
            return;
        }
        var value = String(element.value || "");
        var start = Math.max(0, Math.min(Number(element.selectionStart) || 0, value.length));
        var end = Math.max(0, Math.min(Number(element.selectionEnd) || 0, value.length));
        var previous = imeTextInputSelectionWindow.element === element && imeTextInputSelectionWindow.value === value ?
            imeTextInputSelectionWindow.start :
            -1;
        if (start !== end || start === previous && end === imeTextInputSelectionWindow.end) {
            syncImeTextInputSelectionWindow("selectionchange_sync");
            return;
        }
        // The caret is mapped to the document through the rows Ace copied into the textarea. Mapping its distance from
        // the previous offset instead moved the cursor again for every caret change Ace made itself (each arrow key
        // moved two columns), and crossed the newlines around the copied row as characters of the document
        // (Roadmap-Ace-1.44.0.md A2-10, manual test C4).
        var segments = imeTextInputSegments(value);
        if (!segments) {
            if (previous >= 0) {
                callBridge("notifyEvent", [
                    "imeTextInputSelectionDropped",
                    JSON.stringify({ reason: "unknown_layout", previous: previous, start: start, length: value.length })
                ]);
            }
            syncImeTextInputSelectionWindow("selectionchange_unmapped");
            return;
        }
        var range = editor.getSelectionRange();
        if (range.isEmpty() && start === imeTextInputOffset(segments, range.start)) {
            // Ace or the bridge put the caret at the cursor.
            syncImeTextInputSelectionWindow("");
            return;
        }
        if (Date.now() <= imeTextInputSelectionSuppressUntil) {
            callBridge("notifyEvent", [
                "imeTextInputSelectionSuppressed",
                JSON.stringify({
                    reason: imeTextInputSelectionSuppressReason,
                    previous: previous,
                    start: start,
                    length: value.length
                })
            ]);
            clearImeTextInputSelectionSuppression();
            syncImeTextInputSelectionWindow("selectionchange_suppressed");
            return;
        }
        var target = imeTextInputPosition(segments, start, previous);
        var now = Date.now();
        if (now - lastImeTextInputSelectionNotifyAt >= 100) {
            lastImeTextInputSelectionNotifyAt = now;
            callBridge("notifyEvent", [
                "imeTextInputSelection",
                JSON.stringify({
                    previous: previous,
                    start: start,
                    length: value.length,
                    row: target.row,
                    column: target.column
                })
            ]);
        }
        // Also when the target is the cursor itself (Gboard's ">|" at the line end): the caret then sits on a newline
        // next to the row and is put back.
        editor.clearSelection();
        editor.moveCursorToPosition(target);
        resetImeTextInputSelectionWindow("ime_caret");
        scrollCursorIntoViewSafely("imeCaret");
        notifyCursorChanged();
        notifySelectionChanged();
    }

    // The rows Ace 1.44.0 copies into its textarea (TextInput.$resetSelection without extra lines), as segments
    // { row, start, length } of the textarea value: the cursor row, behind a newline on mobile unless it is the first
    // row, or the cursor row together with the row before / after it when the selection continues there; two newlines
    // follow. Other values (rows over 400 characters, which Ace cuts or leaves out) give null.
    function imeTextInputSegments(value) {
        if (!editor || !session) {
            return null;
        }
        var rows = [editor.getCursorPosition().row];
        var textInput = editor.textInput;
        if (textInput && typeof textInput.rowStart === "number" && textInput.rowStart !== rows[0]) {
            rows.push(textInput.rowStart);
        }
        for (var i = 0; i < rows.length; i++) {
            var segments = imeTextInputSegmentsOfRow(value, rows[i]);
            if (segments) {
                return segments;
            }
        }
        return null;
    }

    function imeTextInputSegmentsOfRow(value, row) {
        if (row < 0 || row >= session.getLength()) {
            return null;
        }
        var line = getLine(row);
        var leading = row > 0 && isAceMobile() ? 1 : 0;
        if ((leading ? "\n" : "") + line + "\n\n" === value) {
            return [{ row: row, start: leading, length: line.length }];
        }
        if (row > 0) {
            var before = getLine(row - 1);
            if (before + "\n" + line + "\n\n" === value) {
                return [
                    { row: row - 1, start: 0, length: before.length },
                    { row: row, start: before.length + 1, length: line.length }
                ];
            }
        }
        if (row + 1 < session.getLength()) {
            var after = getLine(row + 1);
            if (line + "\n" + after + "\n\n" === value) {
                return [
                    { row: row, start: 0, length: line.length },
                    { row: row + 1, start: line.length + 1, length: after.length }
                ];
            }
        }
        return null;
    }

    function isAceMobile() {
        var useragent = global.ace && global.ace.require && global.ace.require("ace/lib/useragent");
        return !!(useragent && useragent.isMobile);
    }

    // The textarea offset of a document position on one of the copied rows, or -1.
    function imeTextInputOffset(segments, position) {
        for (var i = 0; i < segments.length; i++) {
            if (segments[i].row === position.row) {
                return segments[i].start + Math.min(position.column, segments[i].length);
            }
        }
        return -1;
    }

    // The document position of a textarea offset. Offsets outside the copied rows are the newlines around them: one step
    // there from the start / end of the row continues on the neighbouring row (a space bar slide or a native caret move);
    // a jump there is Gboard's "move to the start / end" (|< and >| in its text editing panel), which Gboard sends as the
    // start / end of the textarea text and the editor takes as the start / end of the row.
    function imeTextInputPosition(segments, offset, previous) {
        for (var i = 0; i < segments.length; i++) {
            var segment = segments[i];
            if (offset >= segment.start && offset <= segment.start + segment.length) {
                return { row: segment.row, column: offset - segment.start };
            }
        }
        var first = segments[0];
        var last = segments[segments.length - 1];
        var step = previous >= 0 && Math.abs(offset - previous) === 1;
        if (offset < first.start) {
            return step && first.row > 0 ?
                { row: first.row - 1, column: getLine(first.row - 1).length } :
                { row: first.row, column: 0 };
        }
        return step && offset === last.start + last.length + 1 && last.row + 1 < session.getLength() ?
            { row: last.row + 1, column: 0 } :
            { row: last.row, column: last.length };
    }

    // Arrow, Home / End and Page keys while an IME composition is open (Gboard keeps the word under the cursor open as a
    // composition, and its text editing panel sends real arrow keys): Ace ignores command keys during a composition, so
    // the browser moved the textarea caret instead (Up / Down then moved within the row) and the next composition update
    // moved the cursor again. The composition ends first, as when Ace runs a command, and Ace handles the key.
    function handleImeTextInputKeyDown(event) {
        var element = getImeTextInputElement();
        if (!element || event.target !== element || !editor.textInput.inComposition) {
            return;
        }
        var keyCode = Number(event.keyCode) || 0;
        if (keyCode >= 33 && keyCode <= 40) {
            endImeComposition("navigation_key");
        }
    }

    // IME compositions that rewrite a word with itself (Gboard marks the word under a newly placed cursor as its
    // composition) reach Ace as "replace these characters around the cursor with the same text"
    // (Editor.applyComposition). Ace performed the replacement anyway: the text stayed the same but every such update
    // added a remove and an insert to the undo history, so undo stepped through invisible edits and selected
    // unexpected ranges (Roadmap-Ace-1.44.0.md A2-10, manual test C3). An unchanged replacement now only moves the
    // cursor and the selection to where Ace would have put them.
    // Ace also reads its textarea when a composition ends (TextInput.onCompositionEnd -> onInput) and applies what it
    // finds even when nothing changed. Nothing reaches Ace as an empty insertion, which replaces a selection: when the
    // selection was made outside the textarea while the IME kept a composition open there (a double tap while Gboard
    // composed the word under the caret), the selected text was deleted (maintainer report after V5, 2026-10-14). An
    // empty insertion for an unchanged textarea now leaves the document and the selection alone, and the textarea is
    // refilled for the selection once Ace has stored what it read (Ace refills it after no insertion).
    function installUnchangedCompositionGuard() {
        if (!editor || typeof editor.applyComposition !== "function" || editor.$autojs6UnchangedCompositionGuard) {
            return;
        }
        var applyComposition = editor.applyComposition;
        editor.applyComposition = function(text, composition) {
            if (String(text) === "" && !this.selection.isEmpty() && isUnchangedImeTextInput(this.textInput)) {
                var selected = this.getSelectionRange();
                callBridge("notifyEvent", [
                    "imeEmptyInputSkipped",
                    JSON.stringify({ row: selected.start.row, column: selected.start.column })
                ]);
                Promise.resolve().then(function() {
                    resetImeTextInputSelectionWindow("ime_empty_input");
                });
                return;
            }
            var target = compositionTargetRange(this, composition);
            if (!target || target.isEmpty() || this.session.getTextRange(target) !== String(text)) {
                return applyComposition.apply(this, arguments);
            }
            var end = target.end;
            var range = new Range(end.row, end.column, end.row, end.column);
            if (composition && (composition.restoreStart || composition.restoreEnd)) {
                range.start.column -= composition.restoreStart;
                range.end.column -= composition.restoreEnd;
            }
            this.selection.setRange(range);
            callBridge("notifyEvent", [
                "imeUnchangedCompositionSkipped",
                JSON.stringify({ row: end.row, column: end.column, length: String(text).length })
            ]);
        };
        editor.$autojs6UnchangedCompositionGuard = true;
    }

    // VirtualRenderer.$computeLayerConfig (Ace 1.44.0) finds the first visible document row from the wrap data and only
    // then updates the cached size when a scrollbar appears or disappears. With soft wrap, the narrower or wider text
    // area can change the wrap limit and so the wrap data; Ace schedules a full render for that, but the render in
    // progress takes the scheduled change ($loop.clear) and draws rows from the old first row at their new positions.
    // The text and the gutter then sat outside the visible area until the next scroll, while the cursor was drawn
    // where it belonged: the editor looked empty (maintainer report after V10, 2026-10-14; reproduced on XQ-AT72 by
    // showing the keyboard at font size 20). The layer configuration is computed again while the wrap limit moves.
    function installWrapLayerConfigGuard() {
        var renderer = editor && editor.renderer;
        if (!renderer || typeof renderer.$computeLayerConfig !== "function" || renderer.$autojs6WrapLayerConfigGuard) {
            return;
        }
        var computeLayerConfig = renderer.$computeLayerConfig;
        renderer.$computeLayerConfig = function() {
            var changes = 0;
            for (var attempt = 0; attempt < 3; attempt++) {
                var session = this.session;
                var wrapLimit = session ? session.getWrapLimit() : 0;
                changes |= computeLayerConfig.apply(this, arguments);
                if (!session || !session.getUseWrapMode() || session.getWrapLimit() === wrapLimit) {
                    break;
                }
            }
            return changes;
        };
        renderer.$autojs6WrapLayerConfigGuard = true;
    }

    // True while Ace sends input (TextInput.sendText) for a textarea whose value it has already read; Ace stores the
    // value it read after sending.
    function isUnchangedImeTextInput(textInput) {
        var element = textInput && typeof textInput.getElement === "function" ? textInput.getElement() : null;
        return !!element && textInput.sendingText === true && textInput.lastValue === element.value;
    }

    // The range Editor.applyComposition replaces (Ace 1.44.0): the selection, extended by the composition.
    function compositionTargetRange(target, composition) {
        if (!composition || !target.selection || target.selection.rangeCount > 1) {
            return null;
        }
        var range = target.selection.getRange();
        if (composition.extendLeft || composition.extendRight) {
            range.start.column -= composition.extendLeft;
            range.end.column += composition.extendRight;
            if (range.start.column < 0) {
                range.start.row--;
                range.start.column += target.session.getLine(range.start.row).length + 1;
            }
        }
        return range;
    }

    function installImeTextInputSelectionWindow() {
        if (!isAndroidUserAgent() || imeTextInputSelectionWindow.installed) {
            return;
        }
        imeTextInputSelectionWindow.installed = true;
        document.addEventListener("selectionchange", handleImeTextInputSelectionChange, true);
        document.addEventListener("keydown", handleImeTextInputKeyDown, true);
        if (editor && editor.on) {
            editor.on("destroy", function() {
                document.removeEventListener("selectionchange", handleImeTextInputSelectionChange, true);
                document.removeEventListener("keydown", handleImeTextInputKeyDown, true);
                imeTextInputSelectionWindow.installed = false;
            });
        }
        resetImeTextInputSelectionWindow("editor_ready");
    }

    function notifySelectionChanged() {
        lastSelectionChangedAt = Date.now();
        var selection = getSelectionState();
        if (shouldSuppressSelectionActionModeForPinch()) {
            if (selection.text && !isPinchKeptSelection()) {
                clearSelectionForPinch("pinch_selection_changed");
                return;
            }
            setSelectionMenuSuppressed(true);
            finishNativeActionMode("selectionActionModeSuppressed");
            notifyStateChanged("selectionChanged");
            return;
        }
        if (selection.text && shouldSuppressSelectionActionModeAfterTextMutation()) {
            suppressSelectionActionModeMenu("text_mutation_selection");
            notifyStateChanged("selectionChanged");
            return;
        }
        setSelectionMenuSuppressed(false);
        if (selection.text || lastActionModeSelectedText) {
            setNativeActionModeActive(true);
            notifyStateChanged("selectionChanged");
        } else {
            setNativeActionModeActive(false);
        }
        scheduleActionModeSelectionUpdate();
    }

    function handleDocumentVisibilityChanged() {
        if (document.hidden || document.visibilityState === "hidden") {
            suppressSelectionActionModeMenu("document_hidden");
            return;
        }
        scheduleResize("document_visible");
        notifyStateChanged("document_visible");
    }

    function notifyBreakpointChanged(row, enabled) {
        var json = lightweightStateJson();
        callBridge("notifyBreakpointChanged", [row, !!enabled, json]);
        callBridge("notifyEvent", ["breakpointChanged", json]);
    }

    function scrollCursorIntoViewSafely(reason) {
        if (!editor || !editor.renderer || !editor.renderer.scrollCursorIntoView) {
            return;
        }
        if (shouldSkipCursorReveal(reason)) {
            callBridge("notifyEvent", [
                "cursorRevealSkipped",
                JSON.stringify({ reason: String(reason || "") })
            ]);
            return;
        }
        try {
            var programmaticScrollProtectionMs =
                String(reason || "").indexOf("resize:") === 0
                    ? ACTION_MODE_SCROLL_SUPPRESS_GRACE_MS + 300
                    : 300;
            programmaticScrollUntil = Date.now() + programmaticScrollProtectionMs;
            editor.renderer.scrollCursorIntoView();
        } catch (error) {
            notifyRecoverableError(reason || "scrollCursorIntoView", error);
        }
    }

    function shouldSkipCursorReveal(reason) {
        reason = String(reason || "").toLowerCase();
        if (isFontFamilyMetricsRefreshReason(reason)) {
            return true;
        }
        if (!hasActiveSelection()) {
            return false;
        }
        if (isExplicitViewportRevealReason(reason)) {
            return false;
        }
        if (isActiveSelectionOffscreen()) {
            return true;
        }
        if (Date.now() - lastSelectionBrowseScrollAt > SELECTION_BROWSE_REVEAL_SUPPRESS_MS) {
            return false;
        }
        return !reason ||
            reason.indexOf("resize:") === 0 ||
            reason.indexOf("action_mode") >= 0 ||
            reason.indexOf("window_resize") >= 0;
    }

    function isFontFamilyMetricsRefreshReason(reason) {
        return reason.indexOf("font_descriptor") >= 0 ||
            reason.indexOf("font_family") >= 0 ||
            reason.indexOf("font_load_fallback") >= 0 ||
            reason.indexOf("font_first_paint_fallback") >= 0;
    }

    function isExplicitViewportRevealReason(reason) {
        return reason.indexOf("ime") >= 0 ||
            reason.indexOf("keyboard") >= 0 ||
            reason.indexOf("panel") >= 0 ||
            reason.indexOf("native_ready") >= 0 ||
            reason.indexOf("bridge_ready") >= 0 ||
            reason.indexOf("first_paint") >= 0 ||
            reason.indexOf("init") >= 0 ||
            reason.indexOf("jump") >= 0 ||
            reason.indexOf("restore") >= 0;
    }

    function isActiveSelectionOffscreen() {
        if (!editor || !editor.renderer || !editor.getSelectionRange) {
            return false;
        }
        var range = editor.getSelectionRange();
        if (!range || range.isEmpty && range.isEmpty()) {
            return false;
        }
        var renderer = editor.renderer;
        var first = renderer.getFirstVisibleRow ? renderer.getFirstVisibleRow() : 0;
        var last = renderer.getLastVisibleRow ?
            renderer.getLastVisibleRow() :
            first + Math.ceil((renderer.container && renderer.container.clientHeight || 0) / (renderer.lineHeight || 16));
        return range.end.row < first || range.start.row > last;
    }

    function runResize(reason) {
        if (!editor) {
            return;
        }
        try {
            editor.resize(true);
            scrollCursorIntoViewSafely("resize:" + (reason || ""));
            callBridge("notifyEvent", [
                "resizeDone",
                JSON.stringify({ reason: String(reason || "") })
            ]);
        } catch (error) {
            notifyRecoverableError("scheduleResize", error);
        }
    }

    function scheduleResize(reason) {
        resizeReason = reason || resizeReason || "scheduled";
        if (resizeFallbackTimer !== null) {
            clearTimeout(resizeFallbackTimer);
        }
        resizeFallbackTimer = setTimeout(function() {
            resizeFallbackTimer = null;
            runResize(resizeReason || "resize_fallback");
        }, 140);
        if (resizeScheduled) {
            return;
        }
        resizeScheduled = true;
        var raf = global.requestAnimationFrame || function(run) { return setTimeout(run, 16); };
        raf(function() {
            resizeScheduled = false;
            runResize(resizeReason || "resize_frame");
        });
    }

    // The 0-based row a breakpoint request names, or -1 when it names none (not a number, negative).
    function breakpointRow(row) {
        var value = Number(row);
        return isFinite(value) && value >= 0 ? Math.floor(value) : -1;
    }

    // Puts or takes away the mark of exactly the row asked for (AutoJs6 3-Probe Debugger Q227 A). A row past the end of
    // the document gets no mark; it used to land on the last row, and when the host asked to take away a mark past the
    // end the mark of the last row went: against the gutter of AutoJs6 that keeps its breakpoints in a store, the echo
    // of the last row was not what the host had asked for, so it took the breakpoint of the last row away and put it back
    // without end (fixed in the host as well, T295 / T297). Marks do not move with their rows, so a mark can stay past
    // the end after the text got shorter; asked to, it is taken away like any other. Within the document nothing changed.
    function setBreakpoint(row, enabled, notify) {
        row = breakpointRow(row);
        if (row < 0 || !session) {
            return false;
        }
        var index = breakpoints.indexOf(row);
        if (enabled && index < 0) {
            if (row >= session.getLength()) {
                return false;
            }
            breakpoints.push(row);
            session.setBreakpoint(row, "ace_breakpoint");
            if (notify !== false) {
                notifyBreakpointChanged(row, true);
            }
            return true;
        }
        if (!enabled && index >= 0) {
            breakpoints.splice(index, 1);
            session.clearBreakpoint(row);
            if (notify !== false) {
                notifyBreakpointChanged(row, false);
            }
            return true;
        }
        return false;
    }

    function markClean() {
        var undoManager = getUndoManager();
        if (undoManager && undoManager.markClean) {
            undoManager.markClean();
        }
        dirty = false;
        notifyStateChanged("cleanChanged");
        return true;
    }

    function markDirty() {
        var undoManager = getUndoManager();
        if (undoManager && undoManager.markClean && undoManager.getRevision &&
            undoManager.isClean && undoManager.isClean()) {
            undoManager.markClean(undoManager.getRevision() - 1);
        }
        dirty = true;
        notifyStateChanged("dirtyChanged");
        return true;
    }

    function refreshState() {
        dispatchStateChanged("hostRefresh");
        return true;
    }

    function notifyReadOnlyMutationBlocked(operation) {
        callBridge("notifyEvent", [
            "readOnlyMutationBlocked",
            JSON.stringify({ operation: String(operation || "") })
        ]);
        notifyStateChanged("readOnlyMutationBlocked");
    }

    function runTextMutation(operation, callback, defaultValue) {
        if (isReadOnly()) {
            notifyReadOnlyMutationBlocked(operation);
            return defaultValue;
        }
        markTextMutationSelectionMenuSuppressed(operation);
        try {
            return callback();
        } finally {
            markTextMutationSelectionMenuSuppressed(operation);
        }
    }

    function toggleBreakpoint(row) {
        row = breakpointRow(row);
        return setBreakpoint(row, breakpoints.indexOf(row) < 0, true);
    }

    function clearBreakpoints() {
        breakpoints.forEach(function(row) {
            session.clearBreakpoint(row);
        });
        breakpoints = [];
        notifyStateChanged("breakpointsCleared");
    }

    function setDebuggingLine(row) {
        if (!session || !Range) {
            return;
        }
        if (debugMarker !== null) {
            session.removeMarker(debugMarker);
            debugMarker = null;
        }
        if (row < 0) {
            notifyStateChanged("debugLineCleared");
            return;
        }
        row = clampRow(row);
        debugMarker = session.addMarker(new Range(row, 0, row, 1), "autojs6_debug_line", "fullLine");
        notifyStateChanged("debugLineChanged");
    }

    // Ace 1.44.0 stops rendering a line after textLayer.MAX_LINE_LENGTH characters (prototype default 10000) and
    // appends its overflow button (ace_toggle_wrap). The long line safety mode lowers the limit for this editor;
    // leaving it removes the instance value so that the prototype default applies again.
    function applyLongLineRenderLimit(enabled) {
        var textLayer = editor && editor.renderer && editor.renderer.$textLayer;
        if (!textLayer) {
            return;
        }
        if (enabled) {
            textLayer.MAX_LINE_LENGTH = LONG_LINE_SAFETY_RENDER_LIMIT;
        } else if (Object.prototype.hasOwnProperty.call(textLayer, "MAX_LINE_LENGTH")) {
            delete textLayer.MAX_LINE_LENGTH;
        }
    }

    function applyDocumentAccessibilityLightweightMode(enabled) {
        var textLayer = editor && editor.renderer && editor.renderer.$textLayer;
        var textLayerElement = textLayer && textLayer.element;
        if (!textLayerElement || !textLayerElement.setAttribute) {
            return;
        }
        // A pathological single line can contain hundreds of thousands of characters. Android
        // WebView otherwise attempts to expose every rendered character through Chromium's
        // accessibility tree whenever the document is replaced or history is navigated. That
        // tree rebuild can monopolize the renderer for tens of seconds even in ACE text mode.
        // ACE's separate textarea remains available for focus and keyboard input.
        if (enabled) {
            textLayerElement.setAttribute("aria-hidden", "true");
        } else {
            textLayerElement.removeAttribute("aria-hidden");
        }
    }

    function beginCursorNotificationSuppression() {
        cursorNotifySuppressionDepth += 1;
        if (cursorNotifyTimer !== null) {
            clearTimeout(cursorNotifyTimer);
            cursorNotifyTimer = null;
        }
    }

    function endCursorNotificationSuppression() {
        cursorNotifySuppressionDepth = Math.max(0, cursorNotifySuppressionDepth - 1);
    }

    function applyDocumentLongLineSafetyMode(enabled) {
        enabled = !!enabled;
        var changed = documentLongLineSafetyMode !== enabled;
        documentLongLineSafetyMode = enabled;
        if (!session || !editor) {
            return;
        }
        session.$autojs6LongLineSafetyMode = enabled;
        applyDocumentAccessibilityLightweightMode(enabled);
        applyLongLineRenderLimit(enabled);
        if (!changed) {
            return;
        }
        applyDocumentAceMode();
        session.setUseWrapMode(enabled ? false : preferredWordWrapEnabled);
        editor.setOption("wrap", enabled ? false : preferredWordWrapEnabled);
        editor.setOption("enableBasicAutocompletion", !enabled);
        // Live completion stays owned by the bridge (see scheduleLiveCompletion).
        editor.setOption("enableLiveAutocompletion", false);
        if (enabled && typeof session.setAnnotations === "function") {
            session.setAnnotations([]);
        }
        applyGutterOptions("long_line_safety_mode_changed");
    }

    function setText(text, echoText, unsafeLine) {
        var targetUnsafeLine = !!unsafeLine;
        beginCursorNotificationSuppression();
        try {
            if (documentLongLineSafetyMode || targetUnsafeLine) {
                applyDocumentLongLineSafetyMode(true);
            }
            suppressChange = true;
            try {
                session.setValue(text || "");
            } finally {
                suppressChange = false;
            }
            applyDocumentLongLineSafetyMode(targetUnsafeLine);
            dirty = false;
            var undoManager = getUndoManager();
            if (undoManager && undoManager.reset) {
                undoManager.reset();
            }
            editor.clearSelection();
            editor.moveCursorTo(0, 0);
        } finally {
            endCursorNotificationSuppression();
        }
        notifyTextChanged(echoText !== false);
        notifyCursorChanged();
    }

    function setTextDirty(text, echoText, unsafeLine) {
        var targetUnsafeLine = !!unsafeLine;
        beginCursorNotificationSuppression();
        try {
            if (documentLongLineSafetyMode || targetUnsafeLine) {
                applyDocumentLongLineSafetyMode(true);
            }
            suppressChange = true;
            try {
                session.setValue(text || "");
            } finally {
                suppressChange = false;
            }
            applyDocumentLongLineSafetyMode(targetUnsafeLine);
            markDirty();
        } finally {
            endCursorNotificationSuppression();
        }
        notifyTextChanged(echoText !== false);
        notifyCursorChanged();
    }

    function cloneHistoryPosition(position) {
        return {
            row: Math.max(0, Number(position && position.row) || 0),
            column: Math.max(0, Number(position && position.column) || 0)
        };
    }

    function captureDocumentNewLineState() {
        var document = session && session.doc;
        if (!document || typeof document.getNewLineMode !== "function" ||
            typeof document.getNewLineCharacter !== "function") {
            return null;
        }
        return {
            mode: String(document.getNewLineMode() || "auto"),
            character: String(document.getNewLineCharacter() || "\n")
        };
    }

    function applyDocumentNewLineState(state) {
        var document = session && session.doc;
        if (!state || !document) {
            return;
        }
        var character = String(state.character || "\n");
        if (character !== "\r\n" && character !== "\r" && character !== "\n") {
            character = "\n";
        }
        var mode = String(state.mode || "auto");
        var autoNewLineChanged = document.$autoNewLine !== character;
        document.$autoNewLine = character;
        if (typeof document.setNewLineMode === "function" &&
            typeof document.getNewLineMode === "function" &&
            document.getNewLineMode() !== mode) {
            document.setNewLineMode(/** @type {import("ace-builds").Ace.NewLineMode} */ (mode));
        } else if (autoNewLineChanged && typeof document._signal === "function") {
            document._signal("changeNewLineMode");
        }
    }

    function attachHistoryOperationToken(
        group,
        token,
        beforeUnsafeLine,
        afterUnsafeLine,
        beforeNewLineState,
        afterNewLineState
    ) {
        if (!group || !token) {
            return false;
        }
        group.autojs6HistoryToken = String(token);
        group.autojs6LongLineSafetyBefore = !!beforeUnsafeLine;
        group.autojs6LongLineSafetyAfter = !!afterUnsafeLine;
        group.autojs6NewLineBefore = beforeNewLineState || captureDocumentNewLineState();
        group.autojs6NewLineAfter = afterNewLineState || group.autojs6NewLineBefore;
        if (editor && editor.selection && editor.selection.toJSON) {
            var selection = editor.selection.toJSON();
            group.selectionBefore = selection;
            group.selectionAfter = selection;
        }
        return true;
    }

    function addUndoableHistoryMarker(token, beforeUnsafeLine, afterUnsafeLine) {
        token = String(token || "");
        var undoManager = getUndoManager();
        if (!token || !undoManager || !undoManager.add) {
            return false;
        }

        beforeUnsafeLine = typeof beforeUnsafeLine === "boolean" ? beforeUnsafeLine : documentLongLineSafetyMode;
        afterUnsafeLine = typeof afterUnsafeLine === "boolean" ? afterUnsafeLine : beforeUnsafeLine;
        var newLineState = captureDocumentNewLineState();
        if (beforeUnsafeLine || afterUnsafeLine) {
            applyDocumentLongLineSafetyMode(true);
        }
        session.markUndoGroup();
        var position = cloneHistoryPosition(editor && editor.getCursorPosition && editor.getCursorPosition());
        // ACE's Document.applyDelta() explicitly ignores this empty insertion. Its inverse is an
        // empty removal, which is ignored as well, while UndoManager still advances its revision.
        undoManager.add({
            action: "insert",
            start: cloneHistoryPosition(position),
            end: cloneHistoryPosition(position),
            lines: [""]
        }, false);
        var attached = attachHistoryOperationToken(
            undoManager.lastDeltas,
            token,
            beforeUnsafeLine,
            afterUnsafeLine,
            newLineState,
            newLineState
        );
        session.markUndoGroup();
        if (!attached) {
            applyDocumentLongLineSafetyMode(beforeUnsafeLine);
            return false;
        }
        applyDocumentLongLineSafetyMode(afterUnsafeLine);
        dirty = !(undoManager.isClean && undoManager.isClean());
        notifyStateChanged("historyMarkerAdded");
        return true;
    }

    function replaceAllTextUndoably(text, token, echoText, unsafeLine) {
        text = String(text || "");
        token = String(token || "");
        if (!token || !session || !Range) {
            return false;
        }
        var beforeUnsafeLine = documentLongLineSafetyMode;
        var afterUnsafeLine = !!unsafeLine;
        var beforeNewLineState = captureDocumentNewLineState();
        if (session.getValue() === text) {
            return addUndoableHistoryMarker(token, beforeUnsafeLine, afterUnsafeLine);
        }

        if (beforeUnsafeLine || afterUnsafeLine) {
            applyDocumentLongLineSafetyMode(true);
        }
        session.markUndoGroup();
        var lastRow = Math.max(0, session.getLength() - 1);
        var fullRange = new Range(0, 0, lastRow, session.getLine(lastRow).length);
        suppressChange = true;
        try {
            session.replace(fullRange, text);
        } finally {
            suppressChange = false;
        }
        var afterNewLineState = captureDocumentNewLineState();

        var undoManager = getUndoManager();
        var attached = attachHistoryOperationToken(
            undoManager && undoManager.lastDeltas,
            token,
            beforeUnsafeLine,
            afterUnsafeLine,
            beforeNewLineState,
            afterNewLineState
        );
        session.markUndoGroup();
        if (!attached) {
            return false;
        }
        applyDocumentLongLineSafetyMode(afterUnsafeLine);
        dirty = !(undoManager.isClean && undoManager.isClean());
        editor.clearSelection();
        editor.moveCursorTo(0, 0);
        notifyTextChanged(echoText !== false);
        notifyCursorChanged();
        return true;
    }

    function installHistoryOperationHooks() {
        if (!session || session.__autojs6HistoryOperationHooksInstalled) {
            return;
        }
        session.__autojs6HistoryOperationHooksInstalled = true;
        var originalUndoChanges = session.undoChanges;
        var originalRedoChanges = session.redoChanges;

        function historySafetyTarget(group, direction) {
            // If either side of a tagged group contains a pathological line, keep lightweight
            // text mode for the whole undo/redo branch. Re-enabling JavaScript tokenization for a
            // large restored document can monopolize Android WebView for tens of seconds before
            // the matching Redo; a fresh load will leave safety mode normally when appropriate.
            if (group && group.autojs6HistoryToken &&
                (group.autojs6LongLineSafetyBefore || group.autojs6LongLineSafetyAfter)) {
                return true;
            }
            var property = direction === "undo" ?
                "autojs6LongLineSafetyBefore" :
                "autojs6LongLineSafetyAfter";
            return group && typeof group[property] === "boolean" ?
                group[property] :
                documentLongLineSafetyMode;
        }

        function scheduleHistoryState(group, direction, targetUnsafeLine) {
            var token = group && group.autojs6HistoryToken ? String(group.autojs6HistoryToken) : "";
            setTimeout(function() {
                applyDocumentLongLineSafetyMode(targetUnsafeLine);
                var undoManager = getUndoManager();
                if (undoManager && undoManager.isClean) {
                    dirty = !undoManager.isClean();
                }
                // A document change schedules throttled text/state callbacks before this timer.
                // Flush them first so historyOperation is the final, authoritative notification
                // for the navigation. Otherwise a late text callback can mark an async toolbar
                // Undo/Redo as a direct edit and rewind only the encoding UI.
                if (textNotifyTimer !== null) {
                    clearTimeout(textNotifyTimer);
                    flushTextChanged();
                }
                if (stateNotifyTimer !== null) {
                    clearTimeout(stateNotifyTimer);
                    flushStateChanged();
                }
                callBridge("notifyEvent", [
                    "historyOperation",
                    JSON.stringify({
                        token: token,
                        direction: direction,
                        state: {
                            dirty: dirty,
                            readOnly: isReadOnly(),
                            canUndo: !!(undoManager && undoManager.hasUndo && undoManager.hasUndo()),
                            canRedo: !!(undoManager && undoManager.hasRedo && undoManager.hasRedo())
                        }
                    })
                ]);
            }, 0);
        }

        session.undoChanges = /** @param {any} group */ function(group, dontSelect) {
            var targetUnsafeLine = historySafetyTarget(group, "undo");
            if (documentLongLineSafetyMode || targetUnsafeLine) {
                applyDocumentLongLineSafetyMode(true);
            }
            var result = originalUndoChanges.call(this, group, dontSelect);
            applyDocumentNewLineState(group && group.autojs6NewLineBefore);
            scheduleHistoryState(group, "undo", targetUnsafeLine);
            return result;
        };
        session.redoChanges = /** @param {any} group */ function(group, dontSelect) {
            var targetUnsafeLine = historySafetyTarget(group, "redo");
            if (documentLongLineSafetyMode || targetUnsafeLine) {
                applyDocumentLongLineSafetyMode(true);
            }
            var result = originalRedoChanges.call(this, group, dontSelect);
            applyDocumentNewLineState(group && group.autojs6NewLineAfter);
            scheduleHistoryState(group, "redo", targetUnsafeLine);
            return result;
        };
    }

    function selectRange(startOffset, endOffset) {
        if (!editor || !session || !Range) {
            return;
        }
        var start = indexToPosition(startOffset);
        var end = indexToPosition(endOffset);
        editor.selection.setRange(new Range(start.row, start.column, end.row, end.column), false);
        resetImeTextInputSelectionWindow("select_range");
        scrollCursorIntoViewSafely("selectRange");
        notifyCursorChanged();
        notifySelectionChanged();
    }

    function restoreScroll(firstVisibleLine, firstVisibleColumn) {
        if (!editor || !editor.renderer) {
            return;
        }
        firstVisibleLine = clampRow(firstVisibleLine);
        firstVisibleColumn = Math.max(0, Number(firstVisibleColumn) || 0);
        programmaticScrollUntil = Date.now() + 300;
        if (editor.scrollToLine) {
            editor.scrollToLine(firstVisibleLine, false, false, null);
        }
        if (editor.renderer.scrollToX) {
            editor.renderer.scrollToX(firstVisibleColumn);
        }
        scheduleResize("scroll_restored");
        notifyStateChanged("scrollRestored");
    }

    function insert(text) {
        return runTextMutation("insert", function() {
            editor.insert(text || "");
            return true;
        }, false);
    }

    function insertTab() {
        return runTextMutation("insertTab", function() {
            if (editor.commands && editor.commands.exec) {
                editor.commands.exec("indent", editor);
            } else {
                editor.insert("\t");
            }
            notifyTextChanged();
            return true;
        }, false);
    }

    function isEditorSelectionEmpty() {
        if (!editor || !editor.selection) {
            return true;
        }
        if (typeof editor.selection.isEmpty === "function") {
            return editor.selection.isEmpty();
        }
        if (typeof editor.getSelectionRange === "function") {
            var range = editor.getSelectionRange();
            return !!(range && range.start && range.end &&
                range.start.row === range.end.row &&
                range.start.column === range.end.column);
        }
        return true;
    }

    function skipExistingClosingPair(text) {
        text = String(text || "");
        if (text !== ")" && text !== "]") {
            return false;
        }
        if (!editor || !session || !isEditorSelectionEmpty()) {
            return false;
        }
        var pos = editor.getCursorPosition && editor.getCursorPosition();
        if (!pos) {
            return false;
        }
        var line = String(session.getLine(pos.row) || "");
        if (line.charAt(pos.column) !== text) {
            return false;
        }
        if (editor.moveCursorTo) {
            editor.moveCursorTo(pos.row, pos.column + 1);
        } else if (editor.selection && editor.selection.moveTo) {
            editor.selection.moveTo(pos.row, pos.column + 1);
        }
        if (editor.renderer && editor.renderer.scrollCursorIntoView) {
            editor.renderer.scrollCursorIntoView();
        }
        resetImeTextInputSelectionWindow("shortcut_insert");
        notifyCursorChanged();
        notifyStateChanged("shortcutClosingSkipped");
        return true;
    }

    function insertShortcutText(text) {
        text = String(text || "");
        return runTextMutation("insertShortcutText", function() {
            if (skipExistingClosingPair(text)) {
                return true;
            }
            editor.insert(text);
            resetImeTextInputSelectionWindow("shortcut_insert");
            return true;
        }, false);
    }

    function isCompletionPopupOpen() {
        var completer = popupCompleter();
        var popup = completer && completer.popup;
        return !!(completer && completer.activated && popup && popup.isOpen);
    }

    function cancelLspCompletionRefresh() {
        if (lspCompletionRefreshController &&
            typeof lspCompletionRefreshController.cancel === "function") {
            lspCompletionRefreshController.cancel();
        }
    }

    function scheduleLspCompletionRefresh() {
        if (lspCompletionRefreshController &&
            typeof lspCompletionRefreshController.schedule === "function") {
            lspCompletionRefreshController.schedule();
        }
    }

    function commandInsertedText(event) {
        var args = event && event.args;
        if (typeof args === "string") {
            return args;
        }
        if (args && typeof args.text === "string") {
            return args.text;
        }
        if (args && typeof args.value === "string") {
            return args.value;
        }
        return "";
    }

    function isCursorAfterMemberDot() {
        if (!editor || !session || !editor.getCursorPosition) {
            return false;
        }
        var pos = editor.getCursorPosition();
        var line = String(session.getLine(pos.row) || "").substring(0, pos.column);
        return /(?:[A-Za-z_$][A-Za-z0-9_$]*|\]|\)|\}|"|'|`)\.$/.test(line);
    }

    function isSingleLineInsertion(delta) {
        return !!(delta && delta.action === "insert" && Array.isArray(delta.lines) && delta.lines.length === 1);
    }

    function restartMemberCompletionAfterDot() {
        memberCompletionRestartTimer = null;
        cancelLspCompletionRefresh();
        if (!editor || !isCursorAfterMemberDot()) {
            return;
        }
        if (editor.completer && typeof editor.completer.detach === "function") {
            editor.completer.detach();
        }
        if (editor.execCommand) {
            explicitCompletionRequested = false;
            editor.execCommand("startAutocomplete");
            notifyStateChanged("memberCompletionRestarted");
        }
    }

    function scheduleMemberCompletionAfterDot() {
        cancelLspCompletionRefresh();
        if (memberCompletionRestartTimer !== null) {
            clearTimeout(memberCompletionRestartTimer);
        }
        memberCompletionRestartTimer = global.setTimeout(restartMemberCompletionAfterDot, 30);
    }

    // Input that ends with a dot. Gboard often commits more than the dot: the word it keeps open as a composition with
    // the dot ("g2" becomes "g2."), or the dot in place of the space it added after a word ("greeter " becomes
    // "greeter."), so checking for exactly "." missed the member completion (manual test V5).
    // restartMemberCompletionAfterDot still checks that the dot follows a member expression.
    function isMemberDotInput(text) {
        text = String(text || "");
        return text.length > 0 && text.charAt(text.length - 1) === ".";
    }

    function scheduleMemberCompletionForInput(text) {
        if (!isMemberDotInput(text) || currentSmartHintOptions().completionTrigger === "off") {
            return false;
        }
        scheduleMemberCompletionAfterDot();
        return true;
    }

    function installMemberCompletionDotTrigger() {
        if (!editor || !editor.commands || !editor.commands.on || editor.$autojs6MemberCompletionDotTriggerInstalled) {
            return;
        }
        editor.commands.on("afterExec", function(event) {
            if (!event || !event.command) {
                return;
            }
            if (event.command.name === "insertstring") {
                if (isMemberDotInput(commandInsertedText(event))) {
                    scheduleMemberCompletionForInput(commandInsertedText(event));
                    return;
                }
                // Replaces Ace's live autocompletion so the trigger mode, minimum prefix
                // length and delay from the host settings apply.
                scheduleLiveCompletion();
            } else if (event.command.name === "backspace") {
                cancelLiveCompletion();
                if (isCompletionPopupOpen() && completionPrefixLength() === 0 &&
                    typeof editor.completer.detach === "function") {
                    editor.completer.detach();
                }
            }
            if (!event.command.readOnly) {
                scheduleLspCompletionRefresh();
            }
        });
        editor.$autojs6MemberCompletionDotTriggerInstalled = true;
    }

    function installTouchCursorSelectionGuard() {
        if (!editor || !editor.container || !editor.container.addEventListener || editor.$autojs6TouchCursorSelectionGuardInstalled) {
            return;
        }
        var touchCursorTimer = null;
        var options = getNonPassiveCaptureTouchOptions();

        function scheduleTouchCursorSelectionReset(reason) {
            if (!isAndroidUserAgent()) {
                return;
            }
            suppressNextImeTextInputSelectionChange("touch_cursor");
            if (touchCursorTimer !== null) {
                clearTimeout(touchCursorTimer);
            }
            touchCursorTimer = setTimeout(function() {
                touchCursorTimer = null;
                resetImeTextInputSelectionWindow(reason || "touch_cursor");
            }, 48);
        }

        editor.container.addEventListener("touchstart", function() {
            scheduleTouchCursorSelectionReset("touch_cursor_start");
        }, options);
        editor.container.addEventListener("touchend", function() {
            scheduleTouchCursorSelectionReset("touch_cursor_end");
        }, options);
        editor.container.addEventListener("touchcancel", function() {
            scheduleTouchCursorSelectionReset("touch_cursor_cancel");
        }, options);
        editor.container.addEventListener("mousedown", function() {
            scheduleTouchCursorSelectionReset("touch_cursor_mouse");
        }, true);
        editor.$autojs6TouchCursorSelectionGuardInstalled = true;
    }

    function moveCompletionSelectionOrCursor(delta) {
        delta = Number(delta) || 0;
        if (isCompletionPopupOpen() && editor.completer.goTo) {
            popupCompleter().goTo(delta < 0 ? "up" : "down");
            notifyStateChanged("completionSelectionChanged");
            return true;
        }
        // Keyboard-bar Up / Down switch overloads while the signature box shows several of
        // them (host setting "arrowOverloadCycling"); otherwise they move the caret by a line.
        if (currentSmartHintOptions().arrowOverloadCycling &&
            isSignatureHelpVisible() && getSignatureHelpCount() > 1 && cycleSignatureHelp(delta)) {
            return true;
        }
        if (delta < 0) {
            jumpToPrevLine();
        } else if (delta > 0) {
            jumpToNextLine();
        }
        return false;
    }

    function acceptCompletionOrInsertTab() {
        if (isCompletionPopupOpen() && editor.completer.insertMatch) {
            return runTextMutation("acceptCompletion", function() {
                // Without data Ace inserts the selected popup row.
                var accepted = popupCompleter().insertMatch(undefined);
                notifyTextChanged();
                notifyCursorChanged();
                return accepted !== false;
            }, false);
        }
        return insertTab();
    }

    function languageToolsModule() {
        try {
            return global.ace && global.ace.require && global.ace.require("ace/ext/language_tools");
        } catch (error) {
            notifyCompletionError("ACE language tools unavailable: " + error, error);
            return null;
        }
    }

    function removeLanguageToolCompleter(completer) {
        var languageTools = languageToolsModule();
        var completers = languageTools && languageTools.completers;
        if (!Array.isArray(completers) && editor && Array.isArray(editor.completers)) {
            completers = editor.completers;
        }
        if (!completer || !Array.isArray(completers)) {
            return false;
        }
        var index = completers.indexOf(completer);
        if (index < 0) {
            return false;
        }
        completers.splice(index, 1);
        return true;
    }

    function insertLspCompletion(activeEditor, completion) {
        if (!completion || !completion.autojs6Ts || !completion.replaceRange) {
            return staticCompleter && typeof staticCompleter.insertMatch === "function" ?
                staticCompleter.insertMatch(activeEditor, completion) : false;
        }
        var activeSession = activeEditor && activeEditor.session;
        var replaceRange = completion.replaceRange;
        if (!activeSession || typeof activeSession.replace !== "function" ||
            !replaceRange.start || !replaceRange.end) {
            return false;
        }
        var range = Range ? new Range(
            replaceRange.start.row,
            replaceRange.start.column,
            replaceRange.end.row,
            replaceRange.end.column
        ) : replaceRange;
        if (completion.snippet) {
            activeSession.replace(range, "");
            if (activeEditor && typeof activeEditor.moveCursorTo === "function") {
                activeEditor.moveCursorTo(range.start.row, range.start.column);
            }
            try {
                var snippetManager = global.ace.require("ace/snippets").snippetManager;
                if (snippetManager && typeof snippetManager.insertSnippet === "function") {
                    snippetManager.insertSnippet(activeEditor, completion.snippet);
                    return true;
                }
            } catch (ignore) {
                // Fall through to plain insertion when the snippet module is unavailable.
            }
            var plainSnippet = String(completion.snippet || "")
                .replace(/\$\{\d+:([^}]*)\}/g, "$1")
                .replace(/\$\{\d+\}/g, "")
                .replace(/\$\d+/g, "");
            if (activeEditor && typeof activeEditor.insert === "function") {
                activeEditor.insert(plainSnippet);
                return true;
            }
            return false;
        }
        var end = activeSession.replace(range, String(completion.value || completion.caption || ""));
        if (end && activeEditor && typeof activeEditor.moveCursorTo === "function") {
            activeEditor.moveCursorTo(end.row, end.column);
        }
        return true;
    }

    function installLspCompletionCompleter() {
        if (lspCompletionCompleter || !lspClient) {
            return;
        }
        var languageTools = languageToolsModule();
        if (!languageTools || typeof languageTools.addCompleter !== "function") {
            return;
        }
        if (!lspCompletionRefreshController &&
            global.AutoJsAceLspClient &&
            typeof global.AutoJsAceLspClient.createCompletionRefreshController === "function") {
            lspCompletionRefreshController =
                global.AutoJsAceLspClient.createCompletionRefreshController({
                    editor: editor,
                    onRestart: function() {
                        notifyStateChanged("memberCompletionRefreshed");
                    }
                });
        }
        lspCompletionCompleter = {
            autojs6Lsp: true,
            identifierRegexps: staticCompleter && staticCompleter.identifierRegexps,
            retrievePrecedingIdentifier: staticCompleter && staticCompleter.retrievePrecedingIdentifier,
            getCompletions: function(activeEditor, activeSession, pos, prefix, callback) {
                if (!lspClient || typeof lspClient.getCompletions !== "function") {
                    callback(null, []);
                    return;
                }
                lspClient.getCompletions(activeEditor, activeSession, pos, prefix, function(error, results) {
                    publishLspState();
                    if (lspCompletionRefreshController) {
                        lspCompletionRefreshController.recordRequest(
                            activeSession,
                            pos,
                            prefix,
                            results
                        );
                    }
                    callback(error, results);
                });
            },
            getDocTooltip: function(item) {
                if (item && item.docText) {
                    return { docText: item.docText };
                }
                if (staticCompleter && typeof staticCompleter.getDocTooltip === "function") {
                    return staticCompleter.getDocTooltip(item);
                }
                return null;
            },
            insertMatch: function(activeEditor, completion) {
                return insertLspCompletion(activeEditor, completion);
            }
        };
        languageTools.addCompleter(lspCompletionCompleter);
        removeLanguageToolCompleter(staticCompleter);
    }

    function handleEscapeKey() {
        if (!editor) {
            return false;
        }
        try {
            var hadSelection = hasActiveSelection();
            if (memberCompletionRestartTimer !== null) {
                clearTimeout(memberCompletionRestartTimer);
                memberCompletionRestartTimer = null;
            }
            cancelLspCompletionRefresh();
            if (editor.completer && editor.completer.detach) {
                editor.completer.detach();
            }
            cancelLiveCompletion();
            if (signatureHelpController && typeof signatureHelpController.hide === "function") {
                signatureHelpController.hide();
            }
            if (tooltipController && typeof tooltipController.hide === "function") {
                tooltipController.hide();
            }
            if (editor.commands && editor.commands.exec) {
                editor.commands.exec("esc", editor);
            }
            if (hadSelection && hasActiveSelection() && editor.clearSelection) {
                editor.clearSelection();
                notifySelectionChanged();
            }
            editor.focus();
            notifyStateChanged("escapeKey");
            return true;
        } catch (error) {
            notifyRecoverableError("escapeKey", error);
            return false;
        }
    }

    var SMART_HINT_COMPLETION_TRIGGERS = { identifier: true, dot: true, off: true };
    var SMART_HINT_SIGNATURE_TRIGGERS = { cursor: true, typing: true, off: true };

    function defaultSmartHintOptions() {
        return {
            completionTrigger: "identifier",
            completionMinChars: 1,
            completionDelayMs: 0,
            signatureTrigger: "cursor",
            arrowOverloadCycling: true,
            symbolHighlight: true,
            inlineCompletionPreview: false,
            completionLoadingText: "Loading...",
            completionEmptyText: "No suggestions"
        };
    }

    function normalizePopupText(value, fallback) {
        var text = typeof value === "string" ? value.trim() : "";
        return text || fallback;
    }

    function normalizeSmartHintOptions(raw) {
        var defaults = defaultSmartHintOptions();
        var source = raw;
        if (typeof raw === "string") {
            try {
                source = raw ? JSON.parse(raw) : {};
            } catch (error) {
                source = {};
            }
        }
        source = source && typeof source === "object" ? source : {};
        var completionTrigger = String(source.completionTrigger || defaults.completionTrigger).toLowerCase();
        var signatureTrigger = String(source.signatureTrigger || defaults.signatureTrigger).toLowerCase();
        var minChars = Math.round(Number(source.completionMinChars));
        var delayMs = Math.round(Number(source.completionDelayMs));
        var cycling = source.arrowOverloadCycling;
        return {
            completionTrigger: SMART_HINT_COMPLETION_TRIGGERS[completionTrigger] ? completionTrigger : defaults.completionTrigger,
            completionMinChars: minChars >= 1 && minChars <= 10 ? minChars : defaults.completionMinChars,
            completionDelayMs: delayMs >= 0 && delayMs <= 5000 ? delayMs : defaults.completionDelayMs,
            signatureTrigger: SMART_HINT_SIGNATURE_TRIGGERS[signatureTrigger] ? signatureTrigger : defaults.signatureTrigger,
            arrowOverloadCycling: cycling === null || typeof cycling === "undefined" ?
                defaults.arrowOverloadCycling :
                cycling === true || String(cycling).toLowerCase() === "true",
            symbolHighlight: source.symbolHighlight === null || typeof source.symbolHighlight === "undefined" ?
                defaults.symbolHighlight :
                source.symbolHighlight === true || String(source.symbolHighlight).toLowerCase() === "true",
            inlineCompletionPreview: source.inlineCompletionPreview === true ||
                String(source.inlineCompletionPreview).toLowerCase() === "true",
            completionLoadingText: normalizePopupText(source.completionLoadingText, defaults.completionLoadingText),
            completionEmptyText: normalizePopupText(source.completionEmptyText, defaults.completionEmptyText)
        };
    }

    function currentSmartHintOptions() {
        if (!smartHintOptions) {
            smartHintOptions = defaultSmartHintOptions();
        }
        return smartHintOptions;
    }

    function applySmartHintOptions(raw) {
        smartHintOptions = normalizeSmartHintOptions(raw);
        cancelLiveCompletion();
        if (editor && typeof editor.setOption === "function") {
            // The bridge owns live completion so the threshold, delay and trigger mode apply.
            editor.setOption("enableLiveAutocompletion", false);
        }
        if (signatureHelpController && typeof signatureHelpController.setAutoTrigger === "function") {
            signatureHelpController.setAutoTrigger(smartHintOptions.signatureTrigger);
        }
        if (!smartHintOptions.symbolHighlight) {
            clearSymbolHighlights();
        }
        applyInlineCompletionPreview(smartHintOptions.inlineCompletionPreview);
        notifyStateChanged("smartHintOptionsChanged");
        return smartHintOptions;
    }

    function completionPrefixLength() {
        try {
            var util = global.ace && global.ace.require && global.ace.require("ace/autocomplete/util");
            if (util && typeof util.getCompletionPrefix === "function") {
                return String(util.getCompletionPrefix(editor) || "").length;
            }
        } catch (error) {
            // Fall back to the bridge's own identifier scan below.
        }
        return editor && editor.getCursorPosition ? identifierPrefixBefore(editor.getCursorPosition()).length : 0;
    }

    function cancelLiveCompletion() {
        if (liveCompletionTimer !== null) {
            clearTimeout(liveCompletionTimer);
            liveCompletionTimer = null;
        }
    }

    function startLiveCompletionIfEligible() {
        liveCompletionTimer = null;
        explicitCompletionRequested = false;
        var options = currentSmartHintOptions();
        if (!editor || typeof editor.execCommand !== "function" || documentLongLineSafetyMode ||
            isReadOnly() || isCompletionPopupOpen() || options.completionTrigger !== "identifier") {
            return false;
        }
        if (completionPrefixLength() < options.completionMinChars) {
            return false;
        }
        editor.execCommand("startAutocomplete");
        return true;
    }

    function scheduleLiveCompletion() {
        cancelLiveCompletion();
        var options = currentSmartHintOptions();
        if (options.completionTrigger !== "identifier") {
            return;
        }
        if (options.completionDelayMs > 0) {
            liveCompletionTimer = global.setTimeout(startLiveCompletionIfEligible, options.completionDelayMs);
        } else {
            startLiveCompletionIfEligible();
        }
    }

    // Alt-Up / Alt-Down: switch overloads while the signature box shows several, otherwise
    // keep Ace's default "move lines" behavior (blocked by Ace itself in read-only mode).
    function cycleSignatureHelpOrMoveLines(delta) {
        if (isSignatureHelpVisible() && getSignatureHelpCount() > 1 && cycleSignatureHelp(delta)) {
            return "overload";
        }
        if (editor && typeof editor.execCommand === "function") {
            editor.execCommand(delta < 0 ? "movelinesup" : "movelinesdown");
        }
        return "lines";
    }

    function identifierPrefixBefore(pos) {
        if (!session || !pos) {
            return "";
        }
        var line = String(session.getLine(pos.row) || "").substring(0, pos.column);
        var match = /[A-Za-z_$][A-Za-z0-9_$]*$/.exec(line);
        return match ? match[0] : "";
    }

    function isCursorInsideWord(pos) {
        if (!session || !pos) {
            return false;
        }
        var line = String(session.getLine(pos.row) || "");
        return /[A-Za-z0-9_$]/.test(line.charAt(pos.column - 1)) &&
            /[A-Za-z0-9_$]/.test(line.charAt(pos.column));
    }

    function isCursorInsideCallArguments(pos) {
        var api = global.AutoJsAceSignatureHelp;
        return !!(session && pos && api && typeof api.isInsideCallArguments === "function" &&
            api.isInsideCallArguments(session, pos));
    }

    function startSmartHintCompletion() {
        if (!editor || isReadOnly() || typeof editor.execCommand !== "function") {
            return false;
        }
        if (memberCompletionRestartTimer !== null) {
            clearTimeout(memberCompletionRestartTimer);
            memberCompletionRestartTimer = null;
        }
        cancelLspCompletionRefresh();
        if (editor.completer && typeof editor.completer.detach === "function") {
            editor.completer.detach();
        }
        explicitCompletionRequested = true;
        editor.execCommand("startAutocomplete");
        return true;
    }

    function isSignatureHelpVisible() {
        return !!(signatureHelpController && typeof signatureHelpController.isVisible === "function" &&
            signatureHelpController.isVisible());
    }

    function getSignatureHelpCount() {
        return signatureHelpController && typeof signatureHelpController.getSignatureCount === "function" ?
            signatureHelpController.getSignatureCount() : 0;
    }

    function cycleSignatureHelp(delta) {
        if (!signatureHelpController || typeof signatureHelpController.cycleSignature !== "function") {
            return false;
        }
        var cycled = signatureHelpController.cycleSignature(delta);
        if (cycled) {
            notifyStateChanged("signatureHelpCycled");
        }
        return cycled;
    }

    function showSignatureHelpAtCursor() {
        if (!signatureHelpController || !editor) {
            return false;
        }
        var shown = signatureHelpController.showAtPosition(editor.getCursorPosition(), { force: true }) === true;
        // Python / Lua answer asynchronously: a pending request counts as handled so the
        // smart hint dispatch does not fall through to completion.
        return shown || (typeof signatureHelpController.isPending === "function" && signatureHelpController.isPending());
    }

    function showSymbolDocumentationAtCursor() {
        if (!tooltipController || !editor) {
            return false;
        }
        return tooltipController.showAtPosition(editor.getCursorPosition()) === true;
    }

    function triggerSignatureHelp(source) {
        var result = "none";
        try {
            if (isSignatureHelpVisible() && getSignatureHelpCount() > 1 && cycleSignatureHelp(1)) {
                result = "overload";
            } else if (showSignatureHelpAtCursor()) {
                result = "signature";
            }
        } catch (error) {
            notifyRecoverableError("signatureHelp", error);
        }
        notifyStateChanged("signatureHelp:" + String(source || "") + ":" + result);
        return result;
    }

    function triggerSymbolDocumentation(source) {
        var result = "none";
        try {
            if (showSymbolDocumentationAtCursor()) {
                result = "hover";
            }
        } catch (error) {
            notifyRecoverableError("symbolDocumentation", error);
        }
        notifyStateChanged("symbolDocumentation:" + String(source || "") + ":" + result);
        return result;
    }

    // Unified smart hint entry (TAB long-press, Ctrl-Space, action favorites). The cursor context
    // decides: completion for an identifier prefix or member access, overload cycling while the
    // signature box is visible, symbol documentation inside a word, signature help inside a call,
    // and finally plain completion. Read-only mode skips the completion branches.
    function triggerSmartHint(source) {
        if (!editor || !session) {
            return "none";
        }
        var result = "none";
        try {
            var pos = editor.getCursorPosition();
            var readOnly = isReadOnly();
            var prefix = identifierPrefixBefore(pos);
            var insideWord = isCursorInsideWord(pos);
            var insideCall = isCursorInsideCallArguments(pos);
            if (!readOnly && !insideWord && (prefix || isCursorAfterMemberDot())) {
                if (startSmartHintCompletion()) {
                    result = "completion";
                }
                if (insideCall) {
                    showSignatureHelpAtCursor();
                }
            } else if (isSignatureHelpVisible() && getSignatureHelpCount() > 1 && cycleSignatureHelp(1)) {
                result = "overload";
            } else if ((insideWord || (readOnly && prefix)) && showSymbolDocumentationAtCursor()) {
                result = "hover";
            } else if (insideCall && showSignatureHelpAtCursor()) {
                result = "signature";
            } else if (!readOnly && startSmartHintCompletion()) {
                result = "completion";
            }
        } catch (error) {
            notifyRecoverableError("smartHint", error);
        }
        notifyStateChanged("smartHint:" + String(source || "") + ":" + result);
        return result;
    }

    function insertAtLine(row, text) {
        return runTextMutation("insertAtLine", function() {
            session.insert({ row: clampRow(row), column: 0 }, text || "");
            return true;
        }, false);
    }

    function appendTextChunk(text) {
        session.insert(indexToPosition(session.getValue().length), text || "");
        return true;
    }

    function jumpTo(row, column) {
        row = clampRow(row);
        column = Math.max(0, Number(column) || 0);
        editor.focus();
        editor.gotoLine(row + 1, column, true);
        resetImeTextInputSelectionWindow("jump_to");
        scheduleResize("jump_to");
        notifyCursorChanged();
    }

    function jumpToStart() {
        jumpTo(0, 0);
    }

    function jumpToOffset(offset) {
        if (!editor || !session) {
            return false;
        }
        offset = Math.max(0, Math.min(Number(offset) || 0, session.getValue().length));
        editor.focus();
        editor.clearSelection();
        editor.moveCursorToPosition(indexToPosition(offset));
        notifyCursorChanged();
        notifySelectionChanged();
        return true;
    }

    function jumpToEnd() {
        var row = Math.max(0, session.getLength() - 1);
        jumpTo(row, getLine(row).length);
    }

    function jumpToLineStart() {
        var position = editor.getCursorPosition();
        jumpTo(position.row, 0);
    }

    // Actions of the IME's text editing panel that Kotlin recognizes (AceImeEditingAction): "select all", and "move to
    // the start / end" (Gboard's |< and >|), which extends the selection in Gboard's "Select" mode. Applied to the
    // textarea they only reached the cursor row (Roadmap-Ace-1.44.0.md A2-10, manual test C4).
    function runImeEditingAction(action, extend) {
        if (!editor || !session) {
            return false;
        }
        action = String(action || "");
        if (action === "selectAll") {
            editor.selectAll();
        } else if (action === "lineStart" || action === "lineEnd") {
            var lead = editor.selection.getCursor();
            var column = action === "lineEnd" ? getLine(lead.row).length : 0;
            if (extend) {
                editor.selection.selectTo(lead.row, column);
            } else {
                editor.clearSelection();
                editor.moveCursorTo(lead.row, column);
            }
            scrollCursorIntoViewSafely("imeEditingAction");
        } else {
            return false;
        }
        resetImeTextInputSelectionWindow("select_range");
        notifyCursorChanged();
        notifySelectionChanged();
        return true;
    }

    function jumpToLineEnd() {
        var position = editor.getCursorPosition();
        jumpTo(position.row, getLine(position.row).length);
    }

    function jumpToNextLine() {
        var position = editor.getCursorPosition();
        jumpTo(Math.min(position.row + 1, session.getLength() - 1), position.column);
    }

    function jumpToPrevLine() {
        var position = editor.getCursorPosition();
        jumpTo(Math.max(position.row - 1, 0), position.column);
    }

    function moveCursor(delta) {
        delta = Number(delta) || 0;
        if (!delta || !editor || !session) {
            return;
        }
        if (Math.abs(delta) <= 64) {
            var range = editor.getSelectionRange();
            var position = !range.isEmpty() ?
                (delta < 0 ? range.start : range.end) :
                editor.getCursorPosition();
            var steps = Math.abs(delta);
            while (steps > 0) {
                if (delta < 0) {
                    if (position.column > 0) {
                        position = { row: position.row, column: position.column - 1 };
                    } else if (position.row > 0) {
                        position = { row: position.row - 1, column: getLine(position.row - 1).length };
                    }
                } else {
                    var lineLength = getLine(position.row).length;
                    if (position.column < lineLength) {
                        position = { row: position.row, column: position.column + 1 };
                    } else if (position.row + 1 < session.getLength()) {
                        position = { row: position.row + 1, column: 0 };
                    }
                }
                steps -= 1;
            }
            editor.clearSelection();
            editor.moveCursorToPosition(position);
            resetImeTextInputSelectionWindow("move_cursor");
            scrollCursorIntoViewSafely("moveCursor");
            notifyCursorChanged();
            notifySelectionChanged();
            return;
        }
        var selection = getSelectionState();
        var next = Math.max(0, Math.min(selection.startOffset + delta, session.getValue().length));
        selectRange(next, next);
        resetImeTextInputSelectionWindow("move_cursor");
    }

    function deleteLine() {
        return runTextMutation("deleteLine", function() {
            var row = editor.getCursorPosition().row;
            var lineCount = session.getLength();
            var start = { row: row, column: 0 };
            var end = row + 1 < lineCount ? { row: row + 1, column: 0 } : { row: row, column: getLine(row).length };
            session.remove(new Range(start.row, start.column, end.row, end.column));
            return true;
        }, false);
    }

    function clear() {
        return runTextMutation("clear", function() {
            if (!session.getValue()) {
                notifyStateChanged("clearNoop");
                return false;
            }
            var lastRow = Math.max(0, session.getLength() - 1);
            session.remove(new Range(0, 0, lastRow, getLine(lastRow).length));
            editor.clearSelection();
            editor.moveCursorTo(0, 0);
            notifyTextChanged(true);
            notifyCursorChanged();
            return true;
        }, false);
    }

    function toggleComment() {
        return runTextMutation("toggleComment", function() {
            editor.toggleCommentLines();
            notifyStateChanged("commentChanged");
            return true;
        }, false);
    }

    // "Format code" (AutoJs6 feedback-680 P36): autojs6_beautify.js formats a copy of the text and checks it; the
    // document changes only when the result passes. A refused result leaves the text, the cursor and the undo history
    // as they are and goes to the host as "Beautify failed: [<code>:<argument>] <reason>" (the plugin turns the
    // bracket into a localized reason; AutoJs6 6.8.1 shows "Failed to format: <reason>" and logs the message).
    function beautify(modeLoadAttempted) {
        return runTextMutation("beautify", function() {
            var formatter = global.AutoJsAceBeautify;
            var result;
            try {
                result = formatter.format(session, { modeId: documentAceMode, documentPath: documentPath });
            } catch (error) {
                notifyError("Beautify failed: " + error);
                return false;
            }
            if (result.pending) {
                // Long-line safety mode shows plain text, so the language mode may not have been loaded yet.
                if (modeLoadAttempted) {
                    notifyError("Beautify failed: the " + result.modeId + " mode could not be loaded");
                    return false;
                }
                formatter.loadMode(result.modeId, function() {
                    beautify(true);
                });
                return false;
            }
            callBridge("notifyEvent", ["beautifyReport", JSON.stringify(result.report)]);
            if (!result.ok) {
                var failure = result.failure;
                notifyError("Beautify failed: [" + failure.code + (failure.argument !== "" ? ":" + failure.argument : "") +
                    "] " + failure.reason);
                return false;
            }
            if (result.changed) {
                // The same replacement as ext/beautify itself (one undo step).
                session.doc.setValue(result.text);
                notifyTextChanged(true);
            }
            notifyStateChanged("beautified");
            return true;
        }, false);
    }

    function replaceSelection(text) {
        return runTextMutation("replaceSelection", function() {
            editor.insert(text || "");
            notifyTextChanged();
            return true;
        }, false);
    }

    function replaceAll(query, replacement, usingRegex) {
        return runTextMutation("replaceAll", function() {
            var source = session.getValue();
            var next = source;
            if (usingRegex) {
                next = source.replace(new RegExp(query, "g"), replacement || "");
            } else if (query) {
                next = source.split(query).join(replacement || "");
            }
            if (next !== source) {
                session.setValue(next);
                dirty = true;
                notifyTextChanged(true);
                return true;
            }
            notifyStateChanged("replaceAllNoop");
            return false;
        }, false);
    }

    function setTheme(theme, isDark, backgroundColor, foregroundColor) {
        applyEditorTheme(theme, isDark, backgroundColor, foregroundColor);
        notifyStateChanged("themeChanged");
    }

    function clampFontSizeSp(size) {
        return Math.max(MIN_FONT_SIZE_SP, Math.min(Number(size) || 14, MAX_FONT_SIZE_SP));
    }

    function applyFontSizeSp(size, options) {
        options = options || {};
        var sp = clampFontSizeSp(size);
        currentFontSizeSp = sp;
        editor.setFontSize(sp + "px");
        // The hover and signature boxes size their text from it (autojs6.css).
        if (document && document.documentElement && document.documentElement.style) {
            document.documentElement.style.setProperty("--autojs6-editor-font-size", sp + "px");
        }
        forceRendererCoordinateRefresh(options.reason || "font_size_apply");
        if (options.deferRefresh !== false) {
            scheduleFontMetricsRefresh(options.reason || "font_size_apply");
        }
        return sp;
    }

    function refreshFontMetricsForCoordinateMapping() {
        var renderer = editor && editor.renderer;
        if (renderer && renderer.updateFontSize) {
            renderer.updateFontSize();
        }
    }

    function forceRendererCoordinateRefresh(reason) {
        if (!editor || !editor.renderer) {
            return;
        }
        var renderer = editor.renderer;
        refreshFontMetricsForCoordinateMapping();
        if (editor.resize) {
            editor.resize(true);
        }
        if (renderer.updateFull) {
            renderer.updateFull(true);
        } else if (renderer.updateText) {
            renderer.updateText();
        }
        if (renderer.updateCursor) {
            renderer.updateCursor();
        }
    }

    function scheduleFontMetricsRefresh(reason) {
        var readySerial = ++fontMetricsReadySerial;
        var refresh = function() {
            fontMetricsRefreshFrameScheduled = false;
            forceRendererCoordinateRefresh(reason || "font_size_deferred");
        };
        if (!fontMetricsRefreshFrameScheduled && global && global.requestAnimationFrame) {
            fontMetricsRefreshFrameScheduled = true;
            global.requestAnimationFrame(refresh);
        } else if (!fontMetricsRefreshFrameScheduled) {
            fontMetricsRefreshFrameScheduled = true;
            setTimeout(refresh, 0);
        }
        if (fontMetricsRefreshTimer !== null) {
            clearTimeout(fontMetricsRefreshTimer);
        }
        fontMetricsRefreshTimer = setTimeout(function() {
            fontMetricsRefreshTimer = null;
            forceRendererCoordinateRefresh(reason || "font_size_deferred");
        }, 32);
        if (document.fonts && document.fonts.ready) {
            Promise.resolve(document.fonts.ready).then(function() {
                if (readySerial === fontMetricsReadySerial) {
                    forceRendererCoordinateRefresh(reason || "font_ready");
                }
            }, function() {
                // The immediate/frame/timer refreshes remain the compatibility fallback.
            });
        }
    }

    function setFontSizeSp(size) {
        applyFontSizeSp(size);
        scheduleResize("font_size_changed");
        notifyStateChanged("fontSizeChanged");
    }

    function currentScrollLeft() {
        if (session && session.getScrollLeft) {
            return Number(session.getScrollLeft()) || 0;
        }
        return editor && editor.renderer ? (Number(editor.renderer.scrollLeft) || 0) : 0;
    }

    function currentScrollTop() {
        if (session && session.getScrollTop) {
            return Number(session.getScrollTop()) || 0;
        }
        return editor && editor.renderer ? (Number(editor.renderer.scrollTop) || 0) : 0;
    }

    function scrollToPosition(scrollLeft, scrollTop) {
        if (!editor || !editor.renderer) {
            return;
        }
        var renderer = editor.renderer;
        var nextLeft = Math.max(0, Number(scrollLeft) || 0);
        var nextTop = Math.max(0, Number(scrollTop) || 0);
        programmaticScrollUntil = Date.now() + 300;
        if (session && session.setScrollLeft) {
            session.setScrollLeft(nextLeft);
        } else if (renderer.scrollToX) {
            renderer.scrollToX(nextLeft);
        }
        if (session && session.setScrollTop) {
            session.setScrollTop(nextTop);
        } else if (renderer.scrollToY) {
            renderer.scrollToY(nextTop);
        }
    }

    function scrollByDelta(deltaX, deltaY) {
        if (!editor || !editor.renderer) {
            return;
        }
        scrollToPosition(
            currentScrollLeft() + (Number(deltaX) || 0),
            currentScrollTop() + (Number(deltaY) || 0)
        );
    }

    function resizeForFocusPreservingFontSize(reason) {
        if (!editor || !editor.resize) {
            return;
        }
        forceRendererCoordinateRefresh(reason);
        callBridge("notifyEvent", [
            "resizeDone",
            JSON.stringify({ reason: String(reason || "font_size_focus_changed") })
        ]);
    }

    function setFontSizeSpKeepingFocus(size, focusX, focusY) {
        if (!editor || !editor.renderer || !editor.renderer.screenToTextCoordinates || !editor.renderer.textToScreenCoordinates) {
            setFontSizeSp(size);
            return;
        }
        var renderer = editor.renderer;
        var x = Number(focusX);
        var y = Number(focusY);
        if (!isFinite(x) || !isFinite(y)) {
            setFontSizeSp(size);
            return;
        }
        var anchor = renderer.screenToTextCoordinates(x, y);
        applyFontSizeSp(size);
        resizeForFocusPreservingFontSize("font_size_focus_before_scroll");
        var after = renderer.textToScreenCoordinates(anchor.row, anchor.column);
        scrollByDelta(after.pageX - x, after.pageY - y);
        resizeForFocusPreservingFontSize("font_size_focus_after_scroll");
        notifyStateChanged("fontSizeFocusChanged");
    }

    function applyFontSizeSpKeepingFocusForPinch(size, focus) {
        if (!editor || !editor.renderer || !editor.renderer.screenToTextCoordinates || !editor.renderer.textToScreenCoordinates) {
            return applyFontSizeSp(size, { reason: "pinch_font_size", deferRefresh: false });
        }
        var x = Number(focus && focus.x);
        var y = Number(focus && focus.y);
        if (!isFinite(x) || !isFinite(y)) {
            return applyFontSizeSp(size, { reason: "pinch_font_size", deferRefresh: false });
        }
        cursorRevealSuppressUntil = Math.max(cursorRevealSuppressUntil, Date.now() + PINCH_CURSOR_REVEAL_SUPPRESS_MS);
        if (!bridgePinchZoomAnchor) {
            bridgePinchZoomAnchor = capturePinchZoomAnchor(focus);
        }
        var appliedSize = applyFontSizeSp(size, { reason: "pinch_font_size", deferRefresh: false });
        restorePinchZoomAnchor(focus);
        schedulePinchZoomAnchorRestore(focus);
        return appliedSize;
    }

    function setFontFamily(fontFamily) {
        fontDescriptorRequestSerial += 1;
        pendingFontDescriptorLoad = null;
        replaceActiveInstalledFontFace(null);
        applyFontFamilyAndRefresh(fontFamily, "legacy_font_family_changed");
        notifyStateChanged("fontFamilyChanged");
    }

    function setFontLigaturesEnabled(enabled) {
        applyFontLigaturesEnabled(enabled);
        scheduleResize("font_ligatures_changed");
        notifyStateChanged("fontLigaturesChanged");
    }

    function setFontStylesEnabled(enabled) {
        applyFontStylesEnabled(enabled);
        scheduleResize("font_styles_changed");
        notifyStateChanged("fontStylesChanged");
    }

    function setWordWrapEnabled(enabled) {
        enabled = !!enabled;
        preferredWordWrapEnabled = enabled;
        session.setUseWrapMode(documentLongLineSafetyMode ? false : enabled);
        editor.setOption("wrap", documentLongLineSafetyMode ? false : enabled);
        applyGutterOptions("word_wrap_changed");
        notifyStateChanged("wordWrapChanged");
    }

    function normalizeWordWrapIndentStyle(style) {
        style = String(style || "").toLowerCase();
        if (style === "classic" || style === "default" || style === "continuation") {
            return style;
        }
        return "continuation";
    }

    function setWordWrapIndentStyle(style) {
        style = normalizeWordWrapIndentStyle(style);
        try {
            editor.setOption("indentedSoftWrap", style !== "classic");
        } catch (ignore) {
            // Keep the bridge tolerant of Ace builds without this option.
        }
        scheduleResize("word_wrap_indent_style_changed");
        notifyStateChanged("wordWrapIndentStyleChanged");
    }

    function normalizeGutterWidthMode(mode) {
        mode = String(mode || "").toLowerCase();
        return mode === "fixed" ? "fixed" : "dynamic";
    }

    function installDynamicWrapGutterWidthPatch() {
        var renderer = editor && editor.renderer;
        var gutterLayer = renderer && renderer.$gutterLayer;
        if (!gutterLayer || !gutterLayer.$updateGutterWidth || gutterLayer.$autojs6DynamicWrapGutterWidthPatch) {
            return;
        }
        var originalUpdateGutterWidth = gutterLayer.$updateGutterWidth;
        gutterLayer.$updateGutterWidth = /** @this {any} */ function(config) {
            var sessionForGutter = this.session;
            if (gutterWidthMode === "dynamic" && sessionForGutter && sessionForGutter.$useWrapMode) {
                var originalUseWrapMode = sessionForGutter.$useWrapMode;
                var originalFixedWidth = this.$fixedWidth;
                try {
                    sessionForGutter.$useWrapMode = false;
                    this.$fixedWidth = false;
                    return originalUpdateGutterWidth.call(this, config);
                } finally {
                    sessionForGutter.$useWrapMode = originalUseWrapMode;
                    this.$fixedWidth = originalFixedWidth;
                }
            }
            return originalUpdateGutterWidth.call(this, config);
        };
        gutterLayer.$autojs6DynamicWrapGutterWidthPatch = true;
    }

    function hasVisibleGutterContent() {
        return !!(lineNumbersEnabled || breakpointMarkersEnabled || foldMarkersEnabled);
    }

    function setLineNumbersEnabled(enabled) {
        lineNumbersEnabled = !!enabled;
        editor.setOption("showLineNumbers", lineNumbersEnabled);
        applyGutterOptions("line_numbers_changed");
        notifyStateChanged("lineNumbersChanged");
    }

    function setPrintMarginEnabled(enabled) {
        editor.setOption("showPrintMargin", !!enabled);
        notifyStateChanged("printMarginChanged");
    }

    function setIndentGuidesEnabled(enabled) {
        indentGuidesEnabled = !!enabled;
        editor.setOption("displayIndentGuides", indentGuidesEnabled);
        // The active guide highlight only makes sense while the guides are shown.
        editor.setOption("highlightIndentGuides", indentGuidesEnabled && highlightIndentGuidesEnabled);
        if (editor.renderer && editor.renderer.updateText) {
            editor.renderer.updateText();
        }
        notifyStateChanged("indentGuidesChanged");
    }

    function setHighlightIndentGuidesEnabled(enabled) {
        highlightIndentGuidesEnabled = !!enabled;
        editor.setOption("highlightIndentGuides", indentGuidesEnabled && highlightIndentGuidesEnabled);
        notifyStateChanged("highlightIndentGuidesChanged");
    }

    function setSvgGutterIconsEnabled(enabled) {
        editor.setOption("useSvgGutterIcons", !!enabled);
        // The gutter only rebuilds the cell class names on its next full update.
        if (editor.renderer && typeof editor.renderer.updateFull === "function") {
            editor.renderer.updateFull();
        }
        notifyStateChanged("svgGutterIconsChanged");
    }

    function applyCustomScrollbar(enabled) {
        try {
            editor.setOption("customScrollbar", !!enabled);
        } catch (error) {
            // The annotation decorator of the custom scrollbar draws on a canvas; without a 2D context
            // the native scrollbars stay in place.
            notifyRecoverableError("customScrollbar", error);
            try {
                editor.setOption("customScrollbar", false);
            } catch (ignore) {
                // Nothing else to restore.
            }
        }
    }

    function setCustomScrollbarEnabled(enabled) {
        applyCustomScrollbar(enabled);
        scheduleResize("custom_scrollbar_changed");
        notifyStateChanged("customScrollbarChanged");
    }

    // Auto hiding scrollbars (Roadmap-Ace-1.44.0.md A2-10): a scrollbar stays hidden until the content scrolls along
    // its axis and hides again SCROLLBAR_AUTO_HIDE_DELAY_MS after the last scroll, unless a finger still drags its
    // thumb. The classes on the editor container drive autojs6.css; the mobile overlay does not grab a hidden bar.
    var SCROLLBAR_AUTO_HIDE_DELAY_MS = 2000;

    function scrollbarShownClass(axis) {
        return "autojs6-scrollbar-" + axis + "-shown";
    }

    function isScrollbarHidden(vertical) {
        if (!scrollbarAutoHideEnabled || !editor || !editor.container) {
            return false;
        }
        return !hasClassToken(editor.container, scrollbarShownClass(vertical ? "v" : "h"));
    }

    function hideScrollbarLater(axis) {
        if (scrollbarHideTimers[axis] !== null) {
            clearTimeout(scrollbarHideTimers[axis]);
        }
        scrollbarHideTimers[axis] = setTimeout(function() {
            scrollbarHideTimers[axis] = null;
            if (scrollbarDragActive) {
                hideScrollbarLater(axis);
                return;
            }
            if (editor && editor.container && editor.container.classList) {
                editor.container.classList.remove(scrollbarShownClass(axis));
            }
        }, SCROLLBAR_AUTO_HIDE_DELAY_MS);
    }

    function revealScrollbar(axis) {
        if (!scrollbarAutoHideEnabled || !editor || !editor.container || !editor.container.classList) {
            return;
        }
        editor.container.classList.add(scrollbarShownClass(axis));
        hideScrollbarLater(axis);
    }

    function setScrollbarDragActive(active) {
        scrollbarDragActive = !!active;
    }

    function applyScrollbarAutoHide(enabled) {
        scrollbarAutoHideEnabled = !!enabled;
        if (!editor || !editor.container || !editor.container.classList) {
            return;
        }
        ["v", "h"].forEach(function(axis) {
            if (scrollbarHideTimers[axis] !== null) {
                clearTimeout(scrollbarHideTimers[axis]);
                scrollbarHideTimers[axis] = null;
            }
            editor.container.classList.remove(scrollbarShownClass(axis));
        });
        if (scrollbarAutoHideEnabled) {
            editor.container.classList.add("autojs6-scrollbar-auto-hide");
        } else {
            editor.container.classList.remove("autojs6-scrollbar-auto-hide");
        }
    }

    function setScrollbarAutoHideEnabled(enabled) {
        applyScrollbarAutoHide(enabled === true || String(enabled).toLowerCase() === "true");
        notifyStateChanged("scrollbarAutoHideChanged");
    }

    function installScrollbarAutoHide() {
        session.on("changeScrollTop", function() {
            revealScrollbar("v");
        });
        session.on("changeScrollLeft", function() {
            revealScrollbar("h");
        });
    }

    function setWhitespacesInSelectionEnabled(enabled) {
        try {
            var wasEnabled = !!editor.getOption("showWhitespacesInSelection");
            editor.setOption("showWhitespacesInSelection", !!enabled);
            // Ace marks the selection only when it next changes and draws text markers after a render, so turning
            // the host switch on left a selection made before plain (found while checking the switch on a 22120RN86C).
            if (!!enabled !== wasEnabled) {
                if (enabled && typeof editor.$boundChangeSelectionForWhitespace === "function") {
                    editor.$boundChangeSelectionForWhitespace();
                }
                editor.renderer.updateFull();
            }
        } catch (error) {
            // ext-whitespaces_in_selection.js registers the option; without it the selection keeps plain text.
            notifyRecoverableError("showWhitespacesInSelection", error);
        }
        notifyStateChanged("whitespacesInSelectionChanged");
    }

    function setEditorContainerClass(className, enabled) {
        if (editor && editor.container && editor.container.classList) {
            editor.container.classList.toggle(className, !!enabled);
        }
    }

    function applyGutterOptions(reason) {
        var showGutter = hasVisibleGutterContent();
        try {
            editor.setOption("fixedWidthGutter", gutterWidthMode === "fixed");
        } catch (ignore) {
            // ACE asset swaps may not expose fixedWidthGutter through setOption.
        }
        try {
            editor.renderer.setShowGutter(showGutter);
        } catch (ignore2) {
            try {
                editor.setOption("showGutter", showGutter);
            } catch (ignore3) {
                // CSS fallback below still removes the gutter visually.
            }
        }
        setEditorContainerClass("autojs6-hide-gutter", !showGutter);
        scheduleResize(reason || "gutter_changed");
    }

    function setGutterWidthMode(mode) {
        gutterWidthMode = normalizeGutterWidthMode(mode);
        applyGutterOptions("gutter_width_mode_changed");
        notifyStateChanged("gutterWidthModeChanged");
    }

    function setBreakpointMarkersEnabled(enabled) {
        breakpointMarkersEnabled = !!enabled;
        setEditorContainerClass("autojs6-hide-breakpoint-markers", !breakpointMarkersEnabled);
        applyGutterOptions("breakpoint_markers_changed");
        notifyStateChanged("breakpointMarkersChanged");
    }

    function setFoldMarkersEnabled(enabled) {
        foldMarkersEnabled = !!enabled;
        try {
            editor.setOption("showFoldWidgets", foldMarkersEnabled);
        } catch (ignore) {
            // The CSS fallback below hides the widgets as well.
        }
        setEditorContainerClass("autojs6-hide-fold-markers", !foldMarkersEnabled);
        applyGutterOptions("fold_markers_changed");
        notifyStateChanged("foldMarkersChanged");
    }

    function setReadOnlyMode(readOnly) {
        readOnly = !!readOnly;
        editor.setReadOnly(readOnly);
        editor.setOption("highlightActiveLine", !readOnly);
        editor.setOption("highlightGutterLine", !readOnly);
        editor.container.classList.toggle("autojs6-read-only", readOnly);
        notifyStateChanged("readOnlyChanged");
    }

    function undo() {
        return runTextMutation("undo", function() {
            editor.undo();
            notifyStateChanged("undo");
            return true;
        }, false);
    }

    function redo() {
        return runTextMutation("redo", function() {
            editor.redo();
            notifyStateChanged("redo");
            return true;
        }, false);
    }

    function runPreservingScroll(reason, callback) {
        var scrollLeft = currentScrollLeft();
        var scrollTop = currentScrollTop();
        var selectionRange = editor && editor.getSelectionRange && editor.getSelectionRange();
        var selectionBackwards = editor && editor.selection &&
            editor.selection.isBackwards && editor.selection.isBackwards();
        if (selectionRange && selectionRange.clone) {
            selectionRange = selectionRange.clone();
        }
        cursorRevealSuppressUntil = Math.max(cursorRevealSuppressUntil, Date.now() + 900);
        var changed = !!callback();
        if (!changed) {
            return false;
        }
        if (selectionRange && editor && editor.selection && editor.selection.setRange) {
            try {
                editor.selection.setRange(selectionRange, !!selectionBackwards);
            } catch (ignore) {
                // Selection preservation is best-effort; scroll preservation is the primary goal.
            }
        }
        scrollToPosition(scrollLeft, scrollTop);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 0);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 32);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 96);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 192);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 384);
        setTimeout(function() {
            scrollToPosition(scrollLeft, scrollTop);
        }, 768);
        notifyStateChanged(reason);
        return true;
    }

    function cancelPendingFoldRequest() {
        foldRequestSerial += 1;
        pendingFoldRequest = null;
    }

    function expectedFoldMode() {
        return documentLongLineSafetyMode ? "ace/mode/text" : documentAceMode;
    }

    function applyFoldAll() {
        return runPreservingScroll("allFolded", function() {
            try {
                // Session APIs always cover the document, regardless of the current selection.
                session.foldAll();
                return true;
            } catch (error) {
                notifyRecoverableError("foldAll", error);
                return false;
            }
        });
    }

    function flushPendingFoldRequest() {
        var request = pendingFoldRequest;
        if (!request) {
            return;
        }
        if (request.serial !== foldRequestSerial || request.session !== session ||
            request.path !== documentPath || request.mode !== expectedFoldMode()) {
            pendingFoldRequest = null;
            return;
        }
        if (aceModeId(session) !== request.mode) {
            return;
        }
        pendingFoldRequest = null;
        applyFoldAll();
    }

    function foldAll() {
        cancelPendingFoldRequest();
        if (!session || typeof session.foldAll !== "function") {
            return false;
        }
        var targetMode = expectedFoldMode();
        if (aceModeId(session) !== targetMode) {
            // Ace loads modes asynchronously after the editor's ready event. Keep the user's
            // request until folding rules exist; a later unfold or document switch cancels it.
            pendingFoldRequest = {
                serial: foldRequestSerial,
                session: session,
                path: documentPath,
                mode: targetMode
            };
            return true;
        }
        return applyFoldAll();
    }

    function unfoldAll() {
        cancelPendingFoldRequest();
        if (!session || typeof session.unfold !== "function") {
            return false;
        }
        return runPreservingScroll("allUnfolded", function() {
            try {
                // expandFolds / unfold(null, false) would restore nested folds. Removing the
                // document's fold trees opens every level, including manually nested folds.
                session.unfold(null, true);
                return true;
            } catch (error) {
                notifyRecoverableError("unfoldAll", error);
                return false;
            }
        });
    }

    function expandFoldAt(row, column) {
        if (!session) {
            return false;
        }
        return runPreservingScroll("foldExpanded", function() {
            try {
                var fold = session.getFoldAt &&
                    (session.getFoldAt(row, column, 1) ||
                        session.getFoldAt(row, column, -1) ||
                        session.getFoldAt(row, column, 0));
                if (fold && session.expandFold) {
                    session.expandFold(fold);
                    return true;
                }
                var foldLine = session.getFoldLine && session.getFoldLine(row);
                if (foldLine && foldLine.folds && foldLine.folds.length && session.expandFold) {
                    session.expandFold(foldLine.folds[0]);
                    return true;
                }
                var lineLength = getLine(row).length;
                if (session.getFoldAt && session.expandFold) {
                    for (var probeColumn = 0; probeColumn <= lineLength; probeColumn += 1) {
                        fold = session.getFoldAt(row, probeColumn, 1) ||
                            session.getFoldAt(row, probeColumn, -1) ||
                            session.getFoldAt(row, probeColumn, 0);
                        if (fold) {
                            session.expandFold(fold);
                            return true;
                        }
                    }
                }
                if (session.unfold) {
                    session.unfold(row, true);
                    return true;
                }
            } catch (error) {
                notifyRecoverableError("foldExpand", error);
            }
            return false;
        });
    }

    function foldWidgetOptionsFromDomEvent(domEvent) {
        domEvent = domEvent || {};
        return {
            children: !!domEvent.shiftKey,
            all: !!(domEvent.ctrlKey || domEvent.metaKey),
            siblings: !!domEvent.altKey
        };
    }

    function hasModifiedFoldClick(domEvent) {
        domEvent = domEvent || {};
        return !!(domEvent.shiftKey || domEvent.ctrlKey || domEvent.metaKey || domEvent.altKey);
    }

    function findFoldAtRow(row) {
        if (!session) {
            return null;
        }
        try {
            var foldLine = session.getFoldLine && session.getFoldLine(row);
            if (foldLine && foldLine.folds && foldLine.folds.length) {
                for (var i = 0; i < foldLine.folds.length; i += 1) {
                    var fold = foldLine.folds[i];
                    if (fold && fold.start && fold.end &&
                        fold.start.row <= row && fold.end.row >= row) {
                        return fold;
                    }
                }
                return foldLine.folds[0];
            }
            var lineLength = getLine(row).length;
            if (session.getFoldAt) {
                return session.getFoldAt(row, 0, 1) ||
                    session.getFoldAt(row, lineLength, -1) ||
                    session.getFoldAt(row, 0, 0) ||
                    session.getFoldAt(row, lineLength, 0);
            }
        } catch (error) {
            notifyRecoverableError("foldFind", error);
        }
        return null;
    }

    function toggleFoldWidgetDirectly(row) {
        try {
            var fold = findFoldAtRow(row);
            if (fold && session.expandFold) {
                session.expandFold(fold);
                return true;
            }
            if (!session.getFoldWidgetRange || !session.addFold) {
                return false;
            }
            var range = session.getFoldWidgetRange(row);
            if (!range || (range.isEmpty && range.isEmpty())) {
                return false;
            }
            session.addFold("...", range);
            return true;
        } catch (error) {
            notifyRecoverableError("foldToggleDirect", error);
            return false;
        }
    }

    function toggleFoldWidgetAt(row, domEvent) {
        if (!session) {
            return false;
        }
        if (session.$toggleFoldWidget && hasModifiedFoldClick(domEvent)) {
            return runPreservingScroll("foldToggled", function() {
                try {
                    return !!session.$toggleFoldWidget(row, foldWidgetOptionsFromDomEvent(domEvent));
                } catch (error) {
                    notifyRecoverableError("foldToggle", error);
                    return false;
                }
            });
        }
        return runPreservingScroll("foldToggled", function() {
            if (toggleFoldWidgetDirectly(row)) {
                return true;
            }
            if (session.$toggleFoldWidget) {
                try {
                    return !!session.$toggleFoldWidget(row, foldWidgetOptionsFromDomEvent(domEvent));
                } catch (error) {
                    notifyRecoverableError("foldToggle", error);
                }
            }
            return false;
        });
    }

    function hasClassToken(target, token) {
        return (" " + String(target && target.className || "") + " ").indexOf(" " + token + " ") >= 0;
    }

    function findAncestorWithClassToken(target, token, stopAt) {
        while (target && target !== stopAt) {
            if (hasClassToken(target, token)) {
                return target;
            }
            target = target.parentNode;
        }
        return null;
    }

    // Ace 1.44.0 renders the annotation icon, the fold widget and custom widgets as children of the gutter cell, whose
    // class is "ace_gutter-cell" or "ace_gutter-cell_svg-icons" (useSvgGutterIcons). Gutter events may target any of them.
    function findGutterCell(target) {
        var stopAt = editor && editor.container;
        while (target && target !== stopAt) {
            if (hasClassToken(target, "ace_gutter-cell") || hasClassToken(target, "ace_gutter-cell_svg-icons")) {
                return target;
            }
            target = target.parentNode;
        }
        return null;
    }

    function isPointInsideElement(element, clientX, clientY) {
        if (!element || !element.getBoundingClientRect) {
            return false;
        }
        var rect = element.getBoundingClientRect();
        return clientX >= rect.left && clientX <= rect.right &&
            clientY >= rect.top && clientY <= rect.bottom;
    }

    function isGutterFoldWidgetEvent(target, domEvent, gutterCell) {
        var point = clientPointFromDomEvent(domEvent);
        var foldWidget = findAncestorWithClassToken(target, "ace_fold-widget", editor && editor.container);
        var scope = gutterCell || target;
        if (!foldWidget && scope && scope.querySelector) {
            foldWidget = scope.querySelector(".ace_fold-widget");
        }
        return !!foldWidget && isPointInsideElement(
            foldWidget,
            point && point.clientX,
            point && point.clientY
        );
    }

    function isDiagnosticGutterCell(target) {
        return hasClassToken(target, "ace_error") ||
            hasClassToken(target, "ace_warning") ||
            hasClassToken(target, "ace_info") ||
            hasClassToken(target, "ace_security") ||
            hasClassToken(target, "ace_hint");
    }

    function rowHasDiagnosticAnnotation(row) {
        if (!session || typeof session.getAnnotations !== "function" || row < 0) {
            return false;
        }
        var annotations = session.getAnnotations() || [];
        for (var i = 0; i < annotations.length; i += 1) {
            if (annotations[i] && annotations[i].row === row) {
                return true;
            }
        }
        return false;
    }

    // True when the point is on the annotation icon of a gutter cell (svg icons: a child element; png icons: the
    // child that reserves the icon space). `slop` widens the icon for fingers.
    function isGutterAnnotationIconAt(cell, target, clientX, clientY, slop) {
        if (findAncestorWithClassToken(target, "ace_gutter_annotation", cell && cell.parentNode)) {
            return true;
        }
        var icon = cell && cell.querySelector && cell.querySelector(".ace_gutter_annotation");
        if (!icon || !icon.getBoundingClientRect) {
            return false;
        }
        var rect = icon.getBoundingClientRect();
        if (!(rect.width > 0 && rect.height > 0)) {
            return false;
        }
        return clientX >= rect.left - slop && clientX <= rect.right + slop &&
            clientY >= rect.top - slop && clientY <= rect.bottom + slop;
    }

    // A tap of the mobile overlay on the gutter (Roadmap-Ace-1.44.0.md A2-10). The overlay keeps the browser from
    // synthesizing mouse events, so the editor is not focused (no soft keyboard, no scroll to the cursor) and Ace's
    // own gutter handler does not move the cursor. On a row with diagnostics a tap on the annotation icon opens the
    // diagnostic marker; any other tap on the cell toggles the breakpoint. Fold widgets are handled on touchstart
    // (toggleGutterFoldFromDomEvent).
    var GUTTER_ICON_TOUCH_SLOP_PX = 6;

    function handleGutterTap(target, clientX, clientY) {
        var cell = findGutterCell(target);
        if (!cell || !editor || !session) {
            return false;
        }
        var position = positionFromDomEvent({ clientX: clientX, clientY: clientY });
        if (!position) {
            return false;
        }
        var row = position.row;
        if ((isDiagnosticGutterCell(cell) || rowHasDiagnosticAnnotation(row)) &&
            isGutterAnnotationIconAt(cell, target, clientX, clientY, GUTTER_ICON_TOUCH_SLOP_PX)) {
            toggleDiagnosticMarkerFromGutterEvent({
                getDocumentPosition: function() {
                    return { row: row, column: 0 };
                }
            });
            callBridge("notifyEvent", ["gutterTapDiagnostic", JSON.stringify({ row: row })]);
            return true;
        }
        if (!breakpointMarkersEnabled) {
            return false;
        }
        toggleBreakpoint(row);
        callBridge("notifyEvent", ["gutterTapBreakpoint", JSON.stringify({ row: row })]);
        return true;
    }

    // A long press of the mobile overlay on the gutter, or a secondary click there (3-Probe Debugger P8.6): the host
    // opens its breakpoint menu for the row, as for a long press on a line number of its native editor, and gives the
    // haptic feedback. Only when the host handles it (isGutterLongPressEnabled); not on fold widgets, and not while
    // the host hides the breakpoint markers (taps then toggle nothing either). Returns true when the host was told.
    function handleGutterLongPress(target, clientX, clientY) {
        if (!gutterLongPressEnabled || !breakpointMarkersEnabled || !editor || !session) {
            return false;
        }
        var cell = findGutterCell(target);
        if (!cell) {
            return false;
        }
        var point = { clientX: clientX, clientY: clientY };
        if (foldMarkersEnabled && isGutterFoldWidgetEvent(target, point, cell)) {
            return false;
        }
        var position = positionFromDomEvent(point);
        if (!position) {
            return false;
        }
        var row = clampRow(position.row);
        callBridge("notifyGutterLongPress", [row, lightweightStateJson()]);
        callBridge("notifyEvent", ["gutterLongPress", JSON.stringify({ row: row })]);
        return true;
    }

    var GUTTER_CONTEXT_MENU_AFTER_TOUCH_MS = 1500;

    // A mouse's secondary click on a line number opens the same menu (P8.6). The overlay prevents the touchstart, so
    // Chrome raises no context menu for a finger; a context menu right after a touch is ignored all the same.
    function installGutterContextMenu() {
        if (!editor || !editor.container || !editor.container.addEventListener) {
            return;
        }
        editor.container.addEventListener("touchstart", function() {
            lastTouchStartTime = Date.now();
        }, { capture: true, passive: true });
        editor.container.addEventListener("contextmenu", function(event) {
            if (!gutterLongPressEnabled || !findGutterCell(event.target) ||
                Date.now() - lastTouchStartTime < GUTTER_CONTEXT_MENU_AFTER_TOUCH_MS) {
                return;
            }
            if (handleGutterLongPress(event.target, event.clientX, event.clientY)) {
                event.preventDefault();
                event.stopPropagation();
            }
        }, true);
    }

    function getDiagnosticWidgetAtRow(row) {
        if (!session || !session.widgetManager || typeof session.widgetManager.getWidgetsAtRow !== "function") {
            return null;
        }
        var widgets = session.widgetManager.getWidgetsAtRow(row) || [];
        for (var i = 0; i < widgets.length; i += 1) {
            if (widgets[i] && widgets[i].type === "errorMarker") {
                return widgets[i];
            }
        }
        return null;
    }

    function destroyDiagnosticWidget(widget) {
        if (!widget) {
            return false;
        }
        var mouseHandler = editor && editor.$mouseHandler;
        var wasMousePressed = mouseHandler && mouseHandler.isMousePressed;
        try {
            if (mouseHandler) {
                mouseHandler.isMousePressed = false;
            }
            if (typeof widget.destroy === "function") {
                widget.destroy();
            } else if (session && session.widgetManager && typeof session.widgetManager.removeLineWidget === "function") {
                session.widgetManager.removeLineWidget(widget);
            }
            return true;
        } finally {
            if (mouseHandler) {
                mouseHandler.isMousePressed = wasMousePressed;
            }
        }
    }

    function closeDiagnosticWidgetAtRow(row) {
        return destroyDiagnosticWidget(getDiagnosticWidgetAtRow(row));
    }

    function showDiagnosticMarkerAtPosition(position) {
        if (!editor || !global.ace || typeof global.ace.require !== "function") {
            return false;
        }
        try {
            if (position && editor.selection && typeof editor.selection.moveToPosition === "function") {
                editor.selection.moveToPosition({
                    row: position.row,
                    column: Number(position.column) || 0
                });
            }
            var errorMarker = global.ace.require("ace/ext/error_marker");
            if (errorMarker && typeof errorMarker.showErrorMarker === "function") {
                errorMarker.showErrorMarker(editor, 1);
                scheduleDiagnosticsTooltipTouchScrollers();
                scheduleAceTooltipHide();
                return true;
            }
        } catch (error) {
            notifyRecoverableError("diagnosticGutter", error);
        }
        return false;
    }

    function toggleDiagnosticMarkerFromGutterEvent(aceEvent) {
        var position = aceEvent && typeof aceEvent.getDocumentPosition === "function" ?
            aceEvent.getDocumentPosition() :
            null;
        scheduleAceTooltipHide();
        if (position && closeDiagnosticWidgetAtRow(position.row)) {
            return true;
        }
        setTimeout(function() {
            showDiagnosticMarkerAtPosition(position);
        }, 80);
        return true;
    }

    function isDiagnosticGutterDomEvent(domEvent) {
        var target = domEvent && domEvent.target;
        var gutterCell = findGutterCell(target);
        return !!gutterCell && isDiagnosticGutterCell(gutterCell);
    }

    function installDiagnosticGutterTooltipSuppression() {
        if (!editor || !editor.container || !editor.container.addEventListener) {
            return;
        }
        var suppress = function(event) {
            if (!isDiagnosticGutterDomEvent(event)) {
                return;
            }
            scheduleAceTooltipHide();
            event.stopPropagation();
        };
        editor.container.addEventListener("mouseover", suppress, true);
        editor.container.addEventListener("mousemove", suppress, true);
    }

    function isFoldPlaceholderTarget(target) {
        while (target && target !== editor.container) {
            if (hasClassToken(target, "ace_gutter-cell") ||
                hasClassToken(target, "ace_gutter-cell_svg-icons") ||
                hasClassToken(target, "ace_fold-widget")) {
                return false;
            }
            if (hasClassToken(target, "ace_fold")) {
                return true;
            }
            target = target.parentNode;
        }
        return false;
    }

    function beginFoldPlaceholderTouch(event) {
        if (!editor || !editor.renderer || !isFoldPlaceholderTarget(event && event.target)) {
            foldTapCandidate = null;
            return false;
        }
        var touch = touchFromEvent(event);
        if (!touch) {
            foldTapCandidate = null;
            return false;
        }
        cancelAceMobileTouchInteraction("fold_placeholder_touch_start");
        var position = editor.renderer.screenToTextCoordinates &&
            editor.renderer.screenToTextCoordinates(touch.clientX, touch.clientY);
        position = position || editor.getCursorPosition();
        foldTapCandidate = {
            startX: Number(touch.clientX),
            startY: Number(touch.clientY),
            row: position.row,
            column: position.column
        };
        return true;
    }

    function updateFoldPlaceholderTouch(event) {
        if (!foldTapCandidate) {
            return false;
        }
        var touch = touchFromEvent(event);
        if (!touch) {
            foldTapCandidate = null;
            return false;
        }
        var dx = Number(touch.clientX) - foldTapCandidate.startX;
        var dy = Number(touch.clientY) - foldTapCandidate.startY;
        if (dx * dx + dy * dy > FOLD_TAP_TOUCH_SLOP_SQUARED) {
            foldTapCandidate = null;
            return false;
        }
        return true;
    }

    function finishFoldPlaceholderTouch(event) {
        var candidate = foldTapCandidate;
        foldTapCandidate = null;
        if (!candidate) {
            return false;
        }
        if (expandFoldAt(candidate.row, candidate.column) || expandFoldAt(candidate.row, 0)) {
            cancelAceMobileTouchInteraction("fold_placeholder_touch");
            stopFoldPlaceholderClick(event);
            callBridge("notifyEvent", [
                "foldPlaceholderTouchExpanded",
                JSON.stringify({ row: candidate.row, column: candidate.column })
            ]);
            return true;
        }
        callBridge("notifyEvent", [
            "foldPlaceholderTouchMissed",
            JSON.stringify({ row: candidate.row, column: candidate.column })
        ]);
        return false;
    }

    function handleFoldPlaceholderTouch(event) {
        var type = event && event.type;
        if (type === "touchstart") {
            if (beginFoldPlaceholderTouch(event)) {
                stopFoldPlaceholderClick(event);
            }
        } else if (type === "touchmove") {
            if (updateFoldPlaceholderTouch(event)) {
                stopFoldPlaceholderClick(event);
            }
        } else if (type === "touchend") {
            if (finishFoldPlaceholderTouch(event)) {
                stopFoldPlaceholderClick(event);
            }
        } else if (type === "touchcancel") {
            foldTapCandidate = null;
        }
    }

    function stopFoldPlaceholderClick(event) {
        if (!event) {
            return;
        }
        if (event.preventDefault) {
            event.preventDefault();
        }
        if (event.stopPropagation) {
            event.stopPropagation();
        }
        if (event.stopImmediatePropagation) {
            event.stopImmediatePropagation();
        }
    }

    function expandFoldFromDomEvent(event) {
        if (!editor || !editor.renderer || !isFoldPlaceholderTarget(event && event.target)) {
            return false;
        }
        var position = editor.renderer.screenToTextCoordinates &&
            editor.renderer.screenToTextCoordinates(event.clientX, event.clientY);
        position = position || editor.getCursorPosition();
        if (expandFoldAt(position.row, position.column) || expandFoldAt(position.row, 0)) {
            cancelAceMobileTouchInteraction("fold_placeholder_click");
            stopFoldPlaceholderClick(event);
            return true;
        }
        return false;
    }

    function positionFromDomEvent(event) {
        if (!editor || !editor.renderer || !editor.renderer.screenToTextCoordinates) {
            return editor && editor.getCursorPosition && editor.getCursorPosition();
        }
        var point = clientPointFromDomEvent(event);
        return editor.renderer.screenToTextCoordinates(
            point && point.clientX,
            point && point.clientY
        );
    }

    function toggleGutterFoldFromDomEvent(event) {
        var target = event && event.target;
        if (!foldMarkersEnabled || !editor || !session ||
            !isGutterFoldWidgetEvent(target, event, findGutterCell(target))) {
            return false;
        }
        var position = positionFromDomEvent(event);
        if (!position) {
            return false;
        }
        if (toggleFoldWidgetAt(position.row, event)) {
            gutterFoldClickSuppressUntil = Date.now() + 700;
            stopFoldPlaceholderClick(event);
            callBridge("notifyEvent", [
                "gutterFoldToggled",
                JSON.stringify({ row: position.row })
            ]);
            return true;
        }
        return false;
    }

    function stopGutterFoldClickAfterMouseDown(event) {
        if (Date.now() > gutterFoldClickSuppressUntil) {
            return false;
        }
        var target = event && event.target;
        if (!isGutterFoldWidgetEvent(target, event, findGutterCell(target))) {
            return false;
        }
        stopFoldPlaceholderClick(event);
        return true;
    }

    function installFoldPlaceholderClickCapture() {
        if (!editor || !editor.container || !editor.container.addEventListener) {
            return;
        }
        editor.container.addEventListener("mousedown", toggleGutterFoldFromDomEvent, true);
        editor.container.addEventListener("touchstart", toggleGutterFoldFromDomEvent, true);
        editor.container.addEventListener("click", stopGutterFoldClickAfterMouseDown, true);
        ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(function(type) {
            editor.container.addEventListener(type, handleFoldPlaceholderTouch, true);
        });
        editor.container.addEventListener("click", expandFoldFromDomEvent, true);
    }

    // Diagnostics: the loaded Ace version and the mobile overlay state (Roadmap-Ace-1.44.0.md A2-7, A3-10).
    function aceRuntimeState() {
        return {
            aceVersion: String(global.ace && global.ace.version || ""),
            mobileOverlay: mobileOverlay ? mobileOverlay.getState() : null
        };
    }

    function initEditor() {
        if (!global.ace) {
            notifyFatalError({
                message: "ACE core is not loaded",
                phase: "init"
            });
            return;
        }
        if (callBridge("shouldForceJsInitThrow")) {
            throw new Error("Forced ACE init throw");
        }

        global.ace.config.set("basePath", "./src-min-noconflict");
        global.ace.config.set("modePath", "./src-min-noconflict");
        global.ace.config.set("themePath", "./src-min-noconflict");
        global.ace.config.set("workerPath", "./src-min-noconflict");

        Range = global.ace.require("ace/range").Range;
        editor = global.ace.edit("editor");
        // Before any other listener: the overlay replaces Ace's own touch listeners on the container.
        touchMagnifierEnabled = callBridgeBoolean("isTouchMagnifierEnabled", false);
        // Hosts before 3-Probe Debugger P8.6 have no such answer: long presses on the gutter then stay unused.
        gutterLongPressEnabled = callBridgeBoolean("isGutterLongPressEnabled", false);
        if (global.AutoJsAceMobile) {
            mobileOverlay = global.AutoJsAceMobile.install(editor, {
                isMagnifierEnabled: function() {
                    return touchMagnifierEnabled;
                },
                onRecoverableError: notifyRecoverableError,
                onGutterTap: handleGutterTap,
                isGutterLongPressEnabled: function() {
                    return gutterLongPressEnabled;
                },
                onGutterLongPress: handleGutterLongPress,
                isScrollbarHidden: isScrollbarHidden,
                onScrollbarDrag: setScrollbarDragActive,
                onHandleDrag: setTouchHandleDragActive
            });
        }
        // Instrumentation tests and diagnostics reach the editor through `window.editor`.
        global.editor = editor;
        session = editor.getSession();
        if (global.AutoJsAceModePatches) {
            global.AutoJsAceModePatches.install(editor);
        }
        installHistoryOperationHooks();
        installCompletionPopupTouchScrollPatch();
        installFloatingBoxTouchTracking();
        installCompletionPopupStates();
        installSymbolHighlights();
        installAceBuiltInPinchZoomSuppression();
        if (document && document.body && document.body.classList) {
            document.body.classList.add("autojs6-host-selection-action-mode");
        }
        installAceMobileTouchCancellation();
        installDiagnosticGutterTooltipSuppression();
        installGutterContextMenu();
        installFoldPlaceholderClickCapture();
        installDynamicWrapGutterWidthPatch();
        applyDocumentAceMode();
        session.setTabSize(4);
        session.setUseSoftTabs(true);

        var initialTheme = callBridge("getTheme") || "ace/theme/textmate";
        var initialThemeIsDark = callBridgeBoolean("isThemeDark", isDarkAceTheme(initialTheme));
        var initialThemeBackgroundColor = callBridge("getThemeBackgroundColor");
        var initialThemeForegroundColor = callBridge("getThemeForegroundColor");
        var wordWrapEnabled = callBridgeBoolean("isWordWrapEnabled", false);
        preferredWordWrapEnabled = wordWrapEnabled;
        var wordWrapIndentStyle = callBridgeString("getWordWrapIndentStyle", "continuation");
        var printMarginEnabled = callBridgeBoolean("isPrintMarginEnabled", false);
        indentGuidesEnabled = callBridgeBoolean("isIndentGuidesEnabled", true);
        highlightIndentGuidesEnabled = callBridgeBoolean("isHighlightIndentGuidesEnabled", true);
        var svgGutterIconsEnabled = callBridgeBoolean("isSvgGutterIconsEnabled", true);
        var customScrollbarEnabled = callBridgeBoolean("isCustomScrollbarEnabled", true);
        var initialScrollbarAutoHideEnabled = callBridgeBoolean("isScrollbarAutoHideEnabled", true);
        var whitespacesInSelectionEnabled = callBridgeBoolean("isWhitespacesInSelectionEnabled", true);
        lineNumbersEnabled = callBridgeBoolean("isLineNumbersEnabled", true);
        breakpointMarkersEnabled = callBridgeBoolean("isBreakpointMarkersEnabled", true);
        foldMarkersEnabled = callBridgeBoolean("isFoldMarkersEnabled", true);
        gutterWidthMode = normalizeGutterWidthMode(callBridgeString("getGutterWidthMode", "dynamic"));
        var initialFontDescriptor = null;
        var initialFontDescriptorValue = callBridge("getFontDescriptor");
        var hasInitialFontDescriptor = initialFontDescriptorValue !== null &&
            typeof initialFontDescriptorValue !== "undefined" &&
            !!String(initialFontDescriptorValue).trim();
        if (hasInitialFontDescriptor) {
            try {
                initialFontDescriptor = normalizeFontDescriptor(initialFontDescriptorValue);
            } catch (error) {
                notifyRecoverableError("initialFontDescriptor", error);
            }
        }
        var initialFontFamily = initialFontDescriptor ?
            applyFontFamily(fontDescriptorInitialFamily(initialFontDescriptor)) :
            applyFontFamily(hasInitialFontDescriptor ? DEFAULT_FONT_FAMILY : callBridge("getFontFamily") || DEFAULT_FONT_FAMILY);
        applyFontLigaturesEnabled(callBridgeBoolean("isFontLigaturesEnabled", true));
        applyFontStylesEnabled(callBridgeBoolean("isFontStylesEnabled", true));
        applyEditorTheme(
            initialTheme,
            initialThemeIsDark,
            initialThemeBackgroundColor,
            initialThemeForegroundColor
        );
        editor.setOptions({
            enableBasicAutocompletion: true,
            // Live completion is driven by the bridge (scheduleLiveCompletion) so the host's
            // smart hint settings (trigger mode, minimum prefix, delay) apply.
            enableLiveAutocompletion: false,
            enableSnippets: true,
            showPrintMargin: printMarginEnabled,
            displayIndentGuides: indentGuidesEnabled,
            highlightIndentGuides: indentGuidesEnabled && highlightIndentGuidesEnabled,
            useSvgGutterIcons: svgGutterIconsEnabled,
            showLineNumbers: lineNumbersEnabled,
            showFoldWidgets: foldMarkersEnabled,
            showGutter: hasVisibleGutterContent(),
            fixedWidthGutter: gutterWidthMode === "fixed",
            highlightActiveLine: true,
            indentedSoftWrap: normalizeWordWrapIndentStyle(wordWrapIndentStyle) !== "classic",
            wrap: wordWrapEnabled,
            fontFamily: initialFontFamily,
            // The host shows the native selection toolbar; Ace's own touch menu would duplicate it.
            enableMobileMenu: false
        });
        applyCustomScrollbar(customScrollbarEnabled);
        applyScrollbarAutoHide(initialScrollbarAutoHideEnabled);
        installScrollbarAutoHide();
        try {
            // Registered by ext-whitespaces_in_selection.js, so it is not part of setOptions above.
            editor.setOption("showWhitespacesInSelection", whitespacesInSelectionEnabled);
        } catch (error) {
            notifyRecoverableError("showWhitespacesInSelection", error);
        }
        if (editor.commands && typeof editor.commands.addCommand === "function") {
            editor.commands.addCommand({
                name: "autojs6GoToDefinition",
                bindKey: { win: "F12", mac: "F12" },
                readOnly: true,
                exec: function() {
                    requestDefinitionNavigation(editor.getCursorPosition());
                }
            });
            editor.commands.addCommand({
                name: "autojs6QuickFix",
                bindKey: { win: "Ctrl-.", mac: "Command-." },
                readOnly: false,
                exec: function() {
                    requestCurrentDocumentCodeAction(editor.getCursorPosition());
                }
            });
            editor.commands.addCommand({
                name: "autojs6ProjectRename",
                bindKey: { win: "F2", mac: "F2" },
                readOnly: false,
                exec: function() {
                    requestProjectRename(editor.getCursorPosition());
                }
            });
            // Hardware keyboard entries for the smart hints. Ctrl-Space replaces Ace's default
            // startAutocomplete binding so the key follows the same context rules as TAB long-press.
            editor.commands.addCommand({
                name: "autojs6SmartHint",
                bindKey: { win: "Ctrl-Space|Alt-Space", mac: "Ctrl-Space|Alt-Space" },
                readOnly: true,
                exec: function() {
                    triggerSmartHint("keyboard");
                }
            });
            editor.commands.addCommand({
                name: "autojs6SignatureHelp",
                bindKey: { win: "Ctrl-Shift-Space", mac: "Ctrl-Shift-Space" },
                readOnly: true,
                exec: function() {
                    triggerSignatureHelp("keyboard");
                }
            });
            editor.commands.addCommand({
                name: "autojs6ShowHover",
                bindKey: { win: "Ctrl-Q", mac: "Ctrl-Q" },
                readOnly: true,
                exec: function() {
                    triggerSymbolDocumentation("keyboard");
                }
            });
            editor.commands.addCommand({
                name: "autojs6OverloadUp",
                bindKey: { win: "Alt-Up", mac: "Option-Up" },
                readOnly: true,
                exec: function() {
                    cycleSignatureHelpOrMoveLines(-1);
                }
            });
            editor.commands.addCommand({
                name: "autojs6OverloadDown",
                bindKey: { win: "Alt-Down", mac: "Option-Down" },
                readOnly: true,
                exec: function() {
                    cycleSignatureHelpOrMoveLines(1);
                }
            });
        }
        installMemberCompletionDotTrigger();
        installTouchCursorSelectionGuard();
        session.setUseWrapMode(wordWrapEnabled);
        session.$autojs6LongLineSafetyMode = false;
        setEditorContainerClass("autojs6-hide-breakpoint-markers", !breakpointMarkersEnabled);
        setEditorContainerClass("autojs6-hide-fold-markers", !foldMarkersEnabled);
        setEditorContainerClass("autojs6-hide-gutter", !hasVisibleGutterContent());
        editor.setFontSize("14px");

        if (global.AutoJsAceCompleter) {
            try {
                staticCompleter = global.AutoJsAceCompleter.install(global.ace);
            } catch (error) {
                notifyCompletionError("ACE completion disabled: " + error, error);
            }
        }

        session.on("change", function(delta) {
            if (suppressChange) {
                return;
            }
            // Also sees composition input, which Ace applies outside commands.exec ("afterExec").
            if (isSingleLineInsertion(delta) && isMemberDotInput(delta.lines[0])) {
                scheduleMemberCompletionForInput(delta.lines[0]);
            } else {
                scheduleLspCompletionRefresh();
            }
            markTextMutationSelectionMenuSuppressed("session_change:" + String(delta && delta.action || ""));
            var undoManager = getUndoManager();
            dirty = !(undoManager && undoManager.isClean && undoManager.isClean());
            notifyTextChanged(!notifyChangeDelta(delta));
        });

        session.on("changeScrollTop", notifyScrollChanged);
        session.on("changeScrollLeft", notifyScrollChanged);
        session.on("changeMode", flushPendingFoldRequest);
        installScrollChangeHooks();
        installCursorRevealSuppression();

        editor.selection.on("changeCursor", notifyCursorChanged);
        editor.selection.on("changeSelection", notifySelectionChanged);
        installImeTextInputSelectionWindow();
        installUnchangedCompositionGuard();
        installWrapLayerConfigGuard();
        global.addEventListener("resize", function() {
            scheduleResize("window_resize");
        });
        document.addEventListener("visibilitychange", handleDocumentVisibilityChanged);
        global.addEventListener("pagehide", function() {
            cancelPendingFoldRequest();
            suppressSelectionActionModeMenu("page_hidden");
        });

        editor.on("guttermousedown", function(event) {
            var target = findGutterCell(event.domEvent.target);
            if (!target) {
                return;
            }
            if (gutterLongPressEnabled && event.getButton() === 2) {
                // The secondary button opens the host's breakpoint menu on contextmenu (P8.6) and toggles nothing.
                event.stop();
                return;
            }
            if (foldMarkersEnabled && isGutterFoldWidgetEvent(event.domEvent.target, event.domEvent, target)) {
                if (toggleFoldWidgetAt(event.getDocumentPosition().row, event.domEvent)) {
                    event.stop();
                }
                return;
            }
            // A mouse click on the annotation icon opens the diagnostic marker; next to it the breakpoint area still
            // toggles breakpoints, also on rows with diagnostics.
            if ((isDiagnosticGutterCell(target) || rowHasDiagnosticAnnotation(event.getDocumentPosition().row)) &&
                isGutterAnnotationIconAt(target, event.domEvent.target, event.clientX, event.clientY, 0)) {
                toggleDiagnosticMarkerFromGutterEvent(event);
                event.stop();
                return;
            }
            if (!breakpointMarkersEnabled) {
                return;
            }
            if (event.clientX > target.getBoundingClientRect().left + 24) {
                return;
            }
            toggleBreakpoint(event.getDocumentPosition().row);
            event.stop();
        });

        editor.on("click", function(event) {
            var domEvent = event.domEvent || {};
            if ((domEvent.ctrlKey || domEvent.metaKey) &&
                (typeof domEvent.button !== "number" || domEvent.button === 0) &&
                requestDefinitionNavigation(event.getDocumentPosition())) {
                event.stop();
                return;
            }
            var target = event.domEvent && event.domEvent.target;
            if (!isFoldPlaceholderTarget(target)) {
                return;
            }
            var position = event.getDocumentPosition();
            if (expandFoldAt(position.row, position.column)) {
                event.stop();
            }
        });

        global.AutoJsAce = {
            isReady: function() { return !!editor && !!session; },
            resolveAceMode: resolveAceMode,
            setDocumentPath: setDocumentPath,
            getDocumentPath: function() { return documentPath; },
            getAceMode: function() { return aceModeId(session); },
            getText: function() { return session.getValue(); },
            setText: setText,
            setTextDirty: setTextDirty,
            markClean: markClean,
            markDirty: markDirty,
            refreshState: refreshState,
            replaceAllTextUndoably: replaceAllTextUndoably,
            addUndoableHistoryMarker: addUndoableHistoryMarker,
            insert: insert,
            insertShortcutText: insertShortcutText,
            insertTab: insertTab,
            acceptCompletionOrInsertTab: acceptCompletionOrInsertTab,
            moveCompletionSelectionOrCursor: moveCompletionSelectionOrCursor,
            handleEscapeKey: handleEscapeKey,
            triggerSmartHint: triggerSmartHint,
            triggerSignatureHelp: triggerSignatureHelp,
            triggerSymbolDocumentation: triggerSymbolDocumentation,
            refreshSelectionActionMode: updateActionModeFromSelection,
            suppressSelectionActionModeMenu: suppressSelectionActionModeMenu,
            suppressTextMutationSelectionMenu: suppressTextMutationSelectionMenu,
            cancelTouchInteraction: cancelAceMobileTouchInteraction,
            insertAtLine: insertAtLine,
            appendTextChunk: appendTextChunk,
            focus: focusEditor,
            jumpTo: jumpTo,
            jumpToOffset: jumpToOffset,
            jumpToStart: jumpToStart,
            jumpToEnd: jumpToEnd,
            jumpToLineStart: jumpToLineStart,
            jumpToLineEnd: jumpToLineEnd,
            jumpToNextLine: jumpToNextLine,
            jumpToPrevLine: jumpToPrevLine,
            moveCursor: moveCursor,
            runImeEditingAction: runImeEditingAction,
            selectRange: selectRange,
            deleteLine: deleteLine,
            clear: clear,
            toggleComment: toggleComment,
            beautify: beautify,
            foldAll: foldAll,
            unfoldAll: unfoldAll,
            replaceSelection: replaceSelection,
            replaceAll: replaceAll,
            setReplacement: function(value) { storedReplacement = value || ""; },
            replaceStoredSelection: function() { replaceSelection(storedReplacement); },
            undo: undo,
            redo: redo,
            setReadOnly: setReadOnlyMode,
            setTheme: setTheme,
            setFontSizeSp: setFontSizeSp,
            setFontSizeSpKeepingFocus: setFontSizeSpKeepingFocus,
            setFontFamily: setFontFamily,
            setFontDescriptor: setFontDescriptor,
            setFontLigaturesEnabled: setFontLigaturesEnabled,
            setFontStylesEnabled: setFontStylesEnabled,
            setWordWrapEnabled: setWordWrapEnabled,
            setWordWrapIndentStyle: setWordWrapIndentStyle,
            setLineNumbersEnabled: setLineNumbersEnabled,
            setPrintMarginEnabled: setPrintMarginEnabled,
            setIndentGuidesEnabled: setIndentGuidesEnabled,
            setHighlightIndentGuidesEnabled: setHighlightIndentGuidesEnabled,
            setSvgGutterIconsEnabled: setSvgGutterIconsEnabled,
            setCustomScrollbarEnabled: setCustomScrollbarEnabled,
            setScrollbarAutoHideEnabled: setScrollbarAutoHideEnabled,
            setWhitespacesInSelectionEnabled: setWhitespacesInSelectionEnabled,
            setTouchMagnifierEnabled: function(enabled) {
                touchMagnifierEnabled = enabled === true || String(enabled).toLowerCase() === "true";
                if (!touchMagnifierEnabled && mobileOverlay) {
                    mobileOverlay.hideMagnifier();
                }
            },
            getMobileOverlayState: function() {
                return mobileOverlay ? mobileOverlay.getState() : {
                    installed: false,
                    uninstalledUpstreamListeners: 0,
                    fallbackCapture: false,
                    magnifier: false
                };
            },
            setBreakpointMarkersEnabled: setBreakpointMarkersEnabled,
            setFoldMarkersEnabled: setFoldMarkersEnabled,
            setGutterWidthMode: setGutterWidthMode,
            scheduleResize: scheduleResize,
            requestFirstPaint: requestFirstPaint,
            setFirstPaintBlocked: setFirstPaintBlocked,
            getFirstPaintBlockReason: function() { return firstPaintBlockReason; },
            getDeferredStaticIndexState: function() { return deferredStaticIndexState; },
            restoreScroll: restoreScroll,
            setBreakpoint: function(row, enabled) { return setBreakpoint(row, enabled, true); },
            toggleBreakpoint: toggleBreakpoint,
            clearBreakpoints: clearBreakpoints,
            setDebuggingLine: setDebuggingLine,
            getState: function() { return buildState(true); },
            read: function(uri) { return callBridge("read", [uri || ""]); },
            write: function(uri, text) { return callBridge("write", [uri || "", text || ""]); },
            getLspOptions: function() { return callBridge("getLspOptions") || "{}"; },
            refreshLsp: function(reason) { return refreshLspAndPublish(reason); },
            getLspState: function() { return getLspStateAndPublish(); },
            getLspCapabilities: function() {
                return lspClient && typeof lspClient.getCapabilities === "function" ?
                    lspClient.getCapabilities() : [];
            },
            supportsLspCapability: supportsLspCapability,
            getLspHover: function(row, column) {
                var result = lspClient ? lspClient.getHover({ row: row, column: column }) : null;
                publishLspState();
                return result;
            },
            getLspDefinition: function(row, column) {
                var result = lspClient && lspClient.getDefinition ?
                    lspClient.getDefinition({ row: row, column: column }) : null;
                publishLspState();
                return result;
            },
            getLspRename: function(row, column) {
                var result = lspClient && lspClient.getRename ?
                    lspClient.getRename({ row: row, column: column }) : null;
                publishLspState();
                return result;
            },
            getLspCodeActions: function(row, column) {
                var result = lspClient && lspClient.getCodeActions ?
                    lspClient.getCodeActions({ row: row, column: column }) : [];
                publishLspState();
                return result;
            },
            goToDefinition: function(row, column) {
                return requestDefinitionNavigation({ row: row, column: column });
            },
            quickFix: function(row, column) {
                return requestCurrentDocumentCodeAction({ row: row, column: column });
            },
            renameSymbol: function(row, column) {
                return requestProjectRename({ row: row, column: column });
            },
            getLspDiagnostics: function() {
                return lspClient && lspClient.getDiagnostics ? lspClient.getDiagnostics() : [];
            },
            validateLsp: function() {
                var results = lspClient && lspClient.validateNow ? lspClient.validateNow() : [];
                publishLspState();
                return results;
            },
            showLspTooltip: function(row, column) {
                return tooltipController ?
                    tooltipController.showAtPosition({ row: row, column: column }) :
                    false;
            },
            hideLspTooltip: function() {
                if (tooltipController) {
                    tooltipController.hide();
                }
            },
            getTooltipState: function() {
                return tooltipController ? tooltipController.getState() : null;
            },
            getSignatureHelp: function(row, column) {
                if (lspClient && lspClient.getSignatureHelp) {
                    var result = lspClient.getSignatureHelp({ row: row, column: column });
                    publishLspState();
                    return result;
                }
                return global.AutoJsAceSignatureHelp ?
                    global.AutoJsAceSignatureHelp.findSignatureHelp(session, { row: row, column: column }) :
                    null;
            },
            showSignatureHelp: function(row, column) {
                return signatureHelpController ?
                    signatureHelpController.showAtPosition({ row: row, column: column }, { force: true }) :
                    false;
            },
            cycleSignatureHelp: function(delta) {
                return cycleSignatureHelp(delta);
            },
            setSmartHintOptions: function(options) {
                return applySmartHintOptions(options);
            },
            getSmartHintOptions: function() {
                return currentSmartHintOptions();
            },
            hideSignatureHelp: function() {
                if (signatureHelpController) {
                    signatureHelpController.hide();
                }
            },
            getSignatureHelpState: function() {
                return signatureHelpController ? signatureHelpController.getState() : null;
            }
        };

        if (initialFontDescriptor) {
            setFontDescriptor(initialFontDescriptor);
        }

        if (global.AutoJsAceLspClient) {
            try {
                lspClient = global.AutoJsAceLspClient.install({
                    editor: editor,
                    session: session,
                    getOptions: function() { return callBridge("getLspOptions") || "{}"; },
                    getStaticCompleter: function() {
                        return staticCompleter ||
                            (global.AutoJsAceCompleter &&
                                global.AutoJsAceCompleter.getActiveCompleter &&
                                global.AutoJsAceCompleter.getActiveCompleter());
                    },
                    notifyError: notifyLspError,
                    onDiagnosticsPublished: function(state) {
                        publishLspState(state);
                    }
                });
                installLspCompletionCompleter();
                publishLspState();
                if (global.addEventListener) {
                    global.addEventListener("pagehide", destroyLspClient, { once: true });
                }
            } catch (error) {
                notifyLspError("ACE LSP client disabled: " + error, error);
            }
        }

        if (global.AutoJsAceTooltip) {
            try {
                tooltipController = global.AutoJsAceTooltip.install({
                    editor: editor,
                    session: session,
                    keepClear: function(box) {
                        return keepFloatingBoxClear(box, { minHeight: FLOATING_BOX_MIN_HEIGHT_PX, avoidSignatureHelp: true });
                    },
                    getHover: function(pos, callback) {
                        if (lspClient && typeof callback === "function" &&
                            typeof lspClient.getHoverAsync === "function") {
                            return lspClient.getHoverAsync(pos, function(error, result) {
                                publishLspState();
                                callback(error, result);
                            });
                        }
                        var result = lspClient ? lspClient.getHover(pos) : null;
                        publishLspState();
                        return result;
                    },
                    notifyError: function(message, error) {
                        notifyRecoverableError("tooltip", error || message);
                    }
                });
            } catch (error) {
                notifyRecoverableError("tooltip", error);
            }
        }

        if (global.AutoJsAceSignatureHelp) {
            try {
                signatureHelpController = global.AutoJsAceSignatureHelp.install({
                    editor: editor,
                    session: session,
                    keepClear: function(box) {
                        return keepFloatingBoxClear(box, { minHeight: FLOATING_BOX_MIN_HEIGHT_PX });
                    },
                    getSignatureHelp: function(pos, callback) {
                        if (lspClient && typeof callback === "function" &&
                            typeof lspClient.getSignatureHelpAsync === "function") {
                            return lspClient.getSignatureHelpAsync(pos, function(error, result) {
                                publishLspState();
                                callback(error, result);
                            });
                        }
                        if (lspClient && lspClient.getSignatureHelp) {
                            var result = lspClient.getSignatureHelp(pos);
                            publishLspState();
                            return result;
                        }
                        return global.AutoJsAceSignatureHelp.findSignatureHelp(session, pos);
                    },
                    notifyError: function(message, error) {
                        notifyRecoverableError(message, error);
                    }
                });
            } catch (error) {
                notifyRecoverableError("signatureHelp", error);
            }
        }

        applySmartHintOptions(callBridgeString("getSmartHintOptions", "{}"));

        var json = fullStateJson();
        callBridge("notifyReady", [json]);
        callBridge("notifyEvent", ["ready", json]);
        callBridge("notifyEvent", ["aceRuntime", JSON.stringify(aceRuntimeState())]);
        scheduleResize("init");
        focusEditor("init");
    }

    function startEditor() {
        try {
            initEditor();
        } catch (error) {
            notifyFatalError({
                message: String(error && error.message ? error.message : error),
                source: "autojs6_ace_bridge.js",
                line: -1,
                column: -1,
                stack: error && error.stack ? String(error.stack) : "",
                phase: "init"
            });
            throw error;
        }
    }

    global.onerror = function(message, source, line, column, error) {
        notifyFatalError({
            message: String(message || ""),
            source: String(source || ""),
            line: line || -1,
            column: column || -1,
            stack: error && error.stack ? String(error.stack) : ""
        });
        return false;
    };

    global.onunhandledrejection = function(event) {
        notifyFatalError({
            message: "Unhandled promise rejection",
            reason: String(event && event.reason ? event.reason : "")
        });
        return false;
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startEditor);
    } else {
        startEditor();
    }
})(window);
