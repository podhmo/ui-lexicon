# クイズ問題の追加・取り外し・検証

方針は、**問題データそのものを正にして、小さなbatch単位で手軽に取り込み・取り外しできるようにする**ことです。候補の事前登録や厳密な状態管理は必須にしません。追加後に自動検証と目視確認を行い、問題があればbatchごと外せる形にします。

## batchの取り込み

1. `src/data/<batch>Questions.ts` を作り、`QuizQuestion[]` をexportする。
2. `src/data/questionCollections.ts` の `QUESTION_COLLECTIONS` に登録する。

```ts
{
  id: 'my-batch',
  title: 'My batch',
  questions: MY_BATCH_QUESTIONS,
  source: {
    label: '出典名',
    url: 'https://example.com/source',
    license: 'MIT',
    note: '補足',
  },
}
```

`source` は必須ではありませんが、外部題材から作ったbatchでは出典をここへ書きます。問題ごとの出典IDだけ分かればよい場合は、各問題の `sourceId` を使っても構いません。中央の候補JSONへ事前登録する必要はありません。`docs/data/` にあるJSONは次回収集用のfrozen referenceであり、アプリやvalidatorの正ではありません。

3. previewを `src/components/previews/<batch>Previews.tsx` に作り、question IDをキーにしたrecordをexportする。
4. `src/components/previews/customPreviews.ts` でrecordを合成する。

```ts
export const CUSTOM_NAMING_PREVIEWS: Record<string, CustomNamingPreviewRenderer> = {
  ...MY_BATCH_NAMING_PREVIEWS,
};

export const CUSTOM_DIFF_PREVIEWS: Record<string, CustomDiffPreviewRenderer> = {
  ...MY_BATCH_DIFF_PREVIEWS,
};
```

previewがない場合は既存のfallbackへ落ちるため、`validate:questions` が検出します。

## 大きな生成済みbatchの扱い

外部で生成済みの大きな問題データやpreview実装は、そのままrepositoryへコミットせず、PRや固定revisionへの参照に留めて構いません。採用するときは領域ごと20〜40件程度のcollectionへ分け、現行 `QuizQuestion` schemaとquestion ID keyedなpreview recordへ写してから登録します。schema揺れを吸収するruntime normalization層は常設せず、repositoryへ入れる問題データそのものを正にします。

collectionの `source` には、固定revisionや調査レポートなど採用元へたどれる情報を書きます。PR #7の200問データセットでは、この手順で `generated200-*` collectionsへ転記しています。固定リンクと注意点は [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) にあります。

## batchの取り外し

1. `QUESTION_COLLECTIONS` から対象collectionを外す。
2. 不要なら問題データfileとpreview登録も削除する。
3. 中央台帳や状態列を更新する必要はありません。`npm run validate:questions` が通れば取り外し完了です。

一時的に無効化したいだけなら、collection登録だけ外せばアプリにも検証にも出ません。

## トレース

有効な問題がどのcollectionから来ているかは次で確認できます。

```sh
npm run trace:questions
npm run trace:questions -- --json
```

出力にはcollection ID、問題ID、kind、category、正解、question-levelの `sourceId`、collection-levelの出典情報が含まれます。台帳を別途更新するのではなく、`questionCollections.ts` と問題データからその場で生成します。

## 検証手順

追加・取り外し後は次を実行します。

```sh
npm run lint
npm run validate:questions
npm run build
npm run render:contact-sheets -- --out /tmp/ui-lexicon-contact-sheets
```

`validate:questions` は次を確認します。

- collection IDと問題IDの重複
- 4択、選択肢ID、`correctOptionId` の整合
- 誤答の `diffNote`
- 解説と日英フレーズ
- naming previewの描画
- Before/After previewの描画と差分
- 正解語がpreview可視テキストへ写り込んでいないか

contact sheetは、自動検証で分からない意味上の問題を人が見るためのものです。少なくとも追加したbatchのIDを絞って確認します。

```sh
npm run render:contact-sheets -- --ids n-example,d-example --out /tmp/ui-lexicon-contact-sheets
```

確認観点:

- previewが正解名の構造・挙動を示している
- 誤答と区別できる
- Before/Afterの差分が分かる
- sticky、marquee、carouselなど動作名ならブラウザで実際の動作も分かる

品質上の問題が見つかった場合は、同じPRで直すか、batch登録を外して切り分けます。専用のIssueフォームや状態遷移は必須にせず、通常のPRコメントやIssueで扱います。
