# 初期レイアウト問題バッチのcollection基盤での検証メモ

## 目的

PR #11で入った `QUESTION_COLLECTIONS` / custom preview registry / `validate:questions` の基盤に従って、Brok UI open registry由来の初期レイアウト20問を取り込み、各問題がクイズとして機能するかを確認する。

非目標:

- 200問全体を一括で作ること
- 正解名の粒度（canonical family / variant）を最終決定すること
- 人間の被験者による正答率や学習効果の測定
- PR #6で検討された中央候補JSONや厳密な状態管理の復活

## 結論

**20件すべて、現行のcollection基盤上で問題として機能すると判断する。** 構造検証、preview描画、出典trace、contact sheet、ブラウザでの84問回答のいずれでも追加batch由来の欠陥は残っていない。

今回の取り込みでは、PR #8/#9で使っていた独自の `validate:quiz` や中央候補JSONへは依存せず、PR #11の仕組みだけで検証できることを確認した。正解名は引き続きcanonical family寄りのプロジェクト内語彙であり、variant識別をどこまで正解にするかは未決定である。

## 方法

対象実装: `devin/1798001479-layout-collection-main` の `a95d762`（`初期レイアウト問題をcollection基盤へ追加する`）。

実行した確認:

```sh
npm run lint
npm run validate:questions
npm run trace:questions -- --json
npm run build
npm run render:contact-sheets -- --ids <新規20件のID> --out /tmp/layout-contact-sheets
npm run dev
```

ブラウザでは `http://localhost:3000/ui-lexicon/` で名前当て84問を選び、出題文を問題データへ照合しながら正解選択肢を84問分クリックした。各問題でpreview、解説、日英フレーズ、次へ遷移を確認し、新規20件ではpreviewの寸法と表示内容も確認した。`n-sticky-feature-media` と `n-logo-marquee` ではDOM計測とボタン操作を追加した。さらに別runでは84問すべてを数字キーとEnterで回答し、keyboard操作経路も確認した。

## 観測

### 自動検証とtrace

`npm run validate:questions` の結果:

```text
questions: 132
naming: 84
diff: 48
collections: 5
sourceTaggedQuestions: 20
errors: 0
warnings: 0
```

`layout-first-batch` collectionは20件すべてnaming問題として認識され、collection sourceは `Brok UI open registry`、licenseは `MIT` と出力された。`npm run trace:questions -- --json` では20件とも `sourceId` が `brok:blocks/...` 形式で出ていた。例:

```text
n-product-gallery -> brok:blocks/product-overview-gallery
n-link-in-bio-card -> brok:blocks/biolink-cover
```

`npm run lint` と `npm run build` は成功した。buildではJS chunkが約546 kBで500 kB警告が出るが、今回のbatch追加前からある大きめの単一クライアントbundleであり、出題機能を止める問題ではない。

contact sheetは20件を2ページに生成できた。生成物では、商品ギャラリー、FAQ、料金カード、連携設定、比較表、チェックアウト、レシートなどの構造が視覚的に区別できた。answersは `details` 内に隠れている。

### ブラウザ確認

開始画面の件数は `全132問`、`名前当て 84問`、`Before/After 48問` だった。名前当て84問を最後まで回答した結果は次のとおり。

```text
answered: 84
layoutSeen: 20
missingLayout: []
problems: []
result: 84 / 84, 正答率 100%
```

これは「人間が初見で解けるか」の測定ではなく、出題文と問題データを照合しながら正解ボタン・解説・フレーズ・画面遷移が機能するかの確認である。clickによるrunと、数字キー+Enterによるrunはそれぞれ独立に実行し、両方とも `answered: 84`、`layoutSeen: 20`、`missingLayout: []`、`problems: []`、正答率100%だった。

動作が名前に含まれる2件の計測:

- `n-sticky-feature-media`: scroll containerを90px進めると、右側cardは `-90px` 移動し、sticky panelは `-4px` だけしか動かなかった。
- `n-logo-marquee`: `animation-name: logoMarquee` で横移動し、停止buttonを押すとanimation classが外れてlabelが `再生` になった。

Modern Web Guidanceのmotion指針に合わせ、marqueeを含むmotionは `prefers-reduced-motion: no-preference` のときだけ有効にし、auto-running marqueeには停止/再生controlを付けた。従来のglobalな `animation-duration: 0.01ms` によるreduced-motion処理は外している。

### 20件ごとの判定

| 問題ID | 正解名 | 判定 | 確認した対応 |
| --- | --- | --- | --- |
| `n-product-gallery` | プロダクトギャラリーレイアウト | 合格 | 縦サムネイル、主画像、購入panelが並ぶ |
| `n-sticky-feature-media` | スティッキーフィーチャーメディア | 合格 | 片側固定と反対側scrollを実測 |
| `n-search-led-hero` | 検索主導ヒーロー | 合格 | 大見出し、検索bar、補助chipが主役 |
| `n-search-centered-app-bar` | 検索中心アプリバー | 合格 | 中央検索/コマンド入力が支配的 |
| `n-split-faq` | スプリットFAQ | 合格 | 左の案内と右のFAQ accordionが分かれる |
| `n-enterprise-pricing-card` | エンタープライズ料金カード | 合格 | 価格/CTAと機能check listが左右に分かれる |
| `n-integration-settings-list` | 連携設定リスト | 合格 | app icon、状態badge、接続操作が行構造 |
| `n-contact-method-grid` | 連絡方法カードグリッド | 合格 | メール/チャット/電話がcard gridで並ぶ |
| `n-editorial-product-hero` | エディトリアル商品ヒーロー | 合格 | 雑誌風商品visualと価格chipがある |
| `n-team-directory-rows` | チームディレクトリ行 | 合格 | 顔写真・名前・役職が横1行の名簿構造 |
| `n-centered-footer` | センタードミニマルフッター | 合格 | 中央logo、link、status、copyrightが縦に重なる |
| `n-logo-marquee` | ロゴマルキー | 合格 | 横移動し、停止/再生できる |
| `n-inline-closing-cta` | インラインクロージングCTA | 合格 | darkな帯で文とbuttonが1行に並ぶ |
| `n-competitor-comparison-table` | 競合比較テーブル | 合格 | 自社/競合列と機能行の比較表 |
| `n-filtered-gallery` | フィルターギャラリー | 合格 | category pillと画像tileの対応が分かる |
| `n-channel-distribution-bars` | チャネル分布バー | 合格 | 流入経路ごとの割合と横棒が並ぶ |
| `n-checkout-summary-layout` | サマリー付きチェックアウト | 合格 | stepper/formと注文summaryが並ぶ |
| `n-order-receipt-card` | 注文レシートカード | 合格 | 請求先、配送先、明細、合計が1枚に整理される |
| `n-grouped-activity-feed` | 日別グループアクティビティフィード | 合格 | 日付見出しつきの出来事feed |
| `n-link-in-bio-card` | リンクインバイオカード | 合格 | cover/avatar/縦積みlink/SNS iconがそろう |

## 解釈

`QUESTION_COLLECTIONS` へ登録しただけで、アプリ件数、validator、trace、contact sheetのすべてへ同じbatchが出ることを確認できた。これはPR #11の「問題データそのものを正にしてbatch単位で取り込む」方針と一致する。

`correctDistribution` はvalidator上すべて `a` になる。これはデータ作成時の正解位置ではなく、実行時に `buildSessionQueue()` が選択肢をshuffleする前提の作りなので、今回は欠陥と判断しなかった。ただし、データだけを別用途へ再利用する場合は偏りに見える点に注意が必要である。

stickyやmarqueeのような動作名はSSR render成功だけでは不十分だった。実際にscroll位置とcomputed styleを見ることで、名前どおりの挙動を確認できた。今後も動作名を含む問題はcontact sheetに加えてブラウザ計測を残すのがよい。

却下した代替案:

- 旧 `validate:quiz` と `jiti` を移植する案: PR #11の `validate:questions` が同等以上をカバーするため不採用。
- `docs/data/initial-layout-candidates.json` を正の台帳として復活させる案: PR #11で事前登録の必須化は不要と判断済みなので不採用。`sourceId` とcollection sourceでtraceできる。なお、200件のfrozen snapshot自体は今回のPRへコミットせず、旧PR #6の固定revisionへの参照として残す。
- 中央のswitchへ直接追加する案: batch単位で外しにくいため不採用。custom preview recordへ分けた。

## 残っていること

未決定の設計論点は `layout-question-scale-mix` としてopen questionへ残す。200問へ増やすときに、canonical family中心の命名問題へvariant識別・説明文マッチング・Before/After問題をどの割合で混ぜるかは、今回の20件だけでは決められない。

旧stackの調査成果は、正の管理対象ではなく次回収集用のfrozen referenceとして引き継いだ。コミットするのは `docs/data/THIRD_PARTY_NOTICES.md`、再収集script、`docs/data/README.md` などの小さな運用資料に留める。大きな `docs/data/ui-quiz-source-snapshot.json` と `docs/data/initial-layout-candidates.json` はコミットせず、2026-12-23時点のsnapshotは旧PR #6のhead revision `da4f3c6` へのリンクで参照する。再収集scriptは必要時に同じファイルを生成できるが、生成物も `.gitignore` 済みの一時資料として扱う。

実装上の既知の制約:

- contact sheetはstatic HTMLなので、React stateを使う停止/再生buttonはアプリ本体では機能するが、contact sheet上ではhydrateされない。動作確認はアプリ本体で行う。
- JS chunk size警告は残っている。今回の問題品質とは分けて扱う。
- 実機・支援技術での操作確認は既存TODO `実機・支援技術でクイズUIの操作感を検証する` に残っている。
