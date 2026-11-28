# Format code: ext/beautify with checks

Since 2.51.0 (AutoJs6 feedback-680 P36; HTML, XML and CSS since P38; SVG and HTML with omitted end tags since P39).
"Format code" still uses `ace/ext/beautify` of the pinned ace-builds 1.44.0,
whose file stays byte-identical to the npm tarball (`Roadmap-Ace-1.44.0.md` X-2). Everything else happens around it, in
`app/src/main/assets/editor/ace-builds-1.44.0/autojs6/autojs6_beautify.js` (loaded right after `ext-beautify.js`):

| File | Part |
| --- | --- |
| `autojs6/autojs6_beautify.js` | languages, template placeholders, operator tokens, the checks, the report |
| `autojs6/autojs6_ace_bridge.js` (`beautify`) | loads a missing mode, sends the report, applies the result or reports why not |
| `core/AceBeautifyFailures.kt` | localizes the reason for the host, records the report in the runtime event history |
| `res/values*/strings.xml` | `text_beautify_failure_*` in the 11 languages of the plugin |
| `src-min-noconflict/mode-html.js`, `mode-xml.js`, `mode-css.js` | upstream modes: tokenize for formatting (P38), and since P39 also the display modes of these files (see "Display modes") |

## Why

2.50.0 called `ace/ext/beautify` and replaced the document with whatever it wrote:

- Ace 1.44.0 tokenizes `??=` as `??` and `=`, and `n |= 1` as ` |` (a text token) and `=`; ext/beautify wrote `?? =`
  and `| =`, which do not parse (AutoJs6 feedback-680 F48).
- It re-indents and trims every line, also the lines inside template literals, which changes the strings.
- It does the same to every language: Python lost its indentation (and with it the code's meaning), Lua and plain
  text too.
- Nothing was checked and nothing was said when the result was broken.

## What happens now

1. Only the modes `ace/mode/javascript`, `jsx`, `typescript`, `tsx`, `json`, `html`, `xml` and `css` are formatted:
   `.html` / `.htm` as HTML, `.xml` and `.svg` as XML, `.css` as CSS. The mode is the one the bridge resolves from the
   document path (`resolveAceMode`, passed as `modeId`), also while the session shows another one (the long line
   safety mode shows plain text); formatting never changes the mode the editor shows. Any other language (Python, Lua,
   plain text and the rest) is refused with `[unsupported-language:<extension>]` and the text stays as it is (AutoJs6
   feedback-680 Q207: P36 started with JavaScript, TypeScript and JSON, P38 added HTML, XML and CSS after checking
   their output, P39 added SVG (Q220); see "HTML, XML, SVG and CSS" below). Steps 3 to 7 are those of JavaScript,
   TypeScript and JSON.
2. When the session shows another mode (the long line safety mode shows plain text), the language's mode is loaded
   with `ace.config.loadModule` first and the formatting runs once it is there.
3. The document's tokens give the spans of the template literals (from `string.quasi.start` to the matching
   `string.quasi.end`, nested `${}` included) and of XML (JSX, E4X, AutoJs6 ui layouts).
4. Each template literal is replaced by a string placeholder `"__autojs6_template_<random>_<n>__"`, so ext/beautify
   formats the code around it and never sees the template's lines; the literals are put back exactly as written.
5. ext/beautify runs on a scratch session: an object with the methods ext/beautify and `TokenIterator` call
   (`getLength`, `getLine`, `getTokens`, `getTokenAt`, `getTabString`, `getValue`, `doc.setValue`, `$modeId`), no
   worker, no undo history and no document events. Its tokens come from the mode's tokenizer, with `X` followed by `=`
   joined into one `keyword.operator` token `X=` for `X` in `??`, `|`, `||`, `&&`, `&`, `^`, `**`, `*`, `%`, `+`, `-`
   (`<` and `>` stay apart: `Array<number>=` in TypeScript is a type argument followed by `=`).
6. Token check: the result must have the same non-whitespace characters in the same order, and whitespace may not be
   added between two word characters, removed between them, added inside a punctuator (`??=`, `>>>=`, `?.`, `=>`,
   `...` and the others of `PUNCTUATORS`) or removed between two punctuators that would then read as one (`a - -b` to
   `a--b`). A failure is `[code-changed:<line>]`.
7. Syntax check of the original and of the result with the language's parser:
   - JavaScript: the WebView's `Function` constructor, or `AsyncFunction` when only that one parses the original
     (top-level `await`). XML spans become `(0)` plus their line breaks and a hashbang line becomes a comment, so ui
     layouts and JSX are checked around their XML.
   - TypeScript and TSX: `ts.createSourceFile(...).parseDiagnostics` when the TypeScript language service has loaded
     `autojs6/typescript/typescript.js` into the page; before that the check is skipped ("TypeScript's parser is not
     loaded").
   - JSON: `JSON.parse`.

   When the original does not parse with that parser (a syntax error being typed, E4X, module syntax, or syntax newer
   than the WebView), the check is skipped and the formatting is applied, as in 2.50.0; the report says why. When the
   original parses and the result does not, the result is refused with `[output-invalid:<line>]`. The line is found by
   splicing the result up to the end of a line onto the rest of the original and searching for the first splice that
   does not parse.
8. Only a result that passed is applied, with `session.doc.setValue` as in 2.50.0 (one undo step). A refused result
   changes nothing: not the text, not the cursor, not the undo history.

Lines in the reasons are lines of the document as it is (the refused result is never shown).

## HTML, XML, SVG and CSS

SVG is formatted as XML (P39, Q220; same mode, same kept parts and checks, with the two SVG rules below). ext/beautify has rules for tags (it indents by element and breaks lines around its list of HTML block elements) and
for CSS (a declaration per line, also inside `<style>`), but like everywhere else it trims and re-indents every row it
starts. P38 checked its output on the `p38-*` samples (six or more per language: pages with `<style>` and `<script>`,
`<pre>` and `<textarea>`, attributes over several lines, comments, entities, minified files; Android layouts,
`strings.xml`, CDATA, processing instructions, an AutoJs6 ui layout, a manifest; `@media`, `@supports`, `@keyframes`,
`@font-face`, strings, `url()`, custom properties, comments, selectors). On its own it changed `<pre>` and `<textarea>`
contents, attribute values and XML text spanning lines, the lines inside CDATA, the continuation lines of indented
comments and the template literals of scripts; it put everything after a self-closed void element (`<br/>`,
`<input .../>`) one level too far left, and applied the HTML lists to XML too (`<input/>` lost a level, `<script>` got
line breaks). CSS came out right. So, before ext/beautify runs, these are replaced by placeholders and put back as
written afterwards (`kept` in the report):

- HTML: whole `<pre>`, `<textarea>` and non-JavaScript `<script>` elements (`type="text/template"` and the like),
  comments and quoted attribute values that span lines, the template literals of the scripts.
- XML: every text that has a non-whitespace character, CDATA sections, comments, processing instructions, doctypes
  and attribute values that span lines, whole elements with `xml:space="preserve"`, and whole `<style>` elements that
  hold no elements (P39: ext/beautify treats every `<style>` as CSS and adds a line break before `</style>`, which
  changed the text of an SVG style sheet).
- SVG (an XML document whose root element is `svg`, P39): also whole `<text>` elements. Whitespace between the
  `<tspan>` elements of a text is rendered as a space, so a line break that ext/beautify would add or re-indent there
  changes the picture.
- CSS: comments and strings that span lines.

The `/>` of a void element reaches ext/beautify as two tokens (`/` and `>`), so it neither counts the element as
closed nor adds a space (`<br/>` and `<img src=a />` stay as written). For XML, `blockTags` and `singletonTags` of
ext/beautify are swapped while it runs: no void elements, and the block elements are the names that in this document
only ever hold elements (no text, no CDATA), so one-line XML gets line breaks inside those and text is never touched.

Then the checks, in this order:

1. The same non-whitespace characters in the same order.
2. Where whitespace may appear or disappear (whitespace that only changes its amount, a line break for spaces, is
   always fine except next to XML text):
   - inside a tag next to `=`, before `>` or `/>` (not when `/>` would join an unquoted value: `src=a />`);
   - HTML: in scripts (checked as JavaScript tokens, as above) and styles (CSS rules below), at their edges, and next
     to block elements, `<br>`, the document structure and anything inside `<head>`; never inside text or next to an
     inline element, so `<span>a</span><script>...</script><span>b</span>` is refused (a line break there would show
     as a space);
   - XML: only between two pieces of markup (whitespace-only text); next to text or CDATA it must stay byte for byte;
   - CSS: next to `{ } ; ,` and comments, around the colon of `name: value`, before `!important`, around `( ) :` of an
     at-rule's prelude and around the combinators `> + ~` of a selector.

   A failure is `[code-changed:<line>]` with "(whitespace added in the page text)", "(whitespace changed in the text)",
   "(whitespace added in CSS)" and the like.
3. Meaning, with what the WebView has (`syntaxParser`):
   - XML: `DOMParser` (`application/xml`). The original does not parse: skipped. The result does not parse:
     `[output-invalid:<line>]`. Elements, attributes, comments, CDATA, processing instructions and every text that is
     not only whitespace must be the same, else `[code-changed:<line>]`.
   - HTML: `DOMParser` (`text/html`): the same elements, attributes and comments, `<pre>` / `<textarea>` text exactly,
     other text with its whitespace collapsed; each JavaScript `<script>` is parsed with `Function` (the original
     parses, the result must too: `[output-invalid:<line>]`), each `<style>` compared through the CSSOM.
   - CSS: the CSSOM of the original and of the result: selectors, media and supports conditions, keyframe selectors,
     every declaration with its priority, whitespace normalized where CSS ignores it. The style sheet is a constructed
     `CSSStyleSheet` (`replaceSync`, which ignores `@import`); without one (old WebViews, jsdom) a `<style
     media="not all">` in the page, except for CSS with `@import`, which a `<style>` would fetch: then the check is
     skipped and the whitespace rules are what is left.

   The line in these reasons is found as for JavaScript: the first splice of the result onto the original that
   changes the meaning.

Known limits:

- HTML that leaves out optional end tags is indented by the inferred end tags (see "Omitted end tags" below); a
  document those rules do not cover is indented as before, one level deeper after each such element.
- CSS nesting (`&:hover { ... }` inside a rule) is refused: ext/beautify puts a space after that colon.
- XML being typed with an unclosed element before an end tag is refused when ext/beautify would add a line break at
  the end of its text.
- jsdom has no constructed style sheets, so the page test skips the CSSOM check for the sample with `@import`; the
  WebViews of the emulators (74 and 109) have them.

## Omitted end tags

HTML lets a document leave out the end tags of `li`, `dt`, `dd`, `p`, `rt`, `rp`, `optgroup`, `option`, `colgroup`,
`caption`, `thead`, `tbody`, `tfoot`, `tr`, `td`, `th`, `head`, `body` and `html` (HTML Living Standard 13.1.2.4
"Optional tags", and the tree construction rules that end these elements). ext/beautify counts only written end
tags, so up to P38 everything after such an element was indented one level deeper. Since P39 (AutoJs6 feedback-680
Q221: indentation only) `impliedEndTags` in `autojs6_beautify.js` finds where these elements end, and the formatting
indents as if their end tags were written. No end tag is added to the document.

Where an element ends, with a stack of the open elements:

- A start tag ends open elements by `IMPLIED_END_RULES`. A rule looks at the open elements from the innermost one
  outwards while each is in `ends` or `through`; the outermost one of `ends` among them ends, with everything inside it.

  | Start tag | `ends` | `through` |
  | --- | --- | --- |
  | `li` | `li` | `p` |
  | `dt`, `dd` | `dt`, `dd` | `p` |
  | `option` | `option` | |
  | `optgroup` | `option`, `optgroup` | |
  | `rt`, `rp` | `rt`, `rp` | |
  | `td`, `th` | `td`, `th` | `p` |
  | `tr` | `tr`, `colgroup`, `caption` | `td`, `th`, `p` |
  | `thead`, `tbody`, `tfoot` | `thead`, `tbody`, `tfoot`, `colgroup`, `caption` | `tr`, `td`, `th`, `p` |
  | `body` | `head` | |
  | the block elements that end a paragraph (`P_ENDING_STARTS`: `div`, `ul`, `table`, `h1` and the rest), `li`, `dt`, `dd` | `p` | |

  Inside `<svg>` and `<math>` no start tag ends anything. Content that may not stand in `<head>` ends an open `<head>`.
- An end tag ends the element it names and the elements inside it that may leave out their end tag when their parent
  ends (`</ul>` ends the last `<li>`, `</table>` the last cell and row).
- The end of the document ends what is still open of these elements.

Each inferred end goes right after the element's last non-whitespace character: the copy that ext/beautify formats
gets an end tag with a name of its own there (`</autojs6-implied-<random>-<n>>`), and after ext/beautify each of them
is taken out of the result again, exactly once; a line it leaves empty goes with it. The result then goes through the
checks above like any other. For example

```html
<ul>
<li>One
<li>Two
<ul>
<li>Two A
</ul>
<li>Three
</ul>
```

is formatted as

```html
<ul>
    <li>One
    <li>Two
        <ul>
            <li>Two A
        </ul>
    <li>Three
</ul>
```

A document that these rules do not cover gets no inferred end tag at all and is formatted as before (as in P38;
`impliedEndsSkipped` in the report says why):

- an end tag that ends no open element (`</p>` without a `<p>`);
- an element that may not leave out its end tag still open when an element around it ends (`<li><span>a<li>b`);
- a `<p>` left open inside `a`, `audio`, `del`, `ins`, `map`, `noscript`, `video` or a custom element (HTML does not
  end it there);
- an inferred end tag that would fall inside a part kept as written, or that ext/beautify changed;
- a result with the inferred end tags that fails a check (then the formatting runs again without them).

HTML that writes all its end tags gets no inferred end tag, so its result is the one of P38 (the P38 report of the
page test is the same byte for byte). A second run on the result infers the same end tags and changes nothing.

## Display modes

Since P39 the editor shows `.html` / `.htm` as `ace/mode/html`, `.xml` and `.svg` as `ace/mode/xml` and `.css` as
`ace/mode/css` (AutoJs6 feedback-680 Q219, Q223; `resolveAceMode` in `autojs6_ace_bridge.js`). These modes only
highlight: the session's worker stays off (the plugin ships no HTML, XML or CSS worker, and the worker policy is
applied before `setMode`, because a mode that is already loaded starts its worker inside `setMode`), the language id
stays `text`, so there is no JavaScript / TypeScript language service, AutoJs6 completion, signature help, hover or
semantic highlighting. What the modes do themselves stays: folding, comment toggling, matching tags, indentation on
Enter, `<script>` and `<style>` coloured as JavaScript and CSS, the tag and attribute names of HTML and the property
names of CSS through Ace's keyword completer, and the snippets of Ace for HTML and CSS (Q224 second option, P39.8):
`snippets/html.js` and `snippets/css.js` of ace-builds 1.44.0 are shipped unchanged (the lock lists 80 files, 76 of
them upstream), the modes name them in `snippetFileId` and `ext-language_tools` loads them when the mode is set, so
the snippet completer offers abbreviations such as `table` or `bg` and Tab expands them. The XML mode names no
snippet file. The long line safety mode still shows plain text first.

Up to P39 a file could show in the wrong mode (AutoJs6 feedback-680 Q222): `session.setMode` sets `$modeId` at once
and loads the mode file asynchronously, showing plain text until it arrives, and `applyDocumentAceMode` compared the
target with the mode in effect (`getMode().$id`). When the document path arrived while the page's first mode
(JavaScript) or the previous document's mode was still loading, a plain text target equalled the mode in effect, no
`setMode` followed, and the loading mode took over: `.txt` and files without a display mode showed as JavaScript
(on opening) or as the language of the file opened just before (switching quickly from a plain text file), and the
long line safety mode, whose target is plain text too, stayed in JavaScript when a document with a long line was
opened. On an API 33 emulator such a `.txt` file had the language id `javascript`: AutoJs6 completions (35 after
`files.`) and JavaScript keywords, but no language service (no worker, no semantic language, so no diagnostics, hover
or signature help, which go by the document's path). `pendingAceModeId` now compares with the pending `$modeId`.

## Report and messages

Every run sends `notifyEvent("beautifyReport", <json>)` before the result is applied or refused:

| Field | Values |
| --- | --- |
| `outcome` | `applied`, `unchanged`, `refused:<code>` |
| `mode`, `language` | the mode id, `javascript` / `typescript` / `tsx` / `json` / `html` / `xml` / `css` |
| `length`, `templates`, `kept`, `joinedOperators` | text length, template literals set aside (JavaScript, TypeScript), parts kept as written (HTML, XML, CSS), operator tokens joined |
| `tokenCheck`, `syntaxCheck` | `passed`, `failed`, `skipped` (syntax only) or empty when not reached |
| `syntaxParser`, `syntaxSkipReason` | `Function`, `TypeScript`, `JSON.parse`, `DOMParser` or `CSSOM`; why the syntax check was skipped |
| `impliedEnds`, `impliedEndsSkipped` | end tags inferred for HTML that leaves them out (0 when none were used), why none were inferred |
| `formatMs`, `checkMs` | time in ext/beautify and in the checks |

`AceCodeEditor` keeps it in the runtime event history as `beautify` (diagnostics `runtimeEventHistory`, one line of at
most 400 characters) and passes the event on to the host like other page events.

A refused result calls `notifyError("Beautify failed: [<code>:<argument>] <English reason>")`. `AceBeautifyFailures`
turns that into `Beautify failed: <localized reason>` followed by the English reason on the next line, for the codes
`unsupported-language`, `code-changed` and `output-invalid`; an exception of ext/beautify stays
`Beautify failed: <error>` as in 2.50.0. AutoJs6 6.8.1 (`EditorFormatFailures.reportAceError`) shows the first line
after the prefix in its toast (for example "Failed to format: the result would have a syntax error at line 7") and logs
the whole message. AutoJs6 6.8.0 ignores editor errors: there a refused result keeps the code and says nothing
(AutoJs6 feedback-680 Q208).

## Old WebViews

The WebView of the API 24 and API 29 emulator images and of old phones cannot parse newer syntax (`??=`, `?.`, BigInt,
numeric separators, private members). For such code the syntax check is skipped with the parser's error as the reason,
the token check still runs, and the formatting is applied. Nothing is refused because the WebView is old.

## Known limits

- A regular expression that starts with `=` right after `)` (`if (x) /=/.test(s)`): Ace's tokenizer reads `/=` as an
  operator there, ext/beautify writes `/= /`, and the result still parses, so neither check sees it. 2.50.0 did the
  same. Write `/[=]/` or `/\=/` instead.
- ext/beautify puts spaces around `=`, `==`, `+=` and the other operators its own list names, not around `??=`, `**=`,
  `<<=` or `>>>=`; those keep the spacing they were written with.
- A line continued with `\` inside a string keeps its leading spaces (ext/beautify does not re-indent string tokens).

## Time

100 KB of JavaScript (the host's `tools/feedback-680/p33_format_samples.py` sample l1, `beautify-samples/l1-100k.js`)
in jsdom on the development PC: 331 ms with the checks (ext/beautify 270 ms, checks 58 ms) against 261 ms for
ext/beautify alone; 500 KB: 11.9 s against 11.8 s, almost all of it in ext/beautify.

On emulators (`AceBeautifyDeviceTest.formattingOneHundredKilobytesWithTheChecksAndWithout`, which logs
`AUTOJS6_ACE_BEAUTIFY_TIMING=`; three runs each, on the build worker while other builds ran there), the same 100 KB:

| Emulator | With the checks | ext/beautify alone (as 2.50.0) | Last run split | "Beautify code" end to end |
| --- | --- | --- | --- | --- |
| API 33, WebView 109 | 8.5 / 5.0 / 4.6 s | 6.4 / 6.4 / 6.9 s | ext/beautify 4.0 s, checks 0.6 s (syntax check passed) | 9.6 s |
| API 29, WebView 74 | 1.2 / 1.5 / 1.1 s | 1.5 / 1.4 / 1.2 s | ext/beautify 0.9 s, checks 0.1 s (syntax check skipped) | 1.9 s |

The checks add about a tenth; the spread between runs comes from the load of the emulator host. Details are in AutoJs6
`docs/feedback-680/evidence/p36.3-AVD_API_33-AVD_API_29-6642-6640-2026-11-27.md`.

## Tests

- `node tools/ace-lsp/verify-ace-bridge.mjs --filter beautify`: the operators and template samples, every syntax sample
  of `app/src/androidTest/assets/beautify-samples` (template literals unchanged, still parses with node), refusals with
  the text, the cursor and the history kept (the natural `p36-03` sample and an ext/beautify replaced by faulty ones),
  the languages, JSON and TypeScript, the long line safety mode and undo. For HTML, XML and CSS (P38) it formats every
  `p38-*` sample with ext/beautify alone and with the plugin, judges both on five points (the same non-whitespace
  characters, the kept parts as written, readable, a second run changes nothing, still parses) and writes the table and
  both outputs to `build/reports/beautify-p38/report.md`; the plugin's results must pass all five, and the three
  `p38-*-refused-*` samples must be refused with the text, the cursor and the history kept. The `p39-*` samples (HTML
  with omitted end tags, SVG) are judged the same way into `build/reports/beautify-p39/report.md`, with the inferred
  end tags as an extra column. Further P39 tests: the exact output for lists, a table, paragraphs and `<pre>`, the
  documents that get no inferred end tag, the display modes of HTML, XML, SVG and CSS (no worker, no language
  service, the modes' own folding, comments, tags and completions, no page errors), the long line safety mode for
  them, and a document path that arrives while another mode is still loading.
- `AceDocumentModeDeviceTest` (device, P39): `.txt`, `.md` and a file without extension show plain text on opening
  and after switching from other languages, HTML, XML, SVG and CSS show their modes without a worker or a language
  service and without console errors, a long line shows plain text in every mode, and the other languages keep
  theirs, and HTML, SVG and CSS samples are highlighted in the light and the dark theme (screenshots in the
  plugin's external files, `document-mode/`). On the page of `0ea0f93` the plain text, switching and long line tests
  failed on an API 33 emulator (WebView 109).
- `AceBeautifyFailuresTest` (JVM): the message format.
- `AceBeautifyDeviceTest` (device): the same samples in a real WebView through `beautifyCode()`, the refusals as the
  host receives them, and the 100 KB timing. Run it on an API 33 or later emulator and on an old WebView (API 24 or
  29).
- `tools/ace-lsp/typecheck-ace-bridge.mjs` checks `autojs6_beautify.js` against `ace.d.ts`.

`beautify-samples/s*.js` are copies of the host's `tools/feedback-680/p33-samples` (19 files, `s13` with CRLF and mixed
indentation; the directory is `-text` in `.gitattributes`), `l1-100k.js` is the 100 KB sample, and `p36-*.js` were
written for this change; `p38-*.html`, `.xml` and `.css` for HTML, XML and CSS (`h`, `x`, `c` numbers, `*-refused-*`
for the samples that must be refused); `p39-h*.html` for omitted end tags and `p39-s*.svg` for SVG.

## Upgrading Ace

`ext-beautify.js` is replaced with the new tarball like every other upstream file. Then:

1. Run `node tools/ace-lsp/verify-ace-bridge.mjs --filter beautify`. The operator test fails when the tokens changed
   (for example when `??=` becomes one token: `joinedOperators` drops, which is harmless; adjust the expected count).
   The template test asserts that ext/beautify alone still changes the template's lines; when that assertion fails,
   upstream stopped touching them and the placeholders could go.
2. If ext/beautify or `TokenIterator` call a session method the scratch session lacks, the page reports
   `Beautify failed: TypeError: ...` and changes nothing; add the method to `createScratchSession`.
3. Check the token types the scan relies on: `string.quasi.start`, `string.quasi.end`, and the XML tokens ending in
   `.xml` (`meta.tag.punctuation.tag-open.xml`, `meta.tag.punctuation.end-tag-open.xml`,
   `meta.tag.punctuation.tag-close.xml`, and `*tag-name.xml` for the void elements of HTML), and that ext/beautify still
   reads `blockTags` and `singletonTags` from its exports on every call. `mode-html.js`, `mode-xml.js` and `mode-css.js`
   are upstream files like the others. The P38 test asserts that ext/beautify alone still changes `<pre>`, multi-line
   XML text and CDATA; when that fails, upstream stopped touching them and those placeholders could go.
4. Run `tools/ace-lsp/typecheck-ace-bridge.mjs` and `AceBeautifyDeviceTest` on an API 33 or later emulator and on an
   API 24 or 29 one.
