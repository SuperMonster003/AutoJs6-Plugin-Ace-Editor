(function(global) {
    "use strict";

    // "Format code" for the Ace editor (AutoJs6 feedback-680 P36). The pinned ext-beautify.js stays byte-identical to
    // ace-builds (Roadmap-Ace-1.44.0.md X-2); this script runs it on a scratch session and checks the result before the
    // bridge puts it into the document:
    //
    // 1. Only JavaScript, JSX, TypeScript, TSX, JSON, HTML, XML (SVG files too) and CSS are formatted. ext/beautify
    //    re-indents by braces, so it removes the indentation of Python (which changes the program), Lua and plain text.
    //    The mode is the one the bridge picks for the document's path (feedback-680 P38 added HTML, XML and CSS, see
    //    "Markup and CSS" below for what is kept and checked there; P39 shows these files in their modes and infers the
    //    end tags that HTML lets a document leave out, see "Omitted end tags").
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
        "ace/mode/json": "json",
        "ace/mode/html": "html",
        "ace/mode/xml": "xml",
        "ace/mode/css": "css"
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

    // Replaces each span { start, end, before, after } (sorted, not overlapping) by before + a unique word + after, so
    // that ext/beautify formats the code around it and never sees its lines. Template literals become string
    // placeholders ("..."), kept parts of HTML / XML / CSS placeholders that their tokenizers read the same way.
    // Replaces each span by a placeholder. `insertions` (optional, [{ at, text }] sorted by offset) are put into the
    // copy at offsets of `text` outside the spans; null when one falls inside a span.
    function protectSpans(text, spans, prefix, insertions) {
        insertions = insertions || [];
        var next = 0;
        function slice(from, to) {
            var out = "";
            var position = from;
            while (next < insertions.length && insertions[next].at <= to) {
                out += text.slice(position, insertions[next].at) + insertions[next].text;
                position = insertions[next].at;
                next++;
            }
            return out + text.slice(position, to);
        }
        if (!spans.length) {
            return { text: slice(0, text.length), marker: "", placeholders: [], originals: [] };
        }
        var marker;
        do {
            marker = prefix + Math.floor(Math.random() * 0x7fffffff).toString(36) + "_";
        } while (text.indexOf(marker) >= 0);
        var parts = [];
        var placeholders = [];
        var originals = [];
        var last = 0;
        for (var index = 0; index < spans.length; index++) {
            var span = spans[index];
            var placeholder = (span.before || "") + marker + index + "__" + (span.after || "");
            parts.push(slice(last, span.start));
            if (next < insertions.length && insertions[next].at < span.end) {
                return null;
            }
            parts.push(placeholder);
            placeholders.push(placeholder);
            originals.push(text.slice(span.start, span.end));
            last = span.end;
        }
        parts.push(slice(last, text.length));
        return { text: parts.join(""), marker: marker, placeholders: placeholders, originals: originals };
    }

    function protectTemplates(text, templates) {
        return protectSpans(text, templates.map(function(span) {
            return { start: span[0], end: span[1], before: "\"", after: "\"" };
        }), "__autojs6_template_");
    }

    // Puts the kept parts back; null when a placeholder is missing or appears twice.
    function restoreSpans(text, protectedText) {
        if (!protectedText.originals.length) {
            return text;
        }
        var parts = [];
        var position = 0;
        for (var index = 0; index < protectedText.originals.length; index++) {
            var placeholder = protectedText.placeholders[index];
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

    // Returns null when `result` has the non-whitespace characters of `original` in the same order.
    function checkSameCharacters(original, result, originalPositions, resultPositions) {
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
        return null;
    }

    // Returns null when `result` differs from `original` only by whitespace that cannot join or split a token.
    function checkTokens(original, result, originalPositions, resultPositions) {
        var sameCharacters = checkSameCharacters(original, result, originalPositions, resultPositions);
        if (sameCharacters) {
            return sameCharacters;
        }
        var count = originalPositions.length;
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
    // Markup and CSS (feedback-680 P38)
    //
    // ext/beautify knows tags (ace/mode/html, xml) and CSS rules (ace/mode/css, <style>), but re-indents every row it
    // starts. What it must not touch is set aside as placeholders before it runs:
    //   HTML: <pre>, <textarea> and non-JavaScript <script> elements (whole), multi-line comments and attribute values,
    //         template literals in scripts;
    //   XML:  text with any non-whitespace character, CDATA sections, multi-line comments, processing instructions,
    //         doctypes and attribute values, elements with xml:space="preserve" (whole);
    //   CSS:  multi-line comments and strings.
    // ext/beautify treats a self-closed void element ("<br/>") as one level too deep; its "/>" is given to it as two
    // tokens. For XML it uses no HTML lists: no void elements, and block elements (a line break after the start tag
    // and before the end tag) are those that only hold elements in this document.
    // Checks: the same non-whitespace characters, then whitespace may only change where it means nothing
    //   HTML: inside a tag next to "=" or before ">" / "/>", in scripts and styles (checked as JavaScript / CSS), and at
    //         the edges of block elements, line breaks and elements of <head>; never inside text;
    //   XML:  inside a tag likewise, and between two pieces of markup (whitespace-only text);
    //   CSS:  next to { } ; , and comments, around the colon of a declaration, before !important, around ( ) : of an
    //         at-rule and around the combinators > + ~ of a selector.
    // Then the documents are compared: DOMParser (XML must parse; elements, attributes, comments, CDATA, processing
    // instructions and text that is not only whitespace must match; HTML text compared without its whitespace), the
    // JavaScript of each script with the Function constructor, and CSS through the CSSOM (selectors, conditions,
    // declarations; constructed CSSStyleSheet, or a <style media="not all"> for CSS without @import).

    var HTML_RAW_TEXT = { script: true, style: true, textarea: true, title: true };
    var HTML_VOID = { area: true, base: true, br: true, col: true, command: true, embed: true, hr: true, img: true,
        input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true };
    // Elements next to which whitespace collapses or is not rendered (block boxes, line breaks, document structure).
    var HTML_BREAK_SAFE = {};
    ("address article aside blockquote body br caption center col colgroup dd details dialog dir div dl dt fieldset " +
        "figcaption figure footer form frameset h1 h2 h3 h4 h5 h6 head header hgroup hr html legend li main menu nav " +
        "noframes ol optgroup option p pre section summary table tbody td tfoot th thead tr ul base link meta title")
        .split(" ").forEach(function(name) {
            HTML_BREAK_SAFE[name] = true;
        });
    var JAVASCRIPT_TYPE = /^\s*(?:(?:text|application)\/(?:x-)?(?:java|ecma)script(?:1\.[0-5])?|text\/jscript|text\/livescript|module)?\s*$/i;
    // At-rules whose block holds rules (the others hold declarations).
    var CSS_RULE_BLOCKS = /^(?:media|supports|document|-moz-document|container|layer|scope|starting-style|(?:-[a-z]+-)?keyframes)$/i;

    function isNameStart(ch) {
        return (ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z") || ch === "_" || ch === ":" || ch > "\u007f";
    }

    function hasLineBreak(text, start, end) {
        for (var index = start; index < end; index++) {
            var code = text.charCodeAt(index);
            if (code === 10 || code === 13) {
                return true;
            }
        }
        return false;
    }

    function hasNonWhitespace(text, start, end) {
        for (var index = start; index < end; index++) {
            if (!isWhitespace(text.charAt(index))) {
                return true;
            }
        }
        return false;
    }

    function isMarkupStart(text, index) {
        var next = text.charAt(index + 1);
        return isNameStart(next) || next === "!" || next === "?" || (next === "/" && isNameStart(text.charAt(index + 2)));
    }

    function until(text, token, from) {
        var found = text.indexOf(token, from);
        return found < 0 ? text.length : found + token.length;
    }

    function doctypeEnd(text, from) {
        var depth = 0;
        for (var index = from; index < text.length; index++) {
            var ch = text.charAt(index);
            if (ch === "\"" || ch === "'") {
                var close = text.indexOf(ch, index + 1);
                index = close < 0 ? text.length : close;
            } else if (ch === "[") {
                depth++;
            } else if (ch === "]") {
                depth--;
            } else if (ch === ">" && depth <= 0) {
                return index + 1;
            }
        }
        return text.length;
    }

    function lexTag(text, start) {
        var length = text.length;
        var index = start + 1;
        var closing = text.charAt(index) === "/";
        if (closing) {
            index++;
        }
        var nameStart = index;
        while (index < length && !isWhitespace(text.charAt(index)) && "/>".indexOf(text.charAt(index)) < 0) {
            index++;
        }
        var tag = { type: "tag", start: start, end: length, name: text.slice(nameStart, index), closing: closing,
            selfClosing: false, attributes: [] };
        tag.lower = tag.name.toLowerCase();
        while (index < length) {
            var ch = text.charAt(index);
            if (isWhitespace(ch)) {
                index++;
                continue;
            }
            if (ch === ">") {
                index++;
                break;
            }
            if (ch === "/" && text.charAt(index + 1) === ">") {
                tag.selfClosing = true;
                index += 2;
                break;
            }
            if (ch === "<") {
                break; // an unclosed tag ends where the next one starts
            }
            var nameEnd = index;
            while (nameEnd < length && !isWhitespace(text.charAt(nameEnd)) && "=/><".indexOf(text.charAt(nameEnd)) < 0) {
                nameEnd++;
            }
            if (nameEnd === index) {
                index++; // a stray "=" or "/"
                continue;
            }
            var attribute = { name: text.slice(index, nameEnd), valueStart: -1, valueEnd: -1, quote: "" };
            var look = nameEnd;
            while (look < length && isWhitespace(text.charAt(look))) {
                look++;
            }
            index = nameEnd;
            if (text.charAt(look) === "=") {
                look++;
                while (look < length && isWhitespace(text.charAt(look))) {
                    look++;
                }
                var quote = text.charAt(look);
                attribute.valueStart = look;
                if (quote === "\"" || quote === "'") {
                    var close = text.indexOf(quote, look + 1);
                    attribute.quote = quote;
                    attribute.valueEnd = close < 0 ? length : close + 1;
                } else {
                    while (look < length && !isWhitespace(text.charAt(look)) && text.charAt(look) !== ">") {
                        look++;
                    }
                    attribute.valueEnd = look;
                }
                index = attribute.valueEnd;
            }
            tag.attributes.push(attribute);
        }
        tag.end = index;
        return tag;
    }

    // A small HTML / XML lexer for the kept parts and the checks (it does not validate). Nodes: text, raw (the content
    // of an HTML raw text element), comment, cdata, pi, doctype, tag { name, lower, closing, selfClosing, attributes }.
    function lexMarkup(text, html) {
        var nodes = [];
        var length = text.length;
        var index = 0;
        var raw = "";
        while (index < length) {
            var end;
            if (raw) {
                var closeTag = new RegExp("</" + raw + "(?=[\\s/>]|$)", "ig");
                closeTag.lastIndex = index;
                var close = closeTag.exec(text);
                end = close ? close.index : length;
                if (end > index) {
                    nodes.push({ type: "raw", start: index, end: end, name: raw });
                }
                index = end;
                raw = "";
                continue;
            }
            if (text.charAt(index) !== "<" || !isMarkupStart(text, index)) {
                end = text.indexOf("<", index + 1);
                while (end >= 0 && !isMarkupStart(text, end)) {
                    end = text.indexOf("<", end + 1);
                }
                end = end < 0 ? length : end;
                var previous = nodes[nodes.length - 1];
                if (previous && previous.type === "text" && previous.end === index) {
                    previous.end = end;
                } else {
                    nodes.push({ type: "text", start: index, end: end });
                }
                index = end;
                continue;
            }
            if (text.substr(index, 4) === "<!--") {
                nodes.push({ type: "comment", start: index, end: end = until(text, "-->", index + 4) });
            } else if (text.substr(index, 9) === "<![CDATA[") {
                nodes.push({ type: "cdata", start: index, end: end = until(text, "]]>", index + 9) });
            } else if (text.substr(index, 2) === "<?") {
                nodes.push({ type: "pi", start: index, end: end = until(text, html ? ">" : "?>", index + 2) });
            } else if (text.substr(index, 2) === "<!") {
                nodes.push({ type: "doctype", start: index, end: end = doctypeEnd(text, index + 2) });
            } else {
                var tag = lexTag(text, index);
                nodes.push(tag);
                end = Math.max(tag.end, index + 1);
                if (html && !tag.closing && !tag.selfClosing && HTML_RAW_TEXT[tag.lower]) {
                    raw = tag.lower;
                }
            }
            index = end;
        }
        return nodes;
    }

    // Pairs start and end tags: node.parent (index of the enclosing start tag or -1) and, for start tags, node.match
    // (index of the end tag or -1). In HTML void elements have no end tag and names are compared without case.
    function structureMarkup(nodes, html) {
        var stack = [];
        nodes.forEach(function(node, index) {
            node.parent = stack.length ? stack[stack.length - 1] : -1;
            if (node.type !== "tag") {
                return;
            }
            node.match = -1;
            var name = html ? node.lower : node.name;
            if (node.closing) {
                for (var depth = stack.length - 1; depth >= 0; depth--) {
                    var open = nodes[stack[depth]];
                    if ((html ? open.lower : open.name) === name) {
                        open.match = index;
                        stack.length = depth;
                        break;
                    }
                }
                node.parent = stack.length ? stack[stack.length - 1] : -1;
            } else if (!node.selfClosing && !(html && HTML_VOID[name])) {
                stack.push(index);
            }
        });
        return nodes;
    }

    function attributeValue(text, tag, name) {
        for (var index = 0; tag && tag.attributes && index < tag.attributes.length; index++) {
            var attribute = tag.attributes[index];
            if (attribute.name.toLowerCase() === name) {
                if (attribute.valueStart < 0) {
                    return "";
                }
                var value = text.slice(attribute.valueStart, attribute.valueEnd);
                return attribute.quote ? value.slice(1, value.charAt(value.length - 1) === attribute.quote ? -1 : value.length) : value;
            }
        }
        return null;
    }

    // Whether a raw text node holds JavaScript (script) or CSS (style), which are formatted and checked as such.
    function rawLanguage(text, nodes, node) {
        if (node.type !== "raw") {
            return "";
        }
        if (node.name === "style") {
            return "css";
        }
        if (node.name === "script") {
            var type = attributeValue(text, nodes[node.parent], "type");
            return type === null || JAVASCRIPT_TYPE.test(type) ? "javascript" : "";
        }
        return "";
    }

    // Sorts the spans and drops those inside (or overlapping) an earlier one.
    function outermostSpans(spans) {
        spans.sort(function(a, b) {
            return a.start - b.start || b.end - a.end;
        });
        var result = [];
        var end = -1;
        spans.forEach(function(span) {
            if (span.end > span.start && span.start >= end) {
                result.push(span);
                end = span.end;
            }
        });
        return result;
    }

    function localName(name) {
        return name.slice(name.indexOf(":") + 1);
    }

    // Whether the start tag at `index` and its end tag hold no elements (text, CDATA, comments only).
    function holdsNoElements(nodes, index) {
        for (var inner = index + 1; inner < nodes[index].match; inner++) {
            if (nodes[inner].type === "tag") {
                return false;
            }
        }
        return true;
    }

    function markupKeptSpans(text, nodes, html) {
        var spans = [];
        function keep(start, end, before, after) {
            spans.push({ start: start, end: end, before: before || "", after: after || "" });
        }
        var root = null;
        for (var first = 0; !html && first < nodes.length && !root; first++) {
            if (nodes[first].type === "tag" && !nodes[first].closing) {
                root = nodes[first];
            }
        }
        // SVG (AutoJs6 feedback-680 P39): whitespace inside <text> is rendered (between two <tspan>s a line break and
        // its indentation make a space), so a <text> element stays as written.
        var svg = !!root && localName(root.name) === "svg";
        nodes.forEach(function(node, index) {
            var multiLine = hasLineBreak(text, node.start, node.end);
            if (node.type === "comment") {
                if (multiLine) {
                    keep(node.start, node.end, "<!--", "-->");
                }
            } else if (node.type === "cdata") {
                keep(node.start, node.end);
            } else if (node.type === "pi" || node.type === "doctype") {
                if (multiLine) {
                    keep(node.start, node.end);
                }
            } else if (node.type === "text") {
                if (!html && hasNonWhitespace(text, node.start, node.end)) {
                    keep(node.start, node.end);
                }
            } else if (node.type === "tag" && !node.closing) {
                node.attributes.forEach(function(attribute) {
                    if (attribute.quote && hasLineBreak(text, attribute.valueStart, attribute.valueEnd)) {
                        keep(attribute.valueStart, attribute.valueEnd, attribute.quote, attribute.quote);
                    }
                });
                var whole = html ?
                    node.lower === "pre" || node.lower === "textarea" ||
                    (node.lower === "script" && !JAVASCRIPT_TYPE.test(attributeValue(text, node, "type") || "")) :
                    attributeValue(text, node, "xml:space") === "preserve" ||
                    (svg && localName(node.name) === "text") ||
                    // ext/beautify reads any <style> as CSS and puts a line break before its end tag (SVG, P39).
                    (localName(node.name) === "style" && node.match >= 0 && holdsNoElements(nodes, index));
                if (whole && !node.selfClosing && node.match >= 0) {
                    keep(node.start, nodes[node.match].end);
                }
            }
        });
        return spans;
    }

    // ---------------------------------------------------------------------------------------------------------------
    // Omitted end tags (AutoJs6 feedback-680 P39, Q221)
    //
    // HTML lets these end tags be left out (HTML Living Standard, 13.1.2.4 "Optional tags", and the tree construction
    // rules that end such elements): li, dt, dd, p, rt, rp, optgroup, option, colgroup, caption, thead, tbody, tfoot,
    // tr, td, th, head, body and html. ext/beautify counts only written end tags, so after each element whose end tag is
    // left out everything was indented one level deeper. impliedEndTags finds where those elements end: at a start
    // tag that ends them (the next <li>, a block element after a <p>, the next cell or row) or at the end tag of an
    // element that holds them. formatMarkup puts an end tag with a name of its own right after the element's last
    // non-whitespace character in the copy that ext/beautify formats, as if it had been written there, and takes it
    // out of the result again: it changes the indentation only, never the code. A document these rules do not cover
    // (an end tag that closes nothing, an element without an optional end tag left open inside another one, <p> left
    // open inside <a> and the like) gets no inferred end tags at all and is formatted as before.

    var P_ENDING_STARTS = ("address article aside blockquote details dialog div dl fieldset figcaption figure footer " +
        "form h1 h2 h3 h4 h5 h6 header hgroup hr main menu nav ol p pre search section table ul").split(" ");
    // Start tag -> rules tried in order. A rule ends the open elements from the innermost one down to the deepest one
    // in `ends`, as long as each of them is in `ends` or `through`.
    var IMPLIED_END_RULES = (function() {
        var rules = {};
        function names(list) {
            var map = {};
            list.forEach(function(name) {
                map[name] = true;
            });
            return map;
        }
        function add(starts, ends, through) {
            starts.forEach(function(name) {
                (rules[name] = rules[name] || []).push({ ends: names(ends), through: names(through) });
            });
        }
        add(["li"], ["li"], ["p"]);
        add(["dt", "dd"], ["dt", "dd"], ["p"]);
        add(["option"], ["option"], []);
        add(["optgroup"], ["option", "optgroup"], []);
        add(["rt", "rp"], ["rt", "rp"], []);
        add(["td", "th"], ["td", "th"], ["p"]);
        add(["tr"], ["tr", "colgroup", "caption"], ["td", "th", "p"]);
        add(["thead", "tbody", "tfoot"], ["thead", "tbody", "tfoot", "colgroup", "caption"], ["tr", "td", "th", "p"]);
        add(["body"], ["head"], []);
        add(P_ENDING_STARTS.concat(["li", "dt", "dd"]), ["p"], []);
        return rules;
    })();
    // Elements whose end tag may be left out when the element that holds them ends.
    var ENDED_WITH_PARENT = {};
    "li dt dd p rt rp optgroup option colgroup caption thead tbody tfoot tr td th head body html".split(" ")
        .forEach(function(name) {
            ENDED_WITH_PARENT[name] = true;
        });
    // A <p> inside these may not leave out its end tag.
    var P_KEEPS_END_IN = { a: true, audio: true, del: true, ins: true, map: true, noscript: true, video: true };
    // What may stand in <head> before an element ends it.
    var HEAD_CONTENT = { base: true, basefont: true, bgsound: true, link: true, meta: true, noscript: true,
        script: true, style: true, template: true, title: true };

    // Offset right after the last non-whitespace character before `offset`.
    function contentEnd(text, offset) {
        while (offset > 0 && isWhitespace(text.charAt(offset - 1))) {
            offset--;
        }
        return offset;
    }

    // { ends: [{ at, name }] } in document order (the innermost element first where several end at one place), or
    // { ends: [], skipped: reason } when the document does something the rules here do not cover.
    function impliedEndTags(text, nodes) {
        var stack = [];
        var ends = [];
        function endAt(index, offset) {
            // stack[index] and everything inside it end at `offset`, the innermost first
            var at = contentEnd(text, offset);
            for (var depth = stack.length - 1; depth >= index; depth--) {
                ends.push({ at: at, name: stack[depth].lower });
            }
            stack.length = index;
        }
        function foreign() {
            return stack.some(function(open) {
                return open.lower === "svg" || open.lower === "math";
            });
        }
        for (var index = 0; index < nodes.length; index++) {
            var node = nodes[index];
            if (node.type !== "tag") {
                continue;
            }
            var name = node.lower;
            if (node.closing) {
                var open = stack.length - 1;
                while (open >= 0 && stack[open].lower !== name) {
                    open--;
                }
                if (open < 0) {
                    return { ends: [], skipped: "</" + node.name + "> ends no open element" };
                }
                for (var inner = stack.length - 1; inner > open; inner--) {
                    var element = stack[inner].lower;
                    if (!ENDED_WITH_PARENT[element] ||
                        (element === "p" && (P_KEEPS_END_IN[stack[inner - 1].lower] || stack[inner - 1].lower.indexOf("-") > 0))) {
                        return { ends: [], skipped: "<" + stack[inner].name + "> is left open inside <" + stack[open].name + ">" };
                    }
                }
                endAt(open + 1, node.start);
                stack.length = open;
                continue;
            }
            if (!foreign()) {
                if (stack.length && stack[stack.length - 1].lower === "head" && !HEAD_CONTENT[name]) {
                    endAt(stack.length - 1, node.start);
                }
                var rules = IMPLIED_END_RULES[name] || [];
                for (var r = 0; r < rules.length; r++) {
                    var found = -1;
                    for (var depth = stack.length - 1; depth >= 0; depth--) {
                        var current = stack[depth].lower;
                        if (rules[r].ends[current]) {
                            found = depth;
                        } else if (!rules[r].through[current]) {
                            break;
                        }
                    }
                    if (found >= 0) {
                        endAt(found, node.start);
                        break;
                    }
                }
            }
            if (!node.selfClosing && !HTML_VOID[name]) {
                stack.push(node);
            }
        }
        return { ends: ends };
    }

    // The end tags to put into the copy for ext/beautify: { insertions: [{ at, text }], tags }, names unique in `text`.
    function impliedEndInsertions(text, ends) {
        var prefix;
        do {
            prefix = "autojs6-implied-" + Math.floor(Math.random() * 0x7fffffff).toString(36) + "-";
        } while (text.indexOf(prefix) >= 0);
        var insertions = ends.map(function(end, index) {
            return { at: end.at, text: "</" + prefix + index + ">" };
        });
        return { insertions: insertions, tags: insertions.map(function(insertion) {
            return insertion.text;
        }) };
    }

    // Takes the inferred end tags out of the formatted text again, with the line each one leaves empty; null when one
    // is missing or was changed.
    function removeImpliedEndTags(text, tags) {
        for (var index = 0; index < tags.length; index++) {
            var tag = tags[index];
            var found = text.indexOf(tag);
            if (found < 0 || text.indexOf(tag, found + tag.length) >= 0) {
                return null;
            }
            var lineStart = text.lastIndexOf("\n", found - 1) + 1;
            var lineEnd = text.indexOf("\n", found + tag.length);
            if (lineEnd < 0) {
                lineEnd = text.length;
            }
            var rest = text.slice(lineStart, found) + text.slice(found + tag.length, lineEnd);
            if (/\S/.test(rest)) {
                text = text.slice(0, found) + text.slice(found + tag.length);
            } else if (lineEnd < text.length) {
                text = text.slice(0, lineStart) + text.slice(lineEnd + 1);
            } else {
                text = text.slice(0, Math.max(0, lineStart - 1)) + text.slice(lineEnd);
            }
        }
        return text;
    }

    function cssStringEnd(text, start, limit) {
        var quote = text.charAt(start);
        for (var index = start + 1; index < limit; index++) {
            var ch = text.charAt(index);
            if (ch === "\\") {
                index++;
            } else if (ch === quote) {
                return index + 1;
            } else if (ch === "\n") {
                return index; // an unescaped line break ends a bad string
            }
        }
        return limit;
    }

    function cssCommentEnd(text, start, limit) {
        var close = text.indexOf("*/", start + 2);
        return close < 0 || close + 2 > limit ? limit : close + 2;
    }

    function cssKeptSpans(text) {
        var spans = [];
        for (var index = 0; index < text.length; index++) {
            var ch = text.charAt(index);
            var end = -1;
            if (ch === "/" && text.charAt(index + 1) === "*") {
                end = cssCommentEnd(text, index, text.length);
            } else if (ch === "\"" || ch === "'") {
                end = cssStringEnd(text, index, text.length);
            }
            if (end >= 0) {
                if (hasLineBreak(text, index, end)) {
                    spans.push({ start: index, end: end, before: ch === "/" ? "/*" : ch, after: ch === "/" ? "*/" : ch });
                }
                index = end - 1;
            }
        }
        return spans;
    }

    // The names of the XML elements that only hold elements here (ext/beautify breaks lines inside them).
    function xmlBlockNames(text, nodes) {
        var names = {};
        nodes.forEach(function(node) {
            if (node.parent < 0) {
                return;
            }
            var name = nodes[node.parent].name;
            var entry = names[name] || (names[name] = { elements: false, text: false });
            if (node.type === "tag" && !node.closing) {
                entry.elements = true;
                if (attributeValue(text, node, "xml:space") === "preserve") {
                    var own = names[node.name] || (names[node.name] = { elements: false, text: false });
                    own.text = true;
                }
            } else if (node.type === "cdata" || (node.type === "text" && hasNonWhitespace(text, node.start, node.end))) {
                entry.text = true;
            }
        });
        return Object.keys(names).filter(function(name) {
            return names[name].elements && !names[name].text;
        });
    }

    // ext/beautify does not count "<" of a void element but counts its "/>" as the end of one; "/" and ">" apart keep
    // the depth and the original spacing ("<br/>" stays, "<img src=a />" too).
    function splitSelfClosedVoids(tokens, state, voids) {
        var result = [];
        tokens.forEach(function(token) {
            var type = String(token.type || "");
            if (/tag-name\.xml$/.test(type)) {
                state.tag = String(token.value);
            }
            if (token.value === "/>" && /tag-close\.xml$/.test(type) && voids.indexOf(state.tag) >= 0) {
                result.push({ type: "meta.tag.punctuation.self-close.autojs6", value: "/" });
                result.push({ type: "meta.tag.punctuation.tag-close.xml", value: ">" });
            } else {
                result.push({ type: token.type, value: token.value });
            }
        });
        return result;
    }

    function ownersOf(length, nodes) {
        var owners = new Array(length);
        nodes.forEach(function(node, index) {
            for (var offset = node.start; offset < node.end && offset < length; offset++) {
                owners[offset] = index;
            }
        });
        return owners;
    }

    // 1 for the characters of quoted attribute values, 2 for unquoted ones.
    function attributeValueMap(length, nodes) {
        var values = new Array(length);
        nodes.forEach(function(node) {
            if (node.type !== "tag") {
                return;
            }
            node.attributes.forEach(function(attribute) {
                for (var offset = attribute.valueStart; attribute.valueStart >= 0 && offset < attribute.valueEnd; offset++) {
                    values[offset] = attribute.quote ? 1 : 2;
                }
            });
        });
        return values;
    }

    function tagGapAllowed(original, a, b, removed, values) {
        if (values[a] && values[b]) {
            return false; // inside a value
        }
        var left = original.charAt(a);
        var right = original.charAt(b);
        if (left === "=" || right === "=") {
            return true;
        }
        if (right === ">" || (right === "/" && original.charAt(b + 1) === ">")) {
            // "src=a />" -> "src=a/>" would make the value "a/"
            return !(removed && right === "/" && values[a] === 2);
        }
        return false;
    }

    function inHtmlHead(nodes, node) {
        for (var parent = node.parent; parent >= 0; parent = nodes[parent].parent) {
            if (nodes[parent].lower === "head") {
                return true;
            }
        }
        return false;
    }

    function htmlBreakSafe(nodes, node) {
        return node.type === "doctype" || (node.type === "tag" && (!!HTML_BREAK_SAFE[node.lower] || inHtmlHead(nodes, node)));
    }

    function isXmlMarkup(node) {
        return node.type === "tag" || node.type === "comment" || node.type === "pi" || node.type === "doctype";
    }

    function isXmlText(node) {
        return node.type === "text" || node.type === "cdata";
    }

    // The whitespace rules of HTML / XML outside scripts and styles (see above); null or a failure. In XML the
    // whitespace next to text or CDATA belongs to the text and must stay as it is (a line break added before an end
    // tag would join it; DOMParser cannot tell when the document does not parse).
    function checkMarkupGaps(original, result, originalPositions, resultPositions, nodes, html) {
        var owners = ownersOf(original.length, nodes);
        var values = attributeValueMap(original.length, nodes);
        var languages = nodes.map(function(node) {
            return rawLanguage(original, nodes, node);
        });
        for (var k = 0; k + 1 < originalPositions.length; k++) {
            var a = originalPositions[k];
            var b = originalPositions[k + 1];
            var leftIndex = owners[a];
            var rightIndex = owners[b];
            var left = nodes[leftIndex];
            var right = nodes[rightIndex];
            var removed = b - a > 1;
            var resultGap = resultPositions[k + 1] - resultPositions[k] > 1;
            if (!html && (isXmlText(left) || isXmlText(right)) &&
                original.slice(a + 1, b) !== result.slice(resultPositions[k] + 1, resultPositions[k + 1])) {
                var textLine = lineOf(original, b);
                return failure("code-changed", textLine, "the result would change the code at line " + textLine +
                    " (whitespace changed in the text)", textLine);
            }
            if (removed === resultGap) {
                continue;
            }
            var allowed;
            if (leftIndex === rightIndex) {
                allowed = left.type === "tag" ? tagGapAllowed(original, a, b, removed, values) : !!languages[leftIndex];
            } else if (languages[leftIndex] || languages[rightIndex]) {
                allowed = true; // the edges of a script or a style
            } else if (html) {
                allowed = htmlBreakSafe(nodes, left) || htmlBreakSafe(nodes, right);
            } else {
                allowed = isXmlMarkup(left) && isXmlMarkup(right);
            }
            if (!allowed) {
                var line = lineOf(original, b);
                return failure("code-changed", line, "the result would change the code at line " + line + " (whitespace " +
                    (removed ? "removed" : "added") + (left.type === "tag" && leftIndex === rightIndex ? " in a tag" :
                        " in " + (html ? "the page text" : "the text")) + ")", line);
            }
        }
        return null;
    }

    // Characters next to which CSS whitespace may change (see above), for original[from, to).
    function cssGapMap(text, from, to) {
        var safe = {};
        var blocks = [];
        var prelude = "";
        var declarationStart = true;
        var declarationName = "";
        for (var index = from; index < to; index++) {
            var ch = text.charAt(index);
            var end = -1;
            if (ch === "/" && text.charAt(index + 1) === "*") {
                end = cssCommentEnd(text, index, to);
                for (var c = index; c < end; c++) {
                    safe[c] = true;
                }
            } else if (ch === "\"" || ch === "'") {
                end = cssStringEnd(text, index, to);
            }
            if (end >= 0) {
                index = end - 1;
                declarationStart = false;
                continue;
            }
            var inDeclarations = blocks.length > 0 && blocks[blocks.length - 1];
            if (ch === "{" || ch === "}" || ch === ";" || ch === ",") {
                safe[index] = true;
                if (ch === "{") {
                    blocks.push(prelude ? !CSS_RULE_BLOCKS.test(prelude) : true);
                } else if (ch === "}") {
                    blocks.pop();
                }
                prelude = "";
                declarationStart = true;
                declarationName = "";
                continue;
            }
            if (isWhitespace(ch)) {
                continue;
            }
            if (ch === "@" && !prelude) {
                var name = /^@([-\w]+)/.exec(text.slice(index, Math.min(to, index + 40)));
                prelude = name ? name[1] : "?";
            }
            if (prelude) {
                if (ch === "(" || ch === ")" || ch === ":") {
                    safe[index] = true;
                }
            } else if (inDeclarations) {
                if (declarationStart && ch === ":" && /^-*[A-Za-z_][-\w]*$/.test(declarationName)) {
                    safe[index] = true; // the colon of "name: value"
                } else if (ch === "!") {
                    safe[index] = true;
                }
                if (declarationStart && ch !== ":") {
                    declarationName += ch;
                } else {
                    declarationStart = false;
                }
            } else if (ch === ">" || ch === "+" || ch === "~") {
                safe[index] = true;
            }
        }
        return safe;
    }

    function checkCssGaps(original, originalPositions, resultPositions, from, to) {
        var safe = cssGapMap(original, from, to);
        for (var k = 0; k + 1 < originalPositions.length; k++) {
            var a = originalPositions[k];
            var b = originalPositions[k + 1];
            if (a < from || b >= to) {
                continue;
            }
            var removed = b - a > 1;
            if (removed === resultPositions[k + 1] - resultPositions[k] > 1 || safe[a] || safe[b]) {
                continue;
            }
            var line = lineOf(original, b);
            return failure("code-changed", line, "the result would change the code at line " + line + " (whitespace " +
                (removed ? "removed" : "added") + " in CSS)", line);
        }
        return null;
    }

    // The positions of the non-whitespace characters k with from <= positions[k] < to: [first k, end k).
    function positionRange(positions, from, to) {
        function firstAtOrAfter(offset) {
            var low = 0;
            var high = positions.length;
            while (low < high) {
                var middle = (low + high) >> 1;
                if (positions[middle] < offset) {
                    low = middle + 1;
                } else {
                    high = middle;
                }
            }
            return low;
        }
        return [firstAtOrAfter(from), firstAtOrAfter(to)];
    }

    function normalizeCss(value, selector) {
        var tight = selector ? ">+~,()" : ",()/:";
        var out = "";
        var space = false;
        value = String(value || "");
        for (var index = 0; index < value.length; index++) {
            var ch = value.charAt(index);
            if (isWhitespace(ch)) {
                space = true;
                continue;
            }
            if (space && out && tight.indexOf(ch) < 0 && tight.indexOf(out.charAt(out.length - 1)) < 0) {
                out += " ";
            }
            space = false;
            if (ch === "\"" || ch === "'") {
                var end = cssStringEnd(value, index, value.length);
                out += value.slice(index, end);
                index = end - 1;
            } else {
                out += ch;
            }
        }
        return out;
    }

    function cssRuleKey(rule) {
        var parts = [String(rule.type)];
        if (rule.selectorText != null) {
            parts.push("S" + normalizeCss(rule.selectorText, true));
        }
        if (rule.media && rule.media.mediaText != null) {
            parts.push("M" + normalizeCss(rule.media.mediaText, false));
        }
        if (rule.conditionText != null) {
            parts.push("C" + normalizeCss(rule.conditionText, false));
        }
        if (rule.name != null) {
            parts.push("N" + rule.name);
        }
        if (rule.keyText != null) {
            parts.push("K" + normalizeCss(rule.keyText, false));
        }
        if (rule.href != null) {
            parts.push("H" + rule.href);
        }
        if (rule.style) {
            var declarations = [];
            for (var index = 0; index < rule.style.length; index++) {
                var property = rule.style[index];
                declarations.push(property + ":" + normalizeCss(rule.style.getPropertyValue(property), false) +
                    (rule.style.getPropertyPriority(property) ? "!" : ""));
            }
            parts.push("D" + declarations.join(";"));
        }
        if (rule.cssRules) {
            parts.push("[" + Array.prototype.map.call(rule.cssRules, cssRuleKey).join("|") + "]");
        }
        if (parts.length === 1) {
            parts.push("X" + normalizeCss(rule.cssText, false));
        }
        return parts.join("\u0001");
    }

    // The CSSOM of a style sheet as one string, or { unavailable } when the WebView cannot build one.
    function cssKey(text) {
        function keyOf(rules) {
            return { key: Array.prototype.map.call(rules, cssRuleKey).join("\u0002") };
        }
        var Sheet = global.CSSStyleSheet;
        if (typeof Sheet === "function") {
            try {
                var sheet = new Sheet();
                if (typeof sheet.replaceSync === "function") {
                    sheet.replaceSync(text); // @import rules are ignored, never fetched
                    return keyOf(sheet.cssRules);
                }
            } catch (ignore) {
                // Use a <style> element.
            }
        }
        var doc = global.document;
        if (/@import/i.test(text)) {
            return { unavailable: "no constructable style sheets, and a <style> element would fetch @import" };
        }
        if (!doc || !doc.head || typeof doc.createElement !== "function") {
            return { unavailable: "no document to parse CSS" };
        }
        var style = doc.createElement("style");
        style.setAttribute("media", "not all");
        style.textContent = text;
        doc.head.appendChild(style);
        try {
            return style.sheet && style.sheet.cssRules ? keyOf(style.sheet.cssRules) : { unavailable: "no CSSOM" };
        } finally {
            doc.head.removeChild(style);
        }
    }

    // The document as DOMParser reads it, as one string; { error } when XML does not parse.
    function markupKey(text, html) {
        if (typeof global.DOMParser !== "function") {
            return { unavailable: "DOMParser is not available" };
        }
        var doc;
        try {
            doc = new global.DOMParser().parseFromString(text, html ? "text/html" : "application/xml");
        } catch (error) {
            return { error: errorText(error) };
        }
        if (!html) {
            var errors = doc.getElementsByTagName("parsererror");
            if (errors.length) {
                return { error: String(errors[0].textContent || "parser error").replace(/\s+/g, " ") };
            }
        }
        var parts = [];
        function walk(node, exact) {
            var children = node.childNodes;
            for (var index = 0; index < children.length; index++) {
                var child = children[index];
                switch (child.nodeType) {
                    case 1: {
                        var name = child.nodeName;
                        var lower = name.toLowerCase();
                        var attributes = [];
                        for (var a = 0; a < child.attributes.length; a++) {
                            attributes.push(child.attributes[a].name + "=" + JSON.stringify(child.attributes[a].value));
                        }
                        parts.push("<" + name + " " + attributes.join(" "));
                        if (html && (lower === "script" || lower === "style")) {
                            parts.push(lower); // checked as JavaScript / CSS
                        } else {
                            walk(child, exact || (html && (lower === "pre" || lower === "textarea")));
                        }
                        parts.push(">");
                        break;
                    }
                    case 3: {
                        var data = child.data;
                        if (exact) {
                            parts.push("T" + data);
                        } else if (html) {
                            data = data.replace(/\s+/g, " ").replace(/^ | $/g, "");
                            if (data) {
                                parts.push("T" + data);
                            }
                        } else if (/\S/.test(data)) {
                            parts.push("T" + data);
                        }
                        break;
                    }
                    case 4:
                        parts.push("C" + child.data);
                        break;
                    case 7:
                        parts.push("P" + child.target + " " + child.data);
                        break;
                    case 8:
                        parts.push("M" + child.data);
                        break;
                    case 10:
                        parts.push("D" + child.name + " " + child.publicId + " " + child.systemId);
                        break;
                    default:
                        break;
                }
            }
        }
        walk(doc, false);
        return { key: parts.join("\u0001") };
    }

    function identity(text) {
        return text;
    }

    // The line of the original where the formatted text starts to differ in meaning (0 when not found).
    function changedLine(original, result, differs) {
        return findBrokenLine(original, result, nonWhitespacePositions(original), nonWhitespacePositions(result),
            function(text) {
                return differs(text) ? {} : null;
            }, identity);
    }

    // Formats HTML, XML or CSS; { ok, text, changed } or { ok: false, failure }.
    function formatMarkup(original, language, scanSession, mode, modeId, tabString, extension, report) {
        var html = language === "html";
        var css = language === "css";
        var nodes = css ? [] : structureMarkup(lexMarkup(original, html), html);
        var spans = css ? cssKeptSpans(original) : markupKeptSpans(original, nodes, html);
        var scripts = [];
        if (html) {
            nodes.forEach(function(node) {
                if (rawLanguage(original, nodes, node) === "javascript") {
                    scripts.push(node);
                }
            });
            scanSpans(scanSession, original).templates.forEach(function(template) {
                var inScript = scripts.some(function(script) {
                    return template[0] >= script.start && template[1] <= script.end;
                });
                if (inScript) {
                    spans.push({ start: template[0], end: template[1], before: "\"", after: "\"" });
                }
            });
        }
        spans = outermostSpans(spans);
        report.kept = spans.length;

        var voids = (extension.singletonTags || []).slice();
        var xmlBlocks = language === "xml" ? xmlBlockNames(original, nodes) : null;
        // ext/beautify on a copy with the kept parts replaced (and the inferred end tags put in); null when the result
        // lost a kept part (lost: true) or an inferred end tag.
        function run(insertions, tags) {
            var protectedText = protectSpans(original, spans, "__autojs6_kept_", insertions);
            if (protectedText === null) {
                return null;
            }
            var counter = { joined: 0 };
            var state = { tag: "" };
            var scratch = createScratchSession(protectedText.text, mode, modeId, tabString, html ? function(tokens) {
                return joinOperatorTokens(splitSelfClosedVoids(tokens, state, voids), counter);
            } : null);
            var blockTags = extension.blockTags;
            var singletonTags = extension.singletonTags;
            if (xmlBlocks) {
                extension.blockTags = xmlBlocks;
                extension.singletonTags = [];
            }
            var formatStarted = now();
            try {
                extension.beautify(scratch);
            } finally {
                extension.blockTags = blockTags;
                extension.singletonTags = singletonTags;
            }
            report.formatMs += Math.round(now() - formatStarted);
            report.joinedOperators = counter.joined;
            var restored = restoreSpans(scratch.getValue(), protectedText);
            if (restored === null) {
                return { lost: true };
            }
            var text = tags.length ? removeImpliedEndTags(restored, tags) : restored;
            return text === null ? null : { text: text };
        }

        function check(formatted) {
            var originalPositions = nonWhitespacePositions(original);
            var resultPositions = nonWhitespacePositions(formatted);
            var tokenFailure = checkSameCharacters(original, formatted, originalPositions, resultPositions) ||
                (css ? checkCssGaps(original, originalPositions, resultPositions, 0, original.length) :
                    checkMarkupGaps(original, formatted, originalPositions, resultPositions, nodes, html));
            nodes.forEach(function(node) {
                var raw = !tokenFailure && rawLanguage(original, nodes, node);
                if (raw) {
                    var range = positionRange(originalPositions, node.start, node.end);
                    tokenFailure = raw === "javascript" ?
                        checkTokens(original, formatted, originalPositions.slice(range[0], range[1]),
                            resultPositions.slice(range[0], range[1])) :
                        checkCssGaps(original, originalPositions, resultPositions, node.start, node.end);
                }
            });
            if (tokenFailure) {
                report.tokenCheck = "failed";
                return { ok: false, failure: tokenFailure };
            }
            report.tokenCheck = "passed";

            var semanticFailure = css ? checkCssMeaning(original, formatted, report) :
                checkMarkupMeaning(original, formatted, originalPositions, resultPositions, nodes, html, report);
            if (semanticFailure) {
                return { ok: false, failure: semanticFailure };
            }
            return { ok: true, text: formatted, changed: formatted !== original };
        }

        var lostPart = { ok: false, failure: failure("engine-error", "", "a part kept as written was lost while formatting", 0) };
        if (html) {
            var implied = impliedEndTags(original, nodes);
            report.impliedEnds = implied.ends.length;
            report.impliedEndsSkipped = implied.skipped || "";
            if (implied.ends.length) {
                var inserted = impliedEndInsertions(original, implied.ends);
                var withEnds = run(inserted.insertions, inserted.tags);
                var checked = withEnds && !withEnds.lost ? check(withEnds.text) : null;
                if (checked && checked.ok) {
                    return checked;
                }
                // Formatted as before: the inferred end tags only ever change the indentation.
                report.impliedEnds = 0;
                report.impliedEndsSkipped = checked ? "the result with the inferred end tags did not pass the checks (" +
                    checked.failure.code + ")" : "an inferred end tag could not be placed or was changed";
                report.syntaxCheck = "";
                report.syntaxParser = "";
                report.syntaxSkipReason = "";
            }
        }
        var outcome = run([], []);
        return outcome === null || outcome.lost ? lostPart : check(outcome.text);
    }

    function checkCssMeaning(original, formatted, report) {
        report.syntaxParser = "CSSOM";
        var before = cssKey(original);
        if (before.unavailable) {
            report.syntaxCheck = "skipped";
            report.syntaxSkipReason = before.unavailable;
            return null;
        }
        if (cssKey(formatted).key === before.key) {
            report.syntaxCheck = "passed";
            return null;
        }
        report.syntaxCheck = "failed";
        var line = changedLine(original, formatted, function(text) {
            return cssKey(text).key !== before.key;
        });
        return failure("code-changed", line ? line : "", "the result would change the CSS" + (line ? " at line " + line : ""), line);
    }

    function checkMarkupMeaning(original, formatted, originalPositions, resultPositions, nodes, html, report) {
        report.syntaxParser = "DOMParser";
        var before = markupKey(original, html);
        if (before.unavailable || before.error) {
            report.syntaxCheck = "skipped";
            report.syntaxSkipReason = before.unavailable || "the original does not parse with DOMParser: " +
                String(before.error).slice(0, 200);
        } else {
            var after = markupKey(formatted, html);
            if (after.error || after.key !== before.key) {
                report.syntaxCheck = "failed";
                var line = changedLine(original, formatted, function(text) {
                    var key = markupKey(text, html);
                    return !!key.error || key.key !== before.key;
                });
                if (after.error) {
                    return failure("output-invalid", line, "the result would have a syntax error" + (line ? " at line " + line : "") +
                        " (" + String(after.error).slice(0, 200) + ")", line);
                }
                return failure("code-changed", line ? line : "", "the result would change the " + (html ? "page" : "document") +
                    (line ? " at line " + line : ""), line);
            }
            report.syntaxCheck = "passed";
        }
        if (!html) {
            return null;
        }
        // Scripts and styles: the same raw nodes in the same order (the characters and tags did not change).
        var resultNodes = structureMarkup(lexMarkup(formatted, true), true);
        var originalRaws = nodes.filter(function(node) {
            return !!rawLanguage(original, nodes, node);
        });
        var resultRaws = resultNodes.filter(function(node) {
            return !!rawLanguage(formatted, resultNodes, node);
        });
        if (originalRaws.length !== resultRaws.length) {
            var lost = lineOf(original, (originalRaws[resultRaws.length] || originalRaws[0] || { start: 0 }).start);
            return failure("code-changed", lost, "the result would change the code at line " + lost, lost);
        }
        for (var index = 0; index < originalRaws.length; index++) {
            var node = originalRaws[index];
            var source = original.slice(node.start, node.end);
            var output = formatted.slice(resultRaws[index].start, resultRaws[index].end);
            var base = lineOf(original, node.start) - 1;
            if (rawLanguage(original, nodes, node) === "javascript") {
                var parser = createParser("javascript", "");
                if (!parser.parse(source) && parser.parse(output)) {
                    var error = parser.parse(output);
                    var inner = findBrokenLine(source, output, nonWhitespacePositions(source),
                        nonWhitespacePositions(output), parser.parse, identity);
                    var scriptLine = inner ? base + inner : lineOf(original, node.start);
                    report.syntaxCheck = "failed";
                    return failure("output-invalid", scriptLine, "the result would have a syntax error at line " + scriptLine +
                        " (" + String(error.message).slice(0, 200) + ")", scriptLine);
                }
            } else {
                var sheet = cssKey(source);
                if (!sheet.unavailable && cssKey(output).key !== sheet.key) {
                    var styleInner = changedLine(source, output, function(text) {
                        return cssKey(text).key !== sheet.key;
                    });
                    var styleLine = styleInner ? base + styleInner : lineOf(original, node.start);
                    report.syntaxCheck = "failed";
                    return failure("code-changed", styleLine, "the result would change the CSS at line " + styleLine, styleLine);
                }
            }
        }
        return null;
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
        // The document's mode by its path (the bridge passes it), also while the session shows plain text.
        var modeId = String(options.modeId || activeModeId(session));
        var language = SUPPORTED_MODES[modeId] || "";
        var report = {
            outcome: "",
            mode: modeId,
            language: language,
            length: 0,
            templates: 0,
            kept: 0,
            impliedEnds: 0,
            impliedEndsSkipped: "",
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
        if (language === "html" || language === "xml" || language === "css") {
            return done(formatMarkup(original, language, scanSession, mode, modeId, tabString, beautifyExtension, report));
        }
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
        var formatted = restoreSpans(scratch.getValue(), protectedText);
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
