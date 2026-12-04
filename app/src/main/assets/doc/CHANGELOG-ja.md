******

### リリース履歴

******

# v2.51.0

###### 2026/12/05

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

# v2.48.0

###### 2026/11/01

* `機能` Node.js と Bun の補完を Node.js Runtime 2.1.0 と Bun Runtime 0.22.0 に対応: app, shell, システム情報, device, sensors, media, colors, files, zip, ui, floaty, web, terminal, compose, automator, auto, ocr, threads, timers, events などのメンバーと戻り値オブジェクトを AutoJs6 スクリプトと統一
* `機能` Python, Lua, Java, Kotlin スクリプトで AutoJs6 言語ランタイムの API を補完; Python のホバー表示で 54 個の定数のリテラル値を表示
* `機能` Java の引数, フィールド, ローカル変数のメンバーを宣言型, または初期値の new 式/キャストの型に基づいて補完
* `機能` Node.js と Bun で Flow オブジェクトの await() と sync(timeout) を補完
* `機能` plugins.tools.call / callAsync で公式プラグインの 15 個のツール名を補完; 他のツール名も使用可能
* `修正` ocr.detect と barcode / qrcode detect の結果にメンバー補完がなかった問題
* `修正` 一部の引数型と戻り値型が AutoJs6 スクリプトのモジュールと一致しなかった問題 (engines.stopAllAndToast, util.deprecate, Flow のセレクター条件, null を許容する引数とタスクオプション)
* `改善` 同梱の宣言を @sm003/autojs6-dts 4.86.0 に更新
* `改善` OCR 宣言に extras, useCls, PP-OCRv3 の variant / profile と mergeLine の説明を追加; 静的インデックスに 55 個の compose コンポーネントファクトリーと util.versionCodes を追加
* `改善` Node.js と Bun の speech.models.list の結果で updateAvailable と latestVersionCode を補完 (3-Macaw Speech 1.4.0 以降が必要)

# v2.47.0

###### 2026/10/29

* `機能` speech の宣言に diarize, detectLanguage, tag とその Async 形式を追加: 話者分離 (誰がいつ話したか, 登録済みの声紋で話者名も付けられる), 言語識別, 音声タグ付け (AudioSet の 527 ラベル); オプションに onProgress 進捗コールバックを指定でき, Speech.Diarization, Speech.LanguageDetection, Speech.Tagging などの結果型を追加 (AutoJs6 6.8.0 以降, 3-Macaw Speech 1.3.0 が必要)
* `機能` speech の宣言に話者認識の speech.speaker を追加: enroll, verify, identify とその Async 形式, list, remove, エラーコード SPEAKER_NOT_FOUND と AUDIO_TOO_SHORT (AutoJs6 6.8.0 以降, 3-Macaw Speech 1.3.0 が必要)
* `改善` Speech.Feature に 'speaker', 'diarization', 'languageId', 'audioTagging' を追加; Speech.Kind にモデル種別 'speaker', 'segment', 'langid', 'tagger' を追加し, models.list, setDefault, getDefault で使用可能

# v2.46.0

###### 2026/10/29

* `機能` セレクターの宣言に normalize と prefer を追加: グローバル関数, チェーンメソッド, オブジェクトセレクターのキー; Selector.NormalizeOptions, Selector.PreferKey 型を追加 (AutoJs6 6.8.0 以降)
* `機能` auto の宣言に clearFlags メソッド, setFlags の ! プレフィックス, noFastPath / noRefreshOnHit フラグを追加; explain はコンパスと結果タイプを受け取り, 結果に target / trail / result などのフィールドを追加; stats に fastPath と queries.refinds を追加 (AutoJs6 6.8.0 以降)
* `改善` pickup / detect の結果タイプ Detect.ResultTypeFuncWithoutParams / ResultTypeFuncWithParams を AutoJs6 のノードメソッドレジストリから生成し, 呼び出し可能な 206 個のメソッド名と引数付きオーバーロードをすべて収録; ## / $$ / .. と配列形式の結果タイプも追加

# v2.45.0

###### 2026/10/24

* `機能` sqlite の宣言に onDowngrade コールバックを追加: 要求した version が既存データベースのバージョンより低いときに呼ばれる (AutoJs6 6.8.0 以降); 未実装の場合, ダウングレードは何もせず, テーブルとデータを保持

# v2.44.0

###### 2026/10/23

* `機能` memory の宣言にブリッジセッションを追加: Snapshot.bridgeSessions はプラグインエンジン (Node.js, Bun, QuickJS, Lua, Python) ごとに終了後も回収されていないブリッジセッション数を示し, RetainedRuntime.engine で rhino と node を区別; Memory.BridgeSessions, Memory.RetainedEngine 型を追加
* `改善` speech の宣言で punctuation オプションを補足: モデル自身の句読点 (SenseVoice) は残し, ストリーミングモデルの結果にはインストール済みの句読点モデルで句読点を付け (3-Macaw Speech 1.2.0 以降, 中国語と英語), false ですべての句読点を除去

# v2.43.0

###### 2026/10/22

* `機能` settings.export と settings.categories の宣言: AutoJs6 の設定をカテゴリ別に設定アーカイブへエクスポートし (認証情報を除く), カテゴリと項目数を一覧表示; Settings.CategoryId, Settings.ExportResult, Settings.Category 型を追加

# v2.42.0

###### 2026/10/22

* `機能` Node.js/Bun/Worker の ai.agent 型宣言と補完, タスク制御, イベント, 登録済みスクリプトのチャネルと非同期結果

# v2.41.1

###### 2026/10/22

* `改善` speech の宣言で WAV 以外の音声ファイルを説明: プラグインが audioDecode 機能を宣言している場合 (3-Macaw Speech 1.2.0 以降), recognize, recognizeAsync, detectVoice は MP3, AAC, Ogg, FLAC などデバイスがデコードできる形式と動画ファイルの音声トラックを受け付ける; Speech.Feature に 'audioDecode' を追加

# v2.41.0

###### 2026/10/22

* `機能` Node.js, Bun と Worker の AI テキスト生成, ストリーミング, モデル一覧と永続セッション, キャンセルと 3-Stone AI によるパッケージアプリごとの許可に対応

# v2.40.0

###### 2026/10/21

* `機能` Node.js, Bun と Worker の Flow within/scope による検索範囲の継承, コンパス移動と結果の射影, および press/swipe/gesture/gestures のオーバーロード

# v2.39.0

###### 2026/10/21

* `機能` AutoJs6 プロセスのメモリ診断データを読み取る memory モジュールの型宣言: メモリスナップショット, 強制ガベージコレクション, 終了後も回収されていないスクリプトのランタイム, hprof ヒープダンプと LeakCanary による監視 (TypeScript / Ace)

# v2.38.0

###### 2026/10/21

* `機能` Node.js, Bun と Worker の Flow 高度なクリック, スクロール, 入力, リスト収集と実際のイベント待機, 監視準備完了, スナップショット検証とキャンセルに対応 (TypeScript / Ace)

# v2.37.0

###### 2026/10/21

* `機能` Node.js, Bun, Worker 向けの flow 非同期チェーンと条件/安定性待機, 分岐のキャンセル, ステップの再試行, ホスト画面のスナップショットに対応

# v2.36.0

###### 2026/10/21

* `修正` Bun の機能名の型に tts.control, speech.control と epub.control が欠落する問題
* `改善` コード補完: メールアカウント接続, メール操作, 添付ファイルとメールボックス監視, キャンセルと Worker 終了時の解放

# v2.35.0

###### 2026/10/21

* `修正` Node.js/Bun/Rhino のランタイム指定を切り替えると, セマンティック補完が基本候補に戻る問題
* `改善` コード補完 - Node.js/Bun/Worker: EPUB 書籍の読み込み, リソース出力, 検索とイベント付きリーダーセッション

# v2.34.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の speech 音声認識とモデル管理 API で WAV/PCM, 書き起こしとウェイクワードのセッション, モデルのインストールとインポート, 音声合成とキャンセル時の解放に対応

# v2.33.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の音声合成 API でエンジンと音声の照会, 読み上げ, 無音, 音声ファイル合成とタスクイベントに対応

# v2.32.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の Java コールバック, サブクラス生成と JAR/DEX 読み込みで Promise の戻り値, 親クラス呼び出しと終了時の解放に対応

# v2.31.1

###### 2026/10/20

* `修正` speech の認識結果の型に language プロパティがなく, セッション終了理由に overflow がなく, detectVoice の結果に modelId と warnings が誤って含まれていた
* `改善` speech と speech.models の型宣言に各メソッド, オプション, イベント, 結果の説明と既定値, 値の範囲を追加し, エラーコードと機能名をリテラルで補完

# v2.31.0

###### 2026/10/20

* `機能` Node.js/Bun/Worker の Java/Android 相互運用で公開コンストラクターとメンバー, 配列, 正確な long 値, 明示的なオーバーロードとアプリの Context ハンドルに対応

# v2.30.1

###### 2026/10/19

* `修正` Tap, Swipe, KeyCode などのグローバル互換関数の型コメントに setDefaultOptions({ adb: true }) 後の Shizuku 経由実行が未記載

# v2.30.0

###### 2026/10/19

* `機能` Node.js, Bun と Worker の Android オブジェクトヘルパー, Paint, ColorStateList, テーマ色と FileProvider URI
* `機能` Node.js と Bun の永続的なカレンダーと IntentTask API, 毎日, 毎週, 毎月, 毎年, 単発, カウントダウンとブロードキャストのタスク

# v2.29.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のデバイス制御とダイアログ API, 明るさ, 音量と独立したウィンドウ解放

# v2.28.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のホストイベントと通知 API, 独立した購読と通知の解放

# v2.27.0

###### 2026/10/19

* `機能` Bun, Node.js と Worker のホスト Shell API, ストリーム入出力, Shizuku 許可とプロセス解放

# v2.26.1

###### 2026/10/19

* `修正` shell/shizuku プロセスの型宣言と補完の不足, イベント引数とパイプ型 Shell コンストラクターを含む

# v2.26.0

###### 2026/10/19

* `機能` Bun と Node.js Worker のセンサー取得と購読 API, キャンセルとリスナーの自動解放

# v2.25.0

###### 2026/10/19

* `機能` Node.js Worker と Bun の database/sqlite API. パラメーター付きクエリ, トランザクション, 永続化に対応

# v2.24.0

###### 2026/10/19

* `機能` Bun ファイルと永続ストレージ API. 個別のホストファイル権限と Node.js ストレージの共有に対応

# v2.23.0

###### 2026/10/19

* `機能` Bun のユーザー補助, アプリ操作, クリップボード API を Node.js の対応インターフェースに合わせ, 個別の許可とパッケージ化アプリに対応

# v2.22.0

###### 2026/10/18

* `機能` Node.js/Bun の WebView 画面共有アダプター, フォアグラウンドサービスによる録音とネイティブのバックグラウンド動画録画, Node Worker にも対応

# v2.21.0

###### 2026/10/18

* `機能` WebView の getUserMedia/MediaRecorder による音声と動画のストリーミング, ページの Promise 待機, Android メディア権限の明示的な要求と Worker のライフサイクル管理

# v2.20.0

###### 2026/10/18

* `機能` Node.js/Bun: WebView の動画撮影と前面での AAC/M4A 録音, メディア設定, 選択待ち時間の指定と一時ファイルの削除

# v2.19.0

###### 2026/10/18

* `機能` Node.js/Bun: WebView のフルサイズ写真撮影, 保存先とディレクトリの選択, 文書バイトの読み取り, blob/data の分割ダウンロードと選択先への出力

# v2.18.0

###### 2026/10/18

* `機能` Node.js/Bun: WebView の HTTP(S) ダウンロード, システムファイル選択, 非同期 WebViewClient/WebChromeClient コールバックとネイティブのナビゲーションおよびリソース規則

# v2.17.0

###### 2026/10/18

* `機能` Node.js/Bun: WebView のページ読み込みと JavaScript 戻り値, Drawer パネル, Toolbar ナビゲーションとメニュー, ViewPager ページと非同期ネイティブイベント

# v2.16.0

###### 2026/10/18

* `機能` Node.js/Bun が一般的な XML フォームとレイアウト, ネイティブ View の非同期プロパティ操作, 順序付き代入, エラー復旧と Worker 呼び出しに対応

# v2.15.0

###### 2026/10/18

* `機能` Node.js/Bun が実行に属する View ハンドル, 非同期 AndroidView ファクトリー, XML Compose コンテナへの接続, Worker 終了時の解放とパッケージ化アプリに対応

# v2.14.0

###### 2026/10/18

* `機能` Node.js/Bun UI と Compose がネイティブレイアウト, データコンポーネント, リアクティブ状態, ウィンドウイベント, 個別権限と自動クリーンアップに対応

# v2.13.0

###### 2026/10/17

* `機能` Node.js/Bun images が高度なフィルター, 色空間変換, 複数色検索, 円検出, 類似度指標と URL 読み込みに対応
* `機能` Node.js/Bun images が SIFT/ORB 特徴抽出と照合, シーン座標と ObjectFrame の幾何情報, 実行単位の Mat/特徴ハンドル管理に対応
* `機能` Node.js/Bun images が PNG 量子化と圧縮, 品質/メモリ指標, バイナリ結果とファイル記述子への出力に対応

# v2.12.0

###### 2026/10/17

* `機能` Node.js のメインスレッドと Worker が H.264 MP4 画面録画, マイク/再生/ミックス AAC 音声, 録画中のスクリーンショット, Worker の未保存録画の破棄に対応 (API / TypeScript / Ace)

# v2.11.0

###### 2026/10/17

* `機能` Bun screenRecorder が H.264 MP4 録画, マイク/アプリ再生/ミックスの AAC 音声と録画中の画面取得に対応し, 個別の音声許可とキャンセル時の削除を提供 (API / TypeScript / Ace)
* `修正` 任意プロパティの補完ポップアップに型が表示されず宣言修飾子だけが表示される問題

# v2.10.0

###### 2026/10/17

* `機能` Node.js Worker が pinyin, pinyin4j, コンソール操作と座標変換に対応し, 親の実行状態を共有しながらネイティブ出力を維持 (API / TypeScript / Ace)
* `機能` Bun screenRecorder が個別許可, 固定寸法, 明示的な終了処理とキャンセル時の削除を備えた音声なし H.264 MP4 画面録画に対応 (API / TypeScript / Ace)

# v2.9.0

###### 2026/10/17

* `機能` Node.js Worker が親ランタイム経由の OpenCC と画像モジュールに対応し, CJS, ESM, 入れ子の Worker と画像バイナリ転送を提供 (API / TypeScript / Ace)
* `機能` Bun が個別許可による画面キャプチャ, Android の同意, タイムアウト/キャンセル時の解放と再申請に対応 (API / TypeScript / Ace)

# v2.8.0

###### 2026/10/17

* `機能` Node.js と Bun の OpenCC と画像 API の型宣言と補完を追加し, 非同期の戻り値型と実行環境ごとの API を明確化

# v2.7.0

###### 2026/10/17

* `機能` Rhino の speech と speech.models の型宣言と補完. セッション, イベント, モデル管理と型付き結果に対応し, Node.js/Bun と分離

# v2.6.0

###### 2026/10/17

* `機能` Node.js と Bun の実行環境別補完. 型宣言を分離し, Rhino のグローバルと JSOX プロトタイプ拡張の混入を防止
* `修正` 長い補完シグネチャを画面内で折り返し, コードや候補一覧を隠さずに Promise の戻り値型を表示

# v2.5.0

###### 2026/10/16

* `機能` plugins.tools のディレクトリ出力の補完とヒント: ToolOutput.kind, 呼び出しオプション outputs のフォルダー, 呼び出し結果の outputs 項目の kind, files, conflicts, conflictCount

# v2.4.0

###### 2026/10/16

* `機能` files.batchRename (Batch Rename プラグイン 1.1.0) の新しいメンバーの補完: preview / presets / importPresets と Async 形式, deleteHistory / clearHistory, ピンイン, 写真メタデータ, プリセットのオプション

# v2.3.0

###### 2026/10/16

* `機能` plugins.tools の入力補完. AutoJs6 プラグインが自ら記述するツールを呼び出す list / providers / call / callAsync, 呼び出しオプション, ツール情報と結果オブジェクトを含む

# v2.2.0

###### 2026/10/15

* `機能` files.batchRename (Batch Rename プラグイン) の補完: plan / apply / undo / history と Async 形式, オプション, プランと結果オブジェクト

# v2.1.0

###### 2026/10/15

* `機能` gallery モジュール (3-Maple Image プラグイン) の補完: pick / view / edit / convert と Async 形式, オプション, 結果オブジェクト, ビューアセッション

# v2.0.4

###### 2026/10/15

* `修正` 補完リストを初めて開いたときにドキュメントのヒントが候補を覆う問題

# v2.0.3

###### 2026/10/15

* `機能` jsox で明示的に有効化した Array, Number, Math 拡張の補完
* `修正` スクリプト API, ネストしたメンバーとエイリアスの補完漏れ, および既定の宣言グループで一般的な戻り値オブジェクトの型が不完全になる問題

# v2.0.2

###### 2026/10/14

* `修正` 入力メソッドの起動中などにエディタをタップしてもキーボードが表示されなかった場合, 再度タップしても表示されない問題

# v2.0.1

###### 2026/10/14

* `修正` 低速なデバイスで Java, Lua, Python ファイルを素早く編集すると, 診断が編集前の内容のまま残り, 次の編集まで更新されないことがある問題

# v2.0.0

###### 2026/10/14

* `ヒント` 新しいエディタオプションは AutoJs6 のコードエディタ設定で切り替え. これらの設定がない旧版 AutoJs6 では既定値で動作
* `機能` TSX ファイルに専用の構文ハイライトを適用し, JSX のタグと属性を正しく色分け
* `機能` ベクター形式のガターアイコン, 現在のインデントガイドの強調, 選択範囲内の空白文字表示 (既定でオン)
* `機能` エディタのスクロールバー. エラーと警告の位置を示し, スクロール停止後に自動で非表示 (既定でオン)
* `機能` 同じシンボルの強調. カーソル位置のシンボルの他の出現箇所を示し, 読み取りと書き込みを区別 (既定でオン)
* `機能` ドラッグ時の拡大鏡. カーソルや選択ハンドルのドラッグ中に指の下の文字を拡大表示 (既定でオフ)
* `機能` 補完のインラインプレビュー. 最初の候補の残りをカーソルの後ろに灰色で表示し, TAB で確定 (既定でオフ)
* `修正` AutoJs6 で Lua ファイルを編集すると補完や診断などのセマンティック機能が使えない問題
* `修正` AutoJs6 で Java ファイルを編集すると診断がコンパイラ障害しか報告しない問題
* `修正` ダークテーマで選択範囲に同じ単語の強調が重なった部分の背景が明るすぎて文字が読みにくい問題
* `修正` 2 本指のズームで選択中の文字の選択が解除され, ズーム直後のダブルタップで単語を選択できない問題
* `改善` 少しゆっくりしたタップでもカーソルを移動し, ドラッグ後に止めてから指を離すと慣性スクロールしない
* `改善` ダブルタップで単語を選択した後, カーソルは指に近い側の端に置かれる
* `改善` カーソル上のタップや空白部分の長押しで貼り付け/すべて選択のツールバーを表示
* `改善` 行番号欄をタップしてもカーソルがその行の先頭へ移動しなくなり, 診断のある行でもアイコンの横でブレークポイントを設定可能
* `改善` 外部マウスとスタイラスのマウスモードで, エディタ内のクリックによるカーソル移動, ダブルクリックでの単語選択, ドラッグでの選択が可能
* `改善` 補完ポップアップ, 説明ボックス, パラメーターヒント, ホバードキュメントがカーソル行を覆わない
* `改善` パラメーターヒントとホバードキュメントの文字サイズがエディタの文字サイズに追従
* `改善` 言語サービスの応答が遅いとき補完ポップアップに読み込み中を表示し, 手動で補完を呼び出して候補がない場合は "候補なし" を表示
* `改善` Gboard などの入力メソッドが単語をドットと一緒に確定してもメンバー補完を表示
* `改善` Python と Lua の補完候補を言語サービスの順序で表示
* `改善` Gboard のテキスト編集パネルとスペースキーのスライドによるカーソル移動に対応
* `改善` 非常に長い行の切り詰め位置のボタンを指でタップして折り返しを切り替え可能になり, 非常に長い行向けの軽量モードでも 4096 文字を超える行をこのボタンで切り詰め
* `依存関係` 組み込みの Ace エディタを `1.4.12` から `1.44.0` にアップグレード

# v1.32.0

###### 2026/10/13

* `機能` エディターで "編集 > 折りたたみ > すべて展開/すべて折りたたみ" に対応. 入れ子の折りたたみや読み取り専用文書を含む文書全体のコードブロックを操作し, テキスト, 選択範囲と元に戻す履歴を維持

# v1.31.0

###### 2026/10/12

* `改善` 型定義と補完: device.getAndroidId が useSystemId 真偽値引数に対応し, Android 8.0+ では Shizuku/Root を通じてアプリの Android ユーザーのシステム値を取得. 権限または読み取りの失敗時は例外を送出し, 旧システムでは引数を無視

# v1.30.0

###### 2026/10/08

* `改善` compose.memo の TypeScript 宣言, 補完と引数チェック

# v1.29.0

###### 2026/10/08

* `改善` 3-Block Compose V2 コンポーネントの TypeScript / TSX プロパティ, スロット, イベント宣言

# v1.28.0

###### 2026/10/07

* `ヒント` 対応する AutoJs6 6.8.0 / 5321 ホストとダイアログ対応の 3-Block Compose が必要. TSX には TypeScript Engine 0.6.6 も必要. 非 UI スクリプトでは事前のオーバーレイ権限が必要で, この呼び出しは権限を要求しません
* `機能` autojs6-dts 4.34.0: compose.dialog で独立したダイアログまたはボトムシートのセッションを作成し, cancelable/テーマ設定, TSX ルートと AndroidView コンテンツの型補完を提供

# v1.27.0

###### 2026/10/07

* `改善` 静的インデックスと組み込みシグネチャがオーバーロードに対応: 同梱宣言から 146 件のオーバーロード (app.startActivity など) を収録, lib.autojs6.d.ts も全オーバーロードを出力, 組み込み ECMAScript シグネチャに splice / replace / JSON.stringify / Array.from / Math.max などを追加
* `改善` Python / Lua のパラメーターヒントがサーバーの返す全シグネチャを保持して切り替え可能に; 非同期のパラメーターヒント待機中はスマートヒントが補完へ切り替わらない
* `改善` ホバードキュメントボックスがタッチ画面でのスクロールと文字選択に対応

# v1.26.0

###### 2026/10/07

* `ヒント` 相互運用には対応する AutoJs6 6.8.0 / 5320 ホストと AndroidView 拡張対応の 3-Block Compose が必要です. TSX には TypeScript Engine 0.6.5 も必要です. 基本 V1 描画の最小ホストは引き続き 5316 です
* `機能` ホストの "スマートヒント" 設定が有効に: 自動補完のトリガー, 補完の最小文字数, 補完の遅延, パラメーターヒントのトリガー, 矢印キーでのオーバーロード切り替えの各設定が即時に反映され, ライブ補完はプラグインが設定に従ってスケジュール (AutoJs6 6.8.0 ホストが必要)
* `機能` autojs6-dts 4.33.0: XML `<compose>` コンテナと compose.attach は UI ページや既存のフローティングウィンドウに独立した Compose セッションを埋め込みます. compose.AndroidView は既存の Android View または同期ファクトリが返す View を表示します
* `改善` オーバーロードの切り替えがハードウェアキーボードの Alt+Up / Alt+Down (複数オーバーロードのヒント非表示時は Ace 既定の行移動を維持), ホストのキーボードバーの上下キー (設定でオフ可能), ヒントウィンドウ右上の上下ボタンに対応
* `改善` パラメーターヒントは編集領域のタップ後に再表示され (スクロール後は再表示しない), ESC でパラメーターヒントとシンボルのドキュメントを同時に非表示

# v1.25.0

###### 2026/10/07

* `機能` AutoJs6 declarations 4.32.0: colors の OKLab/OKLCH 変換, コントラスト調整, 調和色, 色階, 派生配色, 夜間の対応色, 色覚特性のシミュレーション, 画像の主要色の抽出, oklab 検出アルゴリズムの補完, および colors.theme によるテーマカラー制御 (AutoJs6 6.8.0 が必要)
* `機能` AutoJs6 declarations 4.32.0: terminal / $terminal のセッション, オープンと実行のオプション, 環境, プラグイン状態, エラー型の補完 (3-Shell Terminal プラグインが必要)

# v1.24.0

###### 2026/10/07

* `機能` スマートヒントの統一トリガー: ホストのキーボードバーで TAB キーを長押し, またはハードウェアキーボードの Ctrl+Space / Alt+Space で, カーソルの文脈に応じてコード補完, パラメーターヒント, シンボルのドキュメントを表示し, パラメーターヒント表示中はオーバーロードを切り替える; Ctrl+Shift+Space はパラメーターヒントの表示 / 切り替え, Ctrl+Q はシンボルのドキュメント表示 (エディター契約 6 対応の AutoJs6 6.8.0 ホストが必要, 旧ホストでは TAB 長押しの従来動作を維持)
* `改善` パラメーターヒントがオーバーロードされたメソッドに対応: オーバーロード番号を表示してタップで切り替え, 同じ呼び出し内では手動の選択を維持, 引数が仮引数を超える場合は rest パラメーターを強調, 現在のパラメーターのドキュメントを優先表示

# v1.23.0

###### 2026/10/05

* `ヒント` TSX には対応する AutoJs6 6.8.0 / 5319 ローカルホストと Compose 宣言を含む TypeScript Engine ビルドが必要です. レンダラーのインストールだけでは TSX は利用できません
* `機能` autojs6-dts 4.31.0: TSX は `<compose.Column>`, `<compose:Text>`, ノードファクトリへの参照, Fragment, スロットとリアクティブなコールバックに対応. 同じツリーで Compose と従来の XML ノードを混在させることはできません
* `改善` プラグインセンターのアイコンに Icon Studio で調整したサイズ, 位置, 明暗の図稿と円形背景を適用し, 再生成可能な原稿とパラメーターを保持
* `改善` Android のアプリ情報アイコンに Icon Studio と共通の図案と明暗の背景色を使用し, プラグインセンターの透明な図案と既存のランチャー設定を維持

# v1.22.0

###### 2026/10/03

* `機能` AutoJs6 declarations 4.30.0: 3-Block Compose のノード, 状態, Modifier, テーマ, セッション, フローティングウィンドウの補完, コンポーネントのイベント引数と型付きエラーに対応 (対応するローカルホストと 3-Block Compose プラグインが必要)

# v1.21.0

###### 2026/10/02

* `改善` AutoJs6 declarations 4.29.0: セレクターに minDepth / maxDepth / minIndexInParent / maxIndexInParent を追加 (境界を含む, ホスト 6.8.0+ が必要), 欠けていた childCount / minChildCount / maxChildCount の宣言を補完

# v1.20.0

###### 2026/10/02

* `改善` AutoJs6 declarations 4.28.0: Installer の起点/パッケージ名プレフィックス別プロファイル, 明示オプションの優先と 3 項目の null リセット, sourceDeleteRequested とバッチ共有ソースの保持. ホスト 5312+ と対応プラグインが必要

# v1.19.0

###### 2026/10/02

* `改善` AutoJs6 declarations 4.27.0: Installer の高度なオプション, 所有権と DexOpt の観測結果, optimizing 段階, V3 対応確認とローカル署名/ブロックリストの条件

# v1.18.1

###### 2026/10/02

* `改善` AutoJs6 declarations 4.26.1: インストーラーの永続デフォルト条件を明確化: Dhizuku API 26-33, user 0 の Root/system 権限, 自動認証の対象, ローカル設定記録と未確認の書き込み

# v1.18.0

###### 2026/10/02

* `改善` AutoJs6 declarations 4.26.0: installer P8: Dhizuku 認可, notification インストール, preferred/persistent の既定モードとプラグイン機能の制限

# v1.17.0

###### 2026/10/01

* `改善` AutoJs6 declarations 4.25.0: installer / $installer スクリプト API, 同期および非同期インストール, セッションイベント, ソース検査, アンインストールと認可方式, デフォルトの操作とキャンセルの動作

# v1.16.1

###### 2026/09/29

* `改善` AutoJs6 型宣言 4.24.1: 3-Stove Agent の必要時接続, プラグインセンターでの一元的な有効化, 初回接続を待つ作業スレッド, 読み取り専用 status とタスクを再実行しない動作の JSDoc. 型シグネチャの変更なし

# v1.16.0

###### 2026/09/29

* `改善` AutoJs6 型宣言 4.24.0: AgentRunOptions の plan オプション (計画モード), AgentInputEvent の plan 種別と steps フィールド, 計画レビューに 1 から 8 個の文字列配列で応答できる AgentRun.respond

# v1.15.0

###### 2026/09/26

* `改善` AutoJs6 型宣言 4.23.0: 選択したローカルまたは外部 MCP サーバーのツールに対応し, サーバーごとにリスクを設定. mcp グループは初期状態で無効

# v1.14.0

###### 2026/09/26

* `改善` AutoJs6 宣言 4.22.0 を同梱し, 初期状態で無効な Agent script_dynamic グループとソースごとの確認に関する補完説明を追加

# v1.13.1

###### 2026/09/25

* `修正` 64 ビット端末に 32 ビット APK をインストールした場合に Lua 言語サービスがネイティブファイルのサイズ不一致を報告する問題
* `改善` AutoJs6 宣言 4.21.1 を同梱し, エディターのヒントに Agent プリセット, ツール権限, 予算, メモリの説明を追加

# v1.13.0

###### 2026/09/24

* `改善` AutoJs6 宣言 4.21.0 と ai.agent タスク API の補完, AgentRun メンバー, イベント型, タスクオプションに対応

# v1.12.1

###### 2026/09/23

* `改善` 内蔵 AutoJs6 宣言を 4.20.0 に更新し, ai.agent.result/context と実行コンテキスト型のエディター補完を同期

# v1.12.0

###### 2026/09/21

* `改善` 内蔵 AutoJs6 宣言を `4.19.0` に更新: Readium EPUB Reader プラグインの `epub` / `$epub` グローバルと `Internal.Epub` 名前空間 (書籍を開く操作と簡易層の同期および `Async` 形式, `Book` のメタデータ, 目次, 読み順, 本文抽出, 表紙とリソースの書き出しおよび検索メンバー, `ReaderSession` のイベントと制御メソッド, 閲覧設定, 位置オブジェクト, 結果ドキュメントとエラーコード) を追加し, エディタ補完と型チェックが EPUB API を対象に含むようになりました
* `改善` エディタの補完インデックス `autojs6_indices.js` と集約宣言 `lib.autojs6.d.ts` をホストの `tools/ace-completion` で内蔵宣言 `4.19.0` から再生成し, `epub` モジュールの補完とシグネチャヘルプを追加; 4 つの検証スクリプトと補完テストがすべて通過
* `改善` 内蔵 AutoJs6 宣言 `4.19.0` に Readium EPUB Reader プラグイン 1.1.0 のハイライトとノート (EPUB コントラクトバージョン 2) を補完: `epub.annotations` / `annotationsAsync`, `Book.annotations` / `annotationsAsync`, `Internal.Epub.Annotation` / `AnnotationStyle` と `ReaderSession` の `highlight` イベント (`HighlightEvent`); 補完インデックス `autojs6_indices.js` と集約宣言 `lib.autojs6.d.ts` をホストの `tools/ace-completion` で再生成し, 4 つの検証スクリプトと補完テストがすべて通過

# v1.11.0

###### 2026/09/20

* `改善` 内蔵 AutoJs6 宣言を `4.18.0` に更新: Angus Mail プラグインの `mail` / `$mail` グローバルと `Internal.Mail` 名前空間 (クライアントと転送メソッドの同期および `Async` 形式, 監視イベント, メール / 添付 / アドレスオブジェクト, アカウントオプションとプロバイダープリセット, 検索条件, 結果ドキュメントとエラーコード) を追加し, エディタ補完と型チェックがメール API を対象に含むようになりました
* `改善` エディタの補完インデックス `autojs6_indices.js` と集約宣言 `lib.autojs6.d.ts` をホストの `tools/ace-completion` で内蔵宣言 `4.18.0` から再生成: `mail`, `ai`, `tts`, `flow`, `pangu`, `settings`, `yolo`, `powerManager`, `workManager` モジュールの補完とシグネチャヘルプを追加し, 宣言インデックス `index.d.ts` と `BUNDLED_DECLARATIONS.md` をインポートスクリプトが生成する形式に戻しました; 4 つの検証スクリプトと補完テストがすべて通過

# v1.10.0

###### 2026/09/19

* `修正` 共有ビルドプラグイン 1.8.3 により, AGP 9.1 での SDK XML v4 解析警告と, JVM 単体テストの組み立て時に APK ネイティブライブラリのアラインメント検証が誤って実行される問題
* `改善` 内蔵 AutoJs6 宣言を `4.17.0` に更新: Level / LogConfigurator / LogManager のプロキシは内蔵の `org.autojs.autojs.core.console.log` クラスを指すようになり, ライブラリ宣言からホストで削除されたライブラリ (log4j, Flexmark, JavaMail, JUnit, github-api, Jackson, commons-io / lang3, kotlin-reflect, SpongyCastle, media3, Guava) を除外

# v1.9.0

###### 2026/09/16

* `機能` 座標クリック API と Flow タスクスタックの型宣言, LSP 補完とインデックスの同期

# v1.8.0

###### 2026/09/16

* `機能` Flow の条件付きステップ, 回数制限付きループと安定性スナップショットの型宣言および LSP 補完

# v1.7.2

###### 2026/09/16

* `改善` compileSdk に続き targetSdk を 37 (Android 17) に引き上げ, プラグインの動作は新しいターゲットの影響を受けない

# v1.7.1

###### 2026/09/15

* `改善` compileSdk を 37 (Android 17) に引き上げ, targetSdk はターゲット依存の動作を検証するまで 36 のまま

# v1.7.0

###### 2026/09/15

* `改善` images.matchFeatures の画像引数と RANSAC オプション, ObjectFrame の形状とマッチ統計, ImageFeatures の count と method に関する AutoJs6 4.16.0 型宣言を同期し, リソースと依存関係の宣言および LSP グループを再生成

# v1.6.0

###### 2026/09/14

* `改善` images.matchTemplate の scales オプション, テンプレートマッチの形状フィールド, MatchingResult の補助メソッドに関する AutoJs6 4.15.0 型宣言を同期し, リソースと依存関係の宣言および LSP グループを再生成

# v1.5.0

###### 2026/09/14

* `改善` images.countPointsByColor, images.getMeanColor, images.readPixels および colors.distance / invert / blend / contrast 系メソッドの AutoJs6 4.14.0 型宣言を同期し, リソースと依存関係の宣言および LSP グループを再生成

# v1.4.0

###### 2026/09/14

* `改善` LaunchConfig.requiresSharedStorage の AutoJs6 4.13.0 型宣言を同期し, リソースと依存関係の宣言および LSP グループを再生成

# v1.3.0

###### 2026/09/13

* `機能` `pangu` の文字間隔に関する型宣言と補完, `spaceText`, `hasProperSpacing` と型付きモジュール読み込みに対応; AutoJs6 型宣言 4.12.0 を同期して LSP グループを再生成

# v1.2.0

###### 2026/09/13

* `修正` Lua ワークスペースのパス処理, TypeScript 依存関係のスナップショット, 言語サーバーのテスト終了処理で Android 7 互換性を修正
* `修正` 購読者への失敗通知前にフォントの一時ダウンロードファイルとリースを解放
* `改善` リリース署名の設定, APK の構成, ドキュメントの再生成結果を検証
* `改善` 端末の ABI に対応する APK または universal APK を選択してください. Lua の意味解析は arm64-v8a, armeabi-v7a, x86_64 に対応し, x86 ではエディタと静的補完を利用できます.

# v1.1.28

###### 2026/09/13

* `修正` `runtime.requestPermissions` の型宣言を一般的な権限名と配列の例に対応させ, `access_local_network` をサポート; AutoJs6 宣言 4.11.1 と LSP グループを同期

# v1.1.27

###### 2026/09/13

* `改善` `device.pageSize` の読み取り専用の数値宣言と補完, AutoJs6 宣言 4.11.0 を同期して LSP グループを再生成

# v1.1.26

###### 2026/09/12

* `改善` OCR 宣言と補完がエンジンの自動選択, 実際のモードの取得, tap によるリセット, 呼び出しごとのモード指定に対応; AutoJs6 4.10.0 の宣言を同期し LSP グループを再生成

# v1.1.25

###### 2026/09/11

* `改善` 64 ビットのネイティブライブラリの 16 KB ページアラインメントをビルド時に検証, manifest 契約の検査と JSON レポートに対応

# v1.1.24

###### 2026/09/10

* `改善` MediaInfo の型宣言と補完が streamNumber, countGet, infoKind とクエリ機能に対応

# v1.1.23

###### 2026/09/08

* `機能` AutoJs6 `4.8.1` のコンソール宣言更新を同梱: `console.rawInput` / `console.input` の復活, `setTimeVisible` / `setTimeFormat` / `setColorful` / `setAvoidStatusBar` / `setInputVisible` メソッドと対応する `console.build` オプションの追加, JSX の `<console>` / `<globalconsole>` 要素と属性の宣言を追加; メインアプリ宣言は AutoJs6 6.8.0 (5279) から再生成

# v1.1.22

###### 2026/09/07

* `機能` AutoJs6 `4.8.0` のアクセシビリティ自動化宣言と再生成した LSP グループを同梱: `Flow` チェーンと `flow` 名前空間, ツールキット (`smartClick`, `scrollUntil`, `typeInto`, `dismissPopups`, `collectList`, `launchAndWait`, `backUntil`, `toggle` など), イベント駆動の待機, `auto.explain` / `auto.dump` / `auto.stats`, 文字列セレクター `select(syntax)` と `findIterator`; メインアプリ宣言は AutoJs6 6.8.0 (5278) から再生成

# v1.1.21

###### 2026/09/01

* `機能` AutoJs6 `4.7.0` の Pinyin 宣言と再生成した LSP グループを内蔵: `customDictionary` は呼び出し単位の読み上書き, `compare` は数値の並び順, `compact` は候補行列の直積を返し, 共有プラグイン API 型も同期

# v1.1.20

###### 2026/09/01

* `改善` 内蔵のメインアプリ宣言と生成された LSP グループで Previewer の命名を同期

# v1.1.19

###### 2026/09/01

* `修正` ホストテーマと初期ドキュメントが反映される前に Ace WebView が純白ページを短時間表示し, ダークエディタテーマで目立つ点滅が発生する問題; 初回表示は固定遅延ではなく, テーマ適用済み, ドキュメント送信済み, 安定描画の明示的なシグナルを待機
* `改善` 約 1.3 MiB の完全な AutoJs6 補完インデックスを初回表示の同期経路から外し, 最初のコード画面が表示された後のアイドル時間に読み込んでブートストラップインデックスをシームレスに置換; Android 9-15 の 5 環境すべてで 400 グローバル項目と 80 モジュールを復元
* `改善` README のレイアウトと Gradle プラットフォームのバージョン管理方式を統一
* `改善` プラグインの説明を簡潔にし, 多言語リソースの句読点を統一

# v1.1.18

###### 2026/08/31

* `機能` AutoJs6 `4.6.0` のリソース安全な PNG 量子化宣言と再生成した main-app LSP グループを同梱: 設定可能な `maxPixels` と `maxMemoryBytes` の予算超過は型付き詳細で失敗し, 結果は `peakWorkingMemoryBytes` を公開し, キャンセル API は明示要求とスクリプト終了に対応
* `機能` Python Lua Java Kotlin のオフライン P1 言語サポートを追加: 拡張子ごとの Ace mode で構文ハイライト キーワード スニペット 文書単語補完を提供; Lua は worker 構文診断も有効化し 4 言語すべてを AutoJs6/TypeScript 候補から分離
* `機能` Python, Lua, Java, Kotlin のオフライン P2 補完を追加: 固定バージョンの標準ライブラリ索引を必要時に読み込み, 現在の文書から import, 関数, クラス, メソッド, 引数, 変数を抽出し, 言語間の分離と既存の JavaScript/TypeScript 動作を維持
* `機能` 8 能力の差し替え可能なセマンティック Provider, 汎用 JSON-RPC/LSP コア, WebWorker/端末内 stdio トランスポートを追加; TypeScript は回帰なく移行し, provider 障害時は P2 にフォールバックし, 4 言語のセマンティック切り替えは既定で無効
* `機能` 固定した Pyright 1.1.413 Worker と 271 ファイルの typeshed サブセットで完全オフラインの Python 3.12 セマンティック機能を内蔵; 型補完, hover, signature help, diagnostics, 定義ジャンプを既定で有効化し, 非対応の古い WebView や runtime 障害時は通知なしで P2 にフォールバック
* `機能` 固定した端末内 LuaLS 3.18.2 コンパニオンプロセスで完全オフラインの Lua セマンティック機能を内蔵; arm64-v8a, armeabi-v7a, x86_64 では補完, hover, signature help, diagnostics, 定義ジャンプを既定で有効化し, ネイティブアセットの欠落や破損, 非対応 ABI, プロセス障害時は通知なしで P2 に戻り有限バックオフで復旧
* `機能` 固定した ECJ 3.26.0 と削減済み Android API 36 stubs により完全オフラインの Java 単一ファイル診断を内蔵; 構文エラーと未解決シンボルを既定で正確な範囲に表示し, JDT Code Assist が ART では利用できない Eclipse Workspace/OSGi 環境を必要とするため補完は P2 を維持
* `機能` Kotlin 2.2.21 のインスタンス API, 現在のファイルの保守的な型推定, safe-call, 再利用した Java/Android 索引によるオフライン Kotlin P2+ 補完を追加; 端末内 compiler はサイズ, ART 実行, メモリ, 最低 SDK の検証に失敗したため Kotlin compiler とセマンティック runtime は同梱しない
* `機能` AutoJs6 のコードエディタ設定に同じ 9-mode 言語サポート matrix を表示し, TypeScript/JavaScript, Python, Lua, Java の言語別セマンティック switch を追加; Kotlin は P2+ の利用不可状態で表示を保ち, ファイル種類のカスタマイズは言語再分類ではなく allowlist であることを明記

# v1.1.17

###### 2026/08/31

* `機能` AutoJs6 `4.5.0` の色を正しく扱う PNG 量子化宣言と再生成した main-app LSP グループを同梱: `images.quantizeToFile` はファイルへ直接書き込みサイズと品質指標を返し, `preserveAlpha` は透明または不透明な出力を制御

# v1.1.16

###### 2026/08/30

* `機能` AutoJs6 `4.4.0` の PNG 量子化結果宣言と再生成した main-app LSP グループを同梱: `images.quantize` はエンコード済みバイト列, サイズ, 実際の品質, 量子化誤差を返し, 明示した品質下限を満たせない場合は型付き `QualityTooLowException` を公開

# v1.1.15

###### 2026/08/30

* `機能` AutoJs6 `4.3.0` の PNG 量子化オプション宣言と再生成した main-app/resource LSP グループを同梱: `Images.PngQuantizationOptions` はパレット数, 速度, 品質範囲, ディザリング, posterize を網羅し, 数値 `quality` の互換性を維持

# v1.1.14

###### 2026/08/29

* `機能` F2 とモバイルの `名前を変更` からプロジェクト全体の TypeScript シンボル名変更を追加: Ace は正確なプロジェクトスナップショットから有界な複数ファイル編集を生成して AutoJs6 contract 5 の承認を要求し, プレビュー, 競合検査, アトミック公開, ロールバック, すべてのディスク書き込みは Host が全面的に担当します
* `機能` Ctrl/Command+. とモバイルの `クイック修正` から TypeScript auto-import と spelling correction を追加: Ace は active buffer の整列済み edit だけに制限し, AutoJs6 6.8.0 (5276) に contract 4 認可を要求して, 承認済み結果を 1 回の undo 可能な変更として適用します
* `機能` TypeScript の跨ファイル intelligence が project source と frozen dependency declaration の completion, hover, signature help, definition navigation を網羅しました; F12, Ctrl/Command-click, モバイルの `定義へ移動` は contract 3 target を送信し, AutoJs6 6.8.0 (5276) が開く前に独立検証して位置決めします
* `機能` ホスト提供の TypeScript プロジェクト診断を追加: Ace は完全かつ上限付きのソース snapshot を検証して読み込み, プロジェクト内ファイル間の import を解決し, 実行前コンパイルと同じ基準で欠落モジュールを強調表示します. AutoJs6 6.8.0 (5276) 以降が必要です
* `機能` TypeScript project type layer は編集を続ける前に native addon signal と install lifecycle hook を検出し, host と compiler と同じ安定した dependency-boundary error と pure JavaScript/WASM の案内を公開します
* `機能` Ace の依存型 authority を resolver policy revision 3 に同期し, lodash 4.17.21 と `@types/lodash` 4.17.25 の検証を追加して, runtime パッケージに宣言が同梱されない場合も Rhino と Node の診断一致を維持しました
* `機能` TypeScript compiler と共有する frozen project dependency type layer を追加: Ace は package `types`/`typings`, TypeScript 6 `typesVersions`, nested declaration, installed `@types` を解決し, Rhino/Node profile で dayjs completion, hover, strict diagnostic が一致
* `機能` AutoJs6 `4.2.0` の R8 宣言と生成済み LSP グループを同梱: `ScriptRuntime.loadJarWithR8` の 6 つのオーバーロードは検証済み mapping/seeds/usage/retrace metadata のエクスポートを追加し, `retraceR8Stack` はプロトコル 1.1 で来歴に結び付けたスタック復元を実行. Provider 選択失敗時はフォールバックしない

# v1.1.13

###### 2026/08/26

* `機能` AutoJs6 `4.1.0` の最終的なプラグイン専用 AI 宣言を同梱: セレクター省略時は公式 3-Stone AI の既定ターゲットを使用し, すべての要求はプラグインの `target` ルーティングと標準 `timeout` のみを受け付け, ホスト側の直接接続, 認証情報, 移行用イベント型を削除

# v1.1.12

###### 2026/08/26

* `機能` AutoJs6 の統一 AI ターゲット宣言を内蔵: `ai.catalog`, `target` による厳密なルーティング, ローカルおよびオンラインターゲット, 完全なレスポンス/セッションメタデータ, reasoning 出力, フォールバックしない安定エラーを網羅し, 未公開の旧 AI カタログ API と互換エイリアスをすべて削除

# v1.1.11

###### 2026/08/25

* `機能` AutoJs6 型宣言と生成 LSP グループに `ScriptRuntime.loadJarWithR8` の 3 つの明示的オーバーロードを同梱し, keep rules, 順序付き classpath, consumer-rule ordinal 対応を網羅

# v1.1.10

###### 2026/08/24

* `機能` Ace の TypeScript 診断をコンパイラープラグインの TypeScript 6.0.3 revision-2 Rhino/Node プロファイル (ES2018, strict, CommonJS/Node10 または NodeNext) に合わせ, Node プロジェクトのルーティングと .mts/.cts 宣言ファイルの既定サポートを追加しつつ静的フォールバックを維持

# v1.1.9

###### 2026/08/21

* `機能` `ai.ask`/`ai.chat`/`ai.stream` と永続 `ai.session` の明示的 backend profile 型宣言, `cpu`/`gpu`/`npu`, `ai.catalog` のデバイス可用性, 安定した使用不可理由, CPU フォールバック禁止を網羅

# v1.1.8

###### 2026/08/21

* `機能` `ai.ask`/`ai.chat`/`ai.stream` と永続 `ai.session` のネイティブ構造化 JSON 型宣言. `structuredJson`, JSON オブジェクト `responseSchema`, セッション固定 schema を含む

# v1.1.7

###### 2026/08/21

* `機能` `ai.session` の永続オンデバイス会話型宣言を追加し, 固定セッション設定, 各ターンで新しいプロンプトだけを受け取る `ask`/`chat`/`stream`, ライフサイクル状態, 明示的な終了セマンティクスに対応

# v1.1.6

###### 2026/08/21

* `機能` AutoJs6 ローカル AI プラグインの型宣言を拡充し, 複数ロールのメッセージ履歴, 公式/サードパーティー選択, 生成パラメータ, 正確な使用量とストリーミングペイロード, `ai.catalog` によるモデル探索に対応

# v1.1.5

###### 2026/08/21

* `機能` AutoJs6 の独立 YOLO プラグイン向け物体検出型宣言を同期し, 明示的な Provider コンポーネント, セッションと検出のオプション, 検出結果, 安定したエラーコードに対応

# v1.1.4

###### 2026/08/20

* `機能` AutoJs6 AI プラグインの `Ask`, `Chat`, `Stream` 型宣言を同期し, 公式/サードパーティープラグインの選択, ローカル生成パラメータ, ルート応答, ストリーミングイベント型に対応

# v1.1.1

###### 2026/07/28

* `修正` `App.CHROME` と大規模な `R.string.text_*` リソースを含むオプション宣言グループの静的メンバー補完を修正し, Ace の切り詰められた補完候補リストをプレフィックスの変更時にデバウンス更新するよう改善
* `修正` 通常の大きなドキュメントが超長行と誤判定されてプレーンテキストモードへ切り替わり, JavaScript のハイライト, 補完, セマンティックサービスが無効になる問題を修正. 実際に非常に長い単一行には引き続きセーフモードを適用
* `修正` Ace のシグネチャ/パラメータヒント用バブルが常に明るい背景になる問題を修正し, エディタテーマの背景色と前景色を動的に反映. テーマ切り替え時には, 既に開いているオートコンプリート候補ポップアップも別個に更新
* `修正` システムのテキスト選択 ActionMode をエディタ独自のパレット対応選択ツールバーに置き換え, 選択操作, 押下状態, オーバーフローパネルが各 Android バージョンで現在の Ace 配色に追従するよう修正

# v1.1.0

###### 2026/07/27

* `機能` 完全な元の宣言を保持したまま, 選択可能な AutoJs6 LSP 宣言グループを追加: `core` は常に有効で, `android`, `libraries`, `resources`, `main-app` は既定で無効. `libraries` を選択すると `android` も有効になり, `main-app` を選択すると `android`, `libraries`, `resources` も有効化
* `機能` 宣言を検証して 5 つの LSP グループと manifest を生成する Gradle タスク `:app:generateAutoJs6LspDeclarations` を追加. 通常のアセットマージから自動的に実行され, 外部スクリプトから直接呼び出すことも可能
* `依存関係` 組み込みの TypeScript 言語サービスと標準ライブラリ宣言を `4.2.4` から `6.0.3` にアップグレード

# v1.0.0

###### 2026/07/21

* `機能` プラグイン ID `ace-editor`, エンジン `editor`, バリアント `ace` を備えたスタンドアロン Ace エディタプラグインを追加
* `機能` `org.autojs.permission.PLUGIN` で保護された `org.autojs.plugin.INFO` および `org.autojs.plugin.EDITOR` コンポーネントを介した検出を追加し, Editor API コントラクト 1 と最小ホスト build `5234` に対応
* `機能` Ace `1.4.12` の編集機能を追加: 元に戻す/やり直し, 検索と置換, 正規表現検索と単語単位検索, カーソルと選択範囲の移動, 行操作, ブレークポイント, コメントの切り替え, コード整形
* `機能` 組み込みの JavaScript/TypeScript 言語サービスと AutoJs6 型宣言を追加し, 補完, hover, diagnostics, signature help に対応. JSON には syntax diagnostics のみを追加
* `機能` 増分テキスト同期, CRLF の保持, 大容量テキストのチャンク読み込み, 非常に長い行向けの軽量モード, IME 適応を追加
* `機能` テーマと表示設定に加え, 署名付きカタログとファイル整合性の検証を備えたフォントのダウンロード, キャッシュ, インストール, 削除機能を追加
* `機能` WebView ランタイムの健全性監視, ハートビート検出, ホストのネイティブエディタへのフォールバック通知を追加
* `機能` プラグインメタデータ, README, CHANGELOG のコンテンツに, スペイン語, フランス語, ロシア語, アラビア語, 日本語, 韓国語, 英語, 簡体字中国語, 香港繁体字中国語, 台湾繁体字中国語のローカライズを追加
