# 構造理解クイズ形式の検討とspike

## 目的

[Issue #18](https://github.com/podhmo/ui-lexicon/issues/18) の「造語を回答にしてしまっている可能性が高い」「before/afterとnamingの間の3つ目のものが必要では」という懸念について、問題の前提をユーザー補足に沿って整理し、第3の問題形式をspike実装で確かめる。

ここでの前提は次の通り。

- 造語とは、既存のUI用語ではなく、意味が通る英語・日本語を合成して作ったラベルである
- `naming` は、業界用語として通用するUI名称を把握するためのクイズである
- 業界用語とproject-localな合成語が混ざると、専門用語の学習を阻害する
- 第3は回答ラベルではなく、UIとしての問題形式である
- 第3では、複合UIをどのようなまとまりとして認識するか、またはコンポーネント作成のニュアンスをどう表現するかを問う

Atomic Designのatomとorganismの関係は比喩としては近いが、その語彙体系をそのまま転写しない。小さな部品や確立した構造には業界で共有された名前がありやすい。一方、複数要素を束ねた画面・セクション・場面固有の塊には一意な共通名がないことが多い、という粒度の問題として扱う。

非目標:

- spike前時点の全474問の正解語彙をこのbranchで最終curateすること
- `naming` から外す問題をこのbranchで確定すること
- Atomic DesignやBrok UIの分類をそのままアプリの分類として採用すること
- 誤答選択肢まで含めた全語彙の監査。今回は正解選択肢と問題形式に絞る
- 第3形式を8問のspikeのまま正式仕様と見なすこと

## 結論

**第3は「構造理解」の問題形式として作る方向が妥当である。ただし、造語的な合成語を別モードの正式名称として暗記させる形は不適切である。**

spikeの結果、少なくとも技術面では、既存のsingle UI previewを再利用しながら `naming` とは別の学習目的を持つ問題を出せることが分かった。8問すべてで既存naming問題のpreviewを再利用でき、validatorとcontact sheetも通った。出題、回答、解説、結果画面まで一通り動いた。

一方で、選択肢を構造説明句にすると、従来の短い用語名よりかなり長くなることが確認できた。特にmobileでは英語対訳を回答前から並べると縦幅を大きく使う。このspikeでは、構造理解モードでは英語対訳を回答後にだけ出す形が有効だった。390×844px相当の8問では、回答前の英語非表示時はscrollHeightが8/8問とも844pxだったのに対し、英語を常時表示したシミュレーションでは995〜1063px（中央値1013.5px）になり、選択肢1件あたり64.5pxから99.5〜132.5px（中央値116px）へ増えた。

したがって現時点の進め方は次がよいと考える。

1. `naming` の正解は業界で通用する用語に絞る
2. 複合画面・セクションの説明的な合成語は、正式名称としてではなく構造理解の題材へ移す
3. 第3の選択肢は固有名詞っぽい短いラベルではなく、構造や意図を説明する句にする
4. 日本語の構造説明を回答用の主情報にし、英語対訳は回答後の復習情報として扱う
5. `naming` 用previewを当面は再利用しつつ、正式化前に出題刺激と学習目的をschema上分離する

自分なりの三分類は次の通り。

| 問題形式 | 学習目的 | 正解の望ましい形 | 例 |
| --- | --- | --- | --- |
| 名前当て (`naming`) | 業界で通用するUI名称を覚える | 定着したUI用語 | `Accordion`, `Data Table`, `Command Palette` |
| 構造理解（第3候補） | 複合UIを構造・主従・意図として読み取る | 構造説明、構成ニュアンスの記述 | 「検索入力を主動線にし、補助チップで初回検索を促す探索型ヒーロー」 |
| 改善 (`before/after`) | 悪いUIをどう直すかを判断する | 修正指示または改善原則 | `Replace generic spinner with layout-matched skeleton loader` |

重要なのは、`Search-Led Hero` のような合成語を「新しい正解ラベル」として覚えさせないことである。それでは造語の暗記を別モードに移しただけである。第3では、名前そのものではなく、**どの要素が主動線で、何が補助で、どこまでを一つのまとまりとして見るか**を評価する。

不確かさは残る。`Product Gallery Layout` や `Cookie Consent Banner` のような複合語は、場面固有だが実務で通じやすい。一方 `Vinyl Music Player`、`Masked Numeral 404 Page`、`Current Weather Metrics Card` は、説明としては分かるが業界で共通に暗記する名前かは疑わしい。この境界は機械判定ではなく、語彙台帳による人のcurateが必要である。

## 方法

対象revisionはspike前のmain `c3cd3d2`（2026-12-24時点）である。spike前の調査では次を行った。

- `src/data/` の有効なnaming問題386件をcollection別に集計した
- 正解英語ラベルの語数を粗い外形signalとして集計した
- Brok UI open registry（2026-12-24 08:35 UTC取得、version 12）を参照し、`sourceId` が現行registryに残る180件について `layer`、`title`、`componentsUsed` を確認した
- `naming` 正解とregistry `title` の正規化後一致を比較した

spikeでは次を実装・確認した。

- `src/types/quiz.ts` に `kind: composition` と `previewQuestionId` / `previewCollectionId` を追加した
- `src/data/compositionQuestions.ts` に8問を追加した。4問は「まとまり認識」、4問は「作成ニュアンス」である
- `src/data/questionCollections.ts` に `composition-spike` collectionを追加した
- mode選択、出題、結果表示、validator、contact sheetを `composition` に対応させた
- `scripts/analyze-composition-spike.ts` を追加し、正解の語数・文字数、preview再利用、正解選択肢の長さ偏りを集計できるようにした
- `composition` の選択肢では、回答前は日本語だけを表示し、回答後に英語対訳を表示する形を試した

確認コマンド:

```sh
npm run lint
npm run validate:questions
npm run analyze:composition-spike -- --out /tmp/composition-spike-analysis.json
npm run build
npm run render:contact-sheets -- --kind composition --out /tmp/composition-contact-sheet
```

UI確認は `npm run dev` の `http://localhost:3000/ui-lexicon/` で行った。desktop表示に加え、Chrome DevTools Protocolで390×844px・deviceScaleFactor 2のmobile相当viewportをエミュレートした。回答前英語表示の比較では、seed固定のcomposition全問セッションで8問すべてを対象にし、各問で英語対訳なしのDOMを計測後、同じ選択肢へ英語対訳nodeを一時的に挿入して再計測し、挿入nodeを消してから正解をクリックして次問へ進んだ。

この調査は語彙の正誤を自動判定するものではない。語数やregistry metadataは「場面固有の複合構造らしさ」のsignalであって、canonical / coinedの最終判定ではない。

## 観測

### naming正解のcollection別分布

spike前の有効なnaming問題は386件だった。うちBrok由来のlayout collectionは200件（51.8%）を占める。

| group | 件数 | 正解英語3語以上 | 語数中央値 |
| --- | ---: | ---: | ---: |
| `core-naming` + `extra-naming` | 64 | 19 (29.7%) | 2語 |
| `generated200-*` naming | 122 | 24 (19.7%) | 2語 |
| Brok layout collections | 200 | 185 (92.5%) | 3語 |

Brok layoutの正解には、`Product Gallery Layout`、`Sticky Feature Media`、`Search-Led Hero` のような3語以上の説明的な複合ラベルが多い。語数自体は造語判定ではないが、core/generatedの1〜2語中心の部品名と、Brok layoutの場面・variant説明ラベルでは外形がかなり違う。

### Brok registry metadataとのずれ

`sourceId` が現行Brok open registry version 12に残る180件は、すべて `layer: pattern` だった。同じregistryには `primitive` もあるため、これは少なくともBrok内部では「小さな部品」ではなく「pattern」として扱われている。

さらに、180件中173件は、問題の正解英語がregistry `title` と正規化後も一致しなかった。例えば次の通りである。

| 問題ID | 現在の正解 | registry title |
| --- | --- | --- |
| `n-product-gallery` | `Product Gallery Layout` | `Product Overview Gallery` |
| `n-sticky-feature-media` | `Sticky Feature Media` | `Features Sticky` |
| `n-search-led-hero` | `Search-Led Hero` | `Hero Search` |
| `n-split-faq` | `Split FAQ Layout` | `FAQ Split` |

つまり現在の正解は、少なくとも「業界標準名」でも「出典元の厳密な登録名」でもなく、説明を読みやすく整えたproject-localな英語ラベルになっている可能性が高い。これはユーザーの懸念をかなり補強する。

一方で、同じregistry itemには `description`、`useWhen`、`componentsUsed` がある。例えば `blocks/hero-search` は「search-led discovery hero」であり、`badge`、`button`、`input`、`section` を使うと記録されている。この情報は、名前を暗記させるより、構造や意図を読み取らせる第3形式の原料としてかなり適している。

### 具体例の三分類

| 例 | 自分の判定 | 理由 |
| --- | --- | --- |
| `Accordion`, `Data Table`, `Command Palette` | 定着したUI用語 | 再利用部品や操作名として通用しやすい。`naming` に残しやすい |
| `Product Gallery Layout`, `Cookie Consent Banner`, `Split FAQ Layout` | 比較的自然な複合構造名 | 実務で通じる可能性はあるが、厳密な固定語かはcurateが必要 |
| `Search-Led Hero`, `Sticky Feature Media`, `Filtered Storefront Listing` | 構造・variant説明 | 意味は自然だが、正式名称というより構造を説明する合成句に見える |
| `Vinyl Music Player`, `Masked Numeral 404 Page`, `Current Weather Metrics Card` | 場面・variant label | 題材や見た目の特徴まで名前に入っており、汎用の暗記語にしにくい |

### spike実装の計測

spike後の問題総数は482件である。内訳はnaming 386件、composition 8件、diff 88件である。

`npm run analyze:composition-spike` の結果は次の通り。

| 指標 | 値 |
| --- | ---: |
| composition問題数 | 8 |
| 「まとまり認識」 | 4 |
| 「作成ニュアンス」 | 4 |
| preview参照を持つ問題 | 8 / 8 |
| 元naming正解ラベルをそのまま使った正解 | 0 / 8 |
| 正解日本語の文字数中央値 | 34字 |
| 正解英語の語数中央値 | 17語 |
| 正解が4択中で一意に最長の問題 | 0 / 8 |

最初の草稿では、正解が最長級になる問題が多かった。構造説明では、正しい説明ほど主従・条件・意図を具体的に書くため、自然に長くなりやすい。これだと文を読まずに「一番長い選択肢」を選ぶ攻略が生まれる。最終的な8問では誤答側にも構造上の条件を書き、正解が一意に最長の問題は0/8になった。validatorにもcompositionの正解が一意に最長な場合のwarningを入れた。

validatorでは482件を検査し、error 0件、warning 0件だった。`npm run build` も成功した。contact sheetではcomposition 8件が1ページに出力され、8件とも対応する既存previewで描画され、missing preview fallbackは出なかった。

contact sheetの目視では、検索hero、商品gallery、FAQ split、integration settingsでは、まとまりを読み取る手がかりが静止previewから見えた。sticky feature mediaとcheckout summaryも配置の手がかりはあるが、stickyやscroll中の挙動そのものは静止previewでは体験できず、scrollbar風の装飾やカード配置から推測する形になる。preview reuseは成立するものの、scroll・stickyを正解の根拠にする問題を増やすなら、interaction付きpreviewか補助表示が必要になる可能性がある。

ブラウザでは、mode選択で「構造理解 8問」を選び、5問セッションを開始できることを確認した。single UI preview、4択回答、正誤表示、英語対訳と誤答noteの表示、解説、次問遷移、結果画面の「構造理解」表示まで通った。ブラウザconsoleにapplication errorは出なかった。

### mobileでの選択肢の長さ

390×844px相当で、seed固定のcomposition全問セッション8件を比較した。

| 表示方針 | document scrollHeight | 4択1件あたりの高さ |
| --- | --- | --- |
| 回答前は日本語のみ、英語は回答後 | 8/8問とも844px | 8/8問とも64.5px × 4 |
| 回答前から日英両方を表示 | 995〜1063px（中央値1013.5px） | 99.5〜132.5px（中央値116px） |

英語対訳を回答前から出すと、8問すべてで1画面にpreview・問題文・4択を収めにくくなった。日本語だけなら、少なくとも今回の8問では390×844px相当にちょうど収まった。この差は大きい。

ただし、英語対訳を回答前に隠すと、従来モードより「日英ペアを見ながら答える」性質は弱くなる。第3は用語暗記ではなく構造理解なのでこのtrade-offは許容できると判断したが、正式仕様としては再確認が必要である。

## 解釈

### namingは業界用語学習としてpurityを保つべき

`naming` の価値は、見たUIを他の実務者にも通じる名前へ結びつけられることである。ここにproject-localな合成語が混ざると、学習者は「この名前を覚えれば通用する」と誤認する。これは専門用語学習の阻害になる。

したがって `naming` の正解は厳しく絞るべきである。`Search-Led Hero` のような語を禁止するというより、その語を「正式名称」として教えるのをやめる、という方が正確である。

### 第3は「どう読み取るか」を問う形式として成立しそう

複合UIには、個々の部品には名前があっても、束ねた全体に業界共通名がないことが多い。例えば検索バー、チップ、見出し、CTAの組み合わせは、個々の要素名は分かっても、全体として一意な業界用語があるとは限らない。

spikeでは、同じ視覚刺激に対して次の2系統を立てられた。

- 「まとまり認識」: このUIをどのようなまとまりとして認識するか
- 「作成ニュアンス」: このコンポーネント作成のニュアンスを表しているのはどれか

この2つは出題文は違うが、どちらも「構造・主従・意図を読み取る」という学習目的では同じだった。少なくとも8問のspike範囲では、同じ `構造理解` modeに入れて不自然さはなかった。ただし、問題数が増えるとカテゴリ内の出題バランスを分けたくなる可能性はある。

例えば `Search-Led Hero` を答えさせる代わりに、次のように問う形は実用上読めた。

```text
このUIをどのようなまとまりとして認識するのが最も自然か？

正解: 検索入力を主動線にし、人気条件チップで初回検索を促す探索型のまとまり
誤答: アプリ内操作を呼び出すために画面中央へ重ねるコマンド実行のまとまり
誤答: 背景ビジュアルに見出しとCTAを重ね、第一印象で訴求する販促型のまとまり
誤答: 一覧を絞り込む条件だけを集め、結果表示へ橋渡しする補助的なまとまり
```

この形式なら、合成語を正式名称として暗記させなくても、複合UIの読み取り自体を教材化できる。

### 長い説明選択肢には出題UI側の調整が必要

構造説明は短いUI名より本質的に長い。そのまま日英併記すると、mobileでは選択肢だけで画面の大半を使う。spikeでは、回答前に必要なのは日本語の意味比較であり、英語は復習用であると切り分けることで、かなり縦幅を減らせた。

これは「英語対訳が不要」という意味ではない。回答後には英語対訳、誤答との違い、実務で使える短い指示フレーズを出している。第3では、回答中の認知負荷と回答後の語彙化を分けるのがよさそうである。

また、正解の説明はどうしても具体的になり長くなりやすい。誤答も単に短く間違った文にすると、長さが正解の手がかりになる。誤答にも「もっともらしい構造条件」を同程度の長さで書く必要がある。

### `kind` は現状では刺激と学習目的を混ぜている

現在の `kind` は `naming` / `diff` だけであり、preview切替と出題mode filterの両方に使われていた。しかし第3は `naming` と同じsingle UI刺激を使いながら、学習目的は異なる。つまり「何を見せるか」と「何を答えさせるか」は独立している。

spikeでは最小変更として `kind: composition` を足し、preview参照だけ `previewQuestionId` / `previewCollectionId` で既存naming問題へ向けた。これは機能した。しかし、このまま `kind` を増やすと、同じ刺激に複数の学習目的をぶら下げにくい。正式化するなら、例えば次のような分離を検討する必要がある。

- `exerciseType`: `term-recall` / `composition-reading` / `improvement-instruction`
- `stimulusType`: `single-ui` / `before-after`
- `stimulusRef`: 再利用するpreview問題または独立previewの参照

このschema変更はspikeの範囲外だが、第3形式を拡張する前に決めるべきである。

### 却下した案

| 案 | 却下理由 |
| --- | --- |
| 合成語を全部禁止する | `Bento Grid` や `Command Palette` のように複合語でも定着している語がある。また複合構造の読み取り自体には学習価値がある |
| registry titleをそのまま正解にする | registry内の商品名・variant名であって、業界で通用するUI用語とは限らない |
| 造語的なlabelを第3モードでそのまま正解にする | 正式名称として覚えさせる構図が残り、問題を別モードへ移しただけになる |
| 外部用語集との完全一致だけでcanonical判定する | layout、motion、AI UI語彙のcoverageに偏りがあり、false negativeが多い |
| 第3の`kind`だけを追加して終わりにする | 出題刺激、学習目的、語彙の定着度を混線させたままになる |
| 回答前にも常時日英併記する | 構造説明では縦幅が大きく、mobileでpreviewと4択を同時に見にくい |

## 残っていること

### 未決定の設計判断

未決定のものは `docs/open-questions.md` に送る。

- 第3形式のユーザー-facingな表示名は `構造理解`、`構成意図当て`、その他のどれにするか
- 回答前の英語対訳を非表示にする方針を正式採用するか
- `kind` を拡張し続けるか、`exerciseType` / `stimulusType` へ分離するか
- `naming` に残す語彙を誰がどの基準でcurateするか

### 実装作業

現時点でactionableなものは `TODO.md` に送った。

- `naming` 正解語彙のcanonicality ledgerを作り、少なくともBrok由来200件をcurateする

次は未決定事項の解決後に `TODO.md` 化する。

- 構造理解を正式化する場合のschema分離
- 8問のspikeを超えて正式採用する場合の、Brok metadataから構造理解問題を量産する生成・review手順

### spike自体の限界

- compositionは8問だけであり、学習効果や問題の難度は測っていない
- mobile計測は実機ではなく390×844pxのエミュレーションである
- 回答前英語非表示の比較は、英語対訳nodeをDOMへ一時挿入したシミュレーションであり、常時日英併記版を実装したものと完全に同じではない
- 選択肢の長さ偏りは日本語文字数だけを見ており、英語の行数や認知的な複雑さは見ていない
- `composition` の正解文は人手で書いたため、Brok metadataから半自動生成できるかは未検証である
- stickyやscroll中の挙動は静止previewでは完全には伝わらず、interaction付きpreviewが必要かは未検証である
