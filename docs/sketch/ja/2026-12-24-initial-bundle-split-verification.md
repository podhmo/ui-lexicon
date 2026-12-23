# 初期バンドル分割の検証

## 目的

474問化後に1本へ束なっていたJavaScript初期バンドルを、問題データとpreview描画のdynamic importで分割し、mobileの初期読み込みを軽くできたかを記録する。実機・支援技術での操作検証と、問題データの概念的近接の棚卸しはここでは扱わない。

## 結論

初期JSは1,475.64 kB（gzip 347.07 kB）から263.33 kB（gzip 80.44 kB）へ減り、Viteの500 kB chunk警告は消えた。問題文データはcollection単位、preview描画は出題collectionに対応するrenderer単位で遅延読み込みする構成にできた。

5問・10問出題では、全問題を先に読むのではなく、collectionの問題数を重み付き抽選して必要なcollectionだけを読む。これにより、従来どおり全問題poolからのランダム出題を保ちながら、初期表示後に読み込むデータ量も抑えている。抽選分布の数学的な性質は実装意図としては均一出題と同じだが、専用のproperty testは追加していない。

## 方法

- 変更対象: `src/data/questionCollections.ts`、`src/App.tsx`、`src/components/previews/previewRegistry.tsx`、`src/components/previews/LazyQuestionPreviews.tsx`
- 比較baseline: branch作成前の `npm run build` 出力
- 実行コマンド:

```sh
npm run lint
npm run validate:questions
npm run build
```

## 観測

baselineでは、JSは `index` 1本で1,475.64 kB（gzip 347.07 kB）、CSSは120.97 kB（gzip 17.77 kB）だった。Viteは500 kB超chunk警告を出していた。

変更後は次のようになった。

- 初期 `index` JS: 263.33 kB（gzip 80.44 kB）
- 最大の遅延chunk: `layoutExpansionQuestions` 293.59 kB（gzip 56.64 kB）
- 最大のpreview chunk: `LayoutExpansionPreview` 144.46 kB（gzip 23.35 kB）
- CSS: 121.08 kB（gzip 17.80 kB）
- 500 kB超chunk警告: なし
- 初期JSの削減率: minified sizeで82.2%、gzip sizeで76.8%
- `npm run lint`: 成功
- `npm run validate:questions`: questions 474、naming 386、diff 88、collections 21、errors 0、warnings 0

## 解釈

従来は `QUESTION_COLLECTIONS` が全問題データをstatic importし、さらにpreview component群も問題データや全preview registryをstatic importしていた。このため、 Start画面の表示に必要ない問題文・選択肢・解説・preview実装が初期chunkへ入っていた。

変更後は、collection metadata（id、title、kind、questionCount、source）だけを初期bundleへ残し、問題本文は `loadQuestions()` のdynamic importへ移した。previewもcollection idからrendererを引くregistryへ分離したため、generated200 preview registryが全generated200問題データへ逆流して依存する経路をなくせた。

Start画面のsample previewだけは初期表示に必要なので、`d-primary-cta-hierarchy` 専用の小さいcomponentへ切り出した。これにより、Start画面のために全Before/After previewを初期bundleへ戻さずに済んだ。

`layoutExpansionQuestions` は6 collectionで共有する1 chunkだが293.59 kBであり、警告閾値500 kBを下回っている。これ以上partごとにファイル分割すると、今度は問題データ管理の重複や移動コストが増えるため、今回は現行ファイルを保った。

## 残っていること

初期バンドル分割自体の残作業はない。実機・支援技術での操作検証、および命名問題の概念的近接の棚卸しは、引き続き [TODO.md](../../../../TODO.md) の既存項目で追う。
