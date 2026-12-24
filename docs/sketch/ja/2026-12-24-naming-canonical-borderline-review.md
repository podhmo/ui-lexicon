# naming canonical語彙のborderline再分類

## 目的

`Link-in-Bio Card` だけを個別に扱うのではなく、第1passのcanonical allowlist 154件全体を見直し、純粋なnamingに使う語彙と、判断保留にすべきborderline語彙を分ける。

このレポートは最終curate policyではない。borderlineは「造語だから不正」と断定したものではなく、strictな名前当てにはまだ混ぜないものである。

非目的:

- 全386件のcanonical / compound / scene-variant判定を完成させること
- borderlineな問題文や選択肢を削除・改名すること
- 外部用語調査を網羅的な文献調査へ拡大すること

## 結論

第1passの154件を、strict canonical 117件とborderline 37件へ再分類した。出題filterはstrict canonicalだけを使うため、filter ON時のpoolは `名前当て` 117問、`ミックス` 213問になる。

`Link-in-Bio Card` は実在するlayout patternだが、SNSプロフィール導線という場面へ強く結びつくため、strict canonicalには入れずborderlineへ移した。同様に `Cookie Consent Banner` と `Service Status Page` も、実在性は高いが利用場面に結びつくpattern名としてborderlineとした。

## 方法

対象revisionはPR #21 merge後のmain `2081157`。第1passのallowlist154件を対象に、正解labelと問題文の説明を確認し、borderline clusterについてはdesign system / product documentation / established UX writingでの使用を中心にweb検索でspot-checkした。単発catalogでの出現だけではcanonical根拠にしない。

確認コマンド:

```sh
npm run lint
npm run validate:questions
npm run build
```

## 判定基準

strict canonicalに残すもの:

- UI/UX、design system、Web platformの文脈で広く通用するcontrol / layout / navigation / feedback / data representationの名前
- 複数のproductやlibraryで同じ概念を指すことが確認できる名前
- `Toggle Switch`、`Data Table`、`Tooltip` のように、語自体がUI要素やlayout概念を直接指すもの

borderlineへ退避するもの:

- 実在するが、AI UI、dashboard、marketing site、editor、SNS導線など特定場面へ強く依存する名前
- 比較的新しく、表記や概念の境界がまだ動いている名前
- 俗称・vendor nicknameで、正式な業界語として一意ではない可能性がある名前
- 概念は実在するが、labelが単なる説明的な複合語に見えるもの
- UI要素名というより、挙動・機能・UX strategyを指すもの

外部証拠の重みづけは、単発のcomponent catalogより、複数の独立したdesign system / product documentation / established UX writingでの使用を優先した。ただし今回の目的は学術的な用語確定ではなく、学習用の純粋性を保つことなので、疑わしいものは残さずborderlineへ倒した。

## 観測

| collection | strict canonical / borderline / naming |
| --- | --- |
| core-naming | 29 / 1 / 32 |
| extra-naming | 18 / 7 / 32 |
| layout-first-batch | 0 / 1 / 20 |
| layout-expansion-part1 | 0 / 1 / 30 |
| layout-expansion-part2 | 0 / 0 / 30 |
| layout-expansion-part3 | 0 / 1 / 30 |
| layout-expansion-part4 | 0 / 0 / 30 |
| layout-expansion-part5 | 0 / 0 / 30 |
| layout-expansion-part6 | 0 / 0 / 30 |
| generated200-layout | 7 / 0 / 12 |
| generated200-nav | 6 / 3 / 12 |
| generated200-form | 11 / 2 / 19 |
| generated200-overlay | 7 / 3 / 12 |
| generated200-feedback | 12 / 1 / 15 |
| generated200-data | 12 / 3 / 16 |
| generated200-motion | 6 / 6 / 16 |
| generated200-ai | 9 / 8 / 20 |
| total | 117 / 37 / 386 |

## borderlineへ移した語

| id | 正解label | 主な理由 |
| --- | --- | --- |
| n-avatar-stack | Avatar Stack | 実在するが `Avatar Group` などとのlabel揺れがある複合名 |
| n-sticky-sidebar | Sticky Sidebar | 配置とsticky挙動を説明する記述的な複合語 |
| n-anchor-nav | On-Page Table of Contents | TOC自体は定着しているが、回答labelは用途限定つきの長い説明形 |
| n-color-swatch | Color Swatch Picker | 実在するが色選択という用途へ結びつく複合control名 |
| n-star-rating | Star Rating Control | 概念は定着しているが、library/docsでは単に `Rating` とする揺れがある |
| n-announcement-bar | Announcement Bar | marketing/site chromeに強い場面依存のあるbar名 |
| n-stat-card | KPI Stat Card | dashboard用途に強く、`KPI Card` / `Stat Card` の合成に見える |
| n-key-value-list | Key-Value List | 概念はあるが `Description List` / `Summary List` などとの境界が曖昧な説明語 |
| n-link-in-bio-card | Link-in-Bio Card | 実在するlayout categoryだがSNSプロフィール導線という場面へ強く依存する |
| nl2-banner-cookie | Cookie Consent Banner | 実在するがlegal/compliance導線に結びつく場面pattern |
| nl2-status-page | Service Status Page | 実在するがservice運用ページという場面pattern |
| n-waffle-menu | Waffle Menu (App Launcher) | Google/Microsoft系の見た目に由来する俗称・vendor nickname |
| n-account-menu | Account Menu (User Menu) | 実務で通じるが汎用な用途説明に近く、正式な単一语として弱い |
| n-fat-footer | Fat Footer | 定着した俗称だが、正式な業界標準語というより口語的な呼称 |
| n-cascader | Cascader | Ant Design / Element系では明確だが、design system依存度が高い |
| n-transfer-list | Transfer List | 同様にenterprise component libraryでは明確だが、汎用Web語としては限定的 |
| n-bubble-menu | Bubble Menu | rich text editor文脈では実在するが、editor UIに強く依存する |
| n-bulk-action-bar | Bulk Action Bar | enterprise table/selection UXでは実在するが、複合的な場面pattern名 |
| n-floating-toolbar | Floating Toolbar | 実在するが、位置を説明する一般形容句としても読める |
| n-autosave-indicator | Autosave Indicator | 実在するが保存機能に付随する状態表示というfeature依存の複合名 |
| n-comparison-slider | Comparison Slider | patternは明確だが、比較用途を説明する自然な複合語に近い |
| n-kpi-card | KPI Card (Stat Card) | dashboard/analytics文脈に強い場面依存がある |
| n-activity-stream | Activity Stream | SaaS/collaboration文脈のproduct pattern名で、汎用control名ではない |
| n-odometer | Odometer | effect名として使われるが、比喩的でlibrary依存度が高い |
| n-count-up | Count-Up | effectは実在するが、UI component名よりanimation挙動の説明に近い |
| n-text-shimmer | Text Shimmer | creative front-endでは見られるが、新しめのeffect micro-vocabulary |
| n-text-scramble | Text Scramble (Decode Effect) | creative front-endでは見られるが、定着度と表記統一が弱い |
| n-scroll-reveal | Scroll Reveal | 実在するがscroll連動挙動を説明するanimation pattern名 |
| n-hide-on-scroll-header | Hide-on-Scroll Header | 実在するが挙動説明に近く、`quick return` / `headroom`系とも重なる |
| n-suggested-prompts | Suggested Prompts | AI UIでは広がっているが、比較的新しくAI文脈へ依存する |
| n-source-citations | Source Citations | AI UIでは重要だが、control名というよりfeature/content表示の名前 |
| n-feature-spotlight | Feature Spotlight | onboarding/marketing文脈に強く、label自体は広すぎる |
| n-onboarding-checklist | Onboarding Checklist | 実在するがonboarding flowへ強く結びつく場面pattern |
| n-permission-priming | Permission Priming | UI要素名というよりpermission要求前のUX strategy名 |
| n-streaming-response | Streaming Response | AI UIでは定番だが、component名ではなくresponse挙動の名前 |
| n-thinking-indicator | Thinking Indicator | AI agent UIで増えているが、新興語で表記・概念が流動的 |
| n-spotlight-search | Spotlight Search | macOS由来で実在するが、vendor由来かつcommand paletteと近接する |

## 解釈

今回の変更では、実在性だけではstrict canonicalにしない。`Link-in-Bio Card`、`Cookie Consent Banner`、`KPI Card`、`Cascader` はいずれも実在するが、学習者が「どの文脈でも通用するUI用語」と誤解しないよう、strict poolからは外した。逆に `Toggle Switch`、`Data Table`、`Tooltip` のような語は、単発productやtrendに依存しないので残る。

この切り分けにより、filter ONはかなり保守的になる。欠点は、`Link-in-Bio` のように実際には有用な語も学べないこと、AI UI語彙のような新しい実務語が薄くなることである。ただし現状の目的は純粋性なので、まずunder-inclusiveに倒し、後からpromoteする方が安全と判断した。

重要な制約として、このアプリはユーザーがUI用語を学ぶためのものなので、ユーザー本人はcanonical性の判定者になれない。知識があれば判定できるが、その知識があるなら学習対象として必要ないためである。したがって、今後のpromote/dropはユーザーの直感や既知感へ依存せず、外部証拠で判定する必要がある。ユーザーが決めるのは個別語の正誤ではなく、「どの程度厳密な証拠を要求するか」「場面依存語を別filterで学ぶか」という利用方針に限定すべきである。

今後の判定手順は、次のような証拠階層が妥当と考える。第1に、Web platform、WAI-ARIA APG、主要なOS/design system、複数の独立したdesign systemで同じ概念名が使われる語をcanonical候補とする。第2に、単一productや特定領域で強く使われる語はcanonicalではなくcontextualな語彙として扱う。第3に、説明文としては通じるが独立した名前として繰り返し使われないものはcompound/scene-variantへ寄せる。この階層なら、学習者本人が正解語を知らなくても判定できる。

却下した案:

- attestedな語はすべてcanonicalへ残す — 場面依存語や新興語まで純粋な汎用UI語彙として学習させてしまうため
- `Link-in-Bio Card` だけを個別判断する — 同じ構造のborderline語が他にもあり、基準が一貫しないため
- 複合語をすべて非canonicalとみなす — `Toggle Switch` や `Data Table` のような定着した複合名まで外れてしまうため

## 実装反映

- strict canonical IDだけを `CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION` に残す
- borderline IDを `BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION` として同じfileに記録する
- borderlineは出題filterには使わないが、後続のpromote/drop判断を失わないようにする
- `validate:questions` は両方のledgerについてID存在性、kind、collection一致、重複を検査する

## 残っていること

未決定の論点:

- borderline 37件を、外部証拠階層に沿ってcanonical / contextual / compound / scene-variantへ再判定すること
- canonical性の判定ではなく、product方針としてどの証拠階層まで `naming` に含めるか
- AI UI語彙や場面依存語を別collection・別filterにするか
- 俗称でも学習価値が高い語（例: `Fat Footer`）をcanonicalとは別の学習対象にするか

未決定事項は `docs/open-questions.md` の `naming-canonicality-curation-policy` へ、全件台帳の残作業は `TODO.md` のcanonicality entryへ振り分けた。
