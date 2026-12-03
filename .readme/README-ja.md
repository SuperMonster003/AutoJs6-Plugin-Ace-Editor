<!--suppress HtmlDeprecatedAttribute, HttpUrlsUsage -->

<div align="center">
  <p>
    <picture>
      <source srcset="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap-night/ic_launcher.png?raw=true" media="(prefers-color-scheme: dark)" />
      <img src="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/res/mipmap/ic_launcher.png?raw=true" alt="autojs6-plugin-ace-editor-ic-launcher" border="0" width="128" />
    </picture>
  </p>

  <p>言語サービスを備えた組み込み Ace コードエディター</p>

  <p>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/releases"><img alt="GitHub release (latest by date)" src="https://img.shields.io/github/v/release/SuperMonster003/AutoJs6-Plugin-Ace-Editor?label=Release"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/issues"><img alt="GitHub closed issues" src="https://img.shields.io/github/issues/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=A24232&label=Issues"/></a>
    <a href="https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE"><img alt="GitHub License" src="https://img.shields.io/github/license/SuperMonster003/AutoJs6-Plugin-Ace-Editor?color=534BAE&label=License"/></a>
  </p>
</div>

******

### 言語 (Languages)

******

現在の README.md は次の言語に対応しています:

- [简体中文 [zh-Hans]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hans.md)
- [繁體中文 (香港) [zh-Hant-HK]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-HK.md)
- [繁體中文 (台灣) [zh-Hant-TW]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-zh-Hant-TW.md)
- [English [en]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-en.md)
- [Français [fr]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-fr.md)
- [Español [es]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-es.md)
- 日本語 [ja] # 現在
- [한국어 [ko]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ko.md)
- [Русский [ru]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ru.md)
- [العربية [ar]](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/.readme/README-ar.md)

******

### 概要

******

AutoJs6 Ace Editor Plugin は, Ace WebView ランタイム, JavaScript ブリッジ, 入力メソッド対応, 組み込み言語サービス, エディタアセットをホスト APK から分離します. 通常の Android APK としてインストールされ, 型付き Editor API を介して AutoJs6 プロセス内で動作します.

******

### 機能

******

- プラグイン ID `ace-editor`, エンジン `editor`, バリアント `ace` を提供し, `org.autojs.plugin.INFO` と `org.autojs.plugin.EDITOR` を介した検出に対応します.
- Editor API 契約 7 を使用し, AutoJs6 ビルド 5352 以降と Android API 24 以降が必要です.
- テキスト編集, 元に戻す/やり直し, 検索と置換, 正規表現検索と単語単位検索, カーソルと選択範囲の移動, 行操作, ブレークポイント, コメントの切り替え, コード整形 (JavaScript, TypeScript, JSON, HTML, XML, SVG, CSS) に対応します.
- エディターで "編集 > 折りたたみ > すべて展開/すべて折りたたみ" に対応. 入れ子の折りたたみや読み取り専用文書を含む文書全体のコードブロックを操作し, テキスト, 選択範囲と元に戻す履歴を維持.
- 行番号の長押し (マウスでは右クリック) で AutoJs6 のブレークポイントメニューを開き, ブレークポイント, 条件付きブレークポイント, ログポイントの追加や既存のブレークポイントの編集, 有効/無効の切り替え, 削除が可能. AutoJs6 6.8.1 が必要で, それ以前のバージョンでは行番号を長押ししても何も起こらない.
- Ace 1.44.0 をベースとし, タップ, ダブルタップ/長押しによる単語選択, カーソルと選択ハンドルのドラッグ, 慣性スクロール, ピンチズーム, ドラッグ時の拡大鏡などのタッチ操作はプラグイン独自のモバイルオーバーレイが提供します.
- ホストのコードエディタ設定で, ベクター形式のガターアイコン, 現在のインデントガイドの強調, エディタ独自のスクロールバーとその自動非表示, 選択範囲内の空白文字, ドラッグ時の拡大鏡, 同じシンボルの強調, 補完のインラインプレビューを切り替えられます. 拡大鏡とインラインプレビューは既定でオフで, これらの設定がないホストでは既定値で動作します.
- JavaScript/TypeScript 言語サービスと AutoJs6 型宣言を内蔵し, 補完, hover, diagnostics, signature help を提供します. JSON には syntax diagnostics のみを提供します.
- 必要時に起動する Pyright 1.1.413 WebWorker で Python 3.12 セマンティック解析を内蔵し, 型補完, hover, signature help, diagnostics, 定義ジャンプを提供します. 非対応の古い WebView は通知なしで P2 を維持します.
- 端末内 LuaLS 3.18.2 コンパニオンプロセスで完全オフラインの Lua セマンティック機能を内蔵し, arm64-v8a, armeabi-v7a, x86_64 では補完, hover, signature help, diagnostics, 定義ジャンプを既定で有効にします. 非対応 ABI と runtime 障害時は通知なしで P2 を維持します.
- CRLF の保持, 増分テキスト同期, 大容量テキストのチャンク読み込み, 非常に長い行向けの軽量モード, IME 対応, ランタイムの健全性監視, ホストのネイティブエディタへのフォールバック通知に対応します.
- テーマと表示設定に加え, 署名付きカタログの検証, SHA-256/WOFF2 検証, ダウンロード, キャッシュ, インストール, 削除を備えたフォント管理を提供します.
- プラグインメタデータ, README, CHANGELOG のコンテンツをスペイン語, フランス語, ロシア語, アラビア語, 日本語, 韓国語, 英語, 簡体字中国語, 香港繁体字中国語, 台湾繁体字中国語にローカライズしています.
- 端末の ABI に対応する APK または universal APK を選択してください. Lua の意味解析は arm64-v8a, armeabi-v7a, x86_64 に対応し, x86 ではエディタと静的補完を利用できます.

******

### プログラミング言語サポート

******

次の表は現在同梱されている言語機能を示します. セマンティックサポートには型を考慮した補完 型診断 hover シグネチャヘルプが含まれます:

| 言語 | 構文ハイライト | キーワード補完 | スニペット | ローカル補完 | セマンティックサポート |
|---|---:|---:|---:|---:|---:|
| JavaScript | 対応 | 対応 | 対応 | 対応 | 対応 |
| JSX | 対応 | なし | なし | 対応 | 対応 |
| TypeScript | 対応 | 対応 | 対応 | 対応 | 対応 |
| TSX | 対応 | 対応 | 対応 | 対応 | 対応 |
| JSON | 対応 | なし | なし | なし | 構文診断のみ |
| Python | 対応 | 対応 | 対応 | 対応 | 対応 |
| Lua | 対応 | 対応 | 対応 | 対応 | 対応 |
| Java | 対応 | 対応 | 対応 | 対応 | 単一ファイル診断 |
| Kotlin | 対応 | 対応 | 対応 | P2+ | なし |
| HTML | 対応 | 対応 | 対応 | なし | なし |
| XML / SVG | 対応 | なし | なし | なし | なし |
| CSS | 対応 | 対応 | 対応 | なし | なし |

Python は Python 3.12 標準ライブラリ stub を含む完全オフラインの Pyright 1.1.413 Worker を既定で使い, 古い WebView の非互換や runtime 障害時は通知なしで P2 に戻ります. Lua は arm64-v8a, armeabi-v7a, x86_64 で完全オフラインの LuaLS 3.18.2 コンパニオンプロセスを既定で使い, ネイティブ runtime が利用不能または障害時は通知なしで P2 に戻ります. Java は分離された標準ライブラリと現在文書の P2 補完に ECJ 単一ファイル診断を組み合わせます. Kotlin はセマンティック Provider なしで P2+ 補完を提供します. Rhino スクリプトの `class` 構文 (Java クラスの継承を含む) の実行には AutoJs6 6.8.0 以降が必要です. async 関数, async ジェネレーターと `for await` の要件も同じです. HTML, XML (SVG を含む), CSS は構文ハイライトと Ace のモード自体の補完 (HTML のタグ名と属性名, CSS のプロパティ名), HTML と CSS の Ace スニペットのみを提供します. HTML 内のスクリプトは JavaScript として色分けされますが, JavaScript の補完と診断はありません.

AutoJs6 のコードエディタ設定は同じ 9-mode matrix を表示します. グローバル LSP switch がすべてのセマンティックサービスを制御し, TypeScript/JavaScript, Python, Lua, Java には言語別 switch があります; Kotlin は表示されますが利用できません. ファイル種類リストが最初に判定されます: 認識済み suffix を外すとそのセマンティック機能は無効になり, custom suffix の追加はファイルを LSP path に通すだけで別言語への再分類や Provider 作成は行いません.

******

### ビルド

******

同梱の Gradle Wrapper を JDK 17 以降および Android SDK 37 とともに使用します:

```powershell
.\gradlew.bat :app:testDebugUnitTest :app:assembleDebug
```

Release ビルド:

```powershell
.\gradlew.bat :app:assembleRelease
```

Ace アセット, モバイルオーバーレイ, ブリッジスクリプトを変更した後は, 次の検証を個別に実行できます:

```powershell
.\gradlew.bat :app:verifyAutoJs6AceAssets :app:verifyAutoJs6AceMobileOverlay :app:verifyAutoJs6AceBridge :app:typecheckAutoJs6AceBridge
```

同梱の Ace 1.44.0 ファイルをロックマニフェストと照合し (公式ファイルは変更禁止), 記録したタッチシナリオでモバイルオーバーレイを再生し, 固定バージョンの jsdom でエディタページとブリッジのテストを実行し, Ace の型宣言に対してブリッジスクリプトを型チェックします. いずれも `check` に含まれ, Node.js が必要です.

ビルドパラメータとバージョンは `version.properties` から取得されます. 現在の最小 SDK は 24, ターゲット SDK は 37 です.

`autojs6/types/**/*.d.ts` を更新または追加した後は, 次のタスクを単独で実行できます:

```powershell
.\gradlew.bat :app:generateAutoJs6LspDeclarations
```

このタスクは宣言の参照と TypeScript 6 の構文を検証し, `core`, `android`, `libraries`, `resources`, `main-app` の 5 つの LSP アセットと manifest を生成します. `assemble` と `mergeAssets` は既にこのタスクに依存しているため, 通常のビルドで追加操作は不要です; 外部スクリプトから直接呼び出すこともできます. 生成結果は `app/build/generated/aceLspAssets` のみに書き込まれ, `src/main/assets` 内の完全なソース宣言を上書きまたは削除しません. Node が `PATH` にない場合は `-Pautojs6.nodeExecutable=<node-path>` を指定してください.

`tools/ace-lsp/generate-language-indices.mjs` の Python, Lua, Java, Kotlin 静的索引ソースを変更した後は, このタスクでコミット対象アセットを再生成します:

```powershell
.\gradlew.bat :app:generateAutoJs6LanguageIndices
```

ジェネレーターは各言語の基準バージョンを固定し, `autojs6/indices` に言語別の決定的なアセットを出力します; エディターは最初に使う言語だけを読み込みます. `verifyAutoJs6LanguageIndices` は古い生成物を検出し通常の検証チェーンに含まれます.

固定した Pyright Worker ソースを変更した場合, このタスクでコミット対象の Python セマンティックアセットを明示的に再生成します:

```powershell
.\gradlew.bat :app:generateAutoJs6PythonWorker
```

コミット済み Worker のバージョン, typeshed とライセンスのハッシュ, サイズ予算, セマンティック動作, フォールバック, ライフサイクルを次で検証します:

```powershell
.\gradlew.bat :app:verifyAutoJs6PythonWorker
```

通常の APK ビルドはコミット済みで検証済みの Worker を梱包し, ダウンロードや再生成は行いません. セマンティックアセットは 4.822 MiB で 8 MiB のオプション配布しきい値未満です; ES2022 構文を解析できない古い WebView はエラーダイアログなしで P2 を継続します.

固定した LuaLS ソースまたはビルドロックを変更した場合, 次のコマンドでコミット対象の Android runtime を明示的に再ビルドします:

```powershell
.\tools\ace-lsp\build-luals-android.ps1 `
  -NdkRoot <android-sdk>\ndk\29.0.14206865 `
  -OutputRoot build\luals-android\dist
```

コミット済み LuaLS のバージョン, runtime と ELF のハッシュ, ライセンス一覧, セマンティック動作, ABI フォールバック, ライフサイクルを次で検証します:

```powershell
.\gradlew.bat :app:verifyAutoJs6LuaLanguageServer
```

通常の APK ビルドはコミット済みで検証済みの LuaLS 配布物を梱包し, ダウンロードや再ビルドは行いません. 7.900 MiB のペイロードは言語別 8 MiB 配布しきい値未満で, arm64-v8a, armeabi-v7a, x86_64 をサポートします; 非対応 ABI はエラーダイアログなしで P2 を継続します.

******

### インストール

******

ビルド後に生成された APK をインストールします:

```powershell
adb install -r .\app\build\outputs\apk\debug\autojs6-plugin-ace-editor-v2.51.0-universal.apk
```

次に AutoJs6 のプラグインセンターで `ace-editor` を有効にし, AutoJs6 を完全に終了してから再起動します. プラグインのインストール, 更新, またはロールバック後はホストを再起動してください.

本番環境へのインストールでは, AutoJs6 が信頼する署名を使用してください. インプロセスのプラグインコードはホストプロセスの権限を継承するため, 入手元が不明な APK や監査されていない APK をインストールしないでください.

******

### リリース履歴

******

# v2.51.0

###### 2026/11/17

* `機能` 行番号欄で行番号を長押しすると AutoJs6 のブレークポイントメニューを開けるように対応, ブレークポイント, 条件付きブレークポイント, ログポイントの追加や既存のブレークポイントの編集, 有効/無効の切り替え, 削除に使用; マウスでは行番号を右クリック (AutoJs6 6.8.1 が必要, それ以前のバージョンでは行番号を長押ししても何も起こらない)
* `機能` HTML, XML, SVG, CSS ファイルをそれぞれの言語の構文でハイライト表示するようになりました (以前はプレーンテキストとして表示), コードブロックの折りたたみ, コメントの切り替え, 改行時の自動インデントに対応し, HTML 内のスクリプトとスタイルはそれぞれ JavaScript と CSS として色分けされます; 入力時に HTML はタグ名と属性名, CSS はプロパティ名を候補として表示し, どちらもコードスニペット (HTML の table, CSS の bg など) を提供します; これらのファイルでは JavaScript の補完とエラーチェックは行いません
* `機能` pdf の 3-Paper PDF 1.1.0 メソッドの宣言と補完 (AutoJs6 6.8.1): pdf. と入力すると, フォームの読み取りと入力, 透かし, ページ番号, ヘッダー, フッター, スタンプ, テキストレイヤー, 圧縮, 文書情報とアウトライン, 検索可能な PDF などのメソッド (forms, fillForm, watermark, stamp, addTextLayer, compress, setInfo, setOutline, makeSearchable) とその Async 形式, およびオプションのフィールドと PdfFormField などの結果の型を候補に表示; PdfDocument にも同じメソッドがある; プラグインが 1.0.x のときこれらのメソッドは UNSUPPORTED で失敗; outline の戻り値には読み取り専用の truncated プロパティがあり, アウトラインがプラグインの 1 回の応答に収まらず先頭部分だけが返されたときは true; ファイルを書き出す結果には warnings (英語の注意) と並んで warningCodes があり, 注意ごとの固定コード (Pdf.WarningCode) でスクリプト独自の文言を表示できる (プラグインが 1.0.x のときは null); Node.js / Bun の pdf 宣言を同期
* `機能` xlsx の 3-Tally Sheet 1.1.0 機能の宣言と補完 (AutoJs6 6.8.1): xlsx. と入力すると, テンプレートへの差し込み (fill) と表の画像化 (renderImage) とその Async 形式を候補に表示し, シート (Sheet) では renderImage とグラフのメソッド (addChart, charts, updateChart, removeChart) を, Writer では addChart を候補に表示, オプションのフィールドと FillOptions, ChartSpec, ChartInfo などの型も追加; ファイル形式 Format に ods を追加; プラグインが 1.0.x のときこれらの呼び出しは UNSUPPORTED で失敗; SheetFileInfo の dateSystem を数値 1900 または 1904 に変更; Node.js / Bun の xlsx 宣言を同期
* `機能` xlsx の宣言と補完: XlsxError の maxScale プロパティ (表の画像化が 1 枚の画像の上限を超えて LIMIT_EXCEEDED で失敗したときに収まる最大の scale) と fill の format オプション (出力形式, 出力パスの拡張子より優先); Node.js / Bun の xlsx 宣言を同期し, その XlsxError は cause, sheet, ref も持つ (AutoJs6 6.8.1, 3-Tally Sheet 1.1.0)
* `機能` speech の宣言と補完: 認識と listen の timestamps オプションと, 音声区間と final イベントの時刻付きの単語 words, wake の autoYield オプション (他のアプリが録音している間マイクを譲る), ウェイクセッションの pause と resume, speech.resident. の入力で pause, resume, paused を候補表示, speech.resident.set の autoYield, paused / resumed イベントの理由 script と app, エラーコード MICROPHONE_BUSY; Node.js / Bun の speech 宣言を同期 (一時停止と再開は Rhino のみのため含まない) (AutoJs6 6.8.1, 3-Macaw Speech 1.7.0)
* `修正` ダークテーマでデバッグ中に停止した行の背景が明るすぎて文字が読みにくい問題
* `修正` ドキュメント末尾の行を削除した後, 最終行のブレークポイントが誤って追加または削除されることがある問題
* `修正` app.intentToShell の宣言にある例で AutoJs6 の設定ページを開けず (パッケージ名とクラス名が無効), app.fileProviderAuthority の型も古いパッケージ名を使っていた問題
* `修正` コードを整形すると ??= や |= などの演算子が分割され (?? = や | = になる) コードが動かなくなり, テンプレートリテラル (バッククォートの文字列) 内の各行のインデントも変わってしまう問題; 整形結果がコードを変えてしまう場合や構文エラーになる場合は, 元のコードをそのまま残して理由を表示するようになりました (表示には AutoJs6 6.8.1 が必要)
* `修正` Python や Lua などのファイルでコードを整形するとインデントが消える問題: コードの整形は JavaScript, TypeScript, JSON, HTML, XML, SVG, CSS ファイルだけを対象とし, その他のファイルは変更せずに整形できない旨を表示するようになりました (表示には AutoJs6 6.8.1 が必要)
* `修正` 終了タグを省略した HTML (例えばリスト項目を `</li>` なしの `<li>` だけで書くなど, HTML で認められている書き方) でコードを整形すると, 後ろの行ほどインデントが深くなっていく問題: HTML の規則に従ってそれらの要素がどこで終わるかを判断してインデントするようになりました (終了タグは追加しません); 判断できない場合 (例えば対応する開始タグのない終了タグがある場合) は従来どおりにインデントします
* `修正` .txt などのプレーンテキストファイル (またはエディターが認識しない種類のファイル) を開くと JavaScript としてハイライトされ JavaScript の補完が表示されることがあり (ファイルをすばやく切り替えたときは直前に開いたファイルの言語になることもある), 非常に長い行を含むファイルもプレーンテキスト表示に切り替わらないことがある問題

# v2.50.0

###### 2026/11/17

* `機能` settings.categories と settings.export のプラグインカテゴリ宣言 (AutoJs6 6.8.1): カテゴリ一覧に検出された公式プラグインを含め, kind は `'plugin'` で label, available, reason 付き, export は `plugin:` とパッケージ名からなるカテゴリ id を受け付け, skipped の理由に `'unavailable'` を追加; Settings.PluginCategoryId, Settings.PluginUnavailableReason 型を追加
* `機能` ai.agent.status が返す AgentLinkStatus の省略可能なプロパティ reason (AutoJs6 6.8.1), errorCode が `'PLUGIN_UNAVAILABLE'` のとき接続できなかった理由を示す; AgentUnavailableReason 型を含む
* `機能` グローバルモジュール camera / $camera の宣言 (AutoJs6 6.8.1, 3-Prism Camera プラグインが必要): モジュールメソッド, CameraSession セッション, オプション, フレームのメタデータと CameraError; フレームコールバックの画像はコールバックの実行中だけ有効で, 保持するには clone を呼び出します; isAvailable, capabilities, list と requestPermission はコールバック形式と UI スレッドの Promise 形式の両方を宣言; Node.js / Bun の camera 宣言を同期
* `機能` speech の宣言に 3-Macaw Speech 1.6.0 の新 API を追加 (AutoJs6 6.8.1): エンジンの事前読み込み prepare, prepareAsync, release, listen / wake の keepLoaded オプション, wake の background オプション (ほかのマイクセッションが来ると一時停止して譲る) と paused / resumed イベント, 常駐ウェイクワード speech.resident (get, set, enable, disable, enabled, on, off), エラーコード FEATURE_UNAVAILABLE, RESIDENT_UNAVAILABLE, LEASE_NOT_FOUND
* `機能` グローバルモジュール alarms / $alarms の宣言 (AutoJs6 6.8.1, 3-Chime Alarm プラグインが必要, Rhino のみ): アラームの作成, 取得, 変更と削除, メソッド付きのアラームスナップショット, オプションと繰り返しルール, イベント名で型が決まるイベント (on / once のコールバック引数と currentEvent), 登録スクリプト, alarms.ringtones, プラグイン不要の alarms.system, hint 付きの AlarmError
* `機能` alarms の宣言に 3-Chime Alarm 1.1.0 のタイマー (alarms.timers) とストップウォッチ (alarms.stopwatch) を追加 (AutoJs6 6.8.1): alarms.timers. または alarms.stopwatch. と入力すると開始, 一時停止, 再開, 時間の追加と短縮, リセット, キャンセル, ラップなどのメソッドを候補表示; メソッド付きのタイマースナップショット, TimerOptions, 時間を表す Duration 型 (ミリ秒, または `'25m'` のような文字列), StopwatchState と Lap, kind が `'timer'` のイベントも含む
* `機能` alarms の宣言に 3-Chime Alarm 1.2.0 の祝日 (alarms.holidays) と鳴動前の判断 (beforeRing) を追加 (AutoJs6 6.8.1): alarms.holidays. と入力すると, 地域一覧, ある日が祝日か勤務日かの判定, 1 年分の祝日と振替出勤日の一覧, データ情報と更新 (refresh と Promise を返す refreshAsync) などのメソッド, および HolidayRegion, HolidayEntry と HolidayInfo を候補表示; beforeRing イベントオブジェクトでは skip(reason?) と ring(overrides?) メソッドおよび RingOverrides 型, バインドオプションでは leadSeconds を候補表示
* `機能` グローバルモジュール video / $video と audio / $audio の宣言と補完 (AutoJs6 6.8.1, Rhino のみ): video. または audio. と入力すると, AutoJs6 自体の画面録画と録音, 3-Slate Studio プラグインが必要な各加工メソッドとその Async 形式, およびオプションのフィールド, 録画ハンドル, マルチトラックのタイムライン, 字幕と MediaStudioError を候補に表示; Node.js / Bun の video / audio 宣言を同期
* `機能` グローバルモジュール pdf / $pdf の宣言と補完 (AutoJs6 6.8.1, 3-Paper PDF プラグインが必要): pdf. と入力すると, 文書情報, テキスト抽出, アウトライン, 検索, レンダリング, 画像, 結合, 分割, 抽出, 削除, 並べ替え, 回転, 作成, 暗号化と復号などのメソッドとその Async 形式, およびオプションのフィールド, PdfDocument 文書オブジェクト, PdfViewSession ビューアーセッションと PdfError を候補に表示; Node.js / Bun の pdf 宣言を同期
* `機能` グローバルモジュール xlsx / $xlsx の宣言と補完 (AutoJs6 6.8.1, 3-Tally Sheet プラグインが必要): xlsx. と入力すると, 情報, 読み込み, 書き込み, 追記, 変換, 結合, 分割, 重複削除, 再計算, 暗号化, 復号, 形式の判定, 開く, 新規作成, ストリーミング書き込みと表示などのメソッドとその Async 形式, およびオプションのフィールド (書き込みと追記のスタイル, 列幅, 行の高さ, セル結合, ウィンドウ枠の固定とオートフィルターを含む), Workbook ブック, Sheet シート, Writer ストリーミングライター, SheetViewSession ビューアーセッションと XlsxError を候補に表示
* `機能` Node.js / Bun の xlsx 宣言 (AutoJs6 6.8.1, 3-Tally Sheet プラグインが必要): スプレッドシートの読み込み, 書き込み, 変換, 結合, 分割, 重複削除, 暗号化と表示, Workbook と Writer オブジェクト; Node.js / Bun ランタイムプラグインから同期
* `機能` グローバルモジュール debugging / $debugging の宣言と補完 (AutoJs6 6.8.1, Rhino のみ): debugging. と入力すると, isAttached, waitForAttach, breakpoint, on / once / off, on のイベント名 (attach, detach, pause, resume) とそのリスナー引数 (attach の frontend, pause の reason と threadName) を提示; AutoJs6-TypeScript-Declarations から同期
* `機能` images.getScreenCaptureOptions が返す ScreenCapturer.Options に isShared (shared プロパティとしても読める) と participants を追加 (AutoJs6 6.8.1), 画面キャプチャセッションを複数の参加者が共有しているかと参加者数を表す; stopScreenCapture に共有セッションは最後の参加者が抜けてから解放されることを記載; Node.js / Bun の getScreenCaptureOptions 宣言を同期 (戻り値に shared と participants を追加)
* `機能` http モジュールの RequestBuilderOptions に proxy オプション, ClientBuilderOptions に proxy プロパティを追加 (AutoJs6 6.8.1): トップレベルの proxy は現在のリクエストにだけ適用され, client.proxy は現在のスクリプトの共有クライアントに保存され, null でシステムのプロキシに戻る; Http.ProxyOption (`'host:port'`, `'http://...'`, `'socks5://...'`, `'direct'`, ProxyObject と java.net.Proxy) と Http.ProxyObject ({ host, port, type }) 型を含む
* `改善` 同梱の宣言を @sm003/autojs6-dts 4.88.0 に更新
* `改善` エディタのフォントのダウンロードが中断されたときに自動で再試行し, 再試行やキャンセル後の再ダウンロードは中断した位置から続行 (レジューム); ダウンロード URL の一つが失敗したときは次の URL に切り替え, ダウンロード済みの部分は再ダウンロードしない

# v2.49.0

###### 2026/11/02

* `機能` Rhino スクリプトで imgui と $imgui を補完: AutoJs6 Plugin ImGui 1.18.x と組み合わせると, 関数, ウィンドウセッション, 戻り値オブジェクトのメンバーの補完と説明を利用可能
* `改善` 同梱の宣言を @sm003/autojs6-dts 4.87.0 に更新

##### その他のリリース履歴

* [CHANGELOG.md](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/app/src/main/assets/doc/CHANGELOG-ja.md)

******

### リソース構成

******

```text
.readme/lang_*.json
.changelog/lang_*.json
.python/generate_markdown.py
app/src/main/res/values-*/strings.xml
app/src/main/assets/doc/CHANGELOG*.md
```

`strings.xml` にはローカライズされたプラグインメタデータとエディタ UI テキストが含まれます. README と CHANGELOG は `.python/generate_markdown.py` により JSON ソースから生成され, 最新のローカライズ済み変更履歴も APK の `assets/doc` ディレクトリに書き込まれます.

******

### リンク

******

- AutoJs6 プロジェクト: https://github.com/SuperMonster003/AutoJs6
- Ace 公式サイト: https://ace.c9.io
- サードパーティ通知: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/THIRD_PARTY_NOTICES.md
- プロジェクトライセンス: https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/LICENSE


[16 KB page alignment and build verification](https://github.com/SuperMonster003/AutoJs6-Plugin-Ace-Editor/blob/master/docs/16kb.md)
