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

- 全474問の正解語彙をこのspikeで最終curateすること
- `naming` から外す問題をこのbranchで確定すること
- Atomic DesignやBrok UIの分類をそのままアプリの分類として採用すること
- 誤答選択肢まで含めた全語彙の監査。今回は正解選択肢と問題形式に絞る

## 結論

**第3は「構造理解」の問題形式として作るべきである。ただし、造語的な合成語を別モードの正式名称として暗記させる形は不適切である。**

自分なりの整理は次の通り。

| 問題形式 | 学習目的 | 正解の望ましい形 | 例 |
| --- | --- | --- | --- |
| 名前当て (`naming`) | 業界で通用するUI名称を覚える | 定着したUI用語 | `Accordion`, `Data Table`, `Command Palette` |
| 構造理解（第3候補） | 複合UIを構造・主従・意図として読み取る | 構造説明、構成ニュアンスの記述 | 「検索入力を主動線にし、補助チップで初回検索を促す探索型ヒーロー」 |
| 改善 (`before/after`) | 悪いUIをどう直すかを判断する | 修正指示または改善原則 | `Replace generic spinner with layout-matched skeleton loader` |

重要なのは、`Search-Led Hero` のような合成語を「新しい正解ラベル」として覚えさせることではない。それでは造語の暗記を別モードに移しただけである。第3では、名前そのものではなく、**どの要素が主動線で、何が補助で、どこまでを一つのまとまりとして見るか**を評価する。

したがって進め方は次がよいと考える。

1. `naming` の正解は業界で通用する用語に絞る
2. 複合画面・セクションの説明的な合成語は、正式名称としてではなく構造理解の題材へ移す
3. 第3の選択肢は固有名詞っぽい短いラベルではなく、構造や意図を説明する句にする
4. `naming` 用のpreviewを再利用し、同じ視覚刺激に対して「名前を答える」のと「構造を読み取る」のを分けられるようにする
5. `kind` は今後、出題刺激（single UI / before-after）ではなく学習目的（term recall / composition reading / improvement）として整理し直す必要がある

不確かさ: `Product Gallery Layout` や `Cookie Consent Banner` のような複合語は、場面固有だが実務で通じやすい。一方 `Vinyl Music Player`、`Masked Numeral 404 Page`、`Current Weather Metrics Card` は、説明としては分かるが業界で共通に暗記する名前かは疑わしい。この境界は機械判定ではなく、語彙台帳による人のcurateが必要である。

## 方法

対象revisionは `c3cd3d2`（2026-12-24時点のmain）である。spike前の調査では次を行った。

- `src/data/` の有効なnaming問題386件をcollection別に集計した
- 正解英語ラベルの語数を粗い外形signalとして集計した
- Brok UI open registry（2026-12-24 08:35 UTC取得、version 12）を参照し、`sourceId` が現行registryに残る180件について `layer`、`title`、`componentsUsed` を確認した
- `naming` 正解とregistry `title` の正規化後一致を比較した

この調査は語彙の正誤を自動判定するものではない。語数やregistry metadataは「場面固有の複合構造らしさ」のsignalであって、canonical / coined の最終判定ではない。

## 観測

### naming正解のcollection別分布

有効なnaming問題は386件である。うちBrok由来のlayout collectionは200件（51.8%）を占める。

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

## 解釈

### namingは業界用語学習として purity を保つべき

`naming` の価値は、見たUIを他の実務者にも通じる名前へ結びつけられることである。ここにproject-localな合成語が混ざると、学習者は「この名前を覚えれば通用する」と誤認する。これは専門用語学習の阻害になる。

したがって `naming` の正解は厳しく絞るべきである。`Search-Led Hero` のような語を禁止するというより、その語を「正式名称」として教えるのをやめる、という方が正確である。

### 第3は「どう読み取るか」を問う形式にするべき

複合UIには、個々の部品には名前があっても、束ねた全体に業界共通名がないことが多い。例えば検索バー、チップ、見出し、CTAの組み合わせは、個々の要素名は分かっても、全体として一意な業界用語があるとは限らない。

そこで第3では次を問う。

- どの要素が主動線で、どの要素が補助か
- 何を一つのまとまりとして認識するか
- どういう意図でコンポーネントが構成されているか
- 単なる部品の羅列と、目的を持った複合構造の違いは何か

例えば `Search-Led Hero` を答えさせる代わりに、次のように問う。

```text
このUIをどのようなまとまりとして認識するのが最も自然か？

正解: 大きな検索入力を主動線にし、補助チップで初回検索を促す探索型ヒーロー
誤答: アプリ内操作を呼び出す中央オーバーレイ
誤答: 背景画像の上にCTAを重ねただけの視覚的ヒーロー
誤答: 一覧の絞り込み条件を選ぶ補助部品
```

この形式なら、合成語を正式名称として暗記させなくても、複合UIの読み取り自体を教材化できる。

### `kind` は現状では刺激と学習目的を混ぜている

現在の `kind` は `naming` / `diff` だけであり、preview切替と出題mode filterの両方に使われている。しかし第3は `naming` と同じsingle UI刺激を使いながら、学習目的は異なる。つまり「何を見せるか」と「何を答えさせるか」は独立している。

spikeでは最小変更として `kind: composition` を足し、preview参照だけ `previewQuestionId` で既存naming問題へ向ける。ただしこれは仮実装であり、正式化するなら `exerciseType` / `stimulusType` のような分離を検討する必要がある。

### 却下した案

| 案 | 却下理由 |
| --- | --- |
| 合成語を全部禁止する | `Bento Grid` や `Command Palette` のように複合語でも定着している語がある。また複合構造の読み取り自体には学習価値がある |
| registry titleをそのまま正解にする | registry内の商品名・variant名であって、業界で通用するUI用語とは限らない |
| 造語的なlabelを第3モードでそのまま正解にする | 正式名称として覚えさせる構図が残り、問題を別モードへ移しただけになる |
| 外部用語集との完全一致だけでcanonical判定する | layout、motion、AI UI語彙のcoverageに偏りがあり、false negativeが多い |
| 第3の`kind`だけを追加して終わりにする | 出題刺激、学習目的、語彙の定着度を混線させたままになる |

## spikeで確かめること

- 既存naming previewを `previewQuestionId` で再利用できるか
- `kind: composition` を追加したとき、mode選択、出題、結果表示、validator、contact sheetのどこが壊れるか
- 選択肢を説明句にしたとき、4択UIとして読めるか、冗長になりすぎるか
- 「まとまり認識」と「作成ニュアンス」は同じモードに入れられるか
- Brok由来の複合構造問題を、正解名の暗記ではなく構造理解へ転用できるか

## 残っていること

spike実施前の段階では、次は未決定である。

- 第3形式のユーザー-facingな表示名は `構造理解`、`構成意図当て`、その他のどれにするか
- 正解を完全な説明句にするか、短い構造ラベル＋補足説明にするか
- `naming` に残す語彙を誰がどうcurateするか
- `kind` を拡張し続けるか、`exerciseType` / `stimulusType` へ分離するか
