# 初期レイアウト問題バッチの検証メモ

## 目的

PR #6 で追加された `docs/data/initial-layout-candidates.json`（200件）を題材に、第1バッチ20件を実際の4択クイズへ組み込み、各問題が「問題として機能するか」を確認する。

非目標:

- 200件すべての問題化
- 実機ブラウザ、VoiceOver/TalkBack、文字拡大の網羅的検証
- レイアウト用語の業界標準化そのもの

## 結論

第1バッチ20件は、2026-12-23時点の実装で問題として機能する。静的検証、SSR描画検証、ブラウザ上の全問回答検証、20件の目視確認、sticky/marqueeの動作確認まで行い、追加した20件はすべて出題・描画・正誤判定・解説表示・結果集計に到達した。

検証中に3件の実害を見つけて修正した。

1. `Frame` の既定 `bg-white` がTailwind生成CSSのcascade順で個別指定を上書きし、`n-inline-closing-cta` の暗色帯と見出しが消えていた。
2. `n-sticky-feature-media` が静的な2カラムで、スプリットスクリーンとの識別根拠が弱かった。
3. `n-logo-marquee` が横移動ではなく pulse だったため、ロゴクラウドとの識別根拠が弱かった。

修正後はいずれも合格と判断した。ただし、正解名は候補データのcanonical familyに寄せたプロジェクト内語彙であり、一般に浸透した標準用語とは限らない。このクイズが語彙を教える教材である限り有効だが、200件へ拡張するときは命名規則を一貫させる必要がある。

## 方法

対象:

- bottom側の題材基盤: PR #6 系コミット `fd18f8e`、`da4f3c6`
- 検証時の実装HEAD: `91e173f70921fb719dcfcee0d0d9890695342e9c`
- 候補データ: `docs/data/initial-layout-candidates.json` の200件
- 実装問題: `src/data/namingLayoutQuestions.ts` の20件

実行した確認:

```sh
node scripts/collect-quiz-sources.mjs
npm run validate:quiz
npm run lint
npm run build
npm run dev
```

`validate:quiz` では、問題数、4択、`correctOptionId`、選択肢重複、解説、日英フレーズ、preview対応に加えて、Vite `ssrLoadModule()` と `renderToStaticMarkup()` による全previewの描画を確認した。

ブラウザ検証は `http://localhost:3000/ui-lexicon/` で実施した。名前当てモード・全84問を選び、Chrome DevTools Protocol経由で42問はマウスクリック相当、42問は数字キー相当で交互に回答した。各問で、表示中の選択肢テキストから正解を選び、live regionの「正解」、解説表示、次へ進むボタンを確認した。

また、20件のpreviewを1枚のcontact sheetへSSR描画して目視し、sticky/marqueeについてはブラウザ上で位置とアニメーションを計測した。

## 観測

自動検証の結果:

```text
naming questions: 84
diff questions: 48
layout source-linked questions: 20
naming previews: 84
diff previews: 48
rendered naming previews: 84
rendered diff preview variants: 96
quiz data validation passed
```

ブラウザ全問回答の結果:

```text
layoutQuestionsSeen: 20
missingLayout: []
missingCorrectText: []
previewIssues: []
answerIssues: []
mismatchedPrompts: []
usedClick: 42
usedKeyboard: 42
final: 84 / 84, 正答率 100%
```

動作確認の計測:

- sticky previewは `scrollHeight > clientHeight` でscroll可能。`scrollTop` を90へ動かすと、右側の最初のカードは90px上へ移動し、左のstickyパネルはほぼ同じ位置に留まった。
- logo marqueeは `animation-name: logoMarquee`、`animation-duration: 9s` で、時間経過により `transform` が変化した。
- production buildは成功したが、JS chunkが約543.5 kB（gzip 155.27 kB）で500 kB warningが出る。これは既存傾向を20件分だけ強めたもので、今回の合格条件は満たす。

### 20件ごとの判定

| 問題ID | 候補ソース | 正解名 | 判定 | 根拠・修正 |
| --- | --- | --- | --- | --- |
| `n-product-gallery` | `brok:blocks/product-overview-gallery` | プロダクトギャラリーレイアウト | 合格 | サムネイル列・主画像・購入パネルの3役が視覚的に分かれ、カルーセルやマスターディテールと区別できる。 |
| `n-sticky-feature-media` | `brok:blocks/features-sticky` | スティッキーフィーチャーメディア | 合格 | 当初は静的な2カラムでスプリットスクリーンと紛れやすかった。右側だけ scroll できる実プレビューに直し、左パネルが固定されることを確認した。 |
| `n-search-led-hero` | `brok:blocks/hero-search` | 検索主導ヒーロー | 合格 | 大見出し・大きな検索バー・検索チップが一体で表示され、コマンドパレットやチップ単体と区別できる。 |
| `n-search-centered-app-bar` | `brok:blocks/app-navbar-search` | 検索中心アプリバー | 合格 | 中央の検索入力が最も広い主役として表示され、通常のトップバーやメガメニューと区別できる。 |
| `n-split-faq` | `brok:blocks/faq-split` | スプリットFAQ | 合格 | FAQの文脈とアコーディオン行があるため、構造が似ているマスターディテールとは用途で区別できる。 |
| `n-enterprise-pricing-card` | `brok:blocks/pricing-enterprise` | エンタープライズ料金カード | 合格 | 単一法人プラン、個別見積、機能チェックリストの組合せが表示され、料金表やCTA単体と区別できる。 |
| `n-integration-settings-list` | `brok:blocks/settings-integrations` | 連携設定リスト | 合格 | 外部サービス行、接続状態、接続/解除ボタンが揃い、アクティビティ履歴や単純なキーバリュー一覧と区別できる。 |
| `n-contact-method-grid` | `brok:blocks/contact-cards` | 連絡方法カードグリッド | 合格 | メール・チャット・電話の3カードが同列で示され、フォームや汎用ベントーグリッドと区別できる。 |
| `n-editorial-product-hero` | `brok:blocks/store-hero` | エディトリアル商品ヒーロー | 合格 | SALE導線、価格チップ、商品ビジュアルが一体で示され、単なるスプリットスクリーンより商品訴求だと分かる。 |
| `n-team-directory-rows` | `brok:blocks/team-list-rows` | チームディレクトリ行 | 合格 | 行型の名簿構造は明確。検証中に全員同じ名前だった簡略化を直し、別人の行として読めるようにした。 |
| `n-centered-footer` | `brok:blocks/footer-centered` | センタードミニマルフッター | 合格 | 中央ロゴ、リンク、SNS、稼働状況、著作権が縦に揃い、多段フッターやCTAと区別できる。 |
| `n-logo-marquee` | `brok:blocks/integrations-marquee` | ロゴマルキー | 合格 | 当初は pulse アニメーションでロゴクラウドと紛れやすかった。実際に横移動するマルキーへ直し、reduced-motion時は停止するようにした。 |
| `n-inline-closing-cta` | `brok:blocks/closing-cta-inline` | インラインクロージングCTA | 合格 | 当初は背景色の競合で暗色帯と見出しが消えていた。背景競合を直し、左文脈・右2ボタンの1行CTAとして表示されることを確認した。 |
| `n-competitor-comparison-table` | `brok:blocks/comparison-competitor-table` | 競合比較テーブル | 合格 | 当社/競合の列と機能行があり、料金表や汎用データテーブルと区別できる。 |
| `n-filtered-gallery` | `brok:blocks/gallery-filtered` | フィルターギャラリー | 合格 | カテゴリーピルと画像タイルの関係が見える。簡略プレビューでは実際の絞り込み操作は省略しているが、出題上の構造は識別できる。 |
| `n-channel-distribution-bars` | `brok:blocks/metrics-channels` | チャネル分布バー | 合格 | チャネル名・割合・横棒の対応が明確で、KPIカードや単一プログレスバーと区別できる。 |
| `n-checkout-summary-layout` | `brok:blocks/checkout-stepper` | サマリー付きチェックアウト | 合格 | ステッパー付きフォームと注文概要が併置され、ステッパー単体やカート画面と区別できる。 |
| `n-order-receipt-card` | `brok:blocks/order-summary-receipt` | 注文レシートカード | 合格 | 請求/配送・明細・送料・合計が1枚に整理され、購入入力中のチェックアウトとは区別できる。 |
| `n-grouped-activity-feed` | `brok:blocks/activity-feed-grouped` | 日別グループアクティビティフィード | 合格 | 日付見出しごとのグループ化が明示され、単一タイムラインや通知リストと区別できる。 |
| `n-link-in-bio-card` | `brok:blocks/biolink-cover` | リンクインバイオカード | 合格 | カバー、アバター、縦積みリンク、SNS導線が揃い、通常のプロフィールカードと区別できる。 |

## 解釈

「問題として機能する」判定は、単にReact要素が描画できることではなく、次の3点を満たすこととした。

1. previewが正解名の構造的特徴を示している
2. 不正解選択肢が同じ画面全体の名前としては成立しない、または解答後の `diffNote` で違いを学べる
3. アプリ上で実際に選び、正誤判定と解説表示が行える

この基準では、修正前の sticky/marquee は動作を伴う名前なのに動作が再現されておらず、inline CTAは見た目自体が壊れていた。したがって当初は不合格だった。修正後は、少なくとも第1バッチの出題には十分な識別性がある。

一方で、いくつかの不正解肢は画面全体ではなく部品名（例: フィルターチップ、ステッパー）である。これは全体構造名を答える命名問題では意図的なひっかけとして機能するが、200問化では同じ部品名を乱発すると単調になる。variant名や構造パターン名を増やす前に、正解粒度と問題タイプ配分の方針を確定する方がよい。

## 残っていること

- 200件への拡張方針（canonical family中心か、variantも正解化するか、問題タイプ配分）は引き続き `docs/open-questions.md` で検討する。
- 実機mobile、VoiceOver/TalkBack、200%以上の文字拡大での操作確認は既存TODOに残す。
- 第2バッチ以降では、今回見つかった「背景ユーティリティ競合」「動作名なのに静的preview」に相当する問題を先にlint/検証へ落とせるか検討する。
