# クイズ題材データ（frozen references）

このディレクトリは、次回の題材収集や200問化で使うかもしれない**frozen reference material**への案内です。外部題材の調査資料と、過去PRで作られた生成済み4択ドラフトの両方を参照できますが、どちらも正の台帳ではありません。

アプリ、`validate:questions`、`trace:questions` はこのディレクトリを参照しません。現行の正は `src/data/questionCollections.ts` の `QUESTION_COLLECTIONS` と各問題データです。ここにある資料へ事前登録しないと問題を追加できないわけではなく、あくまで過去の調査成果を捨てずに次回へ引き継ぐためのreferenceです。

## コミットするファイル

- `THIRD_PARTY_NOTICES.md` — 収集元のライセンスと帰属メモ。

大きな正規化snapshot JSONはコミットしません。アプリやvalidatorから利用されず、旧PR #6の固定revisionまたは再収集scriptから取得できるためです。

## snapshotへの参照

2026-12-23時点のfrozen snapshotは、旧PR #6のhead revision `da4f3c6` にあります。

- [`ui-quiz-source-snapshot.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/ui-quiz-source-snapshot.json) — 収集元ごとの正規化スナップショット。Brokの説明文つきレイアウト候補、Watermelon UIのReact/Tailwind variant索引、canonical componentの別名、画面説明文、UI要素の操作説明文を含みます。
- [`initial-layout-candidates.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/initial-layout-candidates.json) — Brok UI open registry由来の200件候補。

これらは正の台帳ではありません。必要な期間だけ参照し、問題へ採用したものは `QUESTION_COLLECTIONS` と問題データ側へ写してください。

## PR #7の200問データセット

PR #7で検証された200問分の生成済み4択ドラフトも、frozen referenceとして参照できます。大きな生成fileはコミットせず、固定revision `6bcdc33d9641ac281ec418af1ea58c61f2ab456d` を参照します。

- [`src/data/generated/`](https://github.com/podhmo/ui-lexicon/tree/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated) — 200問分の問題データドラフト。38件は既存問題とID・概念が重複し、162件が新規追加候補でした。
- [`src/components/previews/generated/`](https://github.com/podhmo/ui-lexicon/tree/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated) — 問題ID keyedなpreview実装ドラフト。
- [PR #7の200問データセットをfrozen referenceとして引き継ぐ](../sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) — 件数、schema揺れ、重複ID、検証結果、採用時の注意点。

これらも正の台帳ではありません。採用するときは20〜40件程度のbatchへ選別し、現行 `QuizQuestion` schemaとcustom preview registryへ写してから `QUESTION_COLLECTIONS` へ登録します。

## 再収集

再収集は必須ではありません。frozen snapshotではなく最新候補が必要になった場合だけ、次を実行します。

```sh
node scripts/collect-quiz-sources.mjs
```

外部registryやCSVを再取得し、`docs/data/ui-quiz-source-snapshot.json` と `docs/data/initial-layout-candidates.json` をローカルへ生成します。生成はdeterministicですが、上流のregistry内容が変わると候補も変わります。生成物は `.gitignore` 済みで、コミットせず一時資料として扱ってください。

## 候補から問題を作る手順

1. 上記の `initial-layout-candidates.json` リンクまたは再生成した候補から1件選び、`url` のlive previewを見て、説明文と実際の見た目が合うか確認する。
2. アプリではスクリーンショットを再配布せず、`src/components/previews/` に主旨を残した簡略なlive HTML/Tailwind previewを自作する。hero/footer/bento/auth/pricingなどのvariantは `watermelonLayoutInventory[].sourceUrl` の公開React/Tailwind実装も参照するが、複製する場合はMITの帰属条件を満たす。
3. `description` は英語の証拠として使い、クイズ文・解説・`phrases` は日本語で新しく書く。機械的な逐語訳をそのまま使わない。
4. 正解名はcanonicalな布局名または画面構成名にし、variant名や別名は `componentTaxonomy` と `related` / `componentsUsed` を参考にしながら問題ID・解説・`phrases` 側で扱う。
5. 誤答3件は「同じ大分類だが構造が違うもの」から選ぶ。例: hero form vs newsletter CTA、auth split vs centered auth card、comparison table vs pricing matrix。
6. 収集元とライセンスを確認し、`THIRD_PARTY_NOTICES.md` の方針から外れる素材はコピーしない。

## 200問への拡張方針

- 200件の初期候補は母集団として参照するが、そのJSON自体はコミットせず、旧PR #6の固定revisionまたは再生成物を参照する。PR #7の生成済み4択ドラフトも同様に固定revision参照とし、採用分だけをbatchへ写す。
- 第1バッチではcanonical familyを正解名にし、variant名は正解にしない。200件へ拡張するときにvariant識別問題を混ぜるかは別途決める。
- 1問1レイアウトとし、同じfamilyから複数出す場合は見た目の差が問題文だけで区別できるvariantだけに絞る。
- naming問題として成立しにくい複合画面は、「この説明文が指すUIはどれ？」形式またはBefore/After指示問題へ回す。
- 200件すべてを一度に実装せず、20〜40件単位でpreview実装と問題文レビューを行う。
