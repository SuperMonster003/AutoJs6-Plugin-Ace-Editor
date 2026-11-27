# Format code: ext/beautify with checks

Since 2.51.0 (AutoJs6 feedback-680 P36). "Format code" still uses `ace/ext/beautify` of the pinned ace-builds 1.44.0,
whose file stays byte-identical to the npm tarball (`Roadmap-Ace-1.44.0.md` X-2). Everything else happens around it, in
`app/src/main/assets/editor/ace-builds-1.44.0/autojs6/autojs6_beautify.js` (loaded right after `ext-beautify.js`):

| File | Part |
| --- | --- |
| `autojs6/autojs6_beautify.js` | languages, template placeholders, operator tokens, the checks, the report |
| `autojs6/autojs6_ace_bridge.js` (`beautify`) | loads a missing mode, sends the report, applies the result or reports why not |
| `core/AceBeautifyFailures.kt` | localizes the reason for the host, records the report in the runtime event history |
| `res/values*/strings.xml` | `text_beautify_failure_*` in the 11 languages of the plugin |

## Why

2.50.0 called `ace/ext/beautify` and replaced the document with whatever it wrote:

- Ace 1.44.0 tokenizes `??=` as `??` and `=`, and `n |= 1` as ` |` (a text token) and `=`; ext/beautify wrote `?? =`
  and `| =`, which do not parse (AutoJs6 feedback-680 F48).
- It re-indents and trims every line, also the lines inside template literals, which changes the strings.
- It does the same to every language: Python lost its indentation (and with it the code's meaning), Lua and plain
  text too.
- Nothing was checked and nothing was said when the result was broken.

## What happens now

1. Only the modes `ace/mode/javascript`, `jsx`, `typescript`, `tsx` and `json` are formatted. Any other language is
   refused with `[unsupported-language:<extension>]` and the text stays as it is (AutoJs6 feedback-680 Q207).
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

## Report and messages

Every run sends `notifyEvent("beautifyReport", <json>)` before the result is applied or refused:

| Field | Values |
| --- | --- |
| `outcome` | `applied`, `unchanged`, `refused:<code>` |
| `mode`, `language` | the mode id, `javascript` / `typescript` / `tsx` / `json` |
| `length`, `templates`, `joinedOperators` | text length, template literals set aside, operator tokens joined |
| `tokenCheck`, `syntaxCheck` | `passed`, `failed`, `skipped` (syntax only) or empty when not reached |
| `syntaxParser`, `syntaxSkipReason` | `Function`, `TypeScript` or `JSON.parse`; why the syntax check was skipped |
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
  the languages, JSON and TypeScript, the long line safety mode and undo.
- `AceBeautifyFailuresTest` (JVM): the message format.
- `AceBeautifyDeviceTest` (device): the same samples in a real WebView through `beautifyCode()`, the refusals as the
  host receives them, and the 100 KB timing. Run it on an API 33 or later emulator and on an old WebView (API 24 or
  29).
- `tools/ace-lsp/typecheck-ace-bridge.mjs` checks `autojs6_beautify.js` against `ace.d.ts`.

`beautify-samples/s*.js` are copies of the host's `tools/feedback-680/p33-samples` (19 files, `s13` with CRLF and mixed
indentation; the directory is `-text` in `.gitattributes`), `l1-100k.js` is the 100 KB sample, and `p36-*.js` were
written for this change.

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
   `meta.tag.punctuation.tag-close.xml`).
4. Run `tools/ace-lsp/typecheck-ace-bridge.mjs` and `AceBeautifyDeviceTest` on an API 33 or later emulator and on an
   API 24 or 29 one.
