# 造語的な回答ラベルと第3分類の検討 spike

## 目的

[Issue #18](https://github.com/podhmo/ui-lexicon/issues/18) の「造語を回答にしてしまっている可能性が高い」「before/afterとnamingの間の3つ目のラベルが必要なのでは？」という懸念について、現行問題データを見ながら自分なりの判断を記録し、その前提で小さな分類spikeを行った結果を残す。

ここでの「造語」は、モデルが意味の通る英語・日本語を合成しただけで、UI用語として一般に定着しているとは言いにくい名詞句を指す。ただし「合成語である」ことと「悪いラベルである」ことは同義ではない。複合語でも広く使われるものはある。

非目標:

- 全選択肢の正誤や紛らわしさを人手で最終判定すること
- canonical / coined の正式な判定基準をこのレポートで確定すること
- アプリの出題モードやschemaを実装済み仕様として決めること
- 誤答選択肢まで含めた全語彙の監査。今回のspikeは正解選択肢を対象にする

## 結論

**懸念はかなり強い根拠がある。ただし、単純に第3の`kind`を1つ足すだけでは足りない。** 現行データには少なくとも次の4種類の「答えの役割」が混ざっている。

| 出題刺激 | 答えの役割 | 例 | 現在のkind |
| --- | --- | --- | --- |
| 単一UI | 定着したUI構成要素・パターン名 | `Accordion`, `Bento Grid`, `Data Table` | `naming` |
| 単一UI | 場面・variantを説明する合成ラベル | `Search-Led Hero`, `Current Weather Metrics Card` | `naming` |
| Before/After | 改善を説明する原則・調整概念名 | `Button Hierarchy`, `Proximity Grouping`, `Surface Tint Separation` | `diff` |
| Before/After | 実際に人へ出す修正指示文 | `Replace generic spinner with layout-matched skeleton loader` | `diff` |

したがって、第3ラベルは必要だと考えるが、データモデルとしては `kind` を増やすより先に、**出題刺激の種類**と**回答の役割**を分けるべきである。さらに「その語が一般に定着しているか」は回答の役割とは独立なので、別軸で持つ必要がある。

自分なりの提案は次の通り。

1. `kind` は出題刺激・interaction側の情報として扱う。少なくとも単一UI識別とBefore/After比較は分かれる。
2. `answerRole` のような metadata を足し、`object-term` / `descriptive-variant` / `principle-label` / `instruction` のような値で答えの役割を分ける。
3. `lexicalStatus` のような metadata またはreview用分類を足し、`established` / `project-local` / `unknown` を人が判断できるようにする。
4. ユーザー-facingな第3ラベルを1つだけ先に作るなら、まず **`原則・調整当て`** を候補にする。根拠は、generated Before/After問題に短い概念名の回答が集中しており、既存の手書きBefore/After問題の命令文ときれいに分かれたからである。
5. `Search-Led Hero` 系のvariant命名は `原則・調整当て` とは別の問題なので、同じ第3ラベルへ無理に入れない。こちらは `descriptive-variant` としてmetadata上は分け、ユーザー-facingにも出すかは別途決める。

不確かさ: `Button Hierarchy` や `Proximity Grouping` のような短い名詞句は、造語というよりデザイン原則の定番語である。一方 `Surface Tint Separation` や `Combine Don't Multiply Levers` は、意味は分かるが一般語彙というより生成されたラベルに見える。この境界は機械判定ではなく、人がcurateする語彙台帳が必要である。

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

つまりgenerated BAは、Before/Afterを見て操作指示を選ぶ問題というより、**Before/After差分を説明する原則・調整概念を選ぶ問題**として作られている。現在は両方とも `diff` なので、ユーザー-facingには同じ「Before/After」に見えるが、学習している対象は違う。

### 具体例の三分類

| 例 | 自分の判定 | 理由 |
| --- | --- | --- |
| `Accordion`, `Data Table`, `Infinite Scroll` | 定着したUI用語 | 外部inventoryや一般的なUI語彙と一致しやすい |
| `Button Hierarchy`, `Proximity Grouping`, `Baseline Alignment` | 定着した設計原則・調整概念 | 造語ではないが、UI部品名でもない。第3の答えの役割になる |
| `Product Gallery Layout`, `Search-Led Hero`, `Filtered Storefront Listing` | 場面・variant説明 | 意味は自然だが、汎用の固定語というより構造を説明する合成句 |
| `Surface Tint Separation`, `Combine Don't Multiply Levers`, `Semantic Color vs. Visual Weight` | project-local / 生成label寄り | 教科書的な確立語というより、その問題を説明するために作ったラベルに見える |
| `Current Weather Metrics Card`, `Server-Driven Resource Table`, `Masked Numeral 404 Page` | 強いvariant / 場面label | 特定の題材・状態・実装条件まで名前に入っている |

## 解釈

### なぜ第3ラベルが必要か

必要なのは「造語かどうか」だけではなく、**何を覚えさせたい問題なのか**を区別するためである。

- UI部品名を覚える問題: `Accordion` を見て `Accordion` と言える
- 構造variantを説明する問題: `Search-Led Hero` のような複合構造を言語化できる
- 改善原則を覚える問題: `Button Hierarchy` や `Proximity Grouping` をBefore/Afterから読み取れる
- 修正指示を書く問題: 「主要CTAを下部に固定して」「文言を具体的な動詞にして」のように人へ出せる文を選べる

現状は1と2が `naming` に、3と4が `diff` に混ざっている。これでは「名前当て」や「Before/After」という表示から期待される学習内容と、実際の正解の形がずれる。

### なぜ`kind`を1つ足すだけでは足りないか

`kind` は現在、previewの出し分けや出題mode filterに使われている。ここへ `principle` のような第3値を足すと、同じBefore/After比較なのにinteractionが違うかのような構造になる。逆に `descriptive-variant` を足すと、同じ単一UI識別なのに別interactionのように見える。

必要なのは少なくとも次の3軸である。

```text
stimulus/interaction: single-ui / before-after
answerRole: object-term / descriptive-variant / principle-label / instruction
lexicalStatus: established / project-local / unknown
```

`lexicalStatus` を独立させる理由は、造語っぽさが `answerRole` と一致しないからである。例えば `Button Hierarchy` は `principle-label` だが established寄り、`Surface Tint Separation` は同じ `principle-label` でも project-local寄り、`Search-Led Hero` は `descriptive-variant` かつ project-local寄りである。

### 却下した案

| 案 | 却下理由 |
| --- | --- |
| 合成語を全部禁止する | `Bento Grid` や `Command Palette` など複合語でも定着している語がある。variant説明にも学習価値がある |
| 外部inventory完全一致だけをvalidationにする | layout/motion/AI UI語彙のcoverageが低く、386件中32件しか一致しなかった。false negativeが多すぎる |
| generated BAの名詞句を全部命令文へ書き換える | 「原則を読み取る」問題としての価値を消してしまう。命令文へ寄せるなら別問題として扱うべき |
| 第3の`kind`だけを追加する | 出題刺激と回答役割を混線させたままで、layout variant問題を収められない |

### 自分ならどう進めるか

短期:

1. `generated200-ba-*` の正解を `instruction-like` と `principle-label-like` に分ける。
2. ユーザー-facingの第3ラベルとして `原則・調整当て` を試す。対象はまずgenerated BAの名詞句問題に限定する。
3. `naming` のうちBrok layout variant由来は、少なくとも内部的には `descriptive-variant` とマークする。UI表示を変えるかは別判断にする。
4. `lexicalStatus` は全自動にせず、script出力をreview queueとして人が判定する。

中期:

1. `QuizQuestion` に `answerRole` を追加する。
2. 必要なら `lexicalStatus` または `termSource` を追加する。
3. mode選択を `名前当て` / `構造・variant` / `原則・調整` / `修正指示` / `ミックス` に再編できるか検討する。
4. validatorには正解の文字列外形チェックだけでなく、`answerRole` とprompt文言の整合を持たせる。

## 残っていること

未決定なのは、第3ラベルの名前と、layout variantをユーザー-facingな独立modeにするかどうかである。特に `descriptive-variant` を正式な出題対象にすると、「正解」が固定用語ではなくプロジェクト内の命名規則になるため、学習者へその旨をどう伝えるかが課題になる。

この論点は既存のopen question `layout-question-scale-mix` に近いが、今回の論点は問題数配分だけではなく回答の ontology なので、別のopen questionとして残すのがよい。実装前に決めるべきこと:

- 第3ラベルは `原則・調整当て` でよいか
- `descriptive-variant` を第4ラベルとして出すか、内部metadataだけにするか
- project-localな合成語を教材として許容するか、establishedな語だけに絞るか

spike scriptは `scripts/analyze-answer-lexicon.ts` として残した。これは候補抽出用であり、CIの合否判定には使わない方がよい。
