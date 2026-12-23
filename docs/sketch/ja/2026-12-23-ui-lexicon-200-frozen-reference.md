# PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ

## 目的

PR #7（`feat: 200問データセットを組み込み全問検証する`）で作られた200問データセット、検証結果、取り込み時の注意点を、PR #11で決めたcollection基盤の流儀に合う形で引き継ぐ。あわせて、既存問題と重複しない162件を現行collectionへ追加した記録を残す。

非目標:

- PR #7のbranchをそのままmergeすること
- 大きな生成済み問題データやpreview実装を、現行schema・registryへ乗せない生の複製として持ち込むこと
- 200問の最終的な問題タイプ配分や正解名粒度をここで決めること
- 人間の被験者による正答率・確信度の測定

## 結論

**PR #7の生成物は出典確認用のfrozen referenceとして追跡しつつ、既存問題と重複しない162件を現行schemaへ転記して有効化する。** 取り込み後の正は固定revisionではなく `src/data/generated200/` の問題データと `src/components/previews/generated200/` のpreview実装である。10個のcollectionへ分けたので、問題があれば領域ごとに外せる。

PR #7にあった品質ゲート自体は、PR #11で `validate:questions`、contact sheet、`trace:questions`、collection registryとしてすでにmainへ取り込まれている。残る価値は主に次の3つである。

1. 200問分の日本語4択問題ドラフトとpreview実装ドラフト
2. schema揺れ・既存問題との重複・bundle増加という実測済みの注意点
3. カテゴリ別の新規/重複分布と検証済みという事実

不確かさも残る。PR #7の検証は当時のmain（112問）に対するもので、現在のmainには `layout-first-batch` 20件が追加されている。2026-12-23時点でもID完全一致は38件のままだが、IDが一致しない意味的な類似や出題品質は今後のブラウザ確認で見直す必要がある。

## 方法

参照元:

- PR: [#7 feat: 200問データセットを組み込み全問検証する](https://github.com/podhmo/ui-lexicon/pull/7)
- 固定revision: [`6bcdc33d9641ac281ec418af1ea58c61f2ab456d`](https://github.com/podhmo/ui-lexicon/tree/6bcdc33d9641ac281ec418af1ea58c61f2ab456d)
- PR #7側の詳細な検証レポート: [`docs/sketch/ja/2026-12-23-ui-lexicon-200-import-validation.md`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/docs/sketch/ja/2026-12-23-ui-lexicon-200-import-validation.md)
- 入力ZIPのSHA-256: `2a4c9a806e49578b50e2ca06ab88d5d25963a94cbadbf906d805bb2366aef16b`
- このメモ作成時のmain: `47fa60fa3913f287575a4e05663d72a9e7d31652`

PR #7では次を実行済みだった。

```sh
npm ci
npm run lint
npm run build
npm run --silent validate:questions
npm run render:contact-sheets /tmp/ui-lexicon-contact-sheets
```

転記元の生成物は次の固定リンクでも参照できる。`src/data/generated/` は11ファイル・411,041 bytes、`src/components/previews/generated/` は11ファイル・243,865 bytesある。現行の正は転記後の `src/data/generated200/` と `src/components/previews/generated200/` であり、この表は出典との対応表である。

| 領域 | 問題データ | preview実装 | PR #7当時の内訳 |
| --- | --- | --- | --- |
| レイアウト構造 | [`layoutQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/layoutQuestions.ts) | [`layoutPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/layoutPreviews.tsx) | 新規12 / 既存8 |
| ナビゲーション | [`navQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/navQuestions.ts) | [`navPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/navPreviews.tsx) | 新規12 / 既存8 |
| 入力・フォーム | [`formQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/formQuestions.ts) | [`formPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/formPreviews.tsx) | 新規19 / 既存5 |
| モーダル・メニュー | [`overlayQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/overlayQuestions.ts) | [`overlayPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/overlayPreviews.tsx) | 新規12 / 既存8 |
| 通知・状態表示 | [`feedbackQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/feedbackQuestions.ts) | [`feedbackPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/feedbackPreviews.tsx) | 新規15 / 既存5 |
| データ表示・チャート | [`dataQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/dataQuestions.ts) | [`dataPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/dataPreviews.tsx) | 新規16 / 既存4 |
| モーション・演出 | [`motionQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/motionQuestions.ts) | [`motionPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/motionPreviews.tsx) | 新規16 / 既存0 |
| オンボーディング・AI UI | [`aiQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/aiQuestions.ts) | [`aiPreviews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/aiPreviews.tsx) | 新規20 / 既存0 |
| Before/After 1 | [`baPart1Questions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/baPart1Questions.ts) | [`baPart1Previews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/baPart1Previews.tsx) | 新規20 / 既存0 |
| Before/After 2 | [`baPart2Questions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/baPart2Questions.ts) | [`baPart2Previews.tsx`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/baPart2Previews.tsx) | 新規20 / 既存0 |
| 正規化層 | [`generatedQuestions.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generatedQuestions.ts) / [`generatedTypes.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/data/generated/generatedTypes.ts) | [`generated/index.ts`](https://github.com/podhmo/ui-lexicon/blob/6bcdc33d9641ac281ec418af1ea58c61f2ab456d/src/components/previews/generated/index.ts) | schema揺れの参照用 |

## 観測

### 入力と検証結果

PR #7側の入力台帳は200件、ID一意、問題データとのID差分0件だった。内訳はnaming 160件、before-after 40件。38件は当時の既存問題と同じID・同じUI概念だったため二重出題を避け、残り162件（命名122件、Before/After 40件）を追加した状態で検証された。

当時の検証結果:

```text
questions: 274
naming: 186
diff: 88
errors: 0
warnings: 0
correctOptionId分布: a 154 / b 40 / c 41 / d 39
```

`npm run lint` と `npm run build` はpassした。ただしbuild後のJS chunkは1,052.80 kB（gzip 271.87 kB）で、Viteの500 kB警告を超えた。contact sheetではplaceholder化・描画崩壊・空previewはなく、Before/After 40件は差分を視認できた。モーション系は実際の動作再生ではなく、状態図・対比図・初期フレームで概念を示す構成だった。

PR #7のE2Eコメントでは、実ブラウザで全274問の件数表示、命名5問、Before/After 5問、ミックス10問、モバイル幅が確認され、コンソールエラーなしだった。ランダム出題のため個別ID全件のブラウザ操作は未網羅で、全件確認は構造・描画検証とcontact sheet側で行われた。

### 現行collectionへの転記結果

今回は `layout-first-batch` を含む132問のmainへ、重複しない162件を10 collectionsとして追加した。collection内訳は命名8件（12〜20問ずつ）とBefore/After 2件（20問ずつ）である。転記後の検証結果:

```text
questions: 294
naming: 206
diff: 88
collections: 15
errors: 0
warnings: 0
```

`npm run lint` はpassし、`npm run build` もpassしたが、JS chunkは1,035.53 kB（gzip 267.11 kB）で500 kB警告が出た。追加162件だけを対象にしたcontact sheetは14ページ生成できた。`npm run trace:questions` では `generated200-*` collectionからPR #7固定revisionの出典へたどれることを確認した。

実ブラウザE2Eでは開始画面の件数、命名10問、Before/After 5問、ミックス5問、モバイル幅500px、比較モード、motion停止/再生を確認した。初回ではBefore/After切替モードのnested `<button>` と、`n-text-scramble` / `n-scroll-reveal` が静止図になる問題を検出したため修正した。修正後はnested buttonエラーが消え、両motionが動作・停止・再開し、`prefers-reduced-motion: reduce` では空白にならず静止表示になることを確認した。実タッチデバイスとSpaceキー操作は未検証である。

### schema揺れ

PR #7の生成データは現行 `QuizQuestion` と一致しない表記が混在していた。PR #7では次を正規化層で吸収した。

- `kind: 'before-after'` を `kind: 'diff'` へ変換
- 選択肢表記の揺れ（`ja/en`, `label/en`, `labelJa/labelEn`, `label/enLabel`, `termJa/termEn`, `termId`, `refId`）を `ja/en` へ統一
- `description` を `explanation` へ寄せる
- 欠けた `prompt` をカテゴリ名から補完
- `input-form`, `data`, `motion` のカテゴリ名を日本語表示へ変換
- 既存問題と同じIDの命名問題38件を追加対象から除外

この正規化層はruntimeには移植しなかった。今回は変換規則を使って現行 `QuizQuestion` schemaへ転記し、repositoryへ入れた問題データそのものを正にする。

### 既存問題との重複

PR #7当時の重複38件は、ID完全一致だけでなく同じUI概念を指していた。現在のmain `47fa60f` に対してもID完全一致は同じ38件だった。

<details><summary>重複ID一覧</summary>

`n-accordion`, `n-back-to-top`, `n-bento-grid`, `n-bottom-nav`, `n-bottom-sheet`, `n-breadcrumb`, `n-carousel`, `n-combobox`, `n-command-palette`, `n-context-menu`, `n-date-range-picker`, `n-drawer`, `n-dropzone`, `n-empty-state`, `n-fab`, `n-full-bleed`, `n-hamburger-menu`, `n-holy-grail`, `n-masonry-grid`, `n-master-detail`, `n-mega-menu`, `n-modal-dialog`, `n-otp-input`, `n-pagination`, `n-popover`, `n-progress-bar`, `n-segmented-control`, `n-sidebar-shell`, `n-sparkline`, `n-spinner`, `n-split-button`, `n-split-screen`, `n-stepper`, `n-sticky-header`, `n-timeline`, `n-toast`, `n-toggle-switch`, `n-tooltip`

</details>

Before/After 40件にはID衝突がなかったが、既存 `d-*` とボタン階層・tabular-nums・focus ringなど意味的に近い題材がある。単独問題としては成立しても、`all` 出題時に反復が強く感じられる可能性がある。

## 解釈

PR #7をそのままmergeする案は不採用とする。collection基盤がない時代の差分で、領域ごとの取り外し点がなく、既存問題との重複排除やbundle増加を1つの巨大な変更として抱え込むためである。PR #11以降は、問題データそのものを正にして領域ごとのcollectionで取り込む方が、取り外しとレビューがしやすい。

一方でPR #7の生成物を完全に捨てる案も不採用とする。日本語の4択問題、誤答 `diffNote`、解説、日英フレーズ、preview実装ドラフトとして再利用価値が高く、当時の自動検証とcontact sheet確認を通っているためである。ただしfrozen referenceは出典の固定点であって、現在の正ではない。採用した問題は現行schemaへ写し、collectionの `source` または問題の `sourceId` で固定revisionへたどれるようにする。

今回の切り出しは次の手順で行った。今後ほかのfrozen referenceからbatchを作るときも同じ手順にする。

1. 1領域または関連領域を20〜40件程度のcollectionとする。
2. 上記の重複IDを外し、IDが一致しない意味類似は採用可否をレビューする。
3. schema揺れはrepository内のruntime normalizationで吸収せず、batchへ写す時点で現行 `QuizQuestion` へ整形する。
4. previewは写し漏れがないよう `CUSTOM_NAMING_PREVIEWS` / `CUSTOM_DIFF_PREVIEWS` のID keyed recordへ登録する。
5. collectionの `source` にはPR #7固定revisionを書き、`validate:questions`・`trace:questions`・contact sheetで追加後検証する。

却下した扱い:

- PR #7のbranchをmergeする: collection基盤へ乗らず、大容量fileを直接抱えるため。
- 正規化層をmainへ常設する: 現行方針ではcommitする問題データそのものを正にするため。変換規則はこのレポートから参照できる。
- `docs/data/` へ大きな生成TSやJSONを保存する: アプリやvalidatorが使わない複製になり、二重管理になるため。

## 残っていること

- 200問化するときの最終的な問題タイプ配分と正解名粒度は、open question `layout-question-scale-mix` 側で引き続き決める。
- 問題数増加時の初期bundle分割は `TODO.md` へ登録する。今回の162件追加後は294問でJS chunkが1,035.53 kB（gzip 267.11 kB）となり、500 kB警告が出ている。
- Before/After 40件は今回採用したが、既存 `d-*` との概念的近接は `TODO.md` の棚卸し項目で扱う。命名問題にも `n-marquee` / `n-logo-marquee` のような近接があり得る。
- モーションpreviewは実際の動作を示すため、停止/再生controlとreduced-motion時の静止化を追加した。実ブラウザで静止だった `n-text-scramble` / `n-scroll-reveal` もアニメーション化し、reduced-motion時の静止表示を確認した。実タッチデバイスでの操作は今後の確認に残る。
