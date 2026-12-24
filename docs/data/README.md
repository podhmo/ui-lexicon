# クイズ題材データ（frozen references）

このディレクトリは、次回の題材収集や200問化で使うかもしれない**frozen reference material**への案内です。外部題材の調査資料と、過去PRで作られた生成済み4択ドラフトの両方を参照できますが、どちらも正の台帳ではありません。

アプリ、`validate:questions`、`trace:questions` はこのディレクトリを参照しません。現行の正は `src/data/questionCollections.ts` の `QUESTION_COLLECTIONS` と各問題データです。ここにある資料へ事前登録しないと問題を追加できないわけではなく、あくまで過去の調査成果を捨てずに次回へ引き継ぐためのreferenceです。

## 200問系referenceの対応

| reference | 元資料 | 現在の状態 |
| --- | --- | --- |
| 外部題材候補（旧PR #6系） | 公開registry・datasetから集めた候補JSON | 初期レイアウト200件は `layout-first-batch` 20件と `layout-expansion-part1`〜`part6` 180件として採用済み。 |
| 生成済み4択ドラフト（PR #7系） | `ui_lexicon_200.zip` 由来の200問ドラフト | 既存と重複しない162件を `generated200-*` collectionsとして採用済み。重複38件は既存問題側を使う。 |

どちらも参照元の固定revisionは残しますが、アプリの正は採用後のcollectionと問題データです。

## コミットするファイル

- `THIRD_PARTY_NOTICES.md` — 収集元のライセンスと帰属メモ。
- `naming-canonicality-ledger.csv` — naming正解語彙のcanonicality再判定用のpass1台帳。`npm run build:naming-ledger` で現在の問題データ、fixed snapshot、Brok registry、shadcn/ui indexから再生成できます。アプリ runtimeやvalidatorの正ではありません。

大きな正規化snapshot JSONはコミットしません。アプリやvalidatorから利用されず、旧PR #6の固定revisionまたは再収集scriptから取得できるためです。

## snapshotへの参照

2026-12-23時点のfrozen snapshotは、旧PR #6のhead revision `da4f3c6` にあります。

- [`ui-quiz-source-snapshot.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/ui-quiz-source-snapshot.json) — 収集元ごとの正規化スナップショット。Brokの説明文つきレイアウト候補、Watermelon UIのReact/Tailwind variant索引、canonical componentの別名、画面説明文、UI要素の操作説明文を含みます。
- [`initial-layout-candidates.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/initial-layout-candidates.json) — Brok UI open registry由来の200件候補。

これらは正の台帳ではありません。必要な期間だけ参照し、問題へ採用したものは `QUESTION_COLLECTIONS` と問題データ側へ写してください。

## PR #7の200問データセット

PR #7で検証された200問分の生成済み4択ドラフトも、frozen referenceとして参照できます。原本の大きな生成fileはそのままコミットせず、固定revision `6bcdc33d9641ac281ec418af1ea58c61f2ab456d` を参照します。重複しない162件は現行schemaへ転記され、`src/data/generated200/`・`src/components/previews/generated200/`・`generated200-*` collectionsが現在の正です。

- [`src/data/generated/`](https://github.com/podhmo/ui-lexicon/tree/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated) — 200問分の問題データドラフト。38件は既存問題とID・概念が重複し、162件が新規追加候補でした。
- [`src/components/previews/generated/`](https://github.com/podhmo/ui-lexicon/tree/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated) — 問題ID keyedなpreview実装ドラフト。
- [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](../sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) — 件数、schema揺れ、重複ID、検証結果、採用時の注意点。

原本も正の台帳ではありません。今後修正するときはfrozen referenceではなく、採用後の `src/data/generated200/` とpreview実装を直接編集します。未採用の重複38件は、既存問題を改修するときの参考として固定revisionを参照します。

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

- 200件の初期候補は母集団として参照するが、そのJSON自体はコミットせず、旧PR #6の固定revisionまたは再生成物を参照する。採用済みの180件は `layout-expansion-part1`〜`part6` collectionsを直接編集する。PR #7の生成済み4択ドラフトは固定revisionを出典参照とし、採用済みの162件は `generated200-*` collectionsを直接編集する。
- 第1バッチではcanonical familyを正解名にした。拡張バッチでは候補固有のvariantを正解名にし、既存のgenericな正解名と意味が近い場合は、文脈・状態・操作対象まで問題文と正解名へ明示して別問題として識別できる形にする。
- 1問1レイアウトとし、同じfamilyから複数出す場合は見た目の差が問題文だけで区別できるvariantだけに絞る。
- naming問題として成立しにくい複合画面は、「この説明文が指すUIはどれ？」形式またはBefore/After指示問題へ回す。
- 外部候補から新しく問題を作るときは、20〜40件単位でpreview実装と問題文レビューを行う。
