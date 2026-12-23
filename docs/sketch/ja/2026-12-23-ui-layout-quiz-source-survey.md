# UIレイアウトクイズ題材ソース調査

> 注: これは旧stack #10で行った調査を残すevidenceです。`THIRD_PARTY_NOTICES.md`、再収集script、`docs/data/README.md` はfrozen referenceとして移植しています。一方、大きな正規化snapshot JSONはコミットせず、2026-12-23時点の `ui-quiz-source-snapshot.json` と `initial-layout-candidates.json` は旧PR #6のhead revision `da4f3c6` へのリンクで参照します。

## 目的

- `src/data/namingQuestions.ts` に継続供給できる題材源を調べる。
- 最終目標として、UIレイアウトだけで200問規模へ拡張できる候補母集団を集める。
- 非目標: 日本語の出題文本体、live preview実装、画像やスクリーンショットの再配布。

## 結論

**説明文はBrok UI open registry、見た目の実装参照はWatermelon UI registryという二層構成が最も適合する。** Brokには400件のsection blockと66件のfull pageがあり、各項目に「左にcopy、右にmedia panel」「sticky order summaryを伴うmulti-step checkout」のような視覚構造の説明文がついている。旧PR #6にある `docs/data/initial-layout-candidates.json` は、この母集団からfamily偏りを抑えた200件である。Watermelonは説明文を持たないが、hero/footer/bento/auth/pricingなど178件のReact/Tailwind variantがMITで公開されており、live preview再実装の参照に向く。

補助ソースの役割は次の通り。

- **Watermelon UI registry**: 178件のlayout-family variant索引。説明文はないが、公開GitHub repositoryのMIT licensed React/Tailwind sourceを参照でき、Brokの説明文と対応づけてlive previewを作る実装母集団に向く。
- **The Component Gallery**: 60 componentのcanonical名・別名・混同候補の索引として有効。ただしライセンス明示がないため、説明文をbulk copyせず名前・別名・件数・リンクだけを使う。
- **devl registry**: 211件の複合component/screen/blockについて、挙動まで含む英語説明文がある。「UI画像を言葉で説明する」文体の参考として最も質が高い。devl自身はMITだが、依存するcoss ui実装はAGPL-3.0なので実装コードは取り込まない。
- **Kibo UI registry**: 40件の簡潔なcomponent名と説明文。canonical/composite componentの穴埋めに使える。MIT。
- **Screen2Words / Widget Captioning**: 人が書いた画面説明文とUI要素操作文の大規模コーパス。CC BY 4.0の注釈は使えるが、古いAndroid UIかつ文法・語彙ノイズがあるため、正解名ではなく言い換え・フレーズ生成の参考に限定する。
- **Mobbin / Page Flows / ui-patterns / Screenrove / Open UI**: 実物UIの観察には有用だが、画像・動画・説明文のbulk再利用権が不明確または制限されている。今回は収集対象にしない。Open UIは2,711件のinteraction guide索引がある一方、repositoryにLICENSEファイルがないためreference止まりとする。

集約場所と手順は `docs/data/README.md` に残すが、現行mainではこれを正の管理台帳にしない。大きなsnapshot JSONはコミットせず、旧PR #6の固定revisionまたは再生成物を一時資料として参照する。

## 方法

2026-12-23に以下を取得・比較した。

- `https://brokui.dev/r/open/registry.json`
- `https://raw.githubusercontent.com/WatermelonCorp/watermellon-registry/main/public/r/registry.json`
- `https://component.gallery/components/`
- `https://devl.dev/r/registry.json`
- `https://www.kibo-ui.com/r/registry.json`
- `google-research-datasets/screen2words` の `screen_summaries.csv`
- `google-research-datasets/widget-caption` の `widget_captions.csv`

再現コマンド:

```sh
node scripts/collect-quiz-sources.mjs
```

生成物:

- [`docs/data/ui-quiz-source-snapshot.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/ui-quiz-source-snapshot.json) — 2026-12-23時点のfrozen reference。正規化された大きなJSONなので、このrepositoryにはコミットせず固定revisionを参照する
- [`docs/data/initial-layout-candidates.json`](https://github.com/podhmo/ui-lexicon/blob/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/initial-layout-candidates.json) — 200件の初期候補。同様に固定revisionを参照し、再生成物は一時資料として扱う

## 観測

| source | 観測値 | 適性 |
| --- | ---: | --- |
| 既存naming correct answers | 64件 | 既出との重複確認に使う |
| Brok UI open registry | 400 blocks + 66 pages、129 family | 200 layout questionsの主母集団 |
| 今回の初期layout候補 | 200件、128 family、180 blocks + 20 pages | family偏りを抑えた初期プール |
| 初期layout候補の説明文長 | 中央値26語、平均30.2語 | 出題文へ翻訳・圧縮しやすい長さ |
| Watermelon UI registry | 178 layout variants（hero 43、footer 31、bento 19など） | React/Tailwind live preview再実装の参照 |
| devl | 211件（component 132、screen 42、block 37） | 行動・状態まで書く説明文体の参考 |
| Kibo UI | 40件 | component候補の補助 |
| Component Gallery | 60 components、最大2,563 examples相当の索引 | canonical名と別名の索引 |
| Screen2Words | 112,085 summaries / 22,417 screens / 83,857 unique summaries | 英語paraphraseの参考 |
| Widget Captioning | 61,285 rows / 約64,541 unique captions | 操作フレーズの参考 |

Component Galleryの粗いcoverage heuristicでは、既存64問に対して `Badge`、`Button group`、`Checkbox`、`Tree view`、`Separator`、`Rich text editor` など22件がgap候補になった。ただしこれは文字列類似の粗い判定で、`Visually hidden` のように視覚クイズに向かない項目も含む。

## 解釈

Brok UIが特に合う理由は、単にcomponent名を列挙するのではなく、**配置・左右関係・sticky要素・grid構成・responsive挙動**を説明文に含んでいるためだ。これは「UIを言葉で説明する語彙を鍛える」という目的と一致する。また `license=open` のitemsだけに限定できるため、Pro混入の確認がしやすい。ただしregistry内のsupportリンクが指す `JoshJML/JML-blocks` repositoryは2026-12-23時点でpublicに見えず、公開サイトのlicense表示とregistry宣言に依存している。長文をそのまま製品へ大量転記する前に、upstream repositoryまたは正式なlicense文が公開されるか再確認する。

Watermelonは逆に、説明文は薄いが公開GitHub repository・MIT license・React/Tailwind sourceが確認できる。したがって、Brokの説明文を問題文の種にし、Watermelonの同系familyをvisual variant確認やpreview実装の参照に使う役割分担がよい。

一方、200問を「200種類の全く異なるcanonical用語」と解釈すると、現実的にはかなり難しい。今回の初期候補は200問分の題材になるが、family数は128で、hero/pricing/featuresなどにはvariantが含まれる。したがって、200問化は次の混合設計にするのが自然だ。

1. canonical layout/section名を当てる問題
2. 同じfamily内のvariantを見分ける問題
3. 複合画面の説明文からUIを選ぶ問題
4. Before/Afterの改善指示を当てる問題

RICO系データは量が多いが、2017年頃のAndroid UIで説明文の品質も揺れる。正解の語彙源としてではなく、「go to settings」「enter email」のような操作表現や、同一画面への複数説明の付き方を見る語彙コーパスとして使うべきだ。

## 残っていること

- 継続手順は `docs/data/README.md` に記録したが、大きなsnapshot JSONはコミットせず、必要時に旧PR #6の固定revisionまたは再生成物を参照する。
- 初期候補から実際の問題を作る実装作業は `TODO.md` に追加する。
- 「正解名の粒度をfamilyにするかvariant名にするか」「200問のうち命名問題と説明文マッチング問題を何問ずつにするか」は未決定なので、open questionとして記録する。
