(function(global) {
    "use strict";

    // "Format code" for the Ace editor (AutoJs6 feedback-680 P36). The pinned ext-beautify.js stays byte-identical to
    // ace-builds (Roadmap-Ace-1.44.0.md X-2); this script runs it on a scratch session and checks the result before the
    // bridge puts it into the document:
    //
    // 1. Only JavaScript, JSX, TypeScript, TSX and JSON are formatted. ext/beautify re-indents by braces, so it removes
    //    the indentation of Python (which changes the program), Lua and plain text.
    // 2. Template literals are kept verbatim. ext/beautify trims and re-indents every row it starts, which rewrites
    //    the content of a multi-line template (2.50.0 removed its leading indentation). Each template literal, from its
    //    opening to its closing backtick with every ${} inside, is replaced by a string placeholder before formatting
    //    and put back afterwards.
    // 3. Operators that the JavaScript tokenizer of Ace splits in two ("??" "=", "|" "=") are joined again before
    //    ext/beautify reads them; it puts spaces around a lone "=" and turned "x ??= 5" into "x ?? = 5".
    // 4. Checks, in this order, none of which depends on what the WebView itself can parse:
    //    - the result has the same non-whitespace characters as the original;
    //    - no whitespace was put inside a word (identifier, keyword, number, private name) or inside a multi-character
    //      operator, and none was taken out between two words or two operators that would then join.
    //    Then the syntax check: the original and the result are parsed (never run) with the WebView's Function
    //    constructor (JSX / E4X XML replaced by "(0)", a hashbang line by a comment), TypeScript's parser when the
    //    language service has loaded it (TypeScript, TSX), or JSON.parse. When the original parses and the result does
    //    not, the result is refused. When the original does not parse (a syntax error in it, ES module syntax, or syntax
    //    newer than the WebView, as on old system WebViews), the syntax check is skipped, the formatting still applies
    //    and the report says why; the checks above still ran.
    //
    // Upgrading ace-builds: this file uses the public ext/beautify entry beautify(session), EditSession, the token types
    // string.quasi.start / string.quasi.end / *.xml of the JavaScript mode and the operator token types; rerun
    // tools/ace-lsp/verify-ace-bridge.mjs --filter beautify (and the device test AceBeautifyDeviceTest) against the new
    // release. If a release stops splitting operators or rewriting templates, the matching step here has nothing to do
    // and can stay. See docs/development/ace-beautify.md.

    var SUPPORTED_MODES = {
        "ace/mode/javascript": "javascript",
        "ace/mode/jsx": "javascript",
        "ace/mode/typescript": "typescript",
        "ace/mode/tsx": "tsx",
        "ace/mode/json": "json"
    };

    // Multi-character JavaScript punctuators, longest first, for joining split operator tokens and for the token check.
    var PUNCTUATORS = [
        ">>>=",
        "...", "===", "!==", "**=", "<<=", ">>=", ">>>", "&&=", "||=", "??=",
        "=>", "==", "!=", "<=", ">=", "&&", "||", "??", "?.", "++", "--", "+=", "-=", "*=", "/=", "%=", "&=", "|=",
        "^=", "<<", ">>", "**", "//", "/*", "*/"
    ];
    var PUNCTUATOR_SET = {};
    PUNCTUATORS.forEach(function(value) {
        PUNCTUATOR_SET[value] = true;
    });
    var OPERATOR_CHARS = "=!<>&|?*%^+-/.~";
    var OPERATOR_TOKEN_TYPE = /^(?:keyword\.operator|punctuation\.operator)$/;
    var WHITESPACE = /\s/;

    function isWhitespace(ch) {
        return WHITESPACE.test(ch);
    }

    function isOperatorChar(ch) {
        return OPERATOR_CHARS.indexOf(ch) >= 0;
    }

    function isDigit(ch) {
        return ch >= "0" && ch <= "9";
    }

    function isWordChar(ch) {
        if (!ch) {
            return false;
        }
        var code = ch.charCodeAt(0);
        return (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || isDigit(ch) ||
            ch === "_" || ch === "$" || ch === "#" || ch === "\\" || code >= 0x80;
    }

    function charClass(chars, index) {
        var ch = chars[index];
        if (ch === "." && (isDigit(chars[index - 1] || "") || isDigit(chars[index + 1] || ""))) {
            return "word"; // 1.5, .5, 1.
        }
        if (isWordChar(ch)) {
            return "word";
        }
        return isOperatorChar(ch) ? "operator" : "other";
    }

    // Splits a run of operator characters into punctuators by longest match; returns the index of the punctuator that
    // each character belongs to.
    function segmentOperators(run) {
        var owners = [];
        var index = 0;
        var segment = 0;
        while (index < run.length) {
            var length = 1;
            for (var size = 4; size > 1; size--) {
                if (index + size <= run.length && PUNCTUATOR_SET[run.substr(index, size)]) {
                    length = size;
                    break;
                }
            }
            for (var offset = 0; offset < length; offset++) {
                owners.push(segment);
            }
            segment++;
            index += length;
        }
        return owners;
    }

    function lineOf(text, position) {
        var line = 1;
        for (var index = 0; index < position && index < text.length; index++) {
            if (text.charCodeAt(index) === 10) {
                line++;
            }
        }
        return line;
    }

    function now() {
        return global.performance && typeof global.performance.now === "function" ? global.performance.now() : Date.now();
    }

    function documentLabel(path) {
        var name = String(path || "").replace(/[?#].*$/, "").replace(/^.*[\\/]/, "");
        var dot = name.lastIndexOf(".");
        return dot > 0 ? name.slice(dot) : (name || "?");
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Tokens

    // Offsets where each row starts, with the line breaks of Ace's Document (\r\n, \r or \n).
    function rowStarts(text) {
        var starts = [0];
        for (var index = 0; index < text.length; index++) {
            var code = text.charCodeAt(index);
            if (code === 13 && text.charCodeAt(index + 1) === 10) {
                index++;
                starts.push(index + 1);
            } else if (code === 10 || code === 13) {
                starts.push(index + 1);
            }
        }
        return starts;
    }

    // The part of EditSession that TokenIterator and ext/beautify use, over a plain string: tokens come straight from
    // the mode's tokenizer, so no background tokenizer, worker or undo history is created. `transform` may replace the
    // tokens of a row (copies; ext/beautify edits token values in place).
    function createScratchSession(text, mode, modeId, tabString, transform) {
        var lines = text.split(/\r\n|\r|\n/);
        var tokenizer = mode.getTokenizer();
        var rows = [];
        var states = [];
        var value = text;
        function tokensOf(row) {
            for (var next = rows.length; next <= row && next < lines.length; next++) {
                var data = tokenizer.getLineTokens(lines[next], next > 0 ? states[next - 1] : "start", next);
                states[next] = data.state;
                rows[next] = transform ? transform(data.tokens) : data.tokens;
            }
            return rows[row] || [];
        }
        return {
            $modeId: modeId,
            getLength: function() {
                return lines.length;
            },
            getLine: function(row) {
                return lines[row] || "";
            },
            getTokens: tokensOf,
            getTokenAt: function(row, column) {
                var tokens = tokensOf(row);
                var end = 0;
                for (var index = 0; index < tokens.length; index++) {
                    end += tokens[index].value.length;
                    if (end >= column) {
                        tokens[index].index = index;
                        tokens[index].start = end - tokens[index].value.length;
                        return tokens[index];
                    }
                }
                return null;
            },
            getTabString: function() {
                return tabString;
            },
            getValue: function() {
                return value;
            },
            doc: {
                setValue: function(text) {
                    value = String(text);
                }
            }
        };
    }

    // Walks the tokens of `session` and returns the template literal spans and the JSX / E4X XML spans as offsets.
    function scanSpans(session, text) {
        var starts = rowStarts(text);
        var templates = [];
        var xml = [];
        var templateDepth = 0;
        var templateStart = -1;
        var xmlDepth = 0;
        var xmlStart = -1;
        var xmlClosing = false;
        var rows = session.getLength();
        for (var row = 0; row < rows; row++) {
            var tokens = session.getTokens(row);
            var offset = starts[row] || 0;
            for (var index = 0; index < tokens.length; index++) {
                var token = tokens[index];
                var type = String(token.type || "");
                var value = String(token.value || "");
                if (type === "string.quasi.start") {
                    if (templateDepth === 0) {
                        templateStart = offset;
                    }
                    templateDepth++;
                } else if (type === "string.quasi.end" && templateDepth > 0) {
                    templateDepth--;
                    if (templateDepth === 0) {
                        templates.push([templateStart, offset + value.length]);
                    }
                } else if (templateDepth === 0 && /\.xml$/.test(type)) {
                    if (/tag-open\.xml$/.test(type) && !/end-tag-open\.xml$/.test(type)) {
                        if (xmlDepth === 0) {
                            xmlStart = offset;
                        }
                        xmlDepth++;
                        xmlClosing = false;
                    } else if (/end-tag-open\.xml$/.test(type)) {
                        xmlDepth--;
                        xmlClosing = true;
                    } else if (/tag-close\.xml$/.test(type)) {
                        if (value === "/>") {
                            xmlDepth--;
                        }
                        if (xmlDepth <= 0 && xmlStart >= 0 && (value === "/>" || xmlClosing)) {
                            xml.push([xmlStart, offset + value.length]);
                            xmlDepth = 0;
                            xmlStart = -1;
                        }
                        xmlClosing = false;
                    }
                }
                offset += value.length;
            }
        }
        if (templateDepth > 0 && templateStart >= 0) {
            templates.push([templateStart, text.length]); // unterminated: keep everything after it as it is
        }
        return { text: text, templates: templates, xml: xml };
    }

    // An operator token; the JavaScript tokenizer of Ace 1.44.0 gives a lone "|" the type "text".
    function isOperatorToken(token) {
        if (OPERATOR_TOKEN_TYPE.test(token.type)) {
            return true;
        }
        if (token.type !== "text" || !token.value) {
            return false;
        }
        for (var index = 0; index < token.value.length; index++) {
            if (!isOperatorChar(token.value.charAt(index))) {
                return false;
            }
        }
        return true;
    }

    // Joins an operator directly followed by "=" into its compound assignment ("??" "=" -> "??=", "|" "=" -> "|="), so
    // that ext/beautify sees one operator. Ace 1.44.0 splits only these two; the others are listed in case another
    // release splits them. ">" and "<" stay apart: in TypeScript "Array<number>=" closes a type argument.
    var JOINED_BEFORE_EQUALS = { "??": true, "|": true, "||": true, "&&": true, "&": true, "^": true, "**": true,
        "*": true, "%": true, "+": true, "-": true };

    function joinOperatorTokens(tokens, counter) {
        var result = [];
        for (var index = 0; index < tokens.length; index++) {
            var token = tokens[index];
            var next = tokens[index + 1];
            var operator = token.value;
            var leading = "";
            if (token.type === "text") {
                // "n |= 1" comes as " |" (text) and "=": the space before the "|" is part of the text token.
                var parts = /^(\s*)(\S+)$/.exec(token.value || "");
                if (parts) {
                    leading = parts[1];
                    operator = parts[2];
                }
            }
            if (next && next.value === "=" && isOperatorToken(next) && JOINED_BEFORE_EQUALS[operator] &&
                isOperatorToken({ type: token.type, value: operator })) {
                if (leading) {
                    result.push({ type: "text", value: leading });
                }
                result.push({ type: "keyword.operator", value: operator + "=" });
                index++;
                counter.joined++;
            } else {
                result.push({ type: token.type, value: token.value });
            }
        }
        return result;
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Templates

    function protectTemplates(text, templates) {
        if (!templates.length) {
            return { text: text, marker: "", originals: [] };
        }
        var marker;
        do {
            marker = "__autojs6_template_" + Math.floor(Math.random() * 0x7fffffff).toString(36) + "_";
        } while (text.indexOf(marker) >= 0);
        var parts = [];
        var originals = [];
        var last = 0;
        templates.forEach(function(span, index) {
            parts.push(text.slice(last, span[0]));
            parts.push("\"" + marker + index + "__\"");
            originals.push(text.slice(span[0], span[1]));
            last = span[1];
        });
        parts.push(text.slice(last));
        return { text: parts.join(""), marker: marker, originals: originals };
    }

    function restoreTemplates(text, protectedText) {
        if (!protectedText.originals.length) {
            return text;
        }
        var parts = [];
        var position = 0;
        for (var index = 0; index < protectedText.originals.length; index++) {
            var placeholder = "\"" + protectedText.marker + index + "__\"";
            var found = text.indexOf(placeholder, position);
            if (found < 0 || text.indexOf(placeholder, found + placeholder.length) >= 0) {
                return null;
            }
            parts.push(text.slice(position, found));
            parts.push(protectedText.originals[index]);
            position = found + placeholder.length;
        }
        parts.push(text.slice(position));
        var restored = parts.join("");
        return restored.indexOf(protectedText.marker) >= 0 ? null : restored;
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Checks

    function nonWhitespacePositions(text) {
        var positions = [];
        for (var index = 0; index < text.length; index++) {
            if (!isWhitespace(text.charAt(index))) {
                positions.push(index);
            }
        }
        return positions;
    }

    function failure(code, argument, reason, line) {
        return { code: code, argument: argument, reason: reason, line: line };
    }

    // Returns null when `result` differs from `original` only by whitespace that cannot join or split a token.
    function checkTokens(original, result, originalPositions, resultPositions) {
        var count = Math.min(originalPositions.length, resultPositions.length);
        for (var k = 0; k < count; k++) {
            if (original.charAt(originalPositions[k]) !== result.charAt(resultPositions[k])) {
                var line = lineOf(original, originalPositions[k]);
                return failure("code-changed", line, "the result would change the code at line " + line, line);
            }
        }
        if (originalPositions.length !== resultPositions.length) {
            var at = count < originalPositions.length ? originalPositions[count] : original.length;
            var changedLine = lineOf(original, at);
            return failure("code-changed", changedLine, "the result would change the code at line " + changedLine,
                changedLine);
        }
        var chars = [];
        for (var c = 0; c < count; c++) {
            chars.push(original.charAt(originalPositions[c]));
        }
        var originalOwners = null;
        var resultOwners = null;
        var runStart = -1;
        for (var i = 0; i + 1 < count; i++) {
            var originalGap = originalPositions[i + 1] - originalPositions[i] > 1;
            var resultGap = resultPositions[i + 1] - resultPositions[i] > 1;
            if (originalGap === resultGap) {
                continue;
            }
            var left = charClass(chars, i);
            var right = charClass(chars, i + 1);
            var broken = false;
            var what = "";
            if (left === "word" && right === "word") {
                broken = true;
                what = originalGap ? "two words joined" : "a word split";
            } else if (left === "operator" && right === "operator") {
                // Segment the operator run around the pair, as written in the original and in the result.
                runStart = i;
                while (runStart > 0 && charClass(chars, runStart - 1) === "operator" &&
                    originalPositions[runStart] - originalPositions[runStart - 1] === 1) {
                    runStart--;
                }
                var run = "";
                var runEnd = i + 1;
                for (var r = runStart; r <= i; r++) {
                    run += chars[r];
                }
                if (!originalGap) {
                    // Adjacent in the original: the pair belongs to one punctuator there?
                    while (runEnd < count && charClass(chars, runEnd) === "operator" &&
                        originalPositions[runEnd] - originalPositions[runEnd - 1] === 1) {
                        run += chars[runEnd];
                        runEnd++;
                    }
                    originalOwners = segmentOperators(run);
                    broken = originalOwners[i - runStart] === originalOwners[i + 1 - runStart];
                    what = "the operator \"" + run + "\" split";
                } else {
                    // Joined in the result: does a punctuator now span the pair?
                    runStart = i;
                    while (runStart > 0 && charClass(chars, runStart - 1) === "operator" &&
                        resultPositions[runStart] - resultPositions[runStart - 1] === 1) {
                        runStart--;
                    }
                    run = "";
                    runEnd = i + 1;
                    for (var s = runStart; s <= i; s++) {
                        run += chars[s];
                    }
                    while (runEnd < count && charClass(chars, runEnd) === "operator" &&
                        resultPositions[runEnd] - resultPositions[runEnd - 1] === 1) {
                        run += chars[runEnd];
                        runEnd++;
                    }
                    resultOwners = segmentOperators(run);
                    broken = resultOwners[i - runStart] === resultOwners[i + 1 - runStart];
                    what = "two operators joined into \"" + run + "\"";
                }
            }
            if (broken) {
                var brokenLine = lineOf(original, originalPositions[i + 1]);
                return failure("code-changed", brokenLine,
                    "the result would change the code at line " + brokenLine + " (" + what + ")", brokenLine);
            }
        }
        return null;
    }

    // Replaces the given spans with "(0)" plus their line breaks, so that the Function constructor can parse the rest.
    function maskSpans(text, spans) {
        if (!spans.length) {
            return text;
        }
        var parts = [];
        var last = 0;
        spans.forEach(function(span) {
            parts.push(text.slice(last, span[0]));
            var breaks = text.slice(span[0], span[1]).replace(/[^\n]/g, "");
            parts.push("(0)" + breaks);
            last = span[1];
        });
        parts.push(text.slice(last));
        return parts.join("");
    }

    function maskHashbang(text) {
        return text.slice(0, 2) === "#!" ? "//" + text.slice(2) : text;
    }

    // Maps spans of the original to the result through the shared non-whitespace characters.
    function mapSpans(spans, originalPositions, resultPositions) {
        function indexOf(position) {
            var low = 0;
            var high = originalPositions.length - 1;
            while (low <= high) {
                var middle = (low + high) >> 1;
                if (originalPositions[middle] < position) {
                    low = middle + 1;
                } else {
                    high = middle - 1;
                }
            }
            return low;
        }
        var mapped = [];
        spans.forEach(function(span) {
            var first = indexOf(span[0]);
            var last = indexOf(span[1]) - 1;
            if (first < resultPositions.length && last >= first && last < resultPositions.length) {
                mapped.push([resultPositions[first], resultPositions[last] + 1]);
            }
        });
        return mapped;
    }

    var asyncFunctionConstructor;

    function functionConstructors() {
        if (asyncFunctionConstructor === undefined) {
            try {
                // Kept in a string so that WebViews without async functions can still load this file.
                asyncFunctionConstructor = global.Function("return Object.getPrototypeOf(async function() {}).constructor")();
            } catch (ignore) {
                asyncFunctionConstructor = null;
            }
        }
        return asyncFunctionConstructor ? [global.Function, asyncFunctionConstructor] : [global.Function];
    }

    function compileWith(constructor, source) {
        try {
            constructor(source);
            return null;
        } catch (error) {
            return error || new Error("syntax error");
        }
    }

    function errorText(error) {
        var text = String(error && error.message || error || "syntax error");
        return (error && error.name && text.indexOf(error.name) !== 0 ? error.name + ": " : "") + text;
    }

    // A parser for one language: parse(text) returns null or { message, line } (line may be 0 when unknown).
    function createParser(language, documentPath) {
        if (language === "json") {
            return {
                name: "JSON.parse",
                parse: function(text) {
                    try {
                        JSON.parse(text);
                        return null;
                    } catch (error) {
                        return { message: errorText(error), position: -1 };
                    }
                }
            };
        }
        if (language === "typescript" || language === "tsx") {
            var ts = global.ts;
            if (!ts || typeof ts.createSourceFile !== "function" || !ts.ScriptTarget || !ts.ScriptKind) {
                return { name: "", unavailable: "TypeScript's parser is not loaded" };
            }
            var kind = language === "tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
            var fileName = language === "tsx" ? "format.tsx" : "format.ts";
            return {
                name: "TypeScript",
                parse: function(text) {
                    var sourceFile = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, false, kind);
                    var diagnostics = sourceFile.parseDiagnostics || [];
                    if (!diagnostics.length) {
                        return null;
                    }
                    var first = diagnostics[0];
                    var message = typeof ts.flattenDiagnosticMessageText === "function" ?
                        ts.flattenDiagnosticMessageText(first.messageText, " ") : String(first.messageText);
                    return { message: message, position: typeof first.start === "number" ? first.start : -1 };
                }
            };
        }
        var constructors = functionConstructors();
        var chosen = null;
        return {
            name: "Function",
            // The first call decides between Function and AsyncFunction (top-level await); later calls reuse it.
            parse: function(text) {
                if (chosen) {
                    var error = compileWith(chosen, text);
                    return error ? { message: errorText(error), position: -1 } : null;
                }
                var firstError = null;
                for (var index = 0; index < constructors.length; index++) {
                    var failed = compileWith(constructors[index], text);
                    if (!failed) {
                        chosen = constructors[index];
                        return null;
                    }
                    firstError = firstError || failed;
                }
                return { message: errorText(firstError), position: -1 };
            }
        };
    }

    // The line of the original that holds the code at a position of the formatted text (same non-whitespace order).
    function originalLineAt(original, originalPositions, resultPositions, position) {
        var low = 0;
        var high = resultPositions.length - 1;
        while (low <= high) {
            var middle = (low + high) >> 1;
            if (resultPositions[middle] < position) {
                low = middle + 1;
            } else {
                high = middle - 1;
            }
        }
        return lineOf(original, low < originalPositions.length ? originalPositions[low] : original.length);
    }

    // The original parses and the result does not: finds the first result line whose formatting breaks the parse by
    // parsing "result up to the end of line k" + "original after the same character", and returns the original line
    // that holds the end of that result line (the document keeps the original, so the reason names its lines).
    function findBrokenLine(original, result, originalPositions, resultPositions, parse, prepare) {
        var lineEnds = [];
        var k = 0;
        var lastK = -1;
        for (var index = 0; index <= result.length; index++) {
            if (index === result.length || result.charCodeAt(index) === 10) {
                while (k < resultPositions.length && resultPositions[k] < index) {
                    k++;
                }
                if (k > 0 && k - 1 !== lastK) {
                    lineEnds.push({ k: k - 1 });
                    lastK = k - 1;
                }
            }
        }
        var low = 0;
        var high = lineEnds.length - 1;
        var found = -1;
        var attempts = 0;
        while (low <= high && attempts < 40) {
            attempts++;
            var middle = (low + high) >> 1;
            var entry = lineEnds[middle];
            var hybrid = result.slice(0, resultPositions[entry.k] + 1) + original.slice(originalPositions[entry.k] + 1);
            if (parse(prepare(hybrid))) {
                found = middle;
                high = middle - 1;
            } else {
                low = middle + 1;
            }
        }
        return found >= 0 ? lineOf(original, originalPositions[lineEnds[found].k]) : 0;
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Mode

    // The mode the session's tokenizer uses ($modeId changes as soon as setMode starts loading a mode, $mode later).
    function activeModeId(session) {
        var mode = session && typeof session.getMode === "function" ? session.getMode() : null;
        return mode && mode.$id ? String(mode.$id) : "";
    }

    function loadedMode(session, modeId) {
        if (activeModeId(session) === modeId) {
            return session.getMode();
        }
        try {
            var module = global.ace.require(modeId);
            if (module && typeof module.Mode === "function") {
                return new module.Mode();
            }
        } catch (ignore) {
            // Not loaded yet.
        }
        return null;
    }

    function loadMode(modeId, callback) {
        try {
            global.ace.config.loadModule(["mode", modeId], function(module) {
                callback(!!(module && module.Mode));
            });
        } catch (error) {
            callback(false);
        }
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Format

    // Formats the text of `session` without changing it. options: { modeId, documentPath }.
    // Returns { ok, text, changed, report } or { ok: false, failure: { code, argument, reason, line }, report }.
    // A mode that has not loaded yet gives { pending: true }; call loadMode and try again.
    function format(session, options) {
        options = options || {};
        var started = now();
        var modeId = String(options.modeId || activeModeId(session));
        var language = SUPPORTED_MODES[modeId] || "";
        var report = {
            outcome: "",
            mode: modeId,
            language: language,
            length: 0,
            templates: 0,
            joinedOperators: 0,
            tokenCheck: "",
            syntaxCheck: "",
            syntaxParser: "",
            syntaxSkipReason: "",
            formatMs: 0,
            checkMs: 0
        };
        function done(result) {
            report.outcome = result.ok ? (result.changed ? "applied" : "unchanged") : "refused:" + result.failure.code;
            report.checkMs = Math.max(0, Math.round(now() - started) - report.formatMs);
            result.report = report;
            return result;
        }
        if (!language) {
            var label = documentLabel(options.documentPath);
            return done({
                ok: false,
                failure: failure("unsupported-language", label, "formatting is not available for " + label + " files", 0)
            });
        }
        var mode = loadedMode(session, modeId);
        if (!mode) {
            return { pending: true, modeId: modeId };
        }
        var beautifyExtension = global.ace.require("ace/ext/beautify");
        var original = session.getValue();
        var tabString = session.getTabString();
        report.length = original.length;

        // The open session's tokens are already there unless it shows another mode (long-line safety mode).
        var scanSession = activeModeId(session) === modeId ? session :
            createScratchSession(original, mode, modeId, tabString, null);
        var spans = scanSpans(scanSession, original);
        report.templates = spans.templates.length;
        var protectedText = protectTemplates(original, spans.templates);

        var counter = { joined: 0 };
        var scratch = createScratchSession(protectedText.text, mode, modeId, tabString, function(tokens) {
            return joinOperatorTokens(tokens, counter);
        });
        var formatStarted = now();
        beautifyExtension.beautify(scratch);
        report.formatMs = Math.round(now() - formatStarted);
        report.joinedOperators = counter.joined;
        var formatted = restoreTemplates(scratch.getValue(), protectedText);
        if (formatted === null) {
            return done({
                ok: false,
                failure: failure("engine-error", "", "a template literal was lost while formatting", 0)
            });
        }

        var originalPositions = nonWhitespacePositions(original);
        var resultPositions = nonWhitespacePositions(formatted);
        var tokenFailure = checkTokens(original, formatted, originalPositions, resultPositions);
        if (tokenFailure) {
            report.tokenCheck = "failed";
            return done({ ok: false, failure: tokenFailure });
        }
        report.tokenCheck = "passed";

        var parser = createParser(language, options.documentPath);
        report.syntaxParser = parser.name || "";
        if (parser.unavailable) {
            report.syntaxCheck = "skipped";
            report.syntaxSkipReason = parser.unavailable;
        } else {
            var xmlInResult = mapSpans(spans.xml, originalPositions, resultPositions);
            var prepareOriginal = function(text) {
                return language === "javascript" ? maskHashbang(maskSpans(text, spans.xml)) : text;
            };
            var originalError = parser.parse(prepareOriginal(original));
            if (originalError) {
                report.syntaxCheck = "skipped";
                report.syntaxSkipReason = "the original does not parse with " + parser.name + ": " +
                    String(originalError.message).slice(0, 200);
            } else {
                var resultError = parser.parse(language === "javascript" ?
                    maskHashbang(maskSpans(formatted, xmlInResult)) : formatted);
                if (resultError) {
                    report.syntaxCheck = "failed";
                    var line = resultError.position >= 0 ?
                        originalLineAt(original, originalPositions, resultPositions, resultError.position) : 0;
                    if (!line && language === "javascript") {
                        // Splice result and original; XML spans would move, so only documents without XML are searched.
                        line = spans.xml.length ? 0 : findBrokenLine(original, formatted, originalPositions,
                            resultPositions, parser.parse, maskHashbang);
                    }
                    var detail = String(resultError.message).slice(0, 200);
                    return done({
                        ok: false,
                        failure: failure("output-invalid", line,
                            "the result would have a syntax error" + (line ? " at line " + line : "") + " (" + detail + ")", line)
                    });
                }
                report.syntaxCheck = "passed";
            }
        }
        return done({ ok: true, text: formatted, changed: formatted !== original });
    }

    global.AutoJsAceBeautify = {
        format: format,
        loadMode: loadMode,
        isSupportedMode: function(modeId) {
            return !!SUPPORTED_MODES[modeId];
        },
        // For tests.
        checkTokens: function(original, result) {
            return checkTokens(original, result, nonWhitespacePositions(original), nonWhitespacePositions(result));
        }
    };
})(window);
