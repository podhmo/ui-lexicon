# 命名問題の概念的近接の棚卸し

## 目的

`TODO.md` の「命名問題の概念的近接を棚卸しする」に対応し、既存の命名問題・Before/After問題のあいだにある概念的な近さを、削除可否の判断材料として整理する。

非目的:

- 近接した問題をこのレポートで削除・統合・改名すること
- canonical / borderline / compound / scene-variant の全件台帳を完成させること
- 反復練習を許容するかの最終決定をここで行うこと

## 結論

正解labelの完全一致は命名386件・Before/After 88件ともに0件だった。一方、概念レベルの近接はかなり多い。ただし「近い」は1種類ではなく、少なくとも次の5型に分かれる。

1. **同義・表記揺れ**: 同じUI概念を別labelで出している
2. **親子・境界**: genericな概念とそのsubtype、または隣接するcomponent境界を出している
3. **generic名を内包するscene-variant**: `Empty State` などの通用語に場面・用途を足した名前になっている
4. **compositeへのatom埋め込み**: 正解は画面やflowの名前だが、中にcanonicalなcomponentを含んでいる
5. **共有abstract pattern**: Hero、split、card grid、table、dashboardなど、正解名は違うが同じ構造パターンを繰り返している

命名側で人手による強い近接候補は16 cluster・38問だった。このうちBrok由来variantを含むclusterの多くはcanonical filter ONでは隠れるが、`Skeleton Loader / Skeleton Screen`、`Context / Dropdown Menu / Dropdown Menu`、`Modal / Confirmation / Alert Dialog`、`Date Range Picker / Date Picker`、`Range Slider / Slider`、`Number Stepper / Spinbutton` の6 clusterはstrict canonical同士またはcanonical中心の境界として残る。これらはすべて重複ではなく、対比学習として価値があるものもある。

構造的な問題は、個別の重複よりも出題単位の混在にある。命名386件の内訳は、core/extra 64件、Brok layout 200件、PR #7 generated 122件である。現行ledgerではBrok layout 200件のうちstrict canonicalは0件、borderlineは3件、未分類は197件である。少なくともstrict canonicalとして確定した出題単位ではなく、実際の正解labelもscene-level compositeやvariant識別向きのものが多い。ここを個別問題の統合だけで処理しようとしても、正解語彙の粒度は揃わない。

Before/After側は近接がより強い。PR #7由来の40件のうち、既存 `d-*` と同じ修正leverを直接扱うと判定したものは24件、広い修正familyまで含めると39件だった。具体的にはbutton hierarchy、destructive action、typographic hierarchy、proximity/padding、border/radius、line length/height、tabular numerals、form label、contrast/scrim、aspect ratio、icon/text alignment、focus ringなどである。こちらはscene-variantというより、同じ設計修正技法の反復に近い。

したがって、意思決定は「反復を許容するか、統合するか」の二択ではなく、少なくとも次の単位を分けるかどうかとして扱うべきである。

- strict canonicalなUI用語の名前当て
- borderline / contextualなUI語彙の名前当て
- scene-variantやcompositeの構造識別
- Before/Afterの修正指示drill

この判断は `docs/open-questions.md` の `question-concept-overlap-policy` へ回した。

## 方法

対象revisionはmain `7d315c0f73befec87e208f6d131aa2a7b52deb9e`（PR #22 merge後）。`QUESTION_COLLECTIONS` から全問題を読み、各問題の `correctOptionId` が指す英語label・日本語label・問題文・collectionを展開した。

手順:

1. 正規化した正解labelの完全一致を確認する
2. strict canonical 117件の英語labelがBrok由来200件の正解labelに含まれるかを機械的に突合する
3. 突合結果と、ID・問題文・collectionの意味を人手で見て、同義・親子・variant・atom埋め込み・abstract patternへ分ける
4. Before/Afterについて、PR #7由来40件と既存48件の正解が同じ修正leverかを人手で対応づける

確認コマンド:

```sh
npm run lint
npm run validate:questions
```

なお、canonical labelの文字列包含は候補抽出にすぎない。`Feature Bento Tiles` のような語順違いや synonymを取りこぼし、逆に `Strength Meter` が `Meter` にhitするような粒度違いも含む。以下の分類は機械一致件数ではなく、人手確認した概念clusterを正とする。

## 観測

### 母集団

| 対象 | 件数 | strict canonical / borderline / 未分類 |
| --- | ---: | --- |
| core/extra naming | 64 | 47 / 8 / 9 |
| Brok layout naming（first batch 20 + expansion 180） | 200 | 0 / 3 / 197 |
| PR #7 generated naming | 122 | 70 / 26 / 26 |
| naming total | 386 | 117 / 37 / 232 |
| Before/After total | 88 | 対象外 |

完全一致する正解labelは、命名・Before/Afterともに0件だった。したがって問題は二重登録ではなく、概念粒度と反復の設計である。

### 命名: 強い近接候補16 cluster

`C` はstrict canonical、`B` はborderline、`U` はcanonical ledger未分類を示す。

| cluster | 問題IDと正解label | 型 | 見方 |
| --- | --- | --- | --- |
| skeleton | `n-skeleton`(C) Skeleton Loader / `n-skeleton-screen`(C) Skeleton Screen | 同義・表記揺れ | strict filter ONでも残る。境界を意図したものでなければ最有力な統合候補 |
| radio cards | `n-radio-card`(U) Selectable Radio Cards / `n-choice-cards`(U) Choice Cards (Radio Cards) / `nl2-select-card`(U) Selectable Card Radio Group | 同義・表記揺れ | strict filterでは隠れるが、full poolではほぼ同じcontrolを3度聞く |
| KPI/stat card | `n-stat-card`(B) KPI Stat Card / `n-kpi-card`(B) KPI Card (Stat Card) | 同義・別名併記 | 両方borderline。canonical化より先にlabel policyを決める必要がある |
| avatar | `n-avatar-stack`(B) Avatar Stack / `n-avatar-group`(C) Avatar Group | 同義・label揺れ | stackは重なり表現、groupは集合一般と読み分けられるが、出題意図は近い |
| TOC | `n-anchor-nav`(B) On-Page Table of Contents / `n-toc-sidebar`(C) Table of Contents (On this page) | 同義・配置variant | 同一概念のsidebar配置版に見える |
| dropdown/context menu | `n-context-menu`(C) Context / Dropdown Menu / `n-dropdown-menu`(C) Dropdown Menu | 親子・境界 | strict filter ONでも残る。context menuはinvocation contextが違うので、対比なら価値がある |
| dialog | `n-modal-dialog`(C) Modal Dialog / `n-confirm-dialog`(C) Confirmation Dialog / `n-alert-dialog`(C) Alert Dialog | 親子・境界 | 重複ではなくsubtype境界。むしろ対比学習向き |
| date picker | `n-date-range-picker`(C) Date Range Picker / `n-date-picker`(C) Date Picker | 親子・境界 | rangeあり/なしの違いを聞くなら成立する |
| slider | `n-range-slider`(C) Range Slider / `n-slider`(C) Slider / `n-slider-multi-thumb`(U) Multi-Thumb Slider | 親子・境界 | Range SliderとMulti-Thumb Sliderの語義が特に近い |
| number input | `n-number-stepper`(C) Number Stepper / `n-spinbutton`(C) Spinbutton | 同義に近い境界 | product vocabularyとARIA vocabularyの違いとして残すか決める必要がある |
| logo marquee | `n-logo-marquee`(U) Logo Marquee / `nl2-logo-cloud-marquee`(U) Logo Cloud Marquee | scene-variant | ほぼ同じ刺激。`n-marquee`(C)はgenericな動作atomで別粒度 |
| link-in-bio | `n-link-in-bio-card`(B) Link-in-Bio Card / `nl2-biolink-card`(U) Tile Link-in-Bio Card | scene-variant | 片方はborderline、もう片方はtile配置variant |
| empty state | `n-empty-state`(C) Empty State / `nl2-empty-state-create`(U) First-Run Create Empty State / `nl2-empty-state-no-results`(U) No-Results Empty State | generic + scene-variant | TODOで指摘された代表例。反復かvariant識別かの判断が必要 |
| timeline | `n-timeline`(C) Timeline / `nl2-roadmap-timeline`(U) / `nl2-about-timeline`(U) / `nl2-activity-feed-timeline`(U) | generic + scene-variant | 同じ時系列レールをroadmap、company history、activityへ展開している |
| scroll reveal | `n-scroll-reveal`(B) Scroll Reveal / `nl2-scroll-reveal`(U) Scroll-Linked Media Explainer | atom + composite | IDまで近いが、片方はeffect名、もう片方はsticky media explainerの構造名 |
| heatmap | `n-heatmap`(C) Heatmap / `nl2-maps-heatmap`(U) Geographic Density Heatmap | generic + scene-variant | data visualization語と地理分析画面の関係 |

この16 clusterに含まれる一意な問題は38問、うちBrok expansion由来は10問だった。strict canonical filterはBrok側の多くを隠すが、同義・境界型のcanonical同士は解決しない。

### 命名: generic名を内包するBrok variant

strict canonical labelの文字列包含では、Brok由来200件のうち27件がhitした。内訳はfirst batch 2件、expansion 25件である。ただしこれは候補数であり、後述のように粒度違いやfalse positiveを含む。

| 親concept | Brok側の例 | 近接の読み方 |
| --- | --- | --- |
| Card Grid | `n-contact-method-grid`, `nl2-stats-grid`, `nl2-address-book`, `nl2-awards`, `nl2-flip-cards-grid`, `nl2-industries`, `nl2-changelog-cards` | いずれもカード格子だが、正解はcontact・stats・address・awardなどのscene名。generic名の反復というより構造familyの反復 |
| Empty State | `nl2-empty-state-create`, `nl2-empty-state-no-results` | canonicalな `n-empty-state` に対し、初回作成と検索失敗のvariant |
| Timeline | `nl2-roadmap-timeline`, `nl2-about-timeline`, `nl2-activity-feed-timeline` | 時系列レールは共通。ドメインと情報密度が違う |
| Accordion | `nl2-collapsible-content-about`, `nl2-faq-search` | 開閉行は共通。片方はabout section、片方はsearchつきFAQ |
| Carousel / Slider | `nl2-shoppable-reels-carousel`, `nl2-media-content-slider-alternating` | 前者は明確なcarousel variant。後者の `Slider` は入力controlのsliderではなくmedia sliderなので、機械一致だけでは重複と言えない |
| Bento / Masonry | `nl2-features-bento-tiles`, `nl2-testimonials-masonry`, `nl2-testimonials-tweets` | canonical名を語順変化で内包するstructural variant |
| Banner / Announcement | `nl2-banner-cookie`, `nl2-sale-banner`, `nl2-promo-banner`, `nl2-banner-announcement` | feedback component名というより、legal・promotion・marketingへ用途特化したscene |
| Mega Menu | `nl2-integrations-page-mega-menu` | menu本身ではなく、mega menuを含むintegrations page |
| Table | `nl2-data-tables-course-progress`, `nl2-wishlist-table`, `nl2-resource-table`, `nl2-data-tables-transactions`, `nl2-size-chart-table`, `nl2-permission-matrix-roles` | 表構造は共通だが、CRUD管理・commerce・サイズ案内・権限matrixと用途が広い |
| Calendar / Scheduling | `nl2-calendar-widget-pricing`, `nl2-tracker-calendar`, `nl2-availability-slot-picker`, `nl2-scheduling-weekly`, `nl2-calendar-widget-week`, `nl2-scheduling-gantt` | calendar atom、picker、resource scheduleが混ざるfamily |
| Kanban / Board | `nl2-projects-board`, `nl2-tracker-board`, `nl2-roadmap-columns` | 状態別列のboardは共通。項目種別とside sheetの有無が違う |
| Heatmap | `nl2-maps-heatmap` | canonicalなchart名を地理visualizationへ特化したvariant |
| Flip Clock | `nl2-countdown-banner-flip` | effect atomをcountdown bandへ埋め込んだもの |
| Link-in-Bio | `nl2-biolink-card` | `n-link-in-bio-card` のtile variant |
| Logo / Marquee | `n-logo-marquee`, `nl2-logo-cloud-marquee`, `nl2-logo-cloud-cards` | marquee動態とstatic logo cloudは別だが、social proof帯としては近い |

機械一致には、正解の粒度が違うものもあった。例えば `nl2-auth-reset-password` の `Password Reset with Strength Meter` は `Meter` / `Strength Meter` 相当の語を含むが、正解はmeter自体ではなくpassword reset cardである。`nl2-review-score-badges` も `Badge` という語を含むが、単体badgeではなくreview score表示群である。

### 命名: compositeへ埋め込まれたcanonical atom

正解名がsceneやflowであっても、canonical componentを内部に含むため、full poolでは同じ視覚要素が繰り返し出る。

| atom | composite側の例 | 近接の性質 |
| --- | --- | --- |
| OTP / Pin Input | `nl2-auth-two-factor` | 6桁入力は画面全体の一部 |
| Password Strength Meter | `nl2-auth-reset-password` | strength meterはreset flowの一部 |
| Hotspot | `nl2-shop-the-look-hotspots` | hotspot自体よりshoppable image全体が正解 |
| Drawer / Side Sheet | `nl2-header-drawer`, `nl2-tracker-board` | header navigationまたはissue detailのside sheetとして埋め込まれる |
| Lightbox | `nl2-social-feed-grid` | social feedを開いた先のoverlayとして含まれる |
| Calendar / Date Picker | `nl2-availability-slot-picker`, `nl2-booking-flow`, `nl2-tracker-calendar` | pickerだけでなく予約・管理flowが正解 |
| Search Input / Command Palette系 | `n-search-led-hero`, `n-search-centered-app-bar`, `nl2-header-search`, `nl2-help-center-home`, `nl2-app-shell-workspace` | search自体、hero、app bar、help center、workspace shellで粒度が違う |
| Form controls全般 | `nl2-form-wizard`, `nl2-onboarding-workspace-setup`, `nl2-invite-teammates`, `nl2-settings-api-keys` | control名ではなくflowやsettings pageが正解 |

この型は削除対象というより、canonical namingと構造理解のあいだの橋渡しである。同じUI要素を「名前を覚える問題」と「画面構造を読む問題」で別途使うなら合理だが、同じmodeの正解語彙として混ぜると粒度が揺れる。

### 命名: abstract patternを共有するvariant family

正解labelがgeneric名を含まなくても、構造パターンは繰り返されている。特に大きいfamilyは次の通りである。

| family | 主な問題ID | 近接の性質 |
| --- | --- | --- |
| Hero / first view | `n-hero-section`, `n-hero-overlay`, `n-search-led-hero`, `n-editorial-product-hero`, `nl2-dot-matrix-board`, `nl2-hero-mockup`, `nl2-store-hero-editorial`, `nl2-hero-reviews` | 大見出し・CTA・主視覚の配置は共通。overlay、search-led、editorial、mockup、review anchorsのvariant |
| Split / media-copy | `n-split-screen`, `n-sticky-feature-media`, `n-split-faq`, `nl2-image-text-row`, `nl2-sticky-content-gallery-split`, `nl2-contact-split`, `nl2-closing-cta-split`, `nl2-gallery-split`, `nl2-stats-split`, `nl2-features-alternating` | 2カラム、sticky片側、交互反転、gallery pairを繰り返す。概念は近いが正解語彙はscene名になりやすい |
| Footer | `n-footer-sitemap`, `n-centered-footer`, `n-fat-footer`, `nl2-footer-newsletter` | multi-column、centered minimal、fat、newsletter-ledの境界 |
| App bar / navbar / shell | `n-top-app-bar`, `n-search-centered-app-bar`, `n-floating-navbar`, `nl2-app-navbar-default`, `nl2-header-search`, `nl2-app-shell-workspace` | bar自体、shell全体、search-centered variantが混在 |
| Timeline / process / activity | `n-stepper`, `n-grouped-activity-feed`, `n-activity-stream`, `nl2-process-vertical`, `nl2-process-horizontal`, `nl2-form-wizard`, `nl2-booking-flow`, `nl2-changelog-date-rail`, `nl2-work-experience` | 時間・手順・履歴のlinear sequenceという抽象パターンを共有 |
| Article / docs / TOC | `nl2-rich-text-article`, `nl2-blog-post-header`, `nl2-blog-post-related`, `nl2-rich-text-with-toc`, `nl2-docs-layout` | long-form reading、sidebar nav、TOC、related postsの組み合わせ違い |
| Commerce flow | `n-product-gallery`, `n-checkout-summary-layout`, `nl2-featured-product-spotlight`, `nl2-shopping-cart-editorial`, `nl2-shopping-cart-table`, `nl2-checkout-subscription`, `nl2-shop-listing`, `nl2-wishlist-table`, `nl2-wishlist-grid`, `nl2-product-category-editorial` | product discovery・cart・checkout・wishlistのflow内では別画面だが、同じcommerce語彙とcard/table構造を反復する |
| Pricing / plan | `n-pricing-table`, `n-enterprise-pricing-card`, `nl2-paywall-pricing`, `nl2-pricing-tabbed`, `nl2-plan-switch`, `nl2-calendar-widget-pricing` | pricing card/table/plan switchingが近い。比較表とも接続する |
| Dashboard / analytics | `nl2-admin-worklist`, `nl2-project-overview`, `nl2-dashboard-support`, `nl2-dashboard-widget-system`, `nl2-metrics-traffic`, `nl2-chart-comparison`, `nl2-stats-grid`, `nl2-stats-split` | KPI、chart、table、statusを組み合わせたcomposite family |
| Auth / account / settings | `nl2-onboarding-workspace-setup`, `nl2-accept-invite`, `nl2-age-gate-dialog`, `nl2-auth-reset-password`, `nl2-auth-two-factor`, `nl2-session-expired`, `nl2-user-profile`, `nl2-payment-methods`, `nl2-settings-api-keys`, `nl2-address-book` | 同じaccount domainのflow群。画面目的は別だが、card centered formとsettings listを反復する |
| Error / page state | `nl2-error-page-500-oversized`, `nl2-not-found-bold`, `nl2-error-page-404-masked`, `nl2-not-found-links`, `nl2-maintenance-page`, `nl2-page-state-application`, `nl2-page-state-centered`, `nl2-status-page` | error code、page state、service statusの境界。Empty Stateとも近い |
| Social proof | `n-testimonial-card`, `nl2-testimonials-masonry`, `nl2-testimonials-tweets`, `nl2-social-proof-trust-bar`, `nl2-review-score-badges`, `nl2-logo-cloud-cards`, `nl2-credentials-strip`, `nl2-trust-strip`, `nl2-guarantee-band` | testimony、logo、certification、incentive stripは意味的に近いmarketing proof family |

このfamily分けは、個別問題が無意味という意味ではない。同じabstract patternを別ドメインで見せる反復練習としては成立する。ただし正解が `Editorial Shopping Cart` のようなscene名だと、canonicalなUI用語を覚えるmodeと目的がずれる。

### Before/After: 既存 `d-*` とPR #7 `ba-*` の近接

人手判定で、同じ修正leverを直接扱う対応は24/40件あった。

| 修正family | 既存 `d-*` | PR #7 `ba-*` | 近接度 |
| --- | --- | --- | --- |
| button hierarchy / CTA | `d-primary-cta-hierarchy` | `ba-button-hierarchy`, `ba-single-primary-cta`, `ba-ghost-tertiary` | 強い。ほぼ同じleverの分解 |
| destructive action | `d-destructive-separation` | `ba-destructive-weight` | 強い。`d-confirm-destructive`はcopy/確認なので別lever |
| typographic hierarchy | `d-font-weight-hierarchy` | `ba-label-value-contrast`, `ba-three-level-hierarchy`, `ba-kpi-emphasis` | 強い。label/value、3段階、KPI強調は同じ階層化の適用例 |
| metadata / badge | `d-pill-reduction` | `ba-muted-metadata` | 中〜強い。`ba-tinted-badge`は逆方向のbadge設計なので関連だが同一ではない |
| proximity / padding / spacing | `d-proximity`, `d-container-padding` | `ba-proximity-grouping`, `ba-generous-padding` | 強い。`ba-spacing-scale`, `ba-whitespace-isolation`, `ba-heading-spacing`は同じspacing family |
| border / elevation / radius | `d-de-nesting`, `d-card-shadow-vs-border`, `d-border-radius-nesting` | `ba-border-reduction`, `ba-subtle-background-shift`, `ba-divider-soften`, `ba-card-elevation`, `ba-nested-radius` | familyとして強い。個別leverは分割されている |
| readable typography | `d-line-height-measure`, `d-letter-spacing-heading`, `d-left-align-body` | `ba-max-line-length`, `ba-line-height-adjust`, `ba-tracking-adjust`, `ba-left-align-body` | 強い。行長・行間・tracking・左揃えが対応 |
| table numerals / alignment | `d-tabular-nums`, `d-column-alignment` | `ba-tabular-nums`, `ba-right-align-numbers` | 強い。ほぼ同名の修正 |
| form labels | `d-label-placement` | `ba-label-above-field` | 強い。残りのform width、single column、optional markerは独立lever |
| contrast / scrim / image crop | `d-scrim-contrast`, `d-contrast-ratio`, `d-aspect-ratio` | `ba-contrast-wcag`, `ba-scrim-over-image`, `ba-image-aspect-crop` | 強い。`ba-image-bleed-card`は関連するが別lever |
| icon/text alignment | `d-icon-text-gap`, `d-baseline-alignment` | `ba-icon-text-balance`, `ba-baseline-alignment` | 強い |
| focus ring | `d-focus-affordance` | `ba-focus-ring` | 強い。ほぼ同じ修正 |

直接対応と判定した `ba-*` は次の24件である。

`ba-button-hierarchy`, `ba-single-primary-cta`, `ba-ghost-tertiary`, `ba-destructive-weight`, `ba-label-value-contrast`, `ba-three-level-hierarchy`, `ba-kpi-emphasis`, `ba-muted-metadata`, `ba-proximity-grouping`, `ba-generous-padding`, `ba-max-line-length`, `ba-line-height-adjust`, `ba-tracking-adjust`, `ba-left-align-body`, `ba-tabular-nums`, `ba-right-align-numbers`, `ba-label-above-field`, `ba-contrast-wcag`, `ba-scrim-over-image`, `ba-image-aspect-crop`, `ba-icon-text-balance`, `ba-baseline-alignment`, `ba-nested-radius`, `ba-focus-ring`

広いfamilyまで含めると、PR #7 `ba-*` 40件中39件が既存 `d-*` のどれかと同じ修正領域に入る。残り1件の `ba-semantic-vs-weight` には直接対応する `d-*` はないが、semantic colorとvisual weightの使い分けであり、強調階層やdestructive actionの設計には接続する。したがってBefore/After 40件は、既存48件に対する新規トピック追加というより、同じ矯正技法を細分化して反復するdrill列と見るのが自然である。

## 解釈

概念近接の扱いは型ごとに分ける必要がある。

- **同義・表記揺れ** は統合または正解labelの正規化に向く。例: Skeleton Loader/Screen、KPI Stat Card/KPI Card、Radio Cards/Choice Cards。
- **親子・境界** は削除より対比設計に向く。例: Modal/Confirm/Alert Dialog、Date Picker/Date Range Picker、Slider/Range Slider/Multi-Thumb Slider。誤答選択肢で区別を聞くなら学習価値がある。
- **generic + scene-variant** は反復練習として許容できるが、canonical namingの正解語彙としては混ぜない方が一貫する。例: Empty State、Timeline、Accordion、Card Grid、Link-in-Bio。
- **compositeへのatom埋め込み** は重複ではなく、むしろ構造理解modeの題材として自然である。scene名を無理にcanonicalな名前として扱う必要はない。
- **Before/Afterの同lever反復** は、修正指示の語彙化を鍛えるdrillとしては意味がある。ただし `all` 出題では同じ修正を短い間隔で繰り返すので、出題間隔・collection分け・难度付けがないと冗長に見える。

却下した扱い:

- **近いものをすべて削除する** — dialogやsliderのような境界問題は、むしろ区別を学ぶ対比材料になるため。
- **完全一致がないので問題なしとする** — labelの完全一致がなくても、same leverやgeneric + scene-variantの反復は実在するため。
- **canonical filter ONだから解決済みとする** — Brok scene-variantは確かに隠れるが、strict canonical内の境界問題、borderline語の扱い、full poolの意味づけは残るため。
- **Brok問題を個別にcanonical問題へ統合する** — 正解の単位がcomponent atomとscene-level compositeで違うので、1対1統合では粒度が揃わないため。

## 残っていること

未決定の論点は `docs/open-questions.md` の `question-concept-overlap-policy` へ振り分けた。具体的には、反復を許容する範囲、同義clusterの統合基準、scene-variantを別mode/filterへ分離するか、Before/After drillをcollectionや出題間隔で調整するかを決める必要がある。

actionableな実装作業は方針決定後に `TODO.md` へ戻す。今回の棚卸し自体は完了したため、元のTODO entryは削除した。
