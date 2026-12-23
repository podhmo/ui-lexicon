# クイズ題材データ（frozen candidates）

このディレクトリは、次回の題材収集や200問化で使うかもしれない**frozen candidate/reference material**です。出題文の完成形ではなく、日本語化・選別・4択化する前の正規化済み素材です。

アプリ、`validate:questions`、`trace:questions` はこのディレクトリを参照しません。現行の正は `src/data/questionCollections.ts` の `QUESTION_COLLECTIONS` と各問題データです。ここにあるJSONへ事前登録しないと問題を追加できないわけではなく、あくまで過去の調査成果を捨てずに次回へ引き継ぐための資料です。

## ファイル

- `ui-quiz-source-snapshot.json` — 収集元ごとの正規化スナップショット。Brokの説明文つきレイアウト候補に加え、Watermelon UIのReact/Tailwind variant索引、canonical componentの別名、画面説明文、UI要素の操作説明文を含みます。
- `THIRD_PARTY_NOTICES.md` — 収集元のライセンスと帰属メモ。

`initial-layout-candidates.json` は意図的にコミットしていません。2026-12-23時点の200件snapshotは、旧PR #6の `docs/data/initial-layout-candidates.json` を参照してください。新しく必要になった場合は後述のscriptで再生成できますが、生成物も正の台帳ではなく一時資料として扱います。

## 再収集

再収集は必須ではありません。frozen snapshotではなく最新候補が必要になった場合だけ、次を実行します。

```sh
node scripts/collect-quiz-sources.mjs
```

外部registryやCSVを再取得し、`ui-quiz-source-snapshot.json` と `initial-layout-candidates.json` を生成します。生成はdeterministicですが、上流のregistry内容が変わると候補も変わります。`initial-layout-candidates.json` は生成後もコミットせず、必要な期間だけローカルまたはPR上の一時資料として扱ってください。

## 候補から問題を作る手順

1. 旧PR #6の `initial-layout-candidates.json` または再生成した候補から1件選び、`url` のlive previewを見て、説明文と実際の見た目が合うか確認する。
2. アプリではスクリーンショットを再配布せず、`src/components/previews/` に主旨を残した簡略なlive HTML/Tailwind previewを自作する。hero/footer/bento/auth/pricingなどのvariantは `watermelonLayoutInventory[].sourceUrl` の公開React/Tailwind実装も参照するが、複製する場合はMITの帰属条件を満たす。
3. `description` は英語の証拠として使い、クイズ文・解説・`phrases` は日本語で新しく書く。機械的な逐語訳をそのまま使わない。
4. 正解名はcanonicalな布局名または画面構成名にし、variant名や別名は `componentTaxonomy` と `related` / `componentsUsed` を参考にしながら問題ID・解説・`phrases` 側で扱う。
5. 誤答3件は「同じ大分類だが構造が違うもの」から選ぶ。例: hero form vs newsletter CTA、auth split vs centered auth card、comparison table vs pricing matrix。
6. 収集元とライセンスを確認し、`THIRD_PARTY_NOTICES.md` の方針から外れる素材はコピーしない。

## 200問への拡張方針

- 200件の初期候補は母集団として参照するが、そのJSON自体はコミットせず、旧PR #6または再生成物を参照する。
- 第1バッチではcanonical familyを正解名にし、variant名は正解にしない。200件へ拡張するときにvariant識別問題を混ぜるかは別途決める。
- 1問1レイアウトとし、同じfamilyから複数出す場合は見た目の差が問題文だけで区別できるvariantだけに絞る。
- naming問題として成立しにくい複合画面は、「この説明文が指すUIはどれ？」形式またはBefore/After指示問題へ回す。
- 200件すべてを一度に実装せず、20〜40件単位でpreview実装と問題文レビューを行う。
