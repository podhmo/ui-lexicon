# 造語的な回答語彙と第3問題形式の検討 spike

## 目的

[Issue #18](https://github.com/podhmo/ui-lexicon/issues/18) の「造語を回答にしてしまっている可能性が高い」「before/afterとnamingの間の3つ目のラベルが必要なのでは？」という懸念について、現行問題データを見ながら自分なりの判断を記録し、その前提で小さな分類spikeを行った結果を残す。

前提となる問題意識は次の通り。

- `naming` は、業界用語として通用するUI名称を把握するためのクイズである
- モデルが作った造語的な合成語が `naming` の正解に混ざると、専門用語の学習を阻害する
- 必要な第3は「回答ラベル」ではなく、UIとしての問題形式である
- 第3では、複合的なUIをどのようなまとまりとして認識するか、またはそのコンポーネント作成のニュアンスをどう表現するかを問う

ここでの「造語」は、意味の通る英語・日本語を合成しただけで、UI用語として一般に定着しているとは言いにくい名詞句を指す。Atomic Designのatom/organismのような粒度差として例えられるが、厳密にAtomic Designを転写する話ではない。確立したUI名称が比較的小さな部品や構造の名前だとすると、造語的な回答は複数要素を束ねた場面固有の大きなまとまりに付けられた名前に見える、という比喩である。

非目標:

- 全選択肢の正誤や紛らわしさを人手で最終判定すること
- canonical / coined の正式な判定基準をこのレポートで確定すること
- アプリの出題モードやschemaを実装済み仕様として決めること
- 誤答選択肢まで含めた全語彙の監査。今回のspikeは正解選択肢を対象にする

## 結論

**懸念はかなり強い根拠がある。第3は回答ラベルではなく、学習目的の異なる問題形式として設計すべきである。** そして `naming` は、業界で通用する名称だけを正解にするモードへ絞るべきである。

現在混ざっているものは大きく次の3つである。

| 現在の出題 | 学習目的 | 正解の望ましい形 | 例 |
| --- | --- | --- | --- |
| 名前当て (`naming`) | 業界で通用するUI名称を覚える | establishedなUI用語 | `Accordion`, `Data Table`, `Bento Grid` |
| 構造理解（第3候補） | 複合UIを構造や意図として読み取る | 構造説明・構成ニュアンスの記述 | 「検索入力を主動線にした探索型ファーストビュー」 |
| 改善 (`before/after`) | 悪いUIをどう直すかを判断する | 修正指示、または改善原則 | `Replace generic spinner with layout-matched skeleton loader` |

重要なのは、第3で `Search-Led Hero` のような合成語をそのまま正式名称として暗記させることではない。それだと造語の学習を別モードに移しただけである。第3では、**名前を覚えるのではなく、複合UIを構成要素の束ね方や意図として読み取れること**を評価する必要がある。

自分なりの提案は次の通り。

1. `naming` の正解は `established` なUI用語に限定する。`Search-Led Hero` や `Sticky Feature Media` のようなproject-localな複合ラベルは、`naming` の正解から外すか第3形式へ移す。
2. 第3の仮称は `構造理解` または `構成意図当て` とする。ここでは「このUIをどのようなまとまりとして認識するか」「このコンポーネント作成のニュアンスを最もよく表現しているのはどれか」を問う。
3. 第3の正解選択肢は、できれば固有名詞っぽいラベルではなく説明句にする。例えば `Search-Led Hero` ではなく「大きな検索入力を主役にし、補助チップで初回検索を促すヒーロー」のような文にする。
4. `lexicalStatus` のようなreview用metadataを持ち、`established` / `project-local` / `unknown` を人がcurateできるようにする。少なくとも `naming` では `established` 以外を警告対象にする。
5. generated Before/After問題に多い `Button Hierarchy` のような原則・調整概念は、今回の第3問題とは別論点である。これは改善モード内部で「修正指示」と「原則・調整概念」が混ざっている問題として扱う。

不確かさ: `Product Gallery Layout` や `Cookie Consent Banner` のような複合語は、場面固有だが比較的自然で通用しやすい。一方 `Search-Led Hero`、`Vinyl Music Player`、`Masked Numeral 404 Page` は説明としては理解できるが、業界で共通に覚えるべき名称かは怪しい。この境界は機械判定ではなく、人がcurateする語彙台帳が必要である。

## 方法

対象revisionは `c3cd3d2`（main最新、PR #17マージ後）。branch上で次を実行した。

```sh
npm run lint
npm run analyze:answer-lexicon -- --out /tmp/answer-lexicon-analysis.json
npm run --silent validate:questions
npm run build
```

`validate:questions` は 474問（naming 386、diff 88、21 collections）で errors 0 / warnings 0、production buildも成功した。

spike用に `scripts/analyze-answer-lexicon.ts` を追加し、有効な全474問（naming 386問、diff 88問）の正解選択肢を読んだ。scriptは次の粗いsignalを使う。

- Component Gallery、WAI-ARIA APG、Kibo UI、devl component registryから取得した用語との正規化後の一致
- 手動で選んだcanonical候補seed 180語との一致
- `with` / `for` / `and` / 数値状態 / domain名 / variant修飾子など、場面説明っぽい語彙signal
- Brok layout variant batch由来というprovenance
- Before/After正解の英語先頭tokenが命令動詞かどうか

2026-12-24 06:51 UTC時点の実行では、外部inventoryは重複除去後244語、manual seedは180語だった。このscriptは判定器ではなく、review候補を出すspikeである。特にmanual seed自体が人の判断を含むため、集計値はground truthではない。

## 観測

### naming正解 386件

| 分類候補 | 件数 | 割合 |
| --- | ---: | ---: |
| canonical candidate | 163 | 42.2% |
| descriptive-composite candidate | 202 | 52.3% |
| needs-human-review | 21 | 5.4% |

collection別では、Brok由来の `layout-first-batch` と `layout-expansion-part1..6` の200件がすべて descriptive-composite candidateになった。これはprovenance ruleを入れているため当然ではあるが、中身を見ても `Product Gallery Layout`、`Sticky Feature Media`、`Search-Led Hero`、`Record Edit Page`、`Current Weather Metrics Card` のような「具体的な画面・variantを説明する句」が多い。

`namingLayoutQuestions.ts` のコメントには「正解名はcanonicalなlayout/section名に寄せ、variant名は問題IDと解説側で扱う」とある。しかし実際の正解には `Sticky Feature Media` や `Search-Led Hero` のようなvariant説明が入っている。つまり、データ作成時の意図と現在の正解語彙がずれている。

200件のうち95件には、provenance以外の語彙signalも出た。残り105件も自動signalだけでは拾えないが、`Logo Marquee` のように比較的自然な複合語から `Organization Invite Card` のような場面ラベルまで含む。したがって、202件をそのまま「造語件数」と読んではいけない。これはcanonicalではない可能性が高い descriptive labelの母数である。

外部inventoryとの一致は32/386件だけだった。manual seedとの一致は164件で、そのうち31件は外部inventoryにもあった。外部inventoryはcomponent中心でlayout/motion/AI UI語彙を十分に覆わないため、「外部に完全一致しない = 造語」には使えないことが分かった。

`needs-human-review` の例:

- `Sidebar Shell`
- `Underline Tabs`
- `Pricing Tier Matrix`
- `On-Page Table of Contents`
- `KPI Stat Card`
- `Stacking Cards`
- `Time Field`
- `Bubble Menu`
- `Hide-on-Scroll Header`
- `Capability Notice`
- `Refinement Controls`
- `Permission Priming`

### Before/After正解 88件

英語先頭tokenによる粗い表面形分類では次の通りだった。

| collection | 件数 | instruction-like | principle-label-like |
| --- | ---: | ---: | ---: |
| `core-diff` | 24 | 24 | 0 |
| `extra-diff` | 24 | 24 | 0 |
| `generated200-ba-part1` | 20 | 3 | 17 |
| `generated200-ba-part2` | 20 | 5 | 15 |
| 合計 | 88 | 56 | 32 |

手書きの `core-diff` / `extra-diff` は48/48件が `Add...`、`Use...`、`Replace...`、`Align...` のような命令形だった。一方、generated `ba-*` は40件中32件が `Button Hierarchy`、`Muted Metadata`、`Baseline Alignment` のような短い名詞句だった。

prompt側も分かれている。

- 手書きdiff: 「修正指示はどれ？」「改善指示は？」という聞き方
- generated BA: 「もっとも的確に当てはまる視覚調整はどれですか？」「最も適切な改善テクニックはどれか？」という聞き方

つまりgenerated BAは、Before/Afterを見て操作指示を選ぶ問題というより、Before/After差分を説明する原則・調整概念を選ぶ問題として作られている。これは第3の構造理解モードとは別の、改善モード内部の粒度問題である。

### 具体例の三分類

| 例 | 自分の判定 | 理由 |
| --- | --- | --- |
| `Accordion`, `Data Table`, `Infinite Scroll` | 定着したUI用語 | 外部inventoryや一般的なUI語彙と一致しやすい。`naming` に残しやすい |
| `Product Gallery Layout`, `Split FAQ Layout`, `Cookie Consent Banner` | 比較的自然な複合構造名 | 場面依存だが、実務でそのまま通じる可能性がある。人のcurate対象 |
| `Search-Led Hero`, `Sticky Feature Media`, `Filtered Storefront Listing` | 構造・variant説明 | 意味は自然だが、汎用の固定語というより構造を説明する合成句。構造理解モード向き |
| `Current Weather Metrics Card`, `Server-Driven Resource Table`, `Masked Numeral 404 Page` | 強いvariant / 場面label | 特定の題材・状態・実装条件まで名前に入っている。正式名称として覚える対象にはしにくい |
| `Surface Tint Separation`, `Combine Don't Multiply Levers`, `Semantic Color vs. Visual Weight` | project-local / 生成label寄り | 教科書的な確立語というより、その問題を説明するために作ったラベルに見える |

## 解釈

### namingは業界用語学習として purity を保つべき

`naming` の価値は、見たUIを業界で通用する名前に結びつけられることである。ここにproject-localな合成語が混ざると、学習者は「この名前を覚えれば他のUI/UX実務者にも通じる」と誤認する。それは専門用語学習の阻害になる。

したがって `naming` では、正解語彙の審査を厳しくするべきである。`established` が確認できないものは、少なくとも警告する。`unknown` や `project-local` を即削除する必要はないが、正式な `naming` モードの正解にはしない方がよい。

### 第3は「構造理解」の問題形式にするべき

複合UIには、個々の部品には名前があっても、束ねた全体に業界共通名がないことが多い。例えば検索バー、チップ、見出し、CTAの組み合わせは、個々の要素名は分かっても、全体として一意な業界用語があるとは限らない。

ここで問うべきなのは名前の記憶ではなく、次のような読み取りである。

- どの要素が主動線で、どの要素が補助か
- 何を一つのまとまりとして認識するか
- どういう意図でコンポーネントが構成されているか
- 単なる部品の羅列と、目的を持った複合構造の違いは何か

例えば `Search-Led Hero` をそのまま答えさせる代わりに、次のように問う方がよい。

```text
この画面をどのようなまとまりとして認識するのが最も自然か？

正解: 大きな検索入力を主動線にし、補助チップで初回検索を促す探索型ヒーロー
誤答: アプリ内操作を呼び出す中央オーバーレイ
誤答: 背景画像の上にCTAを重ねただけの視覚的ヒーロー
誤答: 一覧の絞り込み条件を選ぶ補助部品
```

または次のように問うこともできる。

```text
このコンポーネント作成のニュアンスを最もよく表現しているのはどれか？

正解: 商品画像の閲覧と購入判断を同じ画面で完結させる構成
誤答: 一覧でレコードを選び、右に詳細を切り替える構成
誤答: 画像を1枚ずつ横送りで見せる構成
誤答: 複数機能カードをサイズ差で並べる構成
```

この形式なら、合成語を正式名称として暗記させなくても、複合UIの読み取り自体を教材化できる。

### 「kindを増やす」より学習目的をschema化するべき

現在の `kind` は `naming` / `diff` だけで、previewの出し分けや出題mode filterに使われている。ここに単純な第3値を足すと、結局「何を覚える問題なのか」がデータ上に残らない。

必要なのは少なくとも次の情報である。

```text
exerciseType: term-recall / composition-reading / improvement
stimulus: single-ui / before-after / text-description
lexicalStatus: established / project-local / unknown
```

`exerciseType` はユーザー-facingな問題形式に近い。`stimulus` は何を見せるか、`lexicalStatus` は正解語彙が業界で通用するかのreview状態である。必要なら `answerRole` も足せるが、まずは学習目的と語彙状態を分ける方が重要である。

### generated BAの原則ラベルは別論点

`Button Hierarchy` や `Proximity Grouping` は、造語というよりデザイン原則の定番語である。一方 `Surface Tint Separation` や `Combine Don't Multiply Levers` は、意味は分かるが一般語彙というより生成されたラベルに見える。これは`naming`の造語混入とは別に、改善モードで何を答えさせるかの問題である。

改善モード内では少なくとも次の2つが混ざっている。

- 修正指示文: `Replace generic spinner with layout-matched skeleton loader`
- 原則・調整概念名: `Button Hierarchy`, `Baseline Alignment`

両方とも学習価値はあるが、同じ「Before/After」表示の中で混ざると、何を答えるゲームなのかがぶれる。これは第3の構造理解とは独立に整理する必要がある。

### 却下した案

| 案 | 却下理由 |
| --- | --- |
| 合成語を全部禁止する | `Bento Grid` や `Command Palette` など複合語でも定着している語がある。また複合構造の読み取り自体には学習価値がある |
| 外部inventory完全一致だけをvalidationにする | layout/motion/AI UI語彙のcoverageが低く、386件中32件しか一致しなかった。false negativeが多すぎる |
| 造語的なlabelを第3モードでそのまま正解にする | 正式名称として覚えさせる構図は残り、専門用語学習の阻害を別モードへ移すだけになる |
| generated BAの名詞句を全部命令文へ書き換える | 「原則を読み取る」問題としての価値を消してしまう。命令文へ寄せるか原則を残すかは別途決めるべき |
| 第3の`kind`だけを追加する | 出題刺激、学習目的、語彙の定着度を混線させたままになる |

## 自分ならどう進めるか

短期:

1. `naming` の正解を `established` / `project-local` / `unknown` で人がcurateする。spike scriptの出力はreview queueとして使う。
2. `Search-Led Hero`、`Sticky Feature Media`、`Product Gallery Layout` など数件を使い、第3の構造理解形式をprototypeする。正解は合成語そのものではなく構造説明句にする。
3. `layout-first-batch` / `layout-expansion-*` のうちproject-localな複合ラベルは、少なくとも正式な `naming` モードから外すか、構造理解へ移す。
4. generated BAを `instruction-like` と `principle-label-like` に分け、改善モード内の粒度を別途決める。

中期:

1. `QuizQuestion` に学習目的を表す `exerciseType` または `questionFormat` を追加する。
2. `lexicalStatus` または `termSource` を追加し、`naming` では `established` 以外を警告する。
3. mode選択を `名前当て` / `構造理解` / `改善` / `ミックス` のように再編できるか検討する。
4. validatorには正解の文字列外形チェックだけでなく、`exerciseType` とprompt文言・正解形式の整合を持たせる。

## 残っていること

未決定なのは、第3形式のユーザー-facingな名前と、正解選択肢をどこまで説明文にするかである。特に構造理解の選択肢を完全な説明文にすると冗長になり、短いラベルにすると再び造語暗記に戻りやすい。このバランスはprototypeで確認する必要がある。

実装前に決めるべきこと:

- 第3形式の表示名は `構造理解`、`構成意図当て`、その他のどれにするか
- 正解を説明句にするか、短い複合ラベル＋補足説明にするか
- `naming` から外す語彙の判定を誰がどうcurateするか
- generated BAの原則・調整概念は改善モードに残すか、さらに別のsubmodeにするか

spike scriptは `scripts/analyze-answer-lexicon.ts` として残した。これは候補抽出用であり、CIの合否判定には使わない方がよい。
