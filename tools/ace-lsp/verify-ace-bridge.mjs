#!/usr/bin/env node

// Executable tests of the AutoJs6 Ace bridge (Roadmap-Ace-1.44.0.md A6-3).
//
//   node tools/ace-lsp/verify-ace-bridge.mjs [--filter <text>] [--install-only]
//
// The real editor page (autojs6_editor.html with the pinned ace-builds 1.44.0 files, the mobile overlay and the bridge)
// runs in jsdom with a fake `window.autojs` that records every host call. jsdom is pinned by
// tools/ace-lsp/ace-bridge-test/package-lock.json and installed by ace-bridge-test/dependencies.mjs under
// build/ace-bridge-test/<lock hash>; node_modules is never committed. jsdom has no layout engine, so tests that need rendered rows give the editor a fixed
// size and character metrics first (layoutEditor).

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { loadAceBridgeTestDependencies } from "./ace-bridge-test/dependencies.mjs";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPOSITORY_ROOT = path.resolve(SCRIPT_DIR, "..", "..");
const EDITOR_ROOT = path.join(REPOSITORY_ROOT, "app", "src", "main", "assets", "editor", "ace-builds-1.44.0");
const EDITOR_PAGE = path.join(EDITOR_ROOT, "autojs6_editor.html");
const READY_TIMEOUT_MS = 15000;

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Copies a value out of the jsdom realm so that node:assert compares structure, not prototypes.
function plain(value) {
    return JSON.parse(JSON.stringify(value));
}

// ---------------------------------------------------------------------------------------------------------------
// Editor page

let JSDOM;
let VirtualConsole;

// Host answers for the bridge getters. Anything not listed returns undefined, so the bridge uses its own defaults.
function createHost(overrides) {
    const calls = [];
    const answers = { isTouchMagnifierEnabled: false, ...overrides };
    const host = new Proxy({}, {
        get(_, name) {
            if (typeof name !== "string") return undefined;
            return (...args) => {
                calls.push({ name, args });
                const answer = answers[name];
                return typeof answer === "function" ? answer(...args) : answer;
            };
        },
    });
    return { host, calls };
}

async function openEditor(options = {}) {
    const { host, calls } = createHost(options.host || {});
    const errors = [];
    const virtualConsole = new VirtualConsole();
    virtualConsole.on("jsdomError", (error) => errors.push(String(error && (error.stack || error.message) || error)));
    virtualConsole.on("error", (...args) => errors.push(args.map(String).join(" ")));
    const dom = await JSDOM.fromFile(EDITOR_PAGE, {
        runScripts: "dangerously",
        resources: "usable",
        pretendToBeVisual: true,
        virtualConsole,
        beforeParse(window) {
            if (options.canvas !== false) {
                // jsdom has no 2D context; the custom scrollbar draws its annotation markers on one.
                window.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: () => () => undefined });
            }
            window.autojs = host;
            if (options.userAgent) {
                // Read by Ace (useragent.isMobile) and the bridge (isAndroidUserAgent) while the page loads.
                Object.defineProperty(window.navigator, "userAgent", { configurable: true, get: () => options.userAgent });
            }
            if (typeof options.wrapLspClient === "function") {
                // autojs6_lsp_client.js assigns window.AutoJsAceLspClient; wrap the client the bridge installs.
                let runtime;
                Object.defineProperty(window, "AutoJsAceLspClient", {
                    configurable: true,
                    get: () => runtime,
                    set: (value) => {
                        runtime = {
                            ...value,
                            install: (...args) => options.wrapLspClient(value.install(...args)),
                        };
                    },
                });
            }
        },
    });
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (!calls.some((call) => call.name === "notifyReady")) {
        if (Date.now() > deadline) {
            dom.window.close();
            throw new Error(`the editor did not call notifyReady; errors: ${errors.join(" | ")}`);
        }
        await sleep(20);
    }
    const window = dom.window;
    const page = {
        window,
        editor: window.editor,
        api: window.AutoJsAce,
        calls,
        errors,
        names: () => calls.map((call) => call.name),
        events: (name) => calls
            .filter((call) => call.name === "notifyEvent" && call.args[0] === name)
            .map((call) => JSON.parse(call.args[1])),
        clearCalls: () => calls.splice(0, calls.length),
        close: () => window.close(),
    };
    if (options.layout !== false) layoutEditor(page);
    await sleep(50);
    return page;
}

// Gives the editor a 400 x 600 px viewport with 10 x 20 px characters and renders synchronously.
function layoutEditor(page) {
    const { editor } = page;
    const renderer = editor.renderer;
    renderer.$fontMetrics.$characterSize = { width: 10, height: 20 };
    renderer.$textLayer.$characterSize = { width: 10, height: 20 };
    // Ace measures offset* in some places and client* in others (onResize without arguments, used by the bridge).
    for (const [name, value] of [["offsetWidth", 400], ["offsetHeight", 600], ["clientWidth", 400], ["clientHeight", 600]]) {
        Object.defineProperty(editor.container, name, { configurable: true, get: () => value });
    }
    renderer.updateCharacterSize();
    renderer.onResize(true, 40, 360, 600);
    renderer.updateFull(true);
}

function render(page) {
    page.editor.renderer.updateFull(true);
}

function touchEvent(page, type, target, x, y) {
    const event = new page.window.Event(type, { bubbles: true, cancelable: true });
    const touches = [{ clientX: x, clientY: y, target }];
    event.touches = type === "touchend" ? [] : touches;
    event.changedTouches = touches;
    target.dispatchEvent(event);
    return event;
}

// A touch event with several fingers: `points` are the fingers still down after the event, `changed` the fingers
// that moved, landed or lifted.
function multiTouchEvent(page, type, target, points, changed = points) {
    const event = new page.window.Event(type, { bubbles: true, cancelable: true });
    const touch = ([x, y, identifier]) => ({ clientX: x, clientY: y, identifier, target });
    event.touches = points.map(touch);
    event.changedTouches = changed.map(touch);
    target.dispatchEvent(event);
    return event;
}

function mouseDown(page, target, x, y) {
    const event = new page.window.MouseEvent("mousedown", { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 });
    target.dispatchEvent(event);
    return event;
}

const ANDROID_USER_AGENT =
    "Mozilla/5.0 (Linux; Android 15; XQ-AT72) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36";

// Ace's hidden textarea as an Android IME sees it. jsdom fires no selectionchange and moves no caret for keys, so the
// helpers do what the browser would: the IME puts the caret somewhere, Ace handles a command key.
function imeTextarea(page) {
    const { window, editor } = page;
    const element = editor.textInput.getElement();
    const selectionChanged = () => window.document.dispatchEvent(new window.Event("selectionchange"));
    return {
        element,
        get value() {
            return element.value;
        },
        get caret() {
            return element.selectionStart;
        },
        selectionChanged,
        setCaret(offset) {
            element.setSelectionRange(offset, offset);
            selectionChanged();
        },
        key(keyCode, init = {}) {
            for (const type of ["keydown", "keyup"]) {
                const event = new window.KeyboardEvent(type, { bubbles: true, cancelable: true, ...init });
                Object.defineProperty(event, "keyCode", { get: () => keyCode });
                Object.defineProperty(event, "which", { get: () => keyCode });
                element.dispatchEvent(event);
            }
            selectionChanged();
        },
        // Gboard marks the word under the cursor as a composition without changing it.
        markWord(word) {
            element.dispatchEvent(new window.CompositionEvent("compositionstart", { data: "", bubbles: true }));
            element.dispatchEvent(new window.CompositionEvent("compositionupdate", { data: word, bubbles: true }));
        },
        compositionUpdate(word) {
            element.dispatchEvent(new window.CompositionEvent("compositionupdate", { data: word, bubbles: true }));
        },
    };
}

async function openAndroidEditor(text) {
    const page = await openEditor({ userAgent: ANDROID_USER_AGENT });
    page.api.setText(text);
    page.editor.focus();
    // The bridge ignores a stray caret right after focusing (IME_TEXT_INPUT_PROGRAMMATIC_SELECTION_SUPPRESS_MS).
    await sleep(900);
    assert.equal(page.window.document.activeElement, page.editor.textInput.getElement(), "the textarea has the focus");
    return page;
}

function gutterCell(page, row) {
    const cells = [...page.window.document.querySelectorAll(".ace_gutter-cell, .ace_gutter-cell_svg-icons")];
    return cells.find((cell) => {
        const label = cell.firstChild && cell.firstChild.nodeType === 3 ? cell.firstChild.data : cell.textContent;
        return String(label).trim() === String(row + 1);
    });
}

// ---------------------------------------------------------------------------------------------------------------
// Tests

const tests = [];

function test(name, body) {
    tests.push({ name, body });
}

test("initializes Ace 1.44.0 and reports the runtime to the host", async () => {
    const page = await openEditor();
    try {
        assert.equal(page.window.ace.version, "1.44.0");
        assert.equal(page.names().filter((name) => name === "notifyReady").length, 1);
        const ready = JSON.parse(page.calls.find((call) => call.name === "notifyReady").args[0]);
        assert.equal(typeof ready, "object");
        const runtime = page.events("aceRuntime");
        assert.equal(runtime.length, 1);
        assert.deepEqual(runtime[0], {
            aceVersion: "1.44.0",
            mobileOverlay: { installed: true, uninstalledUpstreamListeners: 4, fallbackCapture: false, magnifier: false },
        });
        assert.deepEqual(page.errors, []);
    } finally {
        page.close();
    }
});

test("the mobile overlay replaces Ace's own touch listeners", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        const remaining = (editor.$toDestroy || [])
            .filter((listener) => listener.elem === editor.container)
            .map((listener) => listener.type)
            .filter((type) => ["touchstart", "touchmove", "touchend", "contextmenu"].includes(type));
        // The overlay registers touchstart / touchmove / touchend itself; Ace's contextmenu listener is gone.
        assert.deepEqual([...remaining].sort(), ["touchend", "touchmove", "touchstart"]);
        assert.equal(page.api.getMobileOverlayState().uninstalledUpstreamListeners, 4);
        for (const name of ["startActionMode", "finishActionMode", "startActionModeIfSelectionInView"]) {
            assert.equal(typeof editor[name], "function", name);
        }
        assert.equal(typeof editor.renderer.getClientPosition, "function");
        assert.equal(editor.getOption("enableMobileMenu"), false);
    } finally {
        page.close();
    }
});

test("document paths route to Ace modes, deny by default", async () => {
    const page = await openEditor({ layout: false });
    try {
        const expected = {
            "a.json": "ace/mode/json",
            "a.py": "ace/mode/python",
            "a.lua": "ace/mode/lua",
            "A.java": "ace/mode/java",
            "a.kt": "ace/mode/kotlin",
            "a.kts": "ace/mode/kotlin",
            "a.tsx": "ace/mode/tsx",
            "a.ts": "ace/mode/typescript",
            "a.mts": "ace/mode/typescript",
            "a.cts": "ace/mode/typescript",
            "a.jsx": "ace/mode/jsx",
            "a.js": "ace/mode/javascript",
            "a.mjs": "ace/mode/javascript",
            "a.cjs": "ace/mode/javascript",
            // Highlighting only (AutoJs6 feedback-680 P39).
            "a.html": "ace/mode/html",
            "A.HTM": "ace/mode/html",
            "a.xml": "ace/mode/xml",
            "icon.svg": "ace/mode/xml",
            "a.css": "ace/mode/css",
            "a.md": "ace/mode/text",
            "a.txt": "ace/mode/text",
            "Makefile": "ace/mode/text",
        };
        for (const [file, mode] of Object.entries(expected)) {
            assert.equal(page.api.resolveAceMode(`/sdcard/Scripts/${file}`), mode, file);
        }
        const routing = page.window.AutoJsAceLanguageRouting;
        // Static indexes exist for JavaScript / TypeScript and the M2 languages only.
        for (const [mode, supported] of Object.entries({
            "ace/mode/javascript": true,
            "ace/mode/jsx": true,
            "ace/mode/typescript": true,
            "ace/mode/tsx": true,
            "ace/mode/python": true,
            "ace/mode/lua": true,
            "ace/mode/java": true,
            "ace/mode/kotlin": true,
            "ace/mode/json": false,
            "ace/mode/html": false,
            "ace/mode/xml": false,
            "ace/mode/css": false,
            "ace/mode/text": false,
        })) {
            assert.equal(routing.supportsStaticIndexMode(mode), supported, mode);
        }
        for (const [file, language] of Object.entries({ "a.ts": "typescript", "a.tsx": "typescript", "a.py": "python" })) {
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            await sleep(50);
            assert.equal(page.editor.session.getMode().$id, expected[file], file);
            assert.equal(routing.languageIdForSession(page.editor.session), language, file);
        }
    } finally {
        page.close();
    }
});

test("only Lua and JSON documents use an Ace worker", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [file, worker] of [["a.lua", true], ["a.js", false], ["a.json", true], ["a.py", false], ["a.ts", false],
            ["a.html", false], ["a.json", true], ["a.css", false], ["a.xml", false], ["a.svg", false]]) {
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            await sleep(30);
            assert.equal(page.editor.session.getUseWorker(), worker, file);
        }
    } finally {
        page.close();
    }
});

test("the long line safety mode switches to plain text and restores the routed mode", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setDocumentPath("/sdcard/Scripts/a.lua");
        page.api.setText("print(1)", false, true);
        await sleep(30);
        assert.equal(page.editor.session.getMode().$id, "ace/mode/text");
        assert.equal(page.editor.session.getUseWorker(), false);
        page.api.setText("print(2)", false, false);
        await sleep(30);
        assert.equal(page.editor.session.getMode().$id, "ace/mode/lua");
        assert.equal(page.editor.session.getUseWorker(), true);
    } finally {
        page.close();
    }
});

test("the long line safety mode renders 4096 characters and Ace's overflow button", async () => {
    const page = await openEditor();
    try {
        const { editor, window, api } = page;
        const textLayer = editor.renderer.$textLayer;
        const firstLine = () => {
            render(page);
            return window.document.querySelector(".ace_text-layer .ace_line");
        };
        api.setText("x".repeat(200000), false, true);
        await sleep(100);
        assert.equal(textLayer.MAX_LINE_LENGTH, 4096);
        let line = firstLine();
        const button = line.querySelector(".ace_inline_button.ace_toggle_wrap");
        assert.ok(button, "overflow button");
        assert.equal(line.textContent.length - button.textContent.length, 4096, "rendered characters");
        assert.equal(window.document.querySelector(".ace_text-layer").getAttribute("aria-hidden"), "true");
        api.setText("y".repeat(12000), false, false);
        await sleep(100);
        assert.equal(Object.prototype.hasOwnProperty.call(textLayer, "MAX_LINE_LENGTH"), false, "the prototype default applies again");
        assert.equal(textLayer.MAX_LINE_LENGTH, 10000);
        line = firstLine();
        const normalButton = line.querySelector(".ace_toggle_wrap");
        assert.ok(normalButton, "Ace truncates lines over 10000 characters outside the safety mode as well");
        assert.equal(line.textContent.length - normalButton.textContent.length, 10000);
        assert.equal(window.document.querySelector(".ace_text-layer").getAttribute("aria-hidden"), null);
        // A2-10: a finger tap on the button toggles soft wrap, as a mouse click does; the cursor stays.
        const cursor = plain(editor.getCursorPosition());
        const tapButton = (button) => {
            touchEvent(page, "touchstart", button, 10, 10);
            touchEvent(page, "touchend", button, 10, 10);
        };
        tapButton(normalButton);
        assert.equal(editor.session.getUseWrapMode(), true, "a tap on the overflow button turns soft wrap on");
        render(page);
        const hideButton = window.document.querySelector(".ace_text-layer .ace_toggle_wrap");
        assert.ok(hideButton, "the wrapped line ends with Ace's hide button");
        tapButton(hideButton);
        assert.equal(editor.session.getUseWrapMode(), false, "a second tap turns soft wrap off");
        assert.deepEqual(plain(editor.getCursorPosition()), cursor, "the cursor stays");
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A4-3: JSON.parse diagnostics until the json worker answers, then the worker's annotations.
// jsdom has no Worker, so Ace creates a WorkerClient around a worker that never answers; the test makes it answer by
// emitting "annotate" on the WorkerClient, as a real worker message would.
test("JSON documents prefer the json worker's annotations once it answers", async () => {
    const documentUri = "file:///sdcard/Scripts/config.json";
    const page = await openEditor({
        layout: false,
        host: { getLspOptions: JSON.stringify({ enabled: true, rootUri: "file:///sdcard/Scripts", documentUri }) },
    });
    try {
        const { editor, api } = page;
        const session = editor.session;
        const annotations = () => plain(session.getAnnotations()).map((item) => `${item.row}:${item.column}:${item.raw || ""}`);
        api.setDocumentPath("/sdcard/Scripts/config.json");
        api.refreshLsp("test");
        await sleep(100);
        assert.equal(session.getMode().$id, "ace/mode/json");
        assert.ok(session.$worker, "a WorkerClient for the json worker");
        api.setText('{\n  "a": 1,\n}\n');
        session.insert({ row: 0, column: 1 }, " ");
        await sleep(700);
        assert.equal(annotations().length, 1, "JSON.parse diagnostics before the worker answers");
        assert.ok(annotations()[0].endsWith(":json-syntax"));
        page.clearCalls();
        session.$worker._emit("annotate", { data: [{ row: 2, column: 0, text: "Unexpected '}'", type: "error" }] });
        assert.deepEqual(annotations(), ["2:0:json-worker"], "the worker's annotation replaces JSON.parse");
        assert.equal(plain(api.getLspDiagnostics()).length, 1, "the diagnostics state follows the worker");
        session.insert({ row: 1, column: 0 }, " ");
        await sleep(700);
        assert.deepEqual(annotations(), ["2:0:json-worker"], "JSON.parse no longer overwrites the worker");
        session.$worker._emit("annotate", { data: [] });
        assert.deepEqual(annotations(), [], "fixed JSON clears the worker annotation");
        api.setText("x".repeat(70000), false, true);
        await sleep(100);
        assert.equal(session.getUseWorker(), false, "no worker in the long line safety mode");
    } finally {
        page.close();
    }
});

test("mode patches restore Kotlin snippets and Java keyword completions", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setDocumentPath("/sdcard/Scripts/a.kt");
        await sleep(50);
        assert.equal(page.editor.session.getMode().snippetFileId, "ace/snippets/kotlin");
        page.api.setDocumentPath("/sdcard/Scripts/A.java");
        await sleep(50);
        const keywords = page.editor.session.getMode().$keywordList || [];
        for (const keyword of ["class", "interface", "sealed", "non-sealed", "record", "return"]) {
            assert.ok(keywords.includes(keyword), `java keyword ${keyword}`);
        }
    } finally {
        page.close();
    }
});

test("setText and setTextDirty publish only the final cursor position", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setText("alpha\nbeta");
        await sleep(50);
        page.clearCalls();
        page.api.setText("one\ntwo\nthree");
        await sleep(100);
        assert.equal(page.api.getText(), "one\ntwo\nthree");
        assert.equal(page.names().filter((name) => name === "notifyCursorChanged").length, 1);
        const undoManager = page.editor.session.getUndoManager();
        assert.equal(undoManager.hasUndo(), false);
        assert.equal(page.api.getState().dirty, false);
        page.clearCalls();
        page.api.setTextDirty("four\nfive");
        await sleep(100);
        assert.equal(page.api.getText(), "four\nfive");
        assert.equal(page.names().filter((name) => name === "notifyCursorChanged").length, 1);
        assert.equal(page.api.getState().dirty, true);
        page.clearCalls();
        assert.equal(page.api.refreshState(), true);
        assert.equal(page.names().filter((name) => name === "notifyStateChanged").length, 1, "refreshState notifies at once");
    } finally {
        page.close();
    }
});

test("an undoable history marker advances the history without changing the text", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setText("const answer = 42");
        await sleep(30);
        const undoManager = page.editor.session.getUndoManager();
        const revision = undoManager.getRevision();
        assert.equal(page.api.addUndoableHistoryMarker("marker-1"), true);
        assert.equal(page.api.getText(), "const answer = 42");
        assert.ok(undoManager.getRevision() > revision);
        assert.equal(undoManager.hasUndo(), true);
        page.clearCalls();
        page.api.undo();
        await sleep(50);
        assert.equal(page.api.getText(), "const answer = 42");
        const history = page.events("historyOperation");
        assert.equal(history.length, 1);
        assert.equal(history[0].token, "marker-1");
        assert.equal(history[0].direction, "undo");
        assert.equal(history[0].state.canRedo, true);
        // Document.applyDelta ignores the empty marker delta in both directions.
        page.editor.session.doc.applyDelta({ action: "insert", start: { row: 0, column: 3 }, end: { row: 0, column: 3 }, lines: [""] });
        assert.equal(page.api.getText(), "const answer = 42");
    } finally {
        page.close();
    }
});

test("undo and redo report tagged operations after the pending text and state callbacks", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setText("before\r\nsecond");
        await sleep(30);
        const newLineBefore = page.editor.session.doc.getNewLineCharacter();
        assert.equal(page.api.replaceAllTextUndoably("after\nline", "rename-1"), true);
        assert.equal(page.api.getText(), "after\nline");
        assert.equal(page.api.getState().dirty, true);
        await sleep(100);
        page.clearCalls();
        page.api.undo();
        await sleep(100);
        assert.equal(page.api.getText().replace(/\r\n/g, "\n"), "before\nsecond");
        assert.equal(page.editor.session.doc.getNewLineCharacter(), newLineBefore);
        const names = page.names();
        const historyIndex = page.calls.findIndex((call) => call.name === "notifyEvent" && call.args[0] === "historyOperation");
        assert.ok(historyIndex >= 0, "historyOperation");
        const undoEvent = JSON.parse(page.calls[historyIndex].args[1]);
        assert.deepEqual(
            { token: undoEvent.token, direction: undoEvent.direction, canUndo: undoEvent.state.canUndo, canRedo: undoEvent.state.canRedo, dirty: undoEvent.state.dirty },
            { token: "rename-1", direction: "undo", canUndo: false, canRedo: true, dirty: false },
        );
        // historyOperation is the final notification of the navigation: the throttled text and state callbacks of
        // the undo are flushed before it.
        const textIndex = names.indexOf("notifyTextChanged");
        const stateIndex = names.indexOf("notifyStateChanged");
        assert.ok(textIndex >= 0 && textIndex < historyIndex, "text callback before historyOperation");
        assert.ok(stateIndex >= 0 && stateIndex < historyIndex, "state callback before historyOperation");
        assert.ok(!names.slice(historyIndex + 1).includes("notifyTextChanged"), "no text callback after historyOperation");
        page.clearCalls();
        page.api.redo();
        await sleep(100);
        const redoEvent = page.events("historyOperation").pop();
        assert.equal(redoEvent.direction, "redo");
        assert.equal(redoEvent.token, "rename-1");
        assert.equal(redoEvent.state.canUndo, true);
        assert.equal(page.api.getText(), "after\nline");
    } finally {
        page.close();
    }
});

test("the dirty state follows the Ace clean bookmark", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setText("abc");
        await sleep(30);
        assert.equal(page.api.getState().dirty, false);
        page.editor.session.insert({ row: 0, column: 3 }, "d");
        page.editor.session.getUndoManager().$syncRev && page.editor.session.getUndoManager().$syncRev();
        await sleep(100);
        assert.equal(page.api.getState().dirty, true);
        page.api.markClean();
        assert.equal(page.api.getState().dirty, false);
        page.api.markDirty();
        assert.equal(page.api.getState().dirty, true);
    } finally {
        page.close();
    }
});

test("fold all and unfold all", async () => {
    const page = await openEditor();
    try {
        page.api.setText("function a() {\n  if (x) {\n    y();\n  }\n}\nfunction b() {\n  z();\n}\n");
        await sleep(100);
        page.api.foldAll();
        await sleep(50);
        assert.ok(page.editor.session.getAllFolds().length >= 2, "folds after foldAll");
        page.api.unfoldAll();
        await sleep(50);
        assert.equal(page.editor.session.getAllFolds().length, 0);
    } finally {
        page.close();
    }
});

for (const svgGutterIcons of [true, false]) {
    test(`gutter taps toggle breakpoints, annotation icons do not (svg icons ${svgGutterIcons ? "on" : "off"})`, async () => {
        const page = await openEditor({ host: { isSvgGutterIconsEnabled: svgGutterIcons } });
        try {
            const { editor, window } = page;
            const session = editor.session;
            page.api.setText("line0 {\nline1\n}\nline3\nline4\n");
            session.setAnnotations([{ row: 2, column: 0, text: "boom", type: "error" }]);
            render(page);
            await sleep(100);
            const cellClass = svgGutterIcons ? "ace_gutter-cell_svg-icons" : "ace_gutter-cell";
            assert.ok(gutterCell(page, 3).classList.contains(cellClass), "cell class");
            mouseDown(page, gutterCell(page, 3), 5, 3 * 20 + 5);
            assert.equal(session.getBreakpoints()[3], "ace_breakpoint");
            mouseDown(page, gutterCell(page, 3), 5, 3 * 20 + 5);
            assert.ok(!session.getBreakpoints()[3], "second tap clears the breakpoint");
            const childSpan = gutterCell(page, 4).childNodes[2] || gutterCell(page, 4);
            mouseDown(page, childSpan, 5, 4 * 20 + 5);
            assert.equal(session.getBreakpoints()[4], "ace_breakpoint", "a tap on a cell child toggles its row");
            render(page);
            const icon = gutterCell(page, 2).querySelector(svgGutterIcons ? ".ace_icon_svg" : ".ace_icon");
            assert.ok(icon, "annotation icon");
            mouseDown(page, icon, 5, 2 * 20 + 5);
            assert.ok(!session.getBreakpoints()[2], "the annotation icon does not toggle a breakpoint");
            render(page);
            mouseDown(page, gutterCell(page, 2), 5, 2 * 20 + 5);
            assert.equal(session.getBreakpoints()[2], "ace_breakpoint", "beside the icon a row with diagnostics takes a breakpoint");
            assert.ok(window.document.querySelector(".ace_gutter-cell_svg-icons, .ace_gutter-cell"));
        } finally {
            page.close();
        }
    });
}

// Roadmap-Ace-1.44.0.md A2-10: the mobile overlay passes gutter taps to the bridge; the editor is not focused (no
// soft keyboard, no scroll to the cursor) and the cursor stays.
test("finger taps on the gutter toggle breakpoints without focusing the editor", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        const session = editor.session;
        page.api.setText(Array.from({ length: 12 }, (_, row) => `line${row} value`).join("\n"));
        session.setAnnotations([{ row: 2, column: 0, text: "boom", type: "error" }]);
        render(page);
        await sleep(100);
        editor.blur();
        editor.moveCursorTo(9, 3);
        page.clearCalls();
        const tap = (target, x, y) => {
            const start = touchEvent(page, "touchstart", target, x, y);
            touchEvent(page, "touchend", target, x, y);
            return start;
        };
        const start = tap(gutterCell(page, 4), 20, 4 * 20 + 5);
        assert.equal(start.defaultPrevented, true, "the gutter touchstart is prevented (no synthesized mouse events)");
        assert.equal(session.getBreakpoints()[4], "ace_breakpoint", "a tap on the line number toggles the breakpoint");
        tap(gutterCell(page, 4), 30, 4 * 20 + 5);
        assert.ok(!session.getBreakpoints()[4], "a second tap clears it");
        tap(gutterCell(page, 2), 30, 2 * 20 + 5);
        assert.equal(session.getBreakpoints()[2], "ace_breakpoint", "a row with diagnostics takes a breakpoint beside its icon");
        render(page);
        const icon = gutterCell(page, 2).querySelector(".ace_gutter_annotation");
        assert.ok(icon, "annotation icon");
        tap(icon, 8, 2 * 20 + 5);
        assert.equal(session.getBreakpoints()[2], "ace_breakpoint", "the icon does not toggle the breakpoint");
        assert.deepEqual(page.events("gutterTapDiagnostic"), [{ row: 2 }], "the icon opens the diagnostic marker");
        assert.equal(editor.isFocused(), false, "the editor stays unfocused");
        assert.ok(!page.names().includes("showSoftInput"), "no soft keyboard");
        // The diagnostic marker needs the cursor on its row; plain gutter taps leave it alone.
        assert.deepEqual(page.events("gutterTapBreakpoint"), [{ row: 4 }, { row: 4 }, { row: 2 }]);
        page.api.setBreakpointMarkersEnabled(false);
        tap(gutterCell(page, 6), 20, 6 * 20 + 5);
        assert.ok(!session.getBreakpoints()[6], "no breakpoints while the host hides them");
    } finally {
        page.close();
    }
});

// AutoJs6 3-Probe Debugger Q227 A: a breakpoint request of the host names exactly its row. A row past the end of the
// document gets no mark (it used to land on the last row), and taking away a mark past the end leaves the last row
// alone; marks stay where they are when the text gets shorter and can then be taken away. Within the document nothing
// changed. What the page tells the host (the echo and the breakpoints of its state) is what Ace shows.

// The rows Ace holds a breakpoint mark for.
function aceBreakpointRows(page) {
    const rows = [];
    page.editor.session.getBreakpoints().forEach((value, row) => {
        if (value) rows.push(row);
    });
    return rows;
}

// The notifyBreakpointChanged calls since `from`, as [row, enabled, breakpoints of the state told with it].
function breakpointEchoes(page, from = 0) {
    return page.calls.slice(from)
        .filter((call) => call.name === "notifyBreakpointChanged")
        .map((call) => [call.args[0], call.args[1], JSON.parse(call.args[2]).breakpoints]);
}

function assertToldAsShown(page, message) {
    assert.deepEqual(plain(page.api.getState().breakpoints), aceBreakpointRows(page), `${message}: the state tells what Ace shows`);
}

test("breakpoint requests past the end of the document change no other row (3-Probe Debugger Q227 A)", async () => {
    const page = await openEditor();
    try {
        const { session } = page.editor;
        page.api.setText(Array.from({ length: 6 }, (_, row) => `line${row}`).join("\n"));
        assert.equal(session.getLength(), 6);
        page.clearCalls();

        // Within the document: as before.
        assert.equal(page.api.setBreakpoint(5, true), true, "the last row takes a mark");
        assert.equal(page.api.setBreakpoint(2, true), true);
        assert.equal(page.api.setBreakpoint(2, true), false, "a mark already there is no change");
        assert.equal(page.api.toggleBreakpoint(3), true);
        assert.equal(page.api.toggleBreakpoint(3), true);
        assert.equal(page.api.setBreakpoint(2, false), true);
        assert.equal(page.api.setBreakpoint(2, false), false, "no mark to take away is no change");
        assert.deepEqual(breakpointEchoes(page), [[5, true, [5]], [2, true, [2, 5]], [3, true, [2, 3, 5]], [3, false, [2, 5]], [2, false, [5]]]);
        assert.deepEqual(aceBreakpointRows(page), [5]);
        assertToldAsShown(page, "within the document");

        // Past the end: nothing, and the last row keeps its mark.
        let from = page.calls.length;
        assert.equal(page.api.setBreakpoint(8, true), false, "a row past the end takes no mark");
        assert.equal(page.api.setBreakpoint(6, true), false, "the row right after the last one neither");
        assert.equal(page.api.setBreakpoint(8, false), false, "taking away a mark past the end takes none");
        assert.equal(page.api.toggleBreakpoint(7), false, "a toggle past the end does nothing");
        assert.deepEqual(aceBreakpointRows(page), [5], "the last row keeps its mark");
        assert.deepEqual(breakpointEchoes(page, from), [], "nothing told");
        page.api.setBreakpoint(5, false);
        from = page.calls.length;
        assert.equal(page.api.setBreakpoint(9, true), false);
        assert.deepEqual(aceBreakpointRows(page), [], "the last row gets no mark either");
        assert.deepEqual(breakpointEchoes(page, from), []);

        // Rows that are no rows.
        assert.equal(page.api.setBreakpoint(-1, true), false, "a negative row takes no mark");
        assert.equal(page.api.toggleBreakpoint(-1), false);
        assert.equal(page.api.setBreakpoint("x", true), false, "neither does a row that is no number");
        assert.deepEqual(aceBreakpointRows(page), [], "the first row gets no mark");
        assert.deepEqual(breakpointEchoes(page, from), []);

        // A mark left past the end after the text got shorter: taken away when asked for, the last row untouched.
        page.api.setText(Array.from({ length: 10 }, (_, row) => `line${row}`).join("\n"));
        page.api.setBreakpoint(5, true);
        page.api.setBreakpoint(9, true);
        session.getDocument().removeFullLines(6, 9);
        assert.equal(session.getLength(), 6);
        assert.deepEqual(aceBreakpointRows(page), [5, 9], "marks do not move with their rows");
        assertToldAsShown(page, "a mark past the end");
        from = page.calls.length;
        assert.equal(page.api.setBreakpoint(8, false), false, "no mark on that row, nothing taken away");
        assert.equal(page.api.setBreakpoint(9, false), true, "the mark past the end is taken away");
        assert.deepEqual(breakpointEchoes(page, from), [[9, false, [5]]], "and told as that row");
        assert.deepEqual(aceBreakpointRows(page), [5], "the last row keeps its mark");
        assert.equal(page.api.setBreakpoint(9, true), false, "and does not come back past the end");
        assertToldAsShown(page, "after taking it away");
        assert.deepEqual(page.errors, []);
    } finally {
        page.close();
    }
});

// The gutter of AutoJs6 before T295 / T297 (3-Probe Debugger P8.4), the one that went round without end on the Xiaomi
// Pad: it asks for the marks of its breakpoint store whatever the number of lines, sees the marks of the state told
// last, and takes an echo it did not ask for as a tap that changes the store. Requests and echoes pass through queues
// as they do between the host and the page (`hostFirst` takes the echoes first). Returns the store changes it made.
function runEarlierHostGutter(page, storeLines, { setBreakpoint, hostFirst, limit = 2000 }) {
    const store = new Set(storeLines);
    let marks = new Set(page.api.getState().breakpoints);
    const expected = [];
    const toPage = [];
    const toHost = [];
    let storeChanges = 0;
    let steps = 0;
    const apply = () => {
        const wanted = new Set([...store].map((line) => line - 1));
        [...marks].filter((row) => !wanted.has(row)).sort((a, b) => a - b).forEach((row) => toPage.push([row, false]));
        [...wanted].filter((row) => !marks.has(row)).sort((a, b) => a - b).forEach((row) => toPage.push([row, true]));
    };
    const ask = ([row, enabled]) => {
        expected.push([row, enabled]);
        const from = page.calls.length;
        setBreakpoint(row, enabled);
        toHost.push(...breakpointEchoes(page, from));
    };
    const told = ([row, enabled, breakpoints]) => {
        marks = new Set(breakpoints);
        const at = expected.findIndex(([r, e]) => r === row && e === enabled);
        if (at >= 0) {
            expected.splice(at, 1);
            return;
        }
        const line = row + 1;
        if (enabled ? store.has(line) : !store.has(line)) return;
        if (enabled) store.add(line); else store.delete(line);
        storeChanges++;
        apply();
    };
    apply();
    while (steps < limit && (toPage.length || toHost.length)) {
        steps++;
        if (toHost.length && (hostFirst || !toPage.length)) told(toHost.shift());
        else ask(toPage.shift());
    }
    return { storeChanges, settled: !toPage.length && !toHost.length, store: [...store].sort((a, b) => a - b) };
}

test("an earlier AutoJs6 gutter and a mark past the end settle (3-Probe Debugger Q227 A, without the host's T295)", async () => {
    // The store of the Xiaomi Pad: lines 6 and 9 of a 6-line file; the page kept a mark past the end (row 9).
    const prepare = (page) => {
        const { session } = page.editor;
        page.api.setText(Array.from({ length: 10 }, (_, row) => `line${row}`).join("\n"));
        page.api.clearBreakpoints();
        page.api.setBreakpoint(5, true);
        page.api.setBreakpoint(9, true);
        session.getDocument().removeFullLines(6, 9);
        page.clearCalls();
    };
    const page = await openEditor();
    try {
        const { session } = page.editor;
        for (const hostFirst of [false, true]) {
            // Control: a page that puts a row past the end on the last row, as before, goes round without end.
            prepare(page);
            const clamping = (row, enabled) => page.api.setBreakpoint(Math.min(row, session.getLength() - 1), enabled);
            const before = runEarlierHostGutter(page, [6, 9], { setBreakpoint: clamping, hostFirst });
            assert.equal(before.settled, false, `the control goes round (hostFirst ${hostFirst})`);
            assert.ok(before.storeChanges > 100, `the control changes the store again and again: ${before.storeChanges}`);

            prepare(page);
            const after = runEarlierHostGutter(page, [6, 9], { setBreakpoint: page.api.setBreakpoint, hostFirst });
            assert.equal(after.settled, true, `the page now settles (hostFirst ${hostFirst})`);
            assert.equal(after.storeChanges, 0, "and the store keeps its breakpoints");
            assert.deepEqual(after.store, [6, 9]);
            assert.deepEqual(aceBreakpointRows(page), [5], "the last row keeps its mark, the one past the end went");
            assertToldAsShown(page, `earlier gutter (hostFirst ${hostFirst})`);
        }

        // The other stores of e4-gutter-loop-sim.py: none changes.
        for (const [lines, storeLines, marks] of [[6, [9], [5]], [6, [9], []], [6, [2, 9], [1, 5]], [7, [6, 9], [5]], [6, [6, 9], []]]) {
            page.api.setText(Array.from({ length: lines }, (_, row) => `line${row}`).join("\n"));
            page.api.clearBreakpoints();
            marks.forEach((row) => page.api.setBreakpoint(row, true));
            page.clearCalls();
            const result = runEarlierHostGutter(page, storeLines, { setBreakpoint: page.api.setBreakpoint, hostFirst: false });
            assert.equal(result.settled, true, `settles: ${lines} lines, store ${storeLines}, marks ${marks}`);
            assert.equal(result.storeChanges, 0, `no store change: ${lines} lines, store ${storeLines}, marks ${marks}`);
            const inDocument = storeLines.map((line) => line - 1).filter((row) => row < lines);
            assert.deepEqual(aceBreakpointRows(page), inDocument, "the marks of the store within the document");
        }
        assert.deepEqual(page.errors, []);
    } finally {
        page.close();
    }
});

// AutoJs6 3-Probe Debugger P8.6: hosts that handle gutter long presses (isGutterLongPressEnabled) get the row of a
// finger resting on a line number for the long press time, or of a mouse's secondary click there, and open their
// breakpoint menu; the touch toggles no breakpoint. Earlier hosts answer nothing and nothing changes for them.
function gutterLongPressCalls(page) {
    return page.calls.filter((call) => call.name === "notifyGutterLongPress").map((call) => call.args[0]);
}

function contextMenu(page, target, x, y, button = 2) {
    const event = new page.window.MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: x, clientY: y, button });
    target.dispatchEvent(event);
    return event;
}

function secondaryMouseDown(page, target, x, y) {
    const event = new page.window.MouseEvent("mousedown", { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 2 });
    target.dispatchEvent(event);
    return event;
}

test("a long press on a line number goes to hosts that handle it", async () => {
    const page = await openEditor({ host: { isGutterLongPressEnabled: true } });
    try {
        const { editor } = page;
        const session = editor.session;
        page.api.setText(Array.from({ length: 12 }, (_, row) => `line${row} value`).join("\n"));
        render(page);
        await sleep(100);
        editor.blur();
        editor.moveCursorTo(9, 3);
        page.clearCalls();
        touchEvent(page, "touchstart", gutterCell(page, 4), 20, 4 * 20 + 5);
        await sleep(650);
        touchEvent(page, "touchend", gutterCell(page, 4), 20, 4 * 20 + 5);
        assert.deepEqual(gutterLongPressCalls(page), [4], "the host gets the 0-based row");
        assert.deepEqual(page.events("gutterLongPress"), [{ row: 4 }]);
        const call = page.calls.find((entry) => entry.name === "notifyGutterLongPress");
        assert.equal(typeof JSON.parse(call.args[1]), "object", "the state comes along");
        assert.ok(!session.getBreakpoints()[4], "the long press toggles no breakpoint");
        assert.deepEqual(page.events("gutterTapBreakpoint"), [], "and is no tap");
        assert.equal(editor.isFocused(), false, "the editor stays unfocused");
        assert.ok(!page.names().includes("showSoftInput"), "no soft keyboard");
        assert.ok(!page.names().includes("performLongPressFeedback"), "the host gives the haptic feedback, not the page");
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 9, column: 3 }, "the cursor stays");

        page.clearCalls();
        touchEvent(page, "touchstart", gutterCell(page, 5), 20, 5 * 20 + 5);
        touchEvent(page, "touchend", gutterCell(page, 5), 20, 5 * 20 + 5);
        assert.equal(session.getBreakpoints()[5], "ace_breakpoint", "a quick tap still toggles the breakpoint");
        await sleep(650);
        assert.deepEqual(gutterLongPressCalls(page), [], "a quick tap is no long press");

        // A mouse: the secondary button opens the menu on contextmenu and toggles nothing on mousedown.
        page.clearCalls();
        await sleep(1600);
        const down = secondaryMouseDown(page, gutterCell(page, 6), 5, 6 * 20 + 5);
        assert.ok(!session.getBreakpoints()[6], "a secondary mousedown toggles no breakpoint");
        assert.equal(down.defaultPrevented, true, "the secondary mousedown is stopped");
        const menu = contextMenu(page, gutterCell(page, 6), 5, 6 * 20 + 5);
        assert.equal(menu.defaultPrevented, true, "the context menu is taken");
        assert.deepEqual(gutterLongPressCalls(page), [6]);
        mouseDown(page, gutterCell(page, 7), 5, 7 * 20 + 5);
        assert.equal(session.getBreakpoints()[7], "ace_breakpoint", "the primary button still toggles");

        // A context menu right after a finger touched the editor is not a mouse's.
        page.clearCalls();
        touchEvent(page, "touchstart", gutterCell(page, 8), 20, 8 * 20 + 5);
        contextMenu(page, gutterCell(page, 8), 20, 8 * 20 + 5);
        touchEvent(page, "touchend", gutterCell(page, 8), 20, 8 * 20 + 5);
        assert.deepEqual(gutterLongPressCalls(page), [], "no menu from a touch's context menu");
        await sleep(1600);
        contextMenu(page, page.editor.renderer.content, 200, 8 * 20 + 5);
        assert.deepEqual(gutterLongPressCalls(page), [], "no menu from a context menu off the gutter");

        // While the host hides the breakpoint markers, long presses do nothing, as taps do.
        page.api.setBreakpointMarkersEnabled(false);
        page.clearCalls();
        touchEvent(page, "touchstart", gutterCell(page, 3), 20, 3 * 20 + 5);
        await sleep(650);
        touchEvent(page, "touchend", gutterCell(page, 3), 20, 3 * 20 + 5);
        assert.deepEqual(gutterLongPressCalls(page), [], "no long press while breakpoint markers are hidden");
        // jsdom reports Ace's window.focus on mousedown as not implemented; the bridge itself reports nothing.
        assert.deepEqual(page.errors.filter((error) => !error.includes("Not implemented: window.focus")), []);
        assert.ok(!page.names().includes("notifyError"), "no bridge error");
    } finally {
        page.close();
    }
});

test("hosts without gutter long presses keep the held touch and the secondary click", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        const session = editor.session;
        assert.ok(page.names().includes("isGutterLongPressEnabled"), "the page asks the host while it starts");
        page.api.setText(Array.from({ length: 12 }, (_, row) => `line${row} value`).join("\n"));
        render(page);
        await sleep(100);
        page.clearCalls();
        touchEvent(page, "touchstart", gutterCell(page, 4), 20, 4 * 20 + 5);
        await sleep(650);
        touchEvent(page, "touchend", gutterCell(page, 4), 20, 4 * 20 + 5);
        assert.deepEqual(gutterLongPressCalls(page), []);
        assert.ok(!session.getBreakpoints()[4], "a held gutter touch toggles nothing, as before");
        await sleep(1600);
        secondaryMouseDown(page, gutterCell(page, 6), 5, 6 * 20 + 5);
        assert.equal(session.getBreakpoints()[6], "ace_breakpoint", "the secondary button toggles the breakpoint, as before");
        assert.equal(contextMenu(page, gutterCell(page, 6), 5, 6 * 20 + 5).defaultPrevented, false, "the context menu is left alone");
        assert.deepEqual(gutterLongPressCalls(page), []);
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A3-1, A3-5: a finger on a gutter fold widget toggles the fold, a tap on a fold placeholder
// expands it. jsdom has no layout, so the widget gets a rectangle and the scroller sits at the origin.
test("touches toggle gutter fold widgets and expand fold placeholders", async () => {
    const page = await openEditor();
    try {
        const { editor, window, api } = page;
        const session = editor.session;
        api.setText("function a() {\n  b();\n}\nfunction c() {\n  d();\n}\n");
        await sleep(300);
        render(page);
        const widget = gutterCell(page, 0).querySelector(".ace_fold-widget");
        assert.ok(widget, "fold widget on row 0");
        widget.getBoundingClientRect = () => ({ left: 20, right: 31, top: 0, bottom: 20, width: 11, height: 20 });
        page.clearCalls();
        touchEvent(page, "touchstart", widget, 25, 10);
        touchEvent(page, "touchend", widget, 25, 10);
        assert.equal(session.getAllFolds().length, 1, "folded by the widget");
        assert.deepEqual(page.events("gutterFoldToggled"), [{ row: 0 }]);
        render(page);
        const placeholder = window.document.querySelector(".ace_text-layer .ace_fold");
        assert.ok(placeholder, "fold placeholder");
        page.clearCalls();
        const x = editor.renderer.$padding + 15 * 10;
        touchEvent(page, "touchstart", placeholder, x, 10);
        touchEvent(page, "touchend", placeholder, x, 10);
        assert.equal(session.getAllFolds().length, 0, "expanded by a tap on the placeholder");
        assert.equal(page.events("foldPlaceholderTouchExpanded").length, 1);
        assert.equal(typeof editor.renderer.$padding, "number", "the bridge reads renderer.$padding as a number (A3-7)");
    } finally {
        page.close();
    }
});

test("ActionMode calls reach the host", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        page.api.setText("alpha beta");
        editor.selection.setRange({ start: { row: 0, column: 0 }, end: { row: 0, column: 5 } });
        page.clearCalls();
        editor.startActionMode();
        const start = page.calls.find((call) => call.name === "startActionMode");
        assert.ok(start, "startActionMode");
        assert.equal(start.args[4], true, "hasSelection");
        assert.equal(editor.actionMode, "selectionActionMode");
        editor.finishActionMode();
        assert.ok(page.names().includes("finishActionMode"));
        assert.equal(editor.actionMode, "");
        // A2-10: a tap on the cursor asks for the insertion toolbar (paste), typing closes it.
        editor.clearSelection();
        editor.moveCursorTo(0, 3);
        render(page);
        const caret = editor.renderer.$cursorLayer.getPixelPosition(editor.getCursorPosition(), true);
        const content = page.window.document.querySelector(".ace_content");
        page.clearCalls();
        touchEvent(page, "touchstart", content, caret.left, caret.top + 5);
        touchEvent(page, "touchend", content, caret.left, caret.top + 5);
        assert.deepEqual(page.names().filter((name) => /ActionMode$/.test(name)), ["startInsertionActionMode"]);
        assert.equal(editor.actionMode, "insertionActionMode");
        editor.insert("x");
        assert.equal(editor.actionMode, "");
        assert.ok(page.names().includes("finishActionMode"), "typing closes the insertion toolbar");
    } finally {
        page.close();
    }
});

test("the drag magnifier clones rows unwrapped and without Ace's per-row containment", async () => {
    const page = await openEditor({ host: { isTouchMagnifierEnabled: true } });
    try {
        const { editor, window } = page;
        page.api.setText(Array.from({ length: 20 }, (_, row) => `line${row} alpha beta gamma delta epsilon zeta eta`).join("\n"));
        render(page);
        assert.ok(editor.container.classList.contains("ace_hidpi"), "the hidpi containment rules apply");
        const { Magnifier } = window.ace.require("autojs6/mobile/magnifier");
        const Range = window.ace.require("ace/range").Range;
        editor.selection.setRange(new Range(4, 2, 5, 30));
        const magnifier = new Magnifier(editor.container, editor);
        magnifier.show({ row: 5, column: 30 }, { x: 200, y: 300 });
        const clones = [...magnifier.content.children].filter((node) => node.classList.contains("ace_line"));
        assert.deepEqual(clones.map((clone) => clone.textContent.split(" ")[0]), ["line4", "line5", "line6"]);
        // V10: the selection is drawn under the rows (before them, without the z-index of Ace's marker layer).
        const highlights = [...magnifier.content.children].filter((node) => node.classList.contains("autojs6-magnifier-selection"));
        assert.equal(highlights.length, 2, "the selected rows above and at the cursor");
        for (const highlight of highlights) {
            assert.equal(highlight.style.zIndex, "auto");
            assert.ok(highlight.compareDocumentPosition(clones[0]) & window.Node.DOCUMENT_POSITION_FOLLOWING);
        }
        // Without white-space: pre the rows wrap inside the narrow content, and with Ace's containment the rows are
        // clipped to the content width before they are shifted to center the cursor: the magnifier stays empty.
        assert.equal(window.getComputedStyle(magnifier.content).whiteSpace, "pre");
        for (const clone of clones) {
            const style = window.getComputedStyle(clone);
            assert.equal(style.contain, "none", clone.textContent);
            assert.equal(style.right, "auto", clone.textContent);
        }
        // The cursor is drawn in the middle of the center row.
        const carets = magnifier.content.querySelectorAll(".autojs6-magnifier-cursor.ace_cursor");
        assert.equal(carets.length, 1);
        assert.equal(carets[0].style.left, parseFloat(magnifier.content.style.width) / 2 + "px");
        assert.equal(carets[0].style.top, clones[1].style.top);
        magnifier.destroy();
    } finally {
        page.close();
    }
});

test("Ace 1.44.0 display options follow the host preferences", async () => {
    const options = (editor) => ({
        displayIndentGuides: editor.getOption("displayIndentGuides"),
        highlightIndentGuides: editor.getOption("highlightIndentGuides"),
        useSvgGutterIcons: editor.getOption("useSvgGutterIcons"),
        customScrollbar: editor.getOption("customScrollbar"),
        showWhitespacesInSelection: editor.getOption("showWhitespacesInSelection"),
    });
    const defaults = await openEditor({ layout: false });
    try {
        assert.deepEqual(options(defaults.editor), {
            displayIndentGuides: true,
            highlightIndentGuides: true,
            useSvgGutterIcons: true,
            customScrollbar: true,
            showWhitespacesInSelection: true,
        });
        const api = defaults.api;
        api.setIndentGuidesEnabled(false);
        assert.equal(defaults.editor.getOption("highlightIndentGuides"), false, "no highlight without guides");
        api.setHighlightIndentGuidesEnabled(true);
        assert.equal(defaults.editor.getOption("highlightIndentGuides"), false, "still no highlight without guides");
        api.setIndentGuidesEnabled(true);
        assert.equal(defaults.editor.getOption("highlightIndentGuides"), true);
        api.setSvgGutterIconsEnabled(false);
        api.setCustomScrollbarEnabled(false);
        api.setWhitespacesInSelectionEnabled(false);
        assert.deepEqual(options(defaults.editor), {
            displayIndentGuides: true,
            highlightIndentGuides: true,
            useSvgGutterIcons: false,
            customScrollbar: false,
            showWhitespacesInSelection: false,
        });
    } finally {
        defaults.close();
    }
    const disabled = await openEditor({
        layout: false,
        host: {
            isHighlightIndentGuidesEnabled: false,
            isSvgGutterIconsEnabled: false,
            isCustomScrollbarEnabled: false,
            isWhitespacesInSelectionEnabled: false,
        },
    });
    try {
        assert.deepEqual(options(disabled.editor), {
            displayIndentGuides: true,
            highlightIndentGuides: false,
            useSvgGutterIcons: false,
            customScrollbar: false,
            showWhitespacesInSelection: false,
        });
    } finally {
        disabled.close();
    }
});

test("whitespace markers appear inside the selection only", async () => {
    const page = await openEditor();
    try {
        const { editor, window } = page;
        page.api.setText("function f() {\n\tif (x) {\n    \treturn  1;\n\t}\n}\n");
        render(page);
        const markers = () => window.document.querySelectorAll(".ace_text-layer [data-whitespace]").length;
        assert.equal(markers(), 0);
        editor.selection.setRange({ start: { row: 1, column: 0 }, end: { row: 2, column: 12 } });
        await sleep(50);
        render(page);
        assert.ok(markers() > 0, "markers inside the selection");
        editor.selection.clearSelection();
        await sleep(50);
        render(page);
        assert.equal(markers(), 0, "markers removed with the selection");
        // The host switch applies to a selection that is already there; Ace itself only marks the next selection.
        editor.selection.setRange({ start: { row: 1, column: 0 }, end: { row: 2, column: 12 } });
        await sleep(50);
        page.api.setWhitespacesInSelectionEnabled(false);
        render(page);
        assert.equal(markers(), 0, "switched off");
        page.api.setWhitespacesInSelectionEnabled(true);
        render(page);
        assert.ok(markers() > 0, "switched on again under the same selection");
    } finally {
        page.close();
    }
});

test("a finger drags the custom scrollbar thumb", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        page.api.setText(Array.from({ length: 300 }, (_, row) => `line ${row}`).join("\n"));
        render(page);
        // Let the resize that setText schedules run first: it scrolls the cursor into view.
        await sleep(300);
        render(page);
        const bar = editor.renderer.scrollBarV;
        assert.ok(Number.isFinite(bar.thumbTop) && bar.thumbHeight > 0, "the scrollbar has been laid out");
        assert.ok(bar.element.classList.contains("ace_sb-v"), "custom vertical scrollbar");
        bar.element.getBoundingClientRect = () => ({ left: 388, top: 0, right: 400, bottom: 600, width: 12, height: 600 });
        // A2-10: the scrollbars hide 2 s after the last scroll; a hidden one cannot be grabbed.
        const classes = editor.container.classList;
        await sleep(2100);
        assert.ok(classes.contains("autojs6-scrollbar-auto-hide"), "auto hide is on by default");
        assert.ok(!classes.contains("autojs6-scrollbar-v-shown"), "the vertical scrollbar is hidden");
        const before = editor.session.getScrollTop();
        const hiddenStart = touchEvent(page, "touchstart", bar.inner, 394, 5);
        assert.equal(hiddenStart.defaultPrevented, true);
        touchEvent(page, "touchmove", bar.inner, 394, 105);
        touchEvent(page, "touchend", bar.inner, 394, 105);
        assert.equal(editor.session.getScrollTop(), Math.max(0, before - 100), "a touch on a hidden scrollbar scrolls the text");
        editor.session.setScrollLeft(30);
        assert.ok(classes.contains("autojs6-scrollbar-h-shown") && !classes.contains("autojs6-scrollbar-v-shown"),
            "a horizontal scroll shows only the horizontal scrollbar");
        editor.session.setScrollLeft(0);
        editor.session.setScrollTop(1);
        editor.session.setScrollTop(0);
        assert.ok(classes.contains("autojs6-scrollbar-v-shown"), "a vertical scroll shows the vertical scrollbar");
        const cursor = editor.getCursorPosition();
        const start = touchEvent(page, "touchstart", bar.inner, 394, 5);
        assert.equal(start.defaultPrevented, true);
        touchEvent(page, "touchmove", bar.inner, 394, 105);
        const expected = bar.scrollTopFromThumbTop(100) - editor.renderer.scrollMargin.top;
        assert.equal(editor.session.getScrollTop(), expected);
        touchEvent(page, "touchend", bar.inner, 394, 105);
        await sleep(300);
        assert.equal(editor.session.getScrollTop(), expected, "no fling after a thumb drag");
        assert.deepEqual(plain(editor.getCursorPosition()), plain(cursor), "the cursor stays");
        touchEvent(page, "touchstart", bar.element, 394, 590);
        touchEvent(page, "touchend", bar.element, 394, 590);
        assert.ok(
            editor.session.getScrollTop() > expected,
            `a tap low on the track jumps down (${editor.session.getScrollTop()}, thumb ${bar.thumbTop} + ${bar.thumbHeight})`,
        );
        // A finger resting on the thumb keeps it visible past the delay.
        touchEvent(page, "touchstart", bar.inner, 394, 500);
        await sleep(2300);
        assert.ok(classes.contains("autojs6-scrollbar-v-shown"), "the scrollbar hid under the finger");
        touchEvent(page, "touchend", bar.inner, 394, 500);
        await sleep(2300);
        assert.ok(!classes.contains("autojs6-scrollbar-v-shown"), "the scrollbar stayed after the drag");
        page.api.setScrollbarAutoHideEnabled(false);
        assert.ok(!classes.contains("autojs6-scrollbar-auto-hide"), "the host switched auto hide off");
        const top = editor.session.getScrollTop();
        touchEvent(page, "touchstart", bar.inner, 394, 5);
        touchEvent(page, "touchmove", bar.inner, 394, 55);
        touchEvent(page, "touchend", bar.inner, 394, 55);
        assert.notEqual(editor.session.getScrollTop(), top, "without auto hide the thumb can be dragged at any time");
    } finally {
        page.close();
    }
    const alwaysShown = await openEditor({ host: { isScrollbarAutoHideEnabled: false } });
    try {
        assert.ok(!alwaysShown.editor.container.classList.contains("autojs6-scrollbar-auto-hide"));
    } finally {
        alwaysShown.close();
    }
});

test("the custom scrollbar falls back to native scrollbars without a canvas context", async () => {
    const page = await openEditor({ canvas: false, layout: false });
    try {
        assert.equal(page.editor.getOption("customScrollbar"), false);
        assert.ok(page.names().includes("notifyEvent"));
        assert.ok(page.window.AutoJsAce, "initialization completed");
    } finally {
        page.close();
    }
});

test("symbol highlights follow the cursor and clear on edits and selections", async () => {
    const requests = [];
    const highlights = [
        { start: { row: 0, column: 6 }, end: { row: 0, column: 11 }, kind: "write" },
        { start: { row: 1, column: 0 }, end: { row: 1, column: 5 }, kind: "read" },
    ];
    const page = await openEditor({
        wrapLspClient: (client) => {
            client.getDocumentHighlightsAsync = (pos, callback) => {
                requests.push(plain(pos));
                callback(null, highlights);
                return null;
            };
            return client;
        },
    });
    try {
        const { editor, window, api } = page;
        const drawn = (className = "autojs6_symbol_highlight") => {
            render(page);
            return window.document.querySelectorAll(`.ace_marker-layer .${className}`).length;
        };
        api.setText("const value = 1;\nvalue + 2;\n");
        await sleep(300);
        requests.length = 0;
        editor.moveCursorTo(0, 8);
        assert.equal(drawn(), 0, "nothing before the 150 ms delay");
        await sleep(250);
        assert.deepEqual(requests, [{ row: 0, column: 8 }]);
        assert.equal(drawn(), 2);
        assert.equal(drawn("autojs6_symbol_highlight_write"), 1);
        editor.session.insert({ row: 1, column: 10 }, " ");
        assert.equal(drawn(), 0, "an edit clears the highlights");
        await sleep(250);
        editor.selection.setRange({ start: { row: 0, column: 6 }, end: { row: 0, column: 11 } });
        assert.equal(drawn(), 0, "a selection clears the highlights");
        await sleep(250);
        assert.equal(drawn(), 0, "no highlights while a selection exists");
        requests.length = 0;
        editor.moveCursorTo(0, 5);
        editor.clearSelection();
        editor.moveCursorTo(0, 13);
        await sleep(250);
        assert.deepEqual(requests, [], "no request off an identifier");
        api.setReadOnly(true);
        editor.moveCursorTo(1, 2);
        await sleep(250);
        assert.equal(drawn(), 2, "read-only documents highlight too");
        api.setReadOnly(false);
        // Switching the option off clears the drawn highlights.
        page.api.setSmartHintOptions(JSON.stringify({ symbolHighlight: false }));
        assert.equal(drawn(), 0, "switching the option off clears the highlights");
    } finally {
        page.close();
    }
    const disabled = await openEditor({
        host: { getSmartHintOptions: JSON.stringify({ symbolHighlight: false }) },
        wrapLspClient: (client) => {
            client.getDocumentHighlightsAsync = (pos, callback) => {
                requests.push(plain(pos));
                callback(null, highlights);
                return null;
            };
            return client;
        },
    });
    try {
        disabled.api.setText("const value = 1;\nvalue + 2;\n");
        await sleep(300);
        requests.length = 0;
        disabled.editor.moveCursorTo(0, 8);
        await sleep(250);
        assert.deepEqual(requests, [], "the host switched symbol highlights off");
    } finally {
        disabled.close();
    }
});

// Roadmap-Ace-1.44.0.md A2-10, manual test C3: IME compositions that rewrite a word with itself must not add
// invisible edits to the undo history; real changes still apply.
test("unchanged IME composition replacements leave the document and its history alone", async () => {
    const page = await openEditor({ layout: false });
    try {
        const { editor, api } = page;
        api.setText("// third line to copy\nnext");
        await sleep(100);
        const undoDepth = () => (editor.session.getUndoManager().$undoStack || []).length;
        editor.moveCursorTo(0, 21);
        const depth = undoDepth();
        editor.onTextInput("copy", { extendLeft: 4, extendRight: 0, restoreStart: 0, restoreEnd: 0 });
        assert.equal(editor.getValue(), "// third line to copy\nnext");
        assert.equal(undoDepth(), depth, "no history entry for an unchanged word");
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 0, column: 21 });
        editor.selection.setRange({ start: { row: 0, column: 17 }, end: { row: 0, column: 21 } });
        editor.onTextInput("copy", { extendLeft: 0, extendRight: 0, restoreStart: 0, restoreEnd: 0 });
        assert.equal(undoDepth(), depth, "no history entry for a selection replaced by itself");
        assert.deepEqual(plain(editor.getSelectionRange()), { start: { row: 0, column: 21 }, end: { row: 0, column: 21 } });
        assert.ok(page.events("imeUnchangedCompositionSkipped").length >= 2);
        editor.onTextInput("cope", { extendLeft: 4, extendRight: 0, restoreStart: 0, restoreEnd: 0 });
        assert.equal(editor.getValue(), "// third line to cope\nnext", "a real change still applies");
        assert.ok(undoDepth() > depth);
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A2-10, manual test C4: Ace copies the cursor row into its textarea ("\n" + row + "\n\n" on
// mobile). IME caret moves map through that copy; Ace's own caret updates are not IME moves.
test("arrow keys handled by Ace move the cursor once on Android", async () => {
    const page = await openAndroidEditor("abc\ndefg\nhi");
    try {
        const { editor } = page;
        const textarea = imeTextarea(page);
        editor.moveCursorTo(1, 0);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        assert.equal(textarea.value, "\ndefg\n\n");
        assert.equal(textarea.caret, 1);
        textarea.key(39);
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 1 }, "Right moves one column");
        textarea.key(39);
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 2 });
        textarea.key(37);
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 1 }, "Left moves one column");
        assert.equal(textarea.caret, 2, "the textarea caret follows the cursor");
        assert.deepEqual(page.events("imeTextInputSelection"), [], "Ace's own caret updates are no IME moves");
    } finally {
        page.close();
    }
});

test("IME caret moves map through the row Ace copied into the textarea", async () => {
    const page = await openAndroidEditor("abc\ndefg\nhi");
    try {
        const { editor } = page;
        const textarea = imeTextarea(page);
        const cursor = () => plain(editor.getCursorPosition());
        editor.moveCursorTo(1, 1);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        textarea.setCaret(4);
        assert.deepEqual(cursor(), { row: 1, column: 3 }, "a move within the row");
        textarea.setCaret(5);
        assert.deepEqual(cursor(), { row: 1, column: 4 });
        // A space bar slide continues over the newline after the row onto the next row ...
        textarea.setCaret(6);
        assert.deepEqual(cursor(), { row: 2, column: 0 }, "one step past the end of the row");
        assert.equal(textarea.value, "\nhi\n\n");
        assert.equal(textarea.caret, 1);
        // ... and over the newline before the row back onto the previous row.
        textarea.setCaret(0);
        assert.deepEqual(cursor(), { row: 1, column: 4 }, "one step before the start of the row");
        assert.equal(textarea.caret, 5);
        // Gboard's |< and >| put the caret at the start / end of the textarea text.
        editor.moveCursorTo(1, 2);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        textarea.setCaret(0);
        assert.deepEqual(cursor(), { row: 1, column: 0 }, "|< goes to the start of the row");
        textarea.setCaret(textarea.value.length);
        assert.deepEqual(cursor(), { row: 1, column: 4 }, ">| goes to the end of the row");
        assert.equal(textarea.caret, 5);
        textarea.setCaret(textarea.value.length);
        assert.deepEqual(cursor(), { row: 1, column: 4 }, ">| at the end of the row keeps the cursor");
        assert.equal(textarea.caret, 5, "and puts the caret back at the cursor");
        // The first row has no newline in front of it.
        editor.moveCursorTo(0, 2);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        assert.equal(textarea.value, "abc\n\n");
        textarea.setCaret(0);
        assert.deepEqual(cursor(), { row: 0, column: 0 });
        assert.ok(page.events("imeTextInputSelection").length > 0);
        assert.deepEqual(page.events("imeTextInputSelectionDropped"), []);
    } finally {
        page.close();
    }
});

test("an IME caret collapsing a selection lands where the IME put it", async () => {
    const page = await openAndroidEditor("abc\ndefg\nhi");
    try {
        const { editor, window } = page;
        const textarea = imeTextarea(page);
        const Range = window.ace.require("ace/range").Range;
        editor.selection.setRange(new Range(1, 0, 1, 3));
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        assert.equal(textarea.element.selectionStart, 1);
        assert.equal(textarea.element.selectionEnd, 4);
        assert.equal(editor.getSelectedText(), "def", "Ace's own textarea selection changes nothing");
        // Gboard's "Select" mode ends with the caret at the end of the selection.
        textarea.setCaret(4);
        assert.deepEqual(plain(editor.getSelectionRange()), { start: { row: 1, column: 3 }, end: { row: 1, column: 3 } });
    } finally {
        page.close();
    }
});

test("cursor moves end an IME composition that marks the word under the cursor", async () => {
    const page = await openAndroidEditor("abc\ndefg hij\nhi");
    try {
        const { editor } = page;
        const textarea = imeTextarea(page);
        const cursor = () => plain(editor.getCursorPosition());
        editor.moveCursorTo(1, 2);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        textarea.markWord("defg");
        await sleep(10);
        assert.ok(editor.textInput.inComposition, "Gboard's composition is open");
        // The IME moves the caret (a space bar slide), then updates its composition.
        textarea.setCaret(5);
        assert.deepEqual(cursor(), { row: 1, column: 4 });
        assert.ok(!editor.textInput.inComposition, "the move ended the composition");
        textarea.compositionUpdate("defg");
        await sleep(80);
        assert.deepEqual(cursor(), { row: 1, column: 4 }, "a later composition update does not move the cursor");
        assert.equal(editor.getValue(), "abc\ndefg hij\nhi");
        // Arrow keys during a composition: Ace ignores command keys while one is open.
        textarea.markWord("defg");
        await sleep(10);
        assert.ok(editor.textInput.inComposition);
        textarea.key(38);
        assert.deepEqual(cursor(), { row: 0, column: 3 }, "Up goes to the previous row");
        textarea.markWord("abc");
        await sleep(10);
        textarea.key(39);
        await sleep(80);
        assert.deepEqual(cursor(), { row: 1, column: 0 }, "Right moves once");
        // Bridge moves (the host's cursor keys, symbol bar) end it as well.
        textarea.markWord("defg");
        await sleep(10);
        page.api.moveCursor(2);
        assert.ok(!editor.textInput.inComposition);
        textarea.compositionUpdate("defg");
        await sleep(80);
        assert.deepEqual(cursor(), { row: 1, column: 2 });
        assert.ok(page.events("imeCompositionEnded").length >= 3);
    } finally {
        page.close();
    }
});

// Maintainer report after V5 (2026-10-14): a double tap selected a word while Gboard kept the word under the first
// tap's caret open as a composition. The textarea still held that caret, and when the keyboard closed, the composition
// ended without changes and Ace read the unchanged textarea as an empty insertion over the selection.
test("an IME composition ending without changes keeps a selection made outside the textarea", async () => {
    const page = await openAndroidEditor("const a = 1;\nfunction formatItem(item, index) {\n}");
    try {
        const { editor, window } = page;
        const textarea = imeTextarea(page);
        const Range = window.ace.require("ace/range").Range;
        const text = editor.getValue();
        editor.moveCursorTo(1, 29);
        await sleep(20); // Ace updates its textarea when the operation ends
        textarea.selectionChanged();
        assert.equal(textarea.caret, 30);
        textarea.markWord("index");
        await sleep(10);
        assert.ok(editor.textInput.inComposition, "Gboard's composition is open");
        editor.selection.setRange(new Range(1, 26, 1, 31));
        await sleep(20);
        assert.equal(textarea.element.selectionEnd, 30, "Ace does not refill its textarea during a composition");
        textarea.element.dispatchEvent(new window.CompositionEvent("compositionend", { data: "index", bubbles: true }));
        assert.equal(editor.getValue(), text, "the selected word stays");
        assert.equal(editor.getSelectedText(), "index", "and stays selected");
        assert.equal(page.events("imeEmptyInputSkipped").length, 1);
        // Real deletions still apply: the IME deletes the selection Ace put into the textarea.
        await sleep(20);
        textarea.selectionChanged();
        assert.equal(textarea.element.selectionStart, 27);
        assert.equal(textarea.element.selectionEnd, 32);
        textarea.element.setRangeText("", 27, 32, "end");
        textarea.element.dispatchEvent(new window.InputEvent("input", { inputType: "deleteContentBackward", bubbles: true }));
        assert.equal(editor.session.getLine(1), "function formatItem(item, ) {");
    } finally {
        page.close();
    }
});

test("a double tap during an IME composition puts the selected word into the textarea at once", async () => {
    const page = await openAndroidEditor("const a = 1;\nfunction formatItem(item, index) {\n}");
    try {
        const { editor, window } = page;
        const textarea = imeTextarea(page);
        const text = editor.getValue();
        render(page);
        const content = window.document.querySelector(".ace_content");
        const point = editor.renderer.$cursorLayer.getPixelPosition({ row: 1, column: 29 }, true);
        const tap = () => {
            touchEvent(page, "touchstart", content, point.left, point.top + 5);
            touchEvent(page, "touchend", content, point.left, point.top + 5);
        };
        tap();
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 29 });
        await sleep(20);
        textarea.selectionChanged();
        textarea.markWord("index");
        await sleep(10);
        assert.ok(editor.textInput.inComposition, "Gboard composes the word under the caret");
        tap();
        assert.equal(editor.getSelectedText(), "index", "the second tap selects the word");
        assert.ok(!editor.textInput.inComposition, "and ends the composition");
        assert.equal(textarea.element.selectionStart, 27, "the textarea shows the selection before the IME reacts");
        assert.equal(textarea.element.selectionEnd, 32);
        // An IME that still composes the word and then closes changes nothing.
        textarea.markWord("index");
        textarea.element.dispatchEvent(new window.CompositionEvent("compositionend", { data: "index", bubbles: true }));
        assert.equal(editor.getValue(), text);
        assert.equal(editor.getSelectedText(), "index");
    } finally {
        page.close();
    }
});

// Maintainer test V8 (2026-10-14): a pinch cleared the selection, and double taps right after it selected nothing.
test("a pinch keeps the selection and a double tap right after it selects a word", async () => {
    const page = await openAndroidEditor("alpha beta gamma\ndelta epsilon\nzeta eta theta");
    try {
        const { editor, window } = page;
        render(page);
        const content = window.document.querySelector(".ace_content");
        const point = (row, column) => editor.renderer.$cursorLayer.getPixelPosition({ row, column }, true);
        const doubleTap = (row, column) => {
            const p = point(row, column);
            for (let i = 0; i < 2; i++) {
                touchEvent(page, "touchstart", content, p.left + 2, p.top + 5);
                touchEvent(page, "touchend", content, p.left + 2, p.top + 5);
            }
        };
        doubleTap(0, 7);
        assert.equal(editor.getSelectedText(), "beta");
        const before = editor.getFontSize();
        const one = [60, 20, 1];
        const two = [160, 60, 2];
        multiTouchEvent(page, "touchstart", content, [one]);
        multiTouchEvent(page, "touchstart", content, [one, two], [two]);
        multiTouchEvent(page, "touchmove", content, [[50, 15, 1], [190, 75, 2]]);
        multiTouchEvent(page, "touchmove", content, [[40, 10, 1], [220, 90, 2]]);
        multiTouchEvent(page, "touchend", content, [[40, 10, 1]], [[220, 90, 2]]);
        multiTouchEvent(page, "touchend", content, [], [[40, 10, 1]]);
        assert.notEqual(editor.getFontSize(), before, "the pinch zoomed");
        await sleep(500); // the deferred selection restores after the pinch
        assert.equal(editor.getSelectedText(), "beta", "the pinch keeps the selection");
        render(page);
        doubleTap(1, 2);
        assert.equal(editor.getSelectedText(), "delta", "a double tap right after the pinch selects");
        await sleep(300);
        assert.equal(editor.getSelectedText(), "delta", "and the selection stays");
    } finally {
        page.close();
    }
});

test("the selection toolbar comes back after a pinch", async () => {
    const page = await openAndroidEditor("alpha beta gamma\ndelta epsilon");
    try {
        const { editor, window } = page;
        render(page);
        const content = window.document.querySelector(".ace_content");
        const p = editor.renderer.$cursorLayer.getPixelPosition({ row: 0, column: 7 }, true);
        for (let i = 0; i < 2; i++) {
            touchEvent(page, "touchstart", content, p.left + 2, p.top + 5);
            touchEvent(page, "touchend", content, p.left + 2, p.top + 5);
        }
        assert.equal(editor.getSelectedText(), "beta");
        const starts = () => page.calls.filter((call) => call.name === "startActionMode");
        multiTouchEvent(page, "touchstart", content, [[60, 20, 1]]);
        multiTouchEvent(page, "touchstart", content, [[60, 20, 1], [160, 60, 2]], [[160, 60, 2]]);
        multiTouchEvent(page, "touchmove", content, [[40, 10, 1], [220, 90, 2]]);
        multiTouchEvent(page, "touchend", content, [[40, 10, 1]], [[220, 90, 2]]);
        multiTouchEvent(page, "touchend", content, [], [[40, 10, 1]]);
        page.clearCalls();
        await sleep(500);
        assert.deepEqual(starts(), [], "no toolbar right after zooming");
        await sleep(1500);
        assert.equal(editor.getSelectedText(), "beta");
        assert.equal(starts().length, 1, "the toolbar is back");
        assert.equal(starts()[0].args[4], true, "for the selection");
    } finally {
        page.close();
    }
});

// Maintainer test V7 (2026-10-14): the signature box kept 13px text next to a zoomed editor font.
test("the hover and signature boxes follow the editor font size", async () => {
    const page = await openEditor({ layout: false });
    try {
        const { window } = page;
        page.api.setFontSizeSp(24);
        assert.equal(window.document.documentElement.style.getPropertyValue("--autojs6-editor-font-size"), "24px");
        const rules = [];
        // jsdom gives the sheets no href; only autojs6.css uses the variable.
        for (const sheet of window.document.styleSheets) {
            for (const rule of sheet.cssRules) {
                if (rule.style) rules.push(rule);
            }
        }
        for (const className of ["autojs6_signature_tooltip", "autojs6_hover_tooltip"]) {
            const box = window.document.createElement("div");
            box.className = className;
            window.document.body.appendChild(box);
            const declarations = rules.filter((rule) => box.matches(rule.selectorText)).map((rule) => rule.style.cssText);
            assert.ok(declarations.some((text) => /font-size:[^;]*var\(--autojs6-editor-font-size/.test(text)),
                `${className}: ${declarations.join(" | ")}`);
            box.remove();
        }
    } finally {
        page.close();
    }
});

// Maintainer report after V10 (2026-10-14): with soft wrap, a scrollbar appearing or disappearing during a render
// changed the wrap limit after Ace had picked the first visible row, and the text was drawn outside the visible area.
test("rows rendered after a scrollbar toggles under soft wrap match the scroll position", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        const renderer = editor.renderer;
        // 31 characters: one screen row at a wrap limit of 31, two at 30.
        page.api.setText(Array.from({ length: 300 }, (_, row) => `let v${String(row).padStart(3, "0")} = "${"y".repeat(17)}";`).join("\n"));
        editor.session.setUseWrapMode(true);
        // jsdom has no layout: the vertical scrollbar takes width only while it is visible, as on a device.
        renderer.scrollBarV.getWidth = function() {
            return this.isVisible ? 24 : 0;
        };
        renderer.onResize(true, 40, 360, 600);
        renderer.updateFull(true);
        editor.session.setScrollTop(120 * renderer.lineHeight);
        renderer.updateFull(true);
        const withScrollbar = editor.session.getWrapLimit();
        const assertRowsAtScrollPosition = (when) => {
            const config = renderer.layerConfig;
            assert.equal(editor.session.documentToScreenRow(config.firstRow, 0), config.firstRowScreen,
                `${when}: the first rendered row is where the current wrap data puts it`);
            assert.ok(Math.abs(config.firstRowScreen * config.lineHeight + config.offset - renderer.scrollTop) < 1,
                `${when}: and at the scroll position`);
        };
        // Too low for scrollbars (as during a keyboard animation), then the full height again; each resize renders once.
        renderer.onResize(true, 40, 360, renderer.lineHeight);
        assert.notEqual(editor.session.getWrapLimit(), withScrollbar, "the hidden scrollbar widened the wrap limit");
        assertRowsAtScrollPosition("without scrollbar");
        renderer.onResize(true, 40, 360, 600);
        assert.equal(editor.session.getWrapLimit(), withScrollbar);
        assertRowsAtScrollPosition("with scrollbar");
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A2-9: two small customizations of the 1.4.12 build kept for 1.44.0. A context menu on the
// textarea only cancels the browser menu (Ace would also move the textarea and emit "nativecontextmenu"), and the
// gutter tooltip hides when the text scrolls under a finger.
test("the textarea ignores context menus and touch scrolling hides the gutter tooltip", async () => {
    const page = await openEditor();
    try {
        const { editor, window } = page;
        page.api.setText(Array.from({ length: 80 }, (_, row) => `line${row} alpha beta gamma`).join("\n"));
        render(page);
        let nativeMenus = 0;
        editor.on("nativecontextmenu", () => nativeMenus++);
        const textarea = editor.textInput.getElement();
        const menu = new window.MouseEvent("contextmenu", { bubbles: true, cancelable: true, clientX: 120, clientY: 200 });
        textarea.dispatchEvent(menu);
        assert.equal(menu.defaultPrevented, true, "the browser menu is cancelled");
        assert.equal(nativeMenus, 0, "Ace's own context menu handling does not run");

        const tooltip = editor.$mouseHandler && editor.$mouseHandler.$tooltip;
        assert.ok(tooltip, "Ace created the gutter tooltip");
        let hidden = 0;
        tooltip.isOpen = true;
        tooltip.hide = function() {
            hidden++;
            this.isOpen = false;
        };
        const content = window.document.querySelector(".ace_content");
        touchEvent(page, "touchstart", content, 150, 300);
        for (let step = 1; step <= 5; step++) touchEvent(page, "touchmove", content, 150, 300 - step * 30);
        touchEvent(page, "touchend", content, 150, 150);
        assert.ok(editor.renderer.getScrollTop() > 0, "the finger scrolled the text");
        assert.equal(hidden, 1, "the gutter tooltip was hidden once");
    } finally {
        page.close();
    }
});

// A finger scrolling the completion popup made the host cancel the touch interaction ("single_finger_scroll"), which
// closed the popup it was scrolling. Touches that start in the text still close it.
test("the host's scroll cancel keeps a completion popup the finger is scrolling", async () => {
    const page = await openEditor();
    try {
        const { editor, window, api } = page;
        api.setText("var words = 'alpha1 alpha2 alpha3';\n");
        await sleep(300);
        editor.navigateFileEnd();
        editor.completers = [{ getCompletions(e, s, p, prefix, callback) { callback(null, [1, 2, 3].map((n) => ({ caption: `alpha${n}`, value: `alpha${n}` }))); } }];
        editor.insert("al");
        api.triggerSmartHint("test");
        await sleep(150);
        const popup = editor.completer.popup;
        assert.ok(popup && popup.isOpen, "the popup is open");
        const row = popup.renderer.content;
        touchEvent(page, "touchstart", row, 20, 20);
        api.cancelTouchInteraction("single_finger_scroll");
        assert.ok(popup.isOpen, "a scroll that started on the popup keeps it open");
        touchEvent(page, "touchend", row, 20, 5);
        const content = window.document.querySelector("#editor .ace_content");
        touchEvent(page, "touchstart", content, 20, 200);
        api.cancelTouchInteraction("single_finger_scroll");
        assert.ok(!popup.isOpen, "a scroll that started in the text closes it");
    } finally {
        page.close();
    }
});

// The documentation box of the selected row stayed in place while a finger scrolled the completion list and covered
// other rows; scrolling hides it.
test("scrolling the completion popup by touch hides the documentation box", async () => {
    const page = await openEditor();
    try {
        const { editor, api } = page;
        api.setText("var words = 1;\n");
        await sleep(300);
        editor.navigateFileEnd();
        editor.completers = [{
            getCompletions(e, s, p, prefix, callback) {
                callback(null, Array.from({ length: 30 }, (_, n) => ({ caption: `alpha${n}`, value: `alpha${n}`, docText: `alpha number ${n}` })));
            },
        }];
        editor.insert("al");
        api.triggerSmartHint("test");
        await sleep(200);
        const completer = editor.completer;
        assert.ok(completer.popup && completer.popup.isOpen, "the popup is open");
        completer.updateDocTooltip();
        await sleep(50);
        const box = completer.tooltipNode;
        assert.ok(box && box.parentNode && box.style.display !== "none", "the documentation box is shown");
        const content = completer.popup.renderer.content;
        touchEvent(page, "touchstart", content, 30, 100);
        for (let step = 1; step <= 4; step++) touchEvent(page, "touchmove", content, 30, 100 - step * 15);
        touchEvent(page, "touchend", content, 30, 40);
        assert.ok(completer.popup.isOpen, "the popup stays open");
        assert.ok(!completer.tooltipNode && !box.parentNode, "the documentation box is hidden while scrolling");
    } finally {
        page.close();
    }
});

test("the IME panel's select all and start / end buttons run as editor actions", async () => {
    const page = await openAndroidEditor("abc\ndefg hij\nhi");
    try {
        const { editor, api } = page;
        const textarea = imeTextarea(page);
        const selection = () => plain(editor.getSelectionRange());
        editor.moveCursorTo(1, 2);
        await sleep(20);
        textarea.selectionChanged();
        textarea.markWord("defg");
        await sleep(10);
        assert.ok(api.runImeEditingAction("lineEnd", false));
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 8 }, ">| goes to the end of the row");
        assert.ok(!editor.textInput.inComposition, "and ends Gboard's composition");
        api.runImeEditingAction("lineStart", false);
        assert.deepEqual(plain(editor.getCursorPosition()), { row: 1, column: 0 }, "|< at the start of the row stays");
        editor.moveCursorTo(1, 4);
        api.runImeEditingAction("lineEnd", true);
        assert.deepEqual(selection(), { start: { row: 1, column: 4 }, end: { row: 1, column: 8 } }, "Select mode with >|");
        editor.moveCursorTo(1, 4);
        api.runImeEditingAction("lineStart", true);
        assert.deepEqual(selection(), { start: { row: 1, column: 0 }, end: { row: 1, column: 4 } }, "Select mode with |<");
        textarea.markWord("defg");
        await sleep(10);
        assert.ok(api.runImeEditingAction("selectAll", false));
        assert.equal(editor.getSelectedText(), "abc\ndefg hij\nhi", "select all selects the document");
        assert.ok(!editor.textInput.inComposition);
        assert.equal(api.runImeEditingAction("unknown", false), false);
        assert.equal(editor.getValue(), "abc\ndefg hij\nhi");
    } finally {
        page.close();
    }
});

test("symbol highlights wait until a finger stops dragging the cursor", async () => {
    const requests = [];
    const page = await openEditor({
        wrapLspClient: (client) => {
            client.getDocumentHighlightsAsync = (pos, callback) => {
                requests.push(plain(pos));
                callback(null, []);
                return null;
            };
            return client;
        },
    });
    try {
        const { editor, window, api } = page;
        api.setText("const value = 1;\nvalue + another;\n");
        await sleep(300);
        editor.moveCursorTo(0, 7);
        render(page);
        await sleep(250);
        requests.length = 0;
        const content = window.document.querySelector(".ace_content");
        const caret = editor.renderer.$cursorLayer.getPixelPosition(editor.getCursorPosition(), true);
        const y = caret.top + 15;
        touchEvent(page, "touchstart", content, caret.left, y);
        touchEvent(page, "touchmove", content, caret.left + 30, y);
        await sleep(300);
        assert.notDeepEqual(plain(editor.getCursorPosition()), { row: 0, column: 7 }, "the finger drags the cursor");
        assert.deepEqual(requests, [], "no highlight request while the cursor rests under the finger");
        // Ace must not read the hidden textarea's selection changes as arrow keys during the drag (detectArrowKeys).
        assert.equal(editor.$mouseHandler.isMousePressed, true, "the drag holds Ace's pressed flag");
        assert.equal(editor.renderer.$isMousePressed, true, "the hidden textarea stays put during the drag");
        api.cancelTouchInteraction("single_finger_scroll");
        assert.equal(editor.$mouseHandler.isMousePressed, true, "a host cancel at the start of a finger move keeps it");
        touchEvent(page, "touchmove", content, caret.left + 40, y);
        touchEvent(page, "touchend", content, caret.left + 40, y);
        await sleep(250);
        assert.deepEqual(requests, [plain(editor.getCursorPosition())], "one request for the final position");
        assert.equal(editor.$mouseHandler.isMousePressed, false, "the flag is released after the lift");
        assert.equal(editor.renderer.$isMousePressed, false, "the textarea follows the cursor again");
    } finally {
        page.close();
    }
});

test("a slow highlight provider gets one request at a time", async () => {
    const requests = [];
    const pending = [];
    const page = await openEditor({
        wrapLspClient: (client) => {
            client.getDocumentHighlightsAsync = (pos, callback) => {
                requests.push(plain(pos));
                pending.push(callback);
                return null;
            };
            return client;
        },
    });
    try {
        const { editor, api } = page;
        api.setText("const value = 1;\nvalue + 2;\nconst other = value;\n");
        await sleep(300);
        // Answer what setText triggered (the cursor starts on an identifier).
        while (pending.length) pending.shift()(null, []);
        requests.length = 0;
        editor.moveCursorTo(0, 8);
        await sleep(200);
        editor.moveCursorTo(1, 2);
        await sleep(200);
        editor.moveCursorTo(2, 8);
        await sleep(200);
        assert.deepEqual(requests, [{ row: 0, column: 8 }], "one request while the first is pending");
        pending.shift()(null, [{ start: { row: 0, column: 6 }, end: { row: 0, column: 11 }, kind: "write" }]);
        assert.deepEqual(requests, [{ row: 0, column: 8 }, { row: 2, column: 8 }], "then the latest cursor position");
        render(page);
        assert.equal(page.window.document.querySelectorAll(".ace_marker-layer .autojs6_symbol_highlight").length, 0,
            "the stale answer is not drawn");
    } finally {
        page.close();
    }
});

test("the inline completion preview is opt-in, hidden during IME composition and accepted with TAB", async () => {
    const ghost = (page) => {
        render(page);
        return page.window.document.querySelectorAll(".ace_ghost_text").length;
    };
    const candidates = [{ caption: "zzqxAlpha", value: "zzqxAlpha", score: 2 }, { caption: "zzqxBeta", value: "zzqxBeta", score: 1 }];
    const off = await openEditor();
    try {
        assert.equal(off.editor.completer.inlineEnabled, false, "off by default");
        off.api.setText("zzqx");
        // The mode tokenizer of a fresh document would otherwise replace the ghost token.
        await sleep(300);
        off.editor.navigateFileEnd();
        off.editor.completers = [{ getCompletions(e, s, p, prefix, callback) { callback(null, candidates); } }];
        off.api.triggerSmartHint("test");
        await sleep(150);
        assert.equal(ghost(off), 0);
        off.editor.completer.detach();
    } finally {
        off.close();
    }
    const page = await openEditor({ host: { getSmartHintOptions: JSON.stringify({ inlineCompletionPreview: true }) } });
    try {
        const { editor, api } = page;
        assert.equal(editor.completer.inlineEnabled, true);
        api.setText("zzqx");
        // The mode tokenizer of a fresh document would otherwise replace the ghost token.
        await sleep(300);
        editor.navigateFileEnd();
        editor.completers = [{ getCompletions(e, s, p, prefix, callback) { callback(null, candidates); } }];
        api.triggerSmartHint("test");
        await sleep(150);
        assert.ok(ghost(page) > 0, "ghost text for the selected row");
        assert.equal(api.getText(), "zzqx", "the preview does not change the document");
        editor.onCompositionStart({});
        assert.equal(ghost(page), 0, "hidden while composing");
        editor.completer.$updateGhostText(editor.completer.popup.getData(0));
        assert.equal(ghost(page), 0, "not redrawn while composing");
        // The composition ends without changing the text: no popup update draws the preview again by itself.
        editor.onCompositionEnd();
        await sleep(20);
        assert.ok(ghost(page) > 0, "shown again after the composition");
        api.acceptCompletionOrInsertTab();
        assert.equal(api.getText(), "zzqxAlpha", "TAB accepts the previewed row");
        assert.equal(ghost(page), 0);
        api.setText("zzqx");
        // The mode tokenizer of a fresh document would otherwise replace the ghost token.
        await sleep(300);
        editor.navigateFileEnd();
        api.triggerSmartHint("test");
        await sleep(150);
        assert.ok(ghost(page) > 0);
        api.handleEscapeKey();
        assert.equal(ghost(page), 0, "ESC removes the preview");
        api.setSmartHintOptions(JSON.stringify({ inlineCompletionPreview: false }));
        assert.equal(editor.completer.inlineEnabled, false, "the host switched the preview off");
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A5-6: the bridge keeps its own live / dot triggers (G-A5-6 found that Ace's upstream live
// autocompletion closes an open popup after a dot instead of restarting member completion). These cells pin them.
test("the bridge's completion triggers follow the smart hint options", async () => {
    const words = ["alpha", "alphabet", "abc", "abcdef", "objMethod", "objField"];
    const typing = async (options, steps) => {
        const page = await openEditor({ layout: false, host: { getSmartHintOptions: JSON.stringify(options) } });
        try {
            const { editor } = page;
            await sleep(300);
            const requests = [];
            editor.completers = [{
                getCompletions(e, session, pos, prefix, callback) {
                    const member = /\.\w*$/.test(session.getLine(pos.row).slice(0, pos.column));
                    requests.push(member ? `member:${prefix}` : prefix);
                    const items = member ? ["objMethod", "objField"] : words;
                    callback(null, items.map((value, index) => ({ caption: value, value, score: 10 - index })));
                },
            }];
            editor.focus();
            const popup = () => {
                const completer = editor.completer;
                return completer && completer.popup && completer.popup.isOpen ? completer.popup.data.map((row) => row.caption).join("|") : "";
            };
            const observed = [];
            for (const step of steps) {
                if (step.type) for (const ch of step.type) editor.execCommand("insertstring", ch);
                if (step.back) editor.execCommand("backspace");
                if (step.wait) await sleep(step.wait);
                observed.push(popup());
            }
            return { observed, requests };
        } finally {
            page.close();
        }
    };
    const identifier = { completionTrigger: "identifier", completionMinChars: 1, completionDelayMs: 0 };
    let result = await typing(identifier, [{ type: "a" }, { type: "b", wait: 50 }]);
    // Ace filters fuzzily, so "ab" still matches alphabet.
    assert.deepEqual(result.observed, ["alpha|alphabet|abc|abcdef", "abc|abcdef|alphabet"], "identifier, no delay");
    result = await typing({ ...identifier, completionMinChars: 3 }, [{ type: "ab", wait: 50 }, { type: "c", wait: 50 }]);
    assert.deepEqual(result.observed, ["", "abc|abcdef"], "minimum prefix of 3");
    result = await typing({ ...identifier, completionDelayMs: 300 }, [{ type: "a", wait: 100 }, { wait: 300 }]);
    assert.deepEqual(result.observed, ["", "alpha|alphabet|abc|abcdef"], "300 ms delay");
    result = await typing(identifier, [{ type: "al", wait: 100 }, { type: ".", wait: 300 }, { type: "o", wait: 100 }]);
    assert.deepEqual(result.observed, ["alpha|alphabet", "objMethod|objField", "objMethod|objField"], "member completion restarts after a dot");
    assert.ok(result.requests.includes("member:"), "a member request after the dot");
    result = await typing(identifier, [{ type: "a", wait: 100 }, { back: true, wait: 100 }]);
    assert.deepEqual(result.observed, ["alpha|alphabet|abc|abcdef", ""], "backspace to an empty prefix closes the popup");
    result = await typing({ ...identifier, completionTrigger: "dot" }, [{ type: "obj", wait: 300 }, { type: ".", wait: 300 }]);
    assert.deepEqual(result.observed, ["", "objMethod|objField"], "dot mode opens only after a dot");
    result = await typing({ ...identifier, completionTrigger: "off" }, [{ type: "obj", wait: 300 }, { type: ".", wait: 300 }]);
    assert.deepEqual(result.observed, ["", ""], "off");
    assert.deepEqual(result.requests, []);
});

test("the completion popup shows loading and empty states", async () => {
    const page = await openEditor({
        layout: false,
        host: { getSmartHintOptions: JSON.stringify({ completionLoadingText: "Loading-L10N", completionEmptyText: "Empty-L10N" }) },
    });
    try {
        const { editor, window, api } = page;
        const completer = editor.completer;
        assert.equal(completer.showLoadingState, true);
        assert.equal(completer.stickySelectionDelay, 500);
        assert.equal(completer.setSelectOnHover, false);
        const Autocomplete = window.ace.require("ace/autocomplete").Autocomplete;
        assert.equal(Autocomplete.for(editor), completer);
        assert.deepEqual(plain(Autocomplete.completionsForLoading), [{ caption: "Loading-L10N", value: "" }]);
        const rows = () => (completer.popup && completer.popup.isOpen ? completer.popup.data.map((row) => row.caption) : null);
        api.setText("zzqx");
        editor.navigateFileEnd();
        editor.focus();
        let calls = 0;
        editor.completers = [{ getCompletions(e, s, p, prefix, callback) { calls++; callback(null, []); } }];
        assert.equal(api.triggerSmartHint("test"), "completion");
        await sleep(150);
        assert.deepEqual(plain(rows()), ["Empty-L10N"], "explicit request without candidates");
        completer.detach();
        calls = 0;
        editor.execCommand("insertstring", "w");
        await sleep(300);
        assert.equal(calls, 1, "live completion ran");
        assert.equal(rows(), null, "live completion without candidates stays closed");
        let pending = null;
        editor.completers = [{ getCompletions(e, s, p, prefix, callback) { pending = callback; } }];
        api.triggerSmartHint("test");
        await sleep(700);
        assert.deepEqual(plain(rows()), ["Loading-L10N"], "slow provider");
        pending(null, [{ caption: "zzqxwAlpha", value: "zzqxwAlpha", score: 1 }]);
        await sleep(100);
        assert.deepEqual(plain(rows()), ["zzqxwAlpha"]);
        completer.detach();
    } finally {
        page.close();
    }
});

// Roadmap-Ace-1.44.0.md A2-10: on a narrow screen the documentation tooltip must not cover the completion popup.
// jsdom has no layout: the popup gets a rectangle and the tooltip one derived from its inline position.
test("the completion documentation stays off the popup on a narrow screen", async () => {
    const page = await openEditor({ layout: false });
    try {
        const { editor, window } = page;
        Object.defineProperty(window, "innerWidth", { configurable: true, value: 400 });
        Object.defineProperty(window, "innerHeight", { configurable: true, value: 700 });
        const original = window.HTMLElement.prototype.getBoundingClientRect;
        window.HTMLElement.prototype.getBoundingClientRect = function() {
            if (this.id !== "doc-tooltip") return original.call(this);
            const style = this.style;
            const px = (value) => (value === "" ? null : parseFloat(value));
            const height = Math.min(px(style.maxHeight) || 200, 200);
            const left = px(style.left) !== null ? px(style.left) : 0;
            const right = px(style.right) !== null ? 400 - px(style.right) : left + 600;
            const top = px(style.top) !== null ? px(style.top) : 700 - (px(style.bottom) || 0) - height;
            return { left, right, top, bottom: top + height, width: right - left, height };
        };
        page.api.setText("cons");
        editor.navigateFileEnd();
        editor.focus();
        editor.completers = [{
            getCompletions(e, s, p, prefix, callback) {
                callback(null, [{ caption: "console", value: "console", score: 1, docText: "declare var console: Console;\n".repeat(20) }]);
            },
        }];
        const completer = editor.completer;
        completer.showPopup(editor);
        await sleep(100);
        assert.ok(completer.popup && completer.popup.isOpen, "popup open");
        const popupRect = { left: 4, right: 396, top: 120, bottom: 320, width: 392, height: 200 };
        completer.popup.container.getBoundingClientRect = () => popupRect;
        const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        const show = (isTopdown) => {
            completer.popup.isTopdown = isTopdown;
            completer.showDocTooltip({ docText: "declare var console: Console;\n".repeat(20) });
            const node = completer.tooltipNode;
            return { node, rect: node.getBoundingClientRect(), display: node.style.display };
        };
        const below = show(true);
        assert.equal(below.display, "block");
        assert.equal(below.node.style.whiteSpace, "pre-wrap", "qualified signatures wrap on narrow screens");
        assert.equal(below.node.style.overflowWrap, "anywhere", "long namespace tokens can wrap");
        assert.ok(!overlaps(below.rect, popupRect), `the tooltip covers the popup ${JSON.stringify(below.rect)}`);
        assert.ok(below.rect.top >= popupRect.bottom, "a popup below the cursor gets its documentation below it");
        const above = show(false);
        assert.ok(!overlaps(above.rect, popupRect), `the tooltip covers the popup ${JSON.stringify(above.rect)}`);
        assert.ok(above.rect.bottom <= popupRect.top, "a popup above the cursor gets its documentation above it");
        popupRect.top = 20;
        popupRect.bottom = 680;
        assert.equal(show(true).display, "none", "without room the documentation is not shown over the popup");
        completer.detach();
        window.HTMLElement.prototype.getBoundingClientRect = original;
    } finally {
        page.close();
    }
});

// Manual test C11: no floating box covers the cursor row. jsdom has no layout, so the boxes get sizes from their styles
// (natural height, max-height) and the popup a fixed rectangle; rows are 20 px high from the top of the viewport.
function mockFloatingBoxRects(window, heights) {
    const original = window.HTMLElement.prototype.getBoundingClientRect;
    window.HTMLElement.prototype.getBoundingClientRect = function() {
        const key = this.id === "doc-tooltip" ? "doc" : [...this.classList].find((name) => heights[name]);
        const natural = this.id === "doc-tooltip" ? heights.doc : heights[key];
        if (!natural) return original.call(this);
        if (this.style.display === "none") return { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 };
        const px = (value) => (value === "" || value === undefined ? null : parseFloat(value));
        const height = Math.min(px(this.style.maxHeight) || natural, natural);
        const left = px(this.style.left) !== null ? px(this.style.left) : 0;
        const right = px(this.style.right) !== null ? 400 - px(this.style.right) : left + 300;
        const top = px(this.style.top) !== null ? px(this.style.top) : 700 - (px(this.style.bottom) || 0) - height;
        return { left, right, top, bottom: top + height, width: right - left, height };
    };
    return () => {
        window.HTMLElement.prototype.getBoundingClientRect = original;
    };
}

const coversRow = (rect, row) => rect.height > 0 && rect.top < (row + 1) * 20 && rect.bottom > row * 20;
const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

test("completion documentation is repositioned after the popup finishes its first layout", async () => {
    const page = await openEditor({ layout: false });
    try {
        const { editor, window } = page;
        Object.defineProperty(window, "innerWidth", { configurable: true, value: 400 });
        Object.defineProperty(window, "innerHeight", { configurable: true, value: 700 });
        const restore = mockFloatingBoxRects(window, { doc: 25 });
        page.api.setText("cons");
        editor.navigateFileEnd();
        editor.focus();
        editor.completers = [{ getCompletions(e, s, p, prefix, callback) {
            callback(null, [{ caption: "console", value: "console", docText: "declare var console: Console;" }]);
        } }];
        const completer = editor.completer;
        completer.showPopup(editor);
        await sleep(100);
        // A real WebView initially reports only the popup's border. Ace sets its row height in a later frame.
        const popupRect = { left: 4, right: 396, top: 120, bottom: 122, width: 392, height: 2 };
        completer.popup.container.getBoundingClientRect = () => popupRect;
        completer.popup.isTopdown = true;
        completer.showDocTooltip({ docText: "declare var console: Console;" });
        Object.assign(popupRect, { bottom: 320, height: 200 });
        await sleep(100);
        const node = completer.tooltipNode;
        assert.ok(!overlaps(node.getBoundingClientRect(), popupRect), "documentation follows the final popup rectangle");
        assert.ok(node.getBoundingClientRect().top >= popupRect.bottom, "documentation moves beyond the final list height");
        completer.showDocTooltip({ docText: "detaching must cancel the pending placement" });
        completer.detach();
        await sleep(100);
        assert.equal(window.document.querySelector("#doc-tooltip"), null, "a deferred fit must not reopen a closed tooltip");
        restore();
    } finally {
        page.close();
    }
});

test("the completion documentation never covers the cursor row", async () => {
    const page = await openEditor();
    try {
        const { editor, window } = page;
        Object.defineProperty(window, "innerWidth", { configurable: true, value: 400 });
        Object.defineProperty(window, "innerHeight", { configurable: true, value: 700 });
        const restore = mockFloatingBoxRects(window, { doc: 200 });
        page.api.setText(Array.from({ length: 30 }, (_, row) => `line${row} cons`).join("\n"));
        editor.focus();
        editor.completers = [{
            getCompletions(e, s, p, prefix, callback) {
                callback(null, [{ caption: "console", value: "console", score: 1, docText: "declare var console: Console;\n".repeat(20) }]);
            },
        }];
        const completer = editor.completer;
        const popupRect = { left: 4, right: 396, top: 0, bottom: 0, width: 392, height: 0 };
        const show = (row, isTopdown, top, bottom) => {
            editor.moveCursorTo(row, 11);
            completer.showPopup(editor);
            completer.popup.container.getBoundingClientRect = () => popupRect;
            Object.assign(popupRect, { top, bottom, height: bottom - top });
            completer.popup.isTopdown = isTopdown;
            completer.showDocTooltip({ docText: "declare var console: Console;\n".repeat(20) });
            const node = completer.tooltipNode;
            return { rect: node.getBoundingClientRect(), display: node.style.display };
        };
        // The popup opens right below the cursor row and fills the screen below it (C11, first case).
        const below = show(5, true, 120, 690);
        assert.equal(below.display, "block");
        assert.ok(!coversRow(below.rect, 5), `the documentation covers the cursor row ${JSON.stringify(below.rect)}`);
        assert.ok(!overlaps(below.rect, popupRect), "and stays off the popup");
        assert.ok(below.rect.bottom <= 100, "it moves above the cursor row");
        // The popup opens right above the cursor row and reaches the top of the screen (C11, second case).
        const above = show(5, false, 10, 100);
        assert.equal(above.display, "block");
        assert.ok(!coversRow(above.rect, 5), `the documentation covers the cursor row ${JSON.stringify(above.rect)}`);
        assert.ok(!overlaps(above.rect, popupRect), "and stays off the popup");
        assert.ok(above.rect.top >= 120, "it moves below the cursor row");
        // No room on either side of the row: hidden rather than over the line.
        assert.equal(show(0, true, 20, 690).display, "none");
        // Signature help above the row: the documentation goes above it, not over it.
        const signature = window.document.createElement("div");
        signature.className = "autojs6_signature_tooltip";
        const signatureRect = { left: 8, right: 300, top: 130, bottom: 156, width: 292, height: 26 };
        signature.getBoundingClientRect = () => signatureRect;
        window.document.body.appendChild(signature);
        const stacked = show(8, true, 180, 690);
        assert.equal(stacked.display, "block");
        assert.ok(!coversRow(stacked.rect, 8), `the documentation covers the cursor row ${JSON.stringify(stacked.rect)}`);
        assert.ok(!overlaps(stacked.rect, signatureRect), `the documentation covers the signature help ${JSON.stringify(stacked.rect)}`);
        signature.remove();
        completer.detach();
        restore();
    } finally {
        page.close();
    }
});

test("hover documentation and signature help keep clear of the cursor row", async () => {
    const hover = { caption: "foo", docText: "function foo(a: number): void\n\nDoes foo." };
    const help = { caption: "foo", signature: "foo(a: number): void", parameters: ["a: number"] };
    const page = await openEditor({
        wrapLspClient: (client) => {
            client.getHover = () => hover;
            client.getHoverAsync = (pos, callback) => {
                callback(null, hover);
                return null;
            };
            client.getSignatureHelp = () => help;
            client.getSignatureHelpAsync = (pos, callback) => {
                callback(null, help);
                return null;
            };
            return client;
        },
    });
    try {
        const { editor, window, api } = page;
        Object.defineProperty(window, "innerWidth", { configurable: true, value: 400 });
        Object.defineProperty(window, "innerHeight", { configurable: true, value: 700 });
        const restore = mockFloatingBoxRects(window, { autojs6_hover_tooltip: 120, autojs6_signature_tooltip: 60 });
        api.setText(Array.from({ length: 30 }, (_, row) => `foo(${row});`).join("\n"));
        await sleep(100);
        const box = (name) => window.document.querySelector("." + name);
        // The hover box opens 18 px below the top of the row, inside a 20 px row.
        editor.moveCursorTo(5, 1);
        assert.notEqual(api.triggerSymbolDocumentation("test"), "none");
        const hoverRect = box("autojs6_hover_tooltip").getBoundingClientRect();
        assert.ok(hoverRect.height > 0, "hover documentation shown");
        assert.ok(!coversRow(hoverRect, 5), `the hover documentation covers the cursor row ${JSON.stringify(hoverRect)}`);
        // A popup right below a row near the top leaves the signature help no room off the row and the popup.
        editor.moveCursorTo(1, 4);
        editor.completer = editor.completer || new (window.ace.require("ace/autocomplete").Autocomplete)();
        const popupRect = { left: 4, right: 396, top: 40, bottom: 690, width: 392, height: 650 };
        const popupContainer = window.document.createElement("div");
        popupContainer.getBoundingClientRect = () => popupRect;
        editor.completer.popup = { isOpen: true, isTopdown: true, container: popupContainer };
        api.triggerSignatureHelp("test");
        const signatureRect = box("autojs6_signature_tooltip").getBoundingClientRect();
        assert.ok(!coversRow(signatureRect, 1), `the signature help covers the cursor row ${JSON.stringify(signatureRect)}`);
        editor.completer.popup = null;
        api.triggerSignatureHelp("test");
        const freeRect = box("autojs6_signature_tooltip").getBoundingClientRect();
        assert.ok(freeRect.height > 0, "with room the signature help is shown");
        assert.ok(!coversRow(freeRect, 1), `the signature help covers the cursor row ${JSON.stringify(freeRect)}`);
        restore();
    } finally {
        page.close();
    }
});

// Manual test V5 (a): Gboard commits more than the dot ("g2" -> "g2.", "greeter " -> "greeter."), through
// insertstring or through a composition, which Ace applies outside commands.exec.
test("a dot committed together with other text opens the member completion", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        const requests = [];
        page.api.setText("g2\ngreeter ");
        editor.focus();
        editor.completers = [{
            getCompletions(e, s, pos, prefix, callback) {
                requests.push(plain(pos));
                callback(null, [{ caption: "greet", value: "greet", score: 1 }]);
            },
        }];
        editor.moveCursorTo(0, 2);
        editor.execCommand("insertstring", "g2.");
        await sleep(150);
        assert.ok(requests.some((pos) => pos.row === 0), `insertstring "g2." did not request completions ${JSON.stringify(requests)}`);
        editor.completer.detach();
        requests.length = 0;
        // Gboard replaces the word and the space it added with the word and the dot.
        editor.moveCursorTo(1, 8);
        editor.onTextInput("greeter.", { extendLeft: 8, extendRight: 0, restoreStart: 0, restoreEnd: 0 });
        assert.equal(editor.session.getLine(1), "greeter.");
        await sleep(150);
        assert.ok(requests.some((pos) => pos.row === 1), `the composition "." did not request completions ${JSON.stringify(requests)}`);
        editor.completer.detach();
    } finally {
        page.close();
    }
});

// Manual test V5 (d): the completion popup is an Ace editor; Ace's own touch handler moved its selection along with a
// dragging finger.
test("the completion popup has no touch handler of Ace's own", async () => {
    const page = await openEditor();
    try {
        const { editor } = page;
        page.api.setText("cons");
        editor.navigateFileEnd();
        editor.focus();
        editor.completers = [{
            getCompletions(e, s, p, prefix, callback) {
                callback(null, ["console", "const", "constructor"].map((value, index) => ({ caption: value, value, score: 3 - index })));
            },
        }];
        editor.completer.showPopup(editor);
        await sleep(100);
        const popup = editor.completer.popup;
        assert.ok(popup && popup.isOpen, "popup open");
        const remaining = (popup.$toDestroy || [])
            .filter((listener) => listener.elem === popup.container)
            .map((listener) => listener.type)
            .filter((type) => ["touchstart", "touchmove", "touchend", "contextmenu"].includes(type));
        assert.equal(remaining.length, 0, `Ace's touch listeners remain on the popup: ${remaining.join(", ")}`);
        editor.completer.detach();
    } finally {
        page.close();
    }
});

// Manual test V1: the SVG gutter icons follow the font size. The size rules must match the elements Ace renders: the
// icon is the .ace_icon_svg inside .ace_gutter_annotation (a first version styled the wrapper and changed nothing).
test("the SVG gutter icon size rules match Ace's icon elements", async () => {
    const page = await openEditor({ host: { isSvgGutterIconsEnabled: true } });
    try {
        const { editor, window } = page;
        page.api.setText("const a = (;\nconst b = 2;");
        editor.session.setAnnotations([{ row: 0, column: 0, type: "error", text: "')' expected." }]);
        render(page);
        const icon = window.document.querySelector(".ace_gutter-cell_svg-icons .ace_gutter_annotation .ace_icon_svg");
        assert.ok(icon, "Ace rendered an SVG annotation icon");
        const rules = [];
        // jsdom gives the sheets no href; Ace's own rules use none of the values checked below.
        for (const sheet of window.document.styleSheets) {
            for (const rule of sheet.cssRules) {
                if (rule.style) rules.push(rule);
            }
        }
        assert.ok(rules.length > 0, "the style sheets are loaded");
        const matching = (element, property, value) => rules.filter((rule) =>
            rule.style.getPropertyValue(property) === value && element.matches(rule.selectorText));
        assert.equal(matching(icon, "width", "1em").length, 1, "an autojs6.css rule sizes the icon element");
        assert.equal(matching(icon, "-webkit-mask-size", "1em").length, 1, "and its mask");
        assert.equal(matching(icon.parentNode, "margin-left", "calc(-1em - 2px)").length, 1, "and offsets the annotation");
        assert.equal(matching(icon.closest(".ace_gutter-cell_svg-icons"), "padding-left", "calc(1em + 3px)").length, 1,
            "and widens the cell padding with the font");
    } finally {
        page.close();
    }
});

// ---------------------------------------------------------------------------------------------------------------
// Format code (AutoJs6 feedback-680 P36, autojs6/autojs6_beautify.js)

// The syntax samples of AutoJs6 feedback-680 P33 (s*.js, copied from the host's tools/feedback-680/p33-samples) and
// the P36 samples; the device test AceBeautifyDeviceTest formats the same files in a real WebView.
const BEAUTIFY_SAMPLES = path.join(REPOSITORY_ROOT, "app", "src", "androidTest", "assets", "beautify-samples");

function beautifySample(name) {
    return fs.readFileSync(path.join(BEAUTIFY_SAMPLES, name), "utf8");
}

// Whether node (V8, as the WebView of a current Android) parses the code as a script or an async function body.
function parsesInNode(code) {
    const source = code.startsWith("#!") ? "//" + code.slice(2) : code;
    for (const wrap of [(text) => `(function(){\n${text}\n})`, (text) => `(async function(){\n${text}\n})`]) {
        try {
            new vm.Script(wrap(source));
            return true;
        } catch (error) {
            // Try the next form.
        }
    }
    return false;
}

async function waitForMode(page, modeId) {
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (page.editor.session.getMode().$id !== modeId) {
        if (Date.now() > deadline) throw new Error(`the ${modeId} mode was not loaded (${page.editor.session.getMode().$id})`);
        await sleep(20);
    }
}

async function openBeautifyEditor(documentPath = "/sdcard/Scripts/format.js", modeId = "ace/mode/javascript") {
    const page = await openEditor({ layout: false });
    page.api.setDocumentPath(documentPath);
    page.api.setText("");
    await waitForMode(page, modeId);
    return page;
}

// The template literals of the code as Ace's JavaScript tokenizer sees them, nested ones inside the outer one.
function templateLiterals(page, code) {
    const EditSession = page.window.ace.require("ace/edit_session").EditSession;
    const session = new EditSession(code, page.editor.session.getMode());
    session.setUseWorker(false);
    const literals = [];
    let depth = 0;
    let current = "";
    for (let row = 0; row < session.getLength(); row++) {
        for (const token of session.getTokens(row)) {
            if (token.type === "string.quasi.start" && depth++ === 0) current = "";
            if (depth > 0) current += token.value;
            if (token.type === "string.quasi.end" && --depth === 0) literals.push(current);
        }
        if (depth > 0) current += "\n";
    }
    return literals;
}

// Formats the editor's text and returns what the bridge reported.
function runBeautify(page) {
    page.clearCalls();
    const returned = page.api.beautify();
    const errors = page.calls.filter((call) => call.name === "notifyError").map((call) => call.args[0]);
    const reports = page.events("beautifyReport");
    return { returned, errors, report: reports[reports.length - 1] || null, reports };
}

// The failure that the token check of autojs6_beautify.js finds between the two texts, or {}.
function tokenCheckOf(page, original, formatted) {
    return plain(page.window.AutoJsAceBeautify.checkTokens(original, formatted) || {});
}

function undoDepthOf(page) {
    return (page.editor.session.getUndoManager().$undoStack || []).length;
}

test("beautify keeps logical assignment and the newer operators whole", async () => {
    const page = await openBeautifyEditor();
    try {
        const original = beautifySample("p36-01-operators.js");
        page.api.setText(original);
        const result = runBeautify(page);
        assert.deepEqual(result.errors, []);
        const formatted = page.api.getText();
        assert.notEqual(formatted, original, "the sample is formatted");
        for (const operator of ["??=", "||=", "&&=", "**=", ">>>=", "|=", "&=", "^=", "<<=", ">>=", "%=", "?.", "??", "=>", "...",
            "1_000_000", "9_007_199_254_740_993n", "0xff_ffn", "#count in object", "static #instances", "this.#step()"]) {
            assert.equal(formatted.split(operator).length, original.split(operator).length, operator);
        }
        // Ace 1.44.0 tokenizes "??=" as "??" + "=" and " |=" as " |" + "=": ext/beautify alone writes "?? =" and "| =".
        assert.equal(result.report.joinedOperators, 2);
        assert.equal(result.report.tokenCheck, "passed");
        assert.equal(result.report.syntaxCheck, "passed");
        assert.ok(parsesInNode(formatted));
        assert.equal(tokenCheckOf(page, "a ??= b", "a ?? = b").reason,
            "the result would change the code at line 1 (the operator \"??=\" split)");
        assert.deepEqual(tokenCheckOf(page, "n |= 1", "n |= 1"), {});
    } finally {
        page.close();
    }
});

test("beautify keeps multi-line template literals exactly as written", async () => {
    const page = await openBeautifyEditor();
    try {
        const original = beautifySample("p36-02-templates.js");
        const templates = templateLiterals(page, original);
        assert.equal(templates.length, 6);
        assert.ok(templates.some((literal) => literal.includes("\n          <p>  indented   text  </p>\n")));
        page.api.setText(original);
        const result = runBeautify(page);
        assert.deepEqual(result.errors, []);
        const formatted = page.api.getText();
        assert.notEqual(formatted, original);
        assert.deepEqual(templateLiterals(page, formatted), templates);
        assert.ok(formatted.includes("    const message = `line one\n    line two with ${ 1 + 2 } spaces inside the braces\n"),
            "the statement is indented, the template's own lines are not");
        assert.equal(result.report.templates, 6);
        assert.ok(parsesInNode(formatted));
        // ext/beautify alone re-indents and trims the template's lines.
        const EditSession = page.window.ace.require("ace/edit_session").EditSession;
        const upstream = new EditSession(original, page.editor.session.getMode());
        upstream.setUseWorker(false);
        page.window.ace.require("ace/ext/beautify").beautify(upstream);
        assert.notDeepEqual(templateLiterals(page, upstream.getValue()), templates, "the sample shows the upstream problem");
    } finally {
        page.close();
    }
});

test("beautify formats every syntax sample without breaking it", async () => {
    const page = await openBeautifyEditor();
    try {
        const samples = fs.readdirSync(BEAUTIFY_SAMPLES).filter((name) => /^(s\d|p36-0[12])/.test(name)).sort();
        assert.equal(samples.length, 21, samples.join(", "));
        const outcomes = {};
        for (const name of samples) {
            const original = beautifySample(name);
            page.api.setText(original);
            const templates = templateLiterals(page, original);
            const result = runBeautify(page);
            const formatted = page.api.getText();
            assert.deepEqual(result.errors, [], name);
            assert.ok(["applied", "unchanged"].includes(result.report.outcome), `${name}: ${result.report.outcome}`);
            assert.equal(result.report.tokenCheck, "passed", name);
            assert.deepEqual(templateLiterals(page, formatted), templates, `${name}: template literals`);
            if (parsesInNode(original)) assert.ok(parsesInNode(formatted), `${name} still parses`);
            outcomes[name] = result.report.syntaxCheck;
        }
        // E4X, a syntax error, an unclosed comment or template, and module syntax do not parse with Function: the
        // check is skipped and the report says so. The ui layout's XML is set aside and the rest is checked.
        assert.deepEqual(Object.keys(outcomes).filter((name) => outcomes[name] === "skipped"),
            ["s09-e4x.js", "s14-syntax-error.js", "s15-unclosed-comment.js", "s16-unclosed-template.js", "s17-modules-hashbang.js"]);
        assert.equal(outcomes["s10-ui-layout.js"], "passed");
    } finally {
        page.close();
    }
});

test("beautify refuses a result that does not parse and keeps the text, the cursor and the history", async () => {
    const page = await openBeautifyEditor();
    try {
        const original = beautifySample("p36-03-refused-block-after-call.js");
        page.api.setText(original);
        page.editor.moveCursorTo(5, 3);
        const undoDepth = undoDepthOf(page);
        const result = runBeautify(page);
        assert.equal(result.returned, false);
        assert.equal(page.api.getText(), original);
        assert.deepEqual(plain(page.editor.getCursorPosition()), { row: 5, column: 3 });
        assert.equal(undoDepthOf(page), undoDepth);
        assert.equal(result.errors.length, 1);
        assert.match(result.errors[0],
            /^Beautify failed: \[output-invalid:7] the result would have a syntax error at line 7 \(SyntaxError: .+\)$/);
        assert.equal(result.report.outcome, "refused:output-invalid");
        assert.equal(result.report.syntaxCheck, "failed");
        assert.ok(!page.names().includes("notifyTextChanged"));
    } finally {
        page.close();
    }
});

test("beautify refuses a result that changes the code", async () => {
    const page = await openBeautifyEditor();
    const extension = page.window.ace.require("ace/ext/beautify");
    const upstream = extension.beautify;
    try {
        const cases = [
            ["let x;\nx ??= 5;\nlog(x);", (text) => text.replace("??=", "?? ="), "[code-changed:2]", "(the operator \"??=\" split)"],
            ["let total = 1_000;\n", (text) => text.replace("1_000", "1 _000"), "[code-changed:1]", "(a word split)"],
            ["let c = a - -b;\n", (text) => text.replace("a - -b", "a--b"), "[code-changed:1]", "(two operators joined into \"--\")"],
            ["let a = 1;\nlet bb = 2;\n", (text) => text.replace("bb", "b"), "[code-changed:2]", "at line 2"],
            ["let a = 1;\nlet b = 'p q';\nlet c = 3;\n", (text) => text.replace("'p q'", "'p\nq'"), "[output-invalid:2]", "(SyntaxError"],
        ];
        for (const [text, mutate, code, reason] of cases) {
            extension.beautify = (session) => {
                const lines = [];
                for (let row = 0; row < session.getLength(); row++) lines.push(session.getLine(row));
                session.doc.setValue(mutate(lines.join("\n")));
            };
            page.api.setText(text);
            page.editor.moveCursorTo(0, 3);
            const undoDepth = undoDepthOf(page);
            const result = runBeautify(page);
            assert.equal(page.api.getText(), text, code);
            assert.deepEqual(plain(page.editor.getCursorPosition()), { row: 0, column: 3 });
            assert.equal(undoDepthOf(page), undoDepth);
            assert.equal(result.errors.length, 1, code);
            assert.ok(result.errors[0].startsWith(`Beautify failed: ${code} `), result.errors[0]);
            assert.ok(result.errors[0].includes(reason), result.errors[0]);
        }
    } finally {
        extension.beautify = upstream;
        page.close();
    }
});

test("beautify formats only JavaScript, TypeScript, JSON, HTML, XML (SVG too) and CSS documents", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [documentPath, modeId, text, label] of [
            ["/sdcard/Scripts/a.py", "ace/mode/python", "def f(x):\n    if x:\n        return x\n", ".py"],
            ["/sdcard/Scripts/a.lua", "ace/mode/lua", "if x then\n  y()\nend\n", ".lua"],
            ["/sdcard/Scripts/notes.txt", "ace/mode/text", "  a\n    b\n", ".txt"],
            ["/sdcard/Scripts/README.md", "ace/mode/text", "# a\n    b\n", ".md"],
        ]) {
            page.api.setDocumentPath(documentPath);
            page.api.setText(text);
            await waitForMode(page, modeId);
            const undoDepth = undoDepthOf(page);
            const result = runBeautify(page);
            assert.equal(page.api.getText(), text, label);
            assert.equal(undoDepthOf(page), undoDepth, label);
            assert.deepEqual(result.errors,
                [`Beautify failed: [unsupported-language:${label}] formatting is not available for ${label} files`]);
            assert.equal(result.report.outcome, "refused:unsupported-language");
        }
        for (const [documentPath, modeId, text, expected] of [
            ["/sdcard/Scripts/a.json", "ace/mode/json", "{\"a\":1,\"b\":[1,2,{\"c\":\"x  y\"}]}", "\n            \"c\":\"x  y\"\n"],
            ["/sdcard/Scripts/a.ts", "ace/mode/typescript", "let a:number=1;a??=2;\nconst s=`q\n   r`;", "let a: number = 1; a??=2;"],
        ]) {
            page.api.setDocumentPath(documentPath);
            page.api.setText(text);
            await waitForMode(page, modeId);
            const result = runBeautify(page);
            assert.deepEqual(result.errors, [], documentPath);
            assert.ok(page.api.getText().includes(expected), page.api.getText());
            if (modeId === "ace/mode/typescript") {
                assert.ok(page.api.getText().includes("`q\n   r`"));
                // The TypeScript worker (and its parser) is not part of the page until a TypeScript service loads it.
                assert.equal(result.report.syntaxCheck, "skipped");
                assert.equal(result.report.syntaxSkipReason, "TypeScript's parser is not loaded");
            } else {
                assert.equal(result.report.syntaxCheck, "passed");
                assert.equal(result.report.syntaxParser, "JSON.parse");
            }
        }
    } finally {
        page.close();
    }
});

test("beautify in the long line safety mode loads the JavaScript mode first", async () => {
    const page = await openEditor({ layout: false });
    try {
        const longLine = "var a = [" + new Array(3000).fill("1").join(",") + "];";
        page.api.setDocumentPath("/sdcard/Scripts/long.js");
        page.api.setText("x??=1;\n" + longLine + "\nlet t=`a\n  b`;", false, true);
        await sleep(30);
        assert.equal(page.editor.session.getMode().$id, "ace/mode/text");
        page.clearCalls();
        page.api.beautify();
        const deadline = Date.now() + READY_TIMEOUT_MS;
        while (!page.events("beautifyReport").length && Date.now() < deadline) await sleep(20);
        const text = page.api.getText();
        // ext/beautify puts spaces around "=", "+=" and the like, not around three-character operators such as "??=".
        assert.ok(text.startsWith("x??=1;\nvar a = [1, 1, 1"), text.slice(0, 30));
        assert.ok(text.endsWith("let t = `a\n  b`;"), text.slice(-20));
        assert.equal(page.editor.session.getMode().$id, "ace/mode/text", "the safety mode stays");
        assert.deepEqual(page.calls.filter((call) => call.name === "notifyError"), []);
    } finally {
        page.close();
    }
});

test("beautify is undone in one step", async () => {
    const page = await openBeautifyEditor();
    try {
        const original = "if(a){b();}\nlet t=`x\n  y`;";
        page.api.setText(original);
        const result = runBeautify(page);
        assert.equal(result.returned, true);
        assert.equal(page.api.getText(), "if (a) {\n    b();\n}\nlet t = `x\n  y`;");
        assert.ok(page.names().includes("notifyTextChanged"));
        page.api.undo();
        await sleep(50);
        assert.equal(page.api.getText(), original);
    } finally {
        page.close();
    }
});

// ---------------------------------------------------------------------------------------------------------------
// Format code: HTML, XML and CSS (AutoJs6 feedback-680 P38)
//
// The p38-* samples are formatted by ext/beautify alone and by the plugin. Both results are judged on five points and
// written to build/reports/beautify-p38/report.md (the evidence of P38.1):
//   a. the same non-whitespace characters in the same order;
//   b. what must stay as written does (keptParts: attribute values, comments, <pre> / <textarea> and non-JavaScript
//      scripts, the template literals of scripts, XML text, CDATA and processing instructions, CSS comments, strings
//      and url());
//   c. readable: more than one line and some lines indented;
//   d. formatting the result again changes nothing;
//   e. the result still parses (XML with DOMParser, the scripts of HTML as JavaScript, CSS with the same rules).

// The p39-* samples (AutoJs6 feedback-680 P39: HTML that leaves out optional end tags, SVG) go the same way into
// build/reports/beautify-p39/report.md.
const MARKUP_KINDS = { ".html": "html", ".xml": "xml", ".svg": "xml", ".css": "css" };
const MARKUP_MODES = { html: "ace/mode/html", xml: "ace/mode/xml", css: "ace/mode/css" };
const MARKUP_REPORTS = {
    "p38-": path.join(REPOSITORY_ROOT, "build", "reports", "beautify-p38", "report.md"),
    "p39-": path.join(REPOSITORY_ROOT, "build", "reports", "beautify-p39", "report.md"),
};

function markupSamples(refused, prefix = "p38-") {
    return fs.readdirSync(BEAUTIFY_SAMPLES)
        .filter((name) => name.startsWith(prefix) && name.includes("-refused-") === refused)
        .sort();
}

function markupKind(name) {
    return MARKUP_KINDS[path.extname(name).toLowerCase()];
}

function isJavaScriptScript(element) {
    const type = element.getAttribute("type");
    return type === null || /^\s*(?:(?:text|application)\/(?:x-)?(?:java|ecma)script|module)?\s*$/i.test(type);
}

// The template literals of a piece of JavaScript as Ace's JavaScript tokenizer sees them.
function templateLiteralsOf(page, code) {
    const EditSession = page.window.ace.require("ace/edit_session").EditSession;
    const Mode = page.window.ace.require("ace/mode/javascript").Mode;
    const session = new EditSession(code, new Mode());
    session.setUseWorker(false);
    const literals = [];
    let depth = 0;
    let current = "";
    for (let row = 0; row < session.getLength(); row++) {
        for (const token of session.getTokens(row)) {
            if (token.type === "string.quasi.start" && depth++ === 0) current = "";
            if (depth > 0) current += token.value;
            if (token.type === "string.quasi.end" && --depth === 0) literals.push(current);
        }
        if (depth > 0) current += "\n";
    }
    return literals;
}

// The parts of a document whose whitespace means something, in document order.
function keptParts(page, text, kind) {
    if (kind === "css") {
        const comments = text.match(/\/\*[\s\S]*?\*\//g) || [];
        const rest = text.replace(/\/\*[\s\S]*?\*\//g, " ");
        const strings = rest.match(/"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/g) || [];
        const urls = rest.match(/url\([^)]*\)/gi) || [];
        return [...comments.map((c) => "comment " + c), ...strings.map((s) => "string " + s), ...urls.map((u) => "url " + u)];
    }
    const doc = new page.window.DOMParser().parseFromString(text, kind === "html" ? "text/html" : "application/xml");
    const parts = [];
    const walk = (node) => {
        for (const child of node.childNodes) {
            if (child.nodeType === 1) {
                for (const attribute of child.attributes) parts.push(`attribute ${attribute.name}=${attribute.value}`);
                const name = child.nodeName.toLowerCase();
                if (kind === "html" && (name === "pre" || name === "textarea")) {
                    parts.push(`${name} ${child.textContent}`);
                } else if (kind === "html" && name === "script") {
                    if (isJavaScriptScript(child)) {
                        for (const literal of templateLiteralsOf(page, child.textContent)) parts.push("template " + literal);
                    } else {
                        parts.push("script " + child.textContent);
                    }
                } else if (!(kind === "html" && name === "style")) {
                    walk(child);
                }
            } else if (child.nodeType === 3) {
                if (kind === "xml" && /\S/.test(child.data)) parts.push("text " + child.data);
            } else if (child.nodeType === 4) {
                parts.push("cdata " + child.data);
            } else if (child.nodeType === 7) {
                parts.push(`pi ${child.target} ${child.data}`);
            } else if (child.nodeType === 8) {
                parts.push("comment " + child.data);
            }
        }
    };
    walk(doc);
    return parts;
}

function cssRuleCount(page, text) {
    const doc = page.window.document;
    const style = doc.createElement("style");
    style.setAttribute("media", "not all");
    style.textContent = text;
    doc.head.appendChild(style);
    try {
        return style.sheet.cssRules.length;
    } finally {
        style.remove();
    }
}

function parsesAs(page, text, kind, original) {
    if (kind === "xml") {
        const doc = new page.window.DOMParser().parseFromString(text, "application/xml");
        return doc.getElementsByTagName("parsererror").length === 0;
    }
    if (kind === "css") return cssRuleCount(page, text) === cssRuleCount(page, original);
    const scripts = [...new page.window.DOMParser().parseFromString(text, "text/html").querySelectorAll("script")]
        .filter(isJavaScriptScript);
    return scripts.every((script) => parsesInNode(script.textContent));
}

function isReadable(text) {
    const lines = text.split("\n");
    return lines.length > 1 && lines.some((line) => /^\s+\S/.test(line));
}

function nonWhitespace(text) {
    return text.replace(/\s+/g, "");
}

// ext/beautify alone on a session of the language's mode (what 2.50.0 would have done with that mode).
function upstreamBeautify(page, text, kind) {
    const EditSession = page.window.ace.require("ace/edit_session").EditSession;
    const Mode = page.window.ace.require(MARKUP_MODES[kind]).Mode;
    const session = new EditSession(text, new Mode());
    session.setUseWorker(false);
    page.window.ace.require("ace/ext/beautify").beautify(session);
    return session.getValue();
}

function judge(page, original, formatted, again, kind) {
    return {
        a: nonWhitespace(formatted) === nonWhitespace(original),
        b: JSON.stringify(keptParts(page, formatted, kind)) === JSON.stringify(keptParts(page, original, kind)),
        c: isReadable(formatted),
        d: again === formatted,
        e: parsesAs(page, formatted, kind, original),
    };
}

// Formats the editor's text and waits for the report: a mode that is not loaded yet loads first.
async function runBeautifyAndWait(page) {
    page.clearCalls();
    page.api.beautify();
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (!page.events("beautifyReport").length && !page.calls.some((call) => call.name === "notifyError")) {
        if (Date.now() > deadline) throw new Error("no beautify report");
        await sleep(20);
    }
    const errors = page.calls.filter((call) => call.name === "notifyError").map((call) => call.args[0]);
    const reports = page.events("beautifyReport");
    return { errors, report: reports[reports.length - 1] || null };
}

async function formatDocument(page, documentPath, text) {
    page.api.setDocumentPath(documentPath);
    page.api.setText(text);
    await sleep(20);
    const result = await runBeautifyAndWait(page);
    return { ...result, text: page.api.getText(), mode: page.editor.session.getMode().$id };
}

function fence(text) {
    return "```\n" + text.replace(/```/g, "` ` `") + "\n```";
}

for (const [prefix, title, kinds, least] of [
    ["p38-", "HTML, XML and CSS samples (feedback-680 P38)", ["css", "html", "xml"], 6],
    ["p39-", "HTML without optional end tags and SVG samples (feedback-680 P39)", ["html", "xml"], 3],
]) test(`beautify formats the ${prefix}* samples and keeps what must stay as written`, async () => {
    const page = await openEditor({ layout: false });
    const rows = [];
    const outputs = [];
    try {
        const names = markupSamples(false, prefix);
        assert.deepEqual(names.map(markupKind).filter((kind, index, all) => all.indexOf(kind) === index).sort(), kinds);
        for (const kind of kinds) {
            assert.ok(names.filter((name) => markupKind(name) === kind).length >= least, kind);
        }
        for (const name of names) {
            const kind = markupKind(name);
            const original = beautifySample(name);
            const documentPath = `/sdcard/Scripts/${name}`;
            const result = await formatDocument(page, documentPath, original);
            assert.deepEqual(result.errors, [], name);
            assert.ok(["applied", "unchanged"].includes(result.report.outcome), `${name}: ${result.report.outcome}`);
            assert.equal(result.report.mode, MARKUP_MODES[kind], name);
            assert.equal(result.report.tokenCheck, "passed", name);
            // jsdom has no constructable style sheets; CSS with @import is not put into a <style> element (it would load).
            const skippable = kind === "css" && /@import/i.test(original);
            assert.equal(result.report.syntaxCheck, skippable ? "skipped" : "passed", `${name}: ${result.report.syntaxSkipReason}`);
            // The editor shows the file in its mode (P39); formatting does not change it.
            assert.equal(result.mode, MARKUP_MODES[kind], name);
            const again = await formatDocument(page, documentPath, result.text);
            assert.equal(again.report.outcome, "unchanged", name);
            const plugin = judge(page, original, result.text, again.text, kind);
            assert.deepEqual(plugin, { a: true, b: true, c: true, d: true, e: true }, name);

            const upstream = upstreamBeautify(page, original, kind);
            const upstreamJudged = judge(page, original, upstream, upstreamBeautify(page, upstream, kind), kind);
            const marks = (judged) => ["a", "b", "c", "d", "e"].map((key) => (judged[key] ? "y" : "**n**")).join(" ");
            const inferred = prefix === "p38-" ? "" : ` ${result.report.impliedEnds} |`;
            rows.push(`| ${name} | ${marks(upstreamJudged)} | ${marks(plugin)} | ${result.report.kept} | ${result.report.syntaxCheck} |${inferred}`);
            outputs.push(`### ${name}\n\next/beautify alone:\n\n${fence(upstream)}\n\nPlugin:\n\n${fence(result.text)}`);
            if (["p38-h02-pre-textarea.html", "p38-x02-strings.xml", "p38-x03-cdata-comments.xml"].includes(name)) {
                // Why the kept parts are needed: ext/beautify alone re-indents them (T23).
                assert.equal(upstreamJudged.b, false, `${name}: ext/beautify alone keeps it now`);
            }
        }
        fs.mkdirSync(path.dirname(MARKUP_REPORTS[prefix]), { recursive: true });
        fs.writeFileSync(MARKUP_REPORTS[prefix], [
            `# Format code: ${title}`,
            "",
            "a: same non-whitespace characters, b: kept parts as written, c: readable, d: formatting again changes nothing, " +
                "e: still parses. y = yes, **n** = no.",
            "",
            "| Sample | ext/beautify alone (a b c d e) | Plugin (a b c d e) | Kept spans | Syntax check (plugin) |" +
                (prefix === "p38-" ? "" : " Inferred end tags |"),
            "| --- | --- | --- | --- | --- |" + (prefix === "p38-" ? "" : " --- |"),
            ...rows,
            "",
            ...outputs,
            "",
        ].join("\n"));
    } finally {
        page.close();
    }
});

test("beautify refuses HTML, XML and CSS results that would change the page, the text or the CSS", async () => {
    const page = await openEditor({ layout: false });
    try {
        const expected = {
            "p38-c90-refused-nesting.css":
                "Beautify failed: [code-changed:3] the result would change the code at line 3 (whitespace added in CSS)",
            "p38-h90-refused-inline-script.html":
                "Beautify failed: [code-changed:1] the result would change the code at line 1 (whitespace added in the page text)",
            "p38-x90-refused-unclosed.xml":
                "Beautify failed: [code-changed:4] the result would change the code at line 4 (whitespace changed in the text)",
        };
        assert.deepEqual(markupSamples(true), Object.keys(expected).sort());
        for (const name of markupSamples(true)) {
            const original = beautifySample(name);
            page.api.setDocumentPath(`/sdcard/Scripts/${name}`);
            page.api.setText(original);
            await sleep(20);
            page.editor.clearSelection();
            page.editor.moveCursorTo(0, 2);
            const undoDepth = undoDepthOf(page);
            const result = await runBeautifyAndWait(page);
            assert.deepEqual(result.errors, [expected[name]], name);
            assert.equal(result.report.outcome, "refused:code-changed", name);
            assert.equal(page.api.getText(), original, name);
            assert.equal(undoDepthOf(page), undoDepth, name);
            assert.deepEqual(plain(page.editor.getCursorPosition()), { row: 0, column: 2 }, name);
        }
    } finally {
        page.close();
    }
});

test("beautify keeps the depth after a self-closed void element and uses no HTML lists for XML", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [documentPath, text, expected] of [
            // ext/beautify alone puts the <span> one level too far left after "<br/>".
            ["/sdcard/Scripts/a.html", "<div>\n<br/>\n<img src=a />\n<span>x</span>\n</div>\n",
                "<div>\n    <br/>\n    <img src=a />\n    <span>x</span>\n</div>"],
            // <input/> is not void and <script> holds only elements here; ext/beautify alone breaks lines inside <script>.
            ["/sdcard/Scripts/ui.xml", "<vertical>\n<input id=\"a\"/>\n<script><step/></script>\n<text>t</text>\n</vertical>\n",
                "<vertical>\n    <input id=\"a\" />\n    <script>\n        <step />\n    </script>\n    <text>t</text>\n</vertical>"],
            ["/sdcard/Scripts/one.xml", "<a><b><c>x</c><c>y</c></b></a>", "<a>\n    <b>\n        <c>x</c><c>y</c>\n    </b>\n</a>"],
        ]) {
            const result = await formatDocument(page, documentPath, text);
            assert.deepEqual(result.errors, [], documentPath);
            assert.equal(result.text, expected, documentPath);
        }
    } finally {
        page.close();
    }
});

// ---------------------------------------------------------------------------------------------------------------
// Display modes and omitted end tags (AutoJs6 feedback-680 P39)

function moduleLoaded(page, id) {
    try {
        return !!page.window.ace.require(id);
    } catch (error) {
        return false;
    }
}

async function waitForModule(page, id) {
    const deadline = Date.now() + READY_TIMEOUT_MS;
    while (!moduleLoaded(page, id)) {
        if (Date.now() > deadline) throw new Error(`${id} was not loaded`);
        await sleep(20);
    }
}

// The AutoJs6 static completions the page offers at the end of the first line.
function staticCompletionsAt(page, row, column) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("no static completions")), READY_TIMEOUT_MS);
        page.window.AutoJsAceCompleter.getActiveCompleter().getCompletions(page.editor, page.editor.session,
            { row, column }, "", (error, items) => {
                clearTimeout(timer);
                resolve((items || []).map((item) => item.caption || item.value));
            });
    });
}

test("a document path that arrives while another mode is still loading gets its own mode", async () => {
    const page = await openEditor({ layout: false });
    try {
        page.api.setDocumentPath("/sdcard/Scripts/start.js");
        await waitForMode(page, "ace/mode/javascript");
        page.api.setDocumentPath("/sdcard/Scripts/notes.txt");
        assert.equal(page.editor.session.getMode().$id, "ace/mode/text");
        // Neither mode has loaded yet: the next path arrives while its file loads (on a device the page's first mode,
        // JavaScript, was still loading when the document's path arrived, and then took over; Q222).
        for (const [loading, file] of [["python", "a.py"], ["css", "a.css"]]) {
            assert.equal(moduleLoaded(page, `ace/mode/${loading}`), false, loading);
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            page.api.setDocumentPath("/sdcard/Scripts/notes.txt");
            await waitForModule(page, `ace/mode/${loading}`);
            await sleep(50);
            assert.equal(page.editor.session.getMode().$id, "ace/mode/text", loading);
            assert.equal(page.editor.session.$modeId, "ace/mode/text", loading);
        }
    } finally {
        page.close();
    }
});

test("HTML, XML, SVG and CSS documents show their modes without a worker or a language service", async () => {
    const page = await openEditor({ layout: false });
    try {
        const routing = page.window.AutoJsAceLanguageRouting;
        for (const [file, modeId, text, comment, enterAt, indented] of [
            ["page.html", "ace/mode/html", "<div>\n<script>\nfiles.\n</script>\n</div>\n", "<!--", [0, 5], "    "],
            ["page.htm", "ace/mode/html", "<ul>\n<li>files.</li>\n</ul>\n", "<!--", [0, 4], "    "],
            ["layout.xml", "ace/mode/xml", "<vertical>\n<text text=\"files.\"/>\n</vertical>\n", "<!--", [0, 10], "    "],
            ["icon.svg", "ace/mode/xml", "<svg xmlns=\"http://www.w3.org/2000/svg\">\n<text>files.</text>\n</svg>\n", "<!--",
                [0, 40], "    "],
            ["style.css", "ace/mode/css", "a {\ncolor: red;\n}\n", "/*", [0, 3], "    "],
        ]) {
            page.errors.length = 0;
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            page.api.setText(text);
            await waitForMode(page, modeId);
            await sleep(30);
            const session = page.editor.session;
            assert.equal(session.getUseWorker(), false, file);
            assert.equal(session.$worker || null, null, file);
            assert.equal(routing.languageIdForSession(session), "text", file);
            const offered = await staticCompletionsAt(page, 1, session.getLine(1).indexOf("files.") + 6);
            assert.equal(offered.length, 0, `${file}: ${JSON.stringify(offered)}`);
            assert.equal(String((page.api.getLspState() || {}).semanticLanguage || ""), "", file);
            // What the mode itself does: folding, comments, matching tags, indentation on Enter.
            assert.equal(session.getFoldWidget(0), "start", file);
            page.editor.clearSelection();
            page.editor.moveCursorTo(0, 0);
            page.editor.toggleCommentLines();
            assert.ok(session.getLine(0).trim().startsWith(comment), `${file}: ${session.getLine(0)}`);
            page.editor.undo();
            assert.equal(page.api.getText(), text, file);
            if (modeId !== "ace/mode/css") {
                assert.ok(session.getMatchingTags({ row: 0, column: 2 }), `${file}: no matching tag`);
            }
            page.editor.moveCursorTo(enterAt[0], enterAt[1]);
            page.editor.insert("\n");
            assert.equal(session.getLine(enterAt[0] + 1).slice(0, indented.length), indented, `${file}: ${session.getLine(1)}`);
            page.editor.undo();
            assert.deepEqual(page.errors, [], file);
        }
        // HTML: a script is coloured as JavaScript, still without the JavaScript language service.
        page.api.setDocumentPath("/sdcard/Scripts/page.html");
        page.api.setText("<script>\nvar a = 1;\n</script>\n");
        await waitForMode(page, "ace/mode/html");
        page.editor.session.getTokens(0); // the tokens of a row start from the state the row before ends in
        const types = page.editor.session.getTokens(1).map((token) => token.type);
        assert.ok(types.includes("storage.type"), types.join(" "));
        assert.equal(routing.languageIdForSession(page.editor.session), "text");
        // The words the modes know themselves (tag and attribute names, CSS properties) come through Ace's keyword
        // completer; the XML mode knows none.
        const keywords = page.window.ace.require("ace/ext/language_tools").keyWordCompleter;
        for (const [file, modeId, text, row, prefix, expected] of [
            ["page.html", "ace/mode/html", "<di\n", 0, "di", "div"],
            ["style.css", "ace/mode/css", "a {\n    col\n}\n", 1, "col", "color"],
            ["layout.xml", "ace/mode/xml", "<ve\n", 0, "ve", null],
        ]) {
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            page.api.setText(text);
            await waitForMode(page, modeId);
            for (let index = 0; index <= row; index++) {
                page.editor.session.getTokens(index); // the CSS completions read the row's state (inside a rule)
            }
            const column = page.editor.session.getLine(row).length;
            const words = await new Promise((resolve) => keywords.getCompletions(page.editor, page.editor.session,
                { row, column }, prefix, (error, items) => resolve((items || []).map((item) => item.caption || item.value))));
            if (expected) {
                assert.ok(words.includes(expected), `${file}: ${words.slice(0, 20).join(" ")}`);
            } else {
                assert.equal(words.length, 0, `${file}: ${words.join(" ")}`);
            }
        }
        // The snippet files of ace-builds for HTML and CSS (Q224 B): the snippet completer offers an abbreviation and
        // Tab expands it, without a load error; the XML mode names no snippet file.
        const snippetManager = page.window.ace.require("ace/snippets").snippetManager;
        const snippetCompleter = page.window.ace.require("ace/ext/language_tools").snippetCompleter;
        for (const [file, modeId, text, row, prefix, expanded] of [
            ["page.html", "ace/mode/html", "table\n", 0, "table", "<table border=\"0\">"],
            ["style.css", "ace/mode/css", "a {\n    bg\n}\n", 1, "bg", "    background: "],
        ]) {
            page.errors.length = 0;
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            page.api.setText(text);
            await waitForMode(page, modeId);
            const scope = modeId.slice("ace/mode/".length);
            assert.equal(page.editor.session.getMode().snippetFileId, `ace/snippets/${scope}`, file);
            for (let wait = 0; wait < 100 && !(snippetManager.snippetNameMap[scope] || {})[prefix]; wait++) {
                await sleep(20);
            }
            assert.ok((snippetManager.snippetNameMap[scope] || {})[prefix], `${file}: the ${scope} snippets did not load`);
            const column = page.editor.session.getLine(row).length;
            const names = await new Promise((resolve) => snippetCompleter.getCompletions(page.editor, page.editor.session,
                { row, column }, prefix, (error, items) => resolve((items || []).map((item) => item.caption || item.value))));
            assert.ok(names.includes(prefix), `${file}: ${names.slice(0, 20).join(" ")}`);
            page.editor.clearSelection();
            page.editor.moveCursorTo(row, column);
            assert.equal(snippetManager.expandWithTab(page.editor), true, file);
            assert.ok(page.editor.session.getLine(row).startsWith(expanded), `${file}: ${page.editor.session.getLine(row)}`);
            assert.equal(routing.languageIdForSession(page.editor.session), "text", file);
            assert.equal(page.editor.session.getUseWorker(), false, file);
            assert.deepEqual(page.errors, [], file);
        }
        page.api.setDocumentPath("/sdcard/Scripts/layout.xml");
        await waitForMode(page, "ace/mode/xml");
        assert.equal(page.editor.session.getMode().snippetFileId || null, null);
    } finally {
        page.close();
    }
});

test("the long line safety mode shows HTML and CSS as plain text and restores their modes", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [file, modeId] of [["a.html", "ace/mode/html"], ["a.css", "ace/mode/css"]]) {
            page.api.setDocumentPath(`/sdcard/Scripts/${file}`);
            page.api.setText("x", false, true);
            await sleep(30);
            assert.equal(page.editor.session.getMode().$id, "ace/mode/text", file);
            assert.equal(page.editor.session.getUseWorker(), false, file);
            page.api.setText("y", false, false);
            await waitForMode(page, modeId);
            assert.equal(page.editor.session.getUseWorker(), false, file);
        }
    } finally {
        page.close();
    }
});

test("beautify indents HTML that leaves out optional end tags as if they were written, and adds none", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [label, text, expected] of [
            ["lists", "<ul>\n<li>One\n<li>Two\n<ul>\n<li>Two A\n</ul>\n<li>Three\n</ul>\n<p>After</p>\n",
                "<ul>\n    <li>One\n    <li>Two\n        <ul>\n            <li>Two A\n        </ul>\n    <li>Three\n</ul>\n<p>\n    After\n</p>"],
            ["table", "<table>\n<tr><td>a<td>b\n<tr><td>c<td>d\n</table>\n<div>x</div>\n",
                "<table>\n    <tr><td>a<td>b\n    <tr><td>c<td>d\n</table>\n<div>\n    x\n</div>"],
            ["paragraphs", "<div>\n<p>One\n<p>Two\n<div>Block</div>\n</div>\n<span>end</span>\n",
                "<div>\n    <p>\n        One\n    <p>\n        Two\n    <div>\n        Block\n    </div>\n</div>\n<span>end</span>"],
            ["pre", "<ul>\n<li>Code:\n<pre>\n  a\n    b\n</pre>\n<li>Next\n</ul>\n",
                "<ul>\n    <li>Code:\n        <pre>\n  a\n    b\n</pre>\n    <li>Next\n</ul>"],
        ]) {
            const documentPath = `/sdcard/Scripts/${label}.html`;
            const result = await formatDocument(page, documentPath, text);
            assert.deepEqual(result.errors, [], label);
            assert.equal(result.text, expected, label);
            assert.ok(result.report.impliedEnds > 0, label);
            assert.equal(result.report.impliedEndsSkipped, "", label);
            assert.equal(nonWhitespace(result.text), nonWhitespace(text), label);
            const again = await formatDocument(page, documentPath, result.text);
            assert.equal(again.report.outcome, "unchanged", label);
        }
    } finally {
        page.close();
    }
});

test("beautify infers no end tag where the rules do not cover the document and formats it as before", async () => {
    const page = await openEditor({ layout: false });
    try {
        for (const [label, text, skipped] of [
            ["left-open", "<ul>\n<li><span>a\n<li>b\n</ul>\n", "<span> is left open inside <ul>"],
            ["stray", "<div>\n</p>\n<li>a\n</div>\n", "</p> ends no open element"],
            ["anchor", "<a href=\"x\">\n<p>text\n</a>\n", "<p> is left open inside <a>"],
        ]) {
            const result = await formatDocument(page, `/sdcard/Scripts/${label}.html`, text);
            assert.deepEqual(result.errors, [], label);
            assert.ok(["applied", "unchanged"].includes(result.report.outcome), label);
            assert.equal(result.report.impliedEnds, 0, label);
            // impliedEnds 0: the formatting of P38, without inferred end tags.
            assert.equal(result.report.impliedEndsSkipped, skipped, label);
        }
        // HTML with every end tag written infers nothing.
        for (const name of markupSamples(false).filter((name) => markupKind(name) === "html")) {
            const result = await formatDocument(page, `/sdcard/Scripts/${name}`, beautifySample(name));
            assert.equal(result.report.impliedEnds, 0, name);
        }
    } finally {
        page.close();
    }
});

// ---------------------------------------------------------------------------------------------------------------

async function main() {
    const argv = process.argv.slice(2);
    let filter = "";
    let installOnly = false;
    for (let index = 0; index < argv.length; index++) {
        if (argv[index] === "--filter") filter = String(argv[++index] || "");
        else if (argv[index] === "--install-only") installOnly = true;
        else throw new Error(`Unknown argument: ${argv[index]}`);
    }
    const requireDependency = loadAceBridgeTestDependencies();
    ({ JSDOM, VirtualConsole } = requireDependency("jsdom"));
    if (installOnly) return;
    const selected = tests.filter((entry) => entry.name.includes(filter));
    const failures = [];
    for (const entry of selected) {
        const started = Date.now();
        try {
            await entry.body();
            console.log(`  ok  ${entry.name} (${Date.now() - started} ms)`);
        } catch (error) {
            failures.push(entry.name);
            console.error(`  FAIL ${entry.name}\n${String(error && error.stack || error).replace(/^/gm, "       ")}`);
        }
    }
    if (failures.length) {
        console.error(`[ace bridge] ${failures.length} of ${selected.length} tests failed`);
        process.exitCode = 1;
        return;
    }
    console.log(`[ace bridge] ${selected.length} tests passed (jsdom, ace-builds ${"1.44.0"})`);
}

main().then(
    () => process.exit(process.exitCode || 0),
    (error) => {
        console.error(error && error.stack || error);
        process.exit(1);
    },
);
