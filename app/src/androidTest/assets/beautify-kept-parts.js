/*
 * AutoJs6 feedback-680 P38, AceBeautifyDeviceTest: the parts of an HTML, XML or CSS document that "Format code" must
 * keep as written, read by the WebView itself (tools/ace-lsp/verify-ace-bridge.mjs, keptParts, does the same in jsdom).
 * HTML and XML: every attribute, comment, processing instruction and CDATA section, the text of <pre>, <textarea> and
 * of scripts that are not JavaScript, and every XML text node that is not only whitespace. CSS: the comments, strings
 * and url() values. Called as (<this function>)(text, kind).
 */
function (text, kind) {
    var BACKSLASH = String.fromCharCode(92);
    var NEWLINE = String.fromCharCode(10);
    var parts = [];
    if (kind === "css") {
        var index = 0;
        while (index < text.length) {
            var c = text.charAt(index);
            var end;
            if (c === "/" && text.charAt(index + 1) === "*") {
                end = text.indexOf("*/", index + 2);
                end = end < 0 ? text.length : end + 2;
                parts.push("comment " + text.slice(index, end));
            } else if (c === '"' || c === "'") {
                end = index + 1;
                while (end < text.length && text.charAt(end) !== c && text.charAt(end) !== NEWLINE) {
                    end += text.charAt(end) === BACKSLASH ? 2 : 1;
                }
                end = Math.min(end + 1, text.length);
                parts.push("string " + text.slice(index, end));
            } else if (text.substr(index, 4).toLowerCase() === "url(") {
                end = text.indexOf(")", index);
                end = end < 0 ? text.length : end + 1;
                parts.push("url " + text.slice(index, end));
            } else {
                end = index + 1;
            }
            index = end;
        }
        return parts;
    }
    var doc = new DOMParser().parseFromString(text, kind === "html" ? "text/html" : "application/xml");
    function isJavaScript(element) {
        var type = element.getAttribute("type");
        return type === null || /^\s*(?:(?:text|application)\/(?:x-)?(?:java|ecma)script|module)?\s*$/i.test(type);
    }
    function walk(node) {
        for (var i = 0; i < node.childNodes.length; i++) {
            var child = node.childNodes[i];
            if (child.nodeType === 1) {
                for (var a = 0; a < child.attributes.length; a++) {
                    parts.push("attribute " + child.attributes[a].name + "=" + child.attributes[a].value);
                }
                var name = child.nodeName.toLowerCase();
                if (kind === "html" && (name === "pre" || name === "textarea")) {
                    parts.push(name + " " + child.textContent);
                } else if (kind === "html" && name === "script") {
                    if (!isJavaScript(child)) parts.push("script " + child.textContent);
                } else if (!(kind === "html" && name === "style")) {
                    walk(child);
                }
            } else if (child.nodeType === 3) {
                if (kind === "xml" && child.data.trim() !== "") parts.push("text " + child.data);
            } else if (child.nodeType === 4) {
                parts.push("cdata " + child.data);
            } else if (child.nodeType === 7) {
                parts.push("pi " + child.target + " " + child.data);
            } else if (child.nodeType === 8) {
                parts.push("comment " + child.data);
            }
        }
    }
    walk(doc);
    return parts;
}
