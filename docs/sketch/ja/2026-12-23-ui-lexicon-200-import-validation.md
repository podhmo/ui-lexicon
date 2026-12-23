# ui-lexicon 200問データセット組み込み検証

## 目的

添付された `ui_lexicon_200.zip` の200問を `ui-lexicon` アプリへ組み込み、それぞれが4択クイズとして成立するかを確認する。ここでの「問題として機能する」は、少なくとも次を満たす状態と定義した。

- 問題IDが一意で、4択と正解IDが矛盾なく存在する
- 誤答3件に差異説明 `diffNote` があり、回答後の解説と日英フレーズを表示できる
- 命名問題はプレビューが描画され、Before/After問題はBeforeとAfterが視覚的に区別できる
- アプリ本体の問題一覧へ実際に接続され、TypeScriptとproduction buildを通る

非目標は、人間の被験者を使った正答率・確信度の測定、および近いテーマを今回だけで完全に統合すること。

## 結論

200件の台帳・問題データにID欠落や余剰はなかった。ただし38件は既存問題と同じID・同じUI概念だったため、二重出題を避けて既存実装側を残した。残り162件（命名122件、Before/After 40件）を新規追加し、アプリの総問題数は112件から274件になった。

検証時点では、274件すべてについて自動構造検証とReact描画検証がpassし、新規追加162件はカテゴリ別contact sheetでも目視確認した。描画欠落、Before/After完全一致、正解選択肢の欠落、誤答 `diffNote` 欠落は0件だった。したがって、添付された各問題案は「新規追加」または「既存実装への重複マッピング」のいずれかで、アプリ上の問題として機能する状態になった。

不確かさは残る。今回の目視確認はUIが題材を表しているかのスモーク確認であり、人間が被験者として解答した正式なブラインドテストではない。

## 方法

### 入力

- ZIP: `ui_lexicon_200.zip`
- SHA-256: `2a4c9a806e49578b50e2ca06ab88d5d25963a94cbadbf906d805bb2366aef16b`
- Node.js: `v24.20.0`
- npm: `11.19.0`

### 実行コマンド

```sh
npm ci
npm run lint
npm run build
npm run --silent validate:questions
npm run render:contact-sheets /tmp/ui-lexicon-contact-sheets
```

### 自動検証の条件

`npm run --silent validate:questions` は `scripts/validate-questions.tsx` を実行し、全問題について次を確認する。

- IDの一意性
- 選択肢がちょうど4件でIDが一意であること
- `correctOptionId` が選択肢内に存在すること
- 正解選択肢に `diffNote` がなく、誤答3件すべてに `diffNote` があること
- 選択肢・解説・日英フレーズが空でないこと
- 命名プレビューがplaceholderではなく100文字以上のHTMLとして描画できること
- Before/Afterプレビューの両方が描画でき、HTMLが完全一致しないこと
- 正解の日英用語がプレビュー可視テキストに完全一致で埋め込まれていないこと

### 組み込み時の正規化

添付データはそのままでは既存の `QuizQuestion` 型と一致しなかったため、アプリ側の取り込み層で次を正規化した。

- `kind: 'before-after'` を既存アプリの `kind: 'diff'` へ変換
- 選択肢表記の揺れ（`ja/en`, `label/en`, `labelJa/labelEn`, `label/enLabel`, `termJa/termEn`, `termId`, `refId`）を `ja/en` へ統一
- `description` を `explanation` へ寄せる
- `feedbackQuestions.ts` で欠けていた `prompt` は、カテゴリ名を使った命名問題プロンプトへ補完
- `input-form`, `data`, `motion` のカテゴリ名を日本語表示へ変換
- 既存問題と同じIDの命名問題38件は追加対象から除外

## 観測

### 入力台帳の整合性

| 項目 | 件数 |
|---|---:|
| CSV台帳 | 200 |
| CSV内の一意ID | 200 |
| questions/*.ts の問題 | 200 |
| questions/*.ts の一意ID | 200 |
| CSVと問題データのID差分 | 0 |
| naming | 160 |
| before-after | 40 |

### アプリへの取り込み結果

| カテゴリ | 新規追加 | 既存実装で出題 |
|---|---:|---:|
| レイアウト構造 | 12 | 8 |
| ナビゲーション | 12 | 8 |
| 入力・フォーム | 19 | 5 |
| モーダル・メニュー | 12 | 8 |
| 通知・状態表示 | 15 | 5 |
| データ表示・チャート | 16 | 4 |
| モーション・演出 | 16 | 0 |
| オンボーディング・AI UI | 20 | 0 |
| 視覚調整（Before/After） | 40 | 0 |
| **合計** | **162** | **38** |

### 現在のアプリ問題数

| 種別 | 既存 | 追加 | 現在 |
|---|---:|---:|---:|
| 命名 | 64 | 122 | 186 |
| Before/After | 48 | 40 | 88 |
| **合計** | **112** | **162** | **274** |

### 自動検証結果

`npm run --silent validate:questions` の結果は次の通りだった。

```json
{
  "questions": 274,
  "naming": 186,
  "diff": 88,
  "errors": 0,
  "warnings": 0
}
```

`correctOptionId` の出現回数は `a: 154 / b: 40 / c: 41 / d: 39` だった。既存問題は正解が `a` に寄っているが、出題時に `buildSessionQueue` が選択肢をシャッフルするため、実際の回答位置は毎回ランダムになる。

`npm run lint` はpassした。`npm run build` もpassしたが、問題データ増加後の `dist/assets/index-*.js` は1,052.80 kB（gzip 271.87 kB）で、Viteの500 kB警告が出る。

### 目視確認

`npm run render:contact-sheets /tmp/ui-lexicon-contact-sheets` で生成したcontact sheetをChrome headlessで撮影し、新規追加分を確認した。

- 命名問題: 8カテゴリ122件
- Before/After問題: 4シート40件
- placeholder化・描画崩壊・空プレビューは見つからなかった
- Before/After 40件はすべて差分を視認できた。余白スケール、divider、proximityなど一部は意図的に微差だが、切替比較で判別できる差だった
- モーション系は実際のアニメーション再生ではなく、状態図・対比図・初期フレームで概念を示す構成だった。問題としては成立するが、動きそのものの体感を測るものではない

### ID別結果

| ID | 種別 | カテゴリ | 取り込み | 結果 |
|---|---|---|---|---|
| `n-bento-grid` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-masonry-grid` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-holy-grail` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-split-screen` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-sticky-header` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-sidebar-shell` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-master-detail` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-single-column-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-three-column-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-card-grid` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hero-overlay` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-full-bleed` | naming | レイアウト構造 | 既存実装で出題 | PASS（全体自動検証） |
| `n-container-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-sticky-footer` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-window-splitter` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-media-object` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-asymmetric-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-z-pattern-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-f-pattern-layout` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-stacking-cards` | naming | レイアウト構造 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-breadcrumb` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-segmented-control` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-stepper` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-bottom-nav` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-waffle-menu` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-scrollspy` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-floating-navbar` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-top-tab-bar` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-rail-navigation` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hamburger-menu` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-mega-menu` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-pagination` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-page-control-dots` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-anchor-link` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-back-to-top` | naming | ナビゲーション | 既存実装で出題 | PASS（全体自動検証） |
| `n-account-menu` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-path-bar` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-fat-footer` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-toc-sidebar` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-skip-link` | naming | ナビゲーション | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-otp-input` | naming | 入力・フォーム | 既存実装で出題 | PASS（全体自動検証） |
| `n-choice-cards` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-combobox` | naming | 入力・フォーム | 既存実装で出題 | PASS（全体自動検証） |
| `n-checkbox-group` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-radio-group` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-toggle-switch` | naming | 入力・フォーム | 既存実装で出題 | PASS（全体自動検証） |
| `n-dropdown-list` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-listbox` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-cascader` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-transfer-list` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-multi-select-chips` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-tag-input` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-date-picker` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-date-range-picker` | naming | 入力・フォーム | 既存実装で出題 | PASS（全体自動検証） |
| `n-wheel-picker` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-time-field` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-clock-dial` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-slider` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-slider-multi-thumb` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-spinbutton` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-virtual-knob` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-rule-editor` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-dropzone` | naming | 入力・フォーム | 既存実装で出題 | PASS（全体自動検証） |
| `n-inline-editor` | naming | 入力・フォーム | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-bottom-sheet` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-lightbox` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-alert-dialog` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-popover` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-bubble-menu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-split-button` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-modal-dialog` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-drawer` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-command-palette` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-context-menu` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-dropdown-menu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-menu-button` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-submenu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-drill-down-menu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-meatball-menu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-kebab-menu` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-bulk-action-bar` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-floating-toolbar` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-fab` | naming | モーダル・メニュー | 既存実装で出題 | PASS（全体自動検証） |
| `n-chat-launcher` | naming | モーダル・メニュー | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-scroll-edge-fade` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-skeleton-screen` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-toast` | naming | 通知・状態表示 | 既存実装で出題 | PASS（全体自動検証） |
| `n-inline-alert` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-banner` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-presence-indicator` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-callout` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-tooltip` | naming | 通知・状態表示 | 既存実装で出題 | PASS（全体自動検証） |
| `n-popup-tip` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-badge` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-tag-chip` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-progress-bar` | naming | 通知・状態表示 | 既存実装で出題 | PASS（全体自動検証） |
| `n-spinner` | naming | 通知・状態表示 | 既存実装で出題 | PASS（全体自動検証） |
| `n-empty-state` | naming | 通知・状態表示 | 既存実装で出題 | PASS（全体自動検証） |
| `n-placeholder` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-helper-text` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-password-strength-meter` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-autosave-indicator` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-backdrop` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-status-bar` | naming | 通知・状態表示 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-comparison-slider` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-donut-chart` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-meter` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-pie-chart` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-data-table` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-treegrid` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-tree-view` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-accordion` | naming | データ表示・チャート | 既存実装で出題 | PASS（全体自動検証） |
| `n-disclosure` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-timeline` | naming | データ表示・チャート | 既存実装で出題 | PASS（全体自動検証） |
| `n-avatar-group` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-carousel` | naming | データ表示・チャート | 既存実装で出題 | PASS（全体自動検証） |
| `n-sparkline` | naming | データ表示・チャート | 既存実装で出題 | PASS（全体自動検証） |
| `n-heatmap` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-stacked-bar-chart` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-treemap` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-kpi-card` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-list-row` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-zebra-striping` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-activity-stream` | naming | データ表示・チャート | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-odometer` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-count-up` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hover-lift` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-cursor-spotlight` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-text-shimmer` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-marquee` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-flip-clock` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hover-highlight` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-typewriter` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-rotating-words` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-text-scramble` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-parallax-scrolling` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-scroll-reveal` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hide-on-scroll-header` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-spring-animation` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-easing-curve` | naming | モーション・演出 | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-coach-marks` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-suggested-prompts` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-source-citations` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-capability-notice` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-refinement-controls` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-hotspot` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-feature-spotlight` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-onboarding-checklist` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-permission-priming` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-context-setup` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-streaming-response` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-thinking-indicator` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-chat-bubble` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-autocomplete-search` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-spotlight-search` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-infinite-scroll` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-load-more-button` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-resize-handle` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-drag-handle` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `n-calendar-view` | naming | オンボーディング・AI UI | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-button-hierarchy` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-destructive-weight` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-ghost-tertiary` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-single-primary-cta` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-deemphasize-secondary` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-label-value-contrast` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-muted-metadata` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-three-level-hierarchy` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-size-vs-weight` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-kpi-emphasis` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-spacing-scale` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-proximity-grouping` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-generous-padding` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-whitespace-isolation` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-heading-spacing` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-border-reduction` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-subtle-background-shift` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-divider-soften` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-card-elevation` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-nested-radius` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-max-line-length` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-line-height-adjust` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-tracking-adjust` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-left-align-body` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-right-align-numbers` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-tabular-nums` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-table-header-mute` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-form-width-cap` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-single-column-form` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-label-above-field` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-optional-marker` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-semantic-vs-weight` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-tinted-badge` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-contrast-wcag` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-scrim-over-image` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-image-bleed-card` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-image-aspect-crop` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-icon-text-balance` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-baseline-alignment` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |
| `ba-focus-ring` | before-after | 視覚調整（Before/After） | 新規追加 | PASS（自動検証 + 目視確認） |

## 解釈

添付データの台帳と問題ファイルは一致していたが、TypeScript schemaは複数系統混在だった。したがって、生成データ本体を大量に書き換えるよりも、`src/data/generatedQuestions.ts` の正規化層で既存アプリのschemaへ寄せる方が安全だった。この層は不正な選択肢数や解説欠落を実行時エラーにするため、今後データを追加するときの入口チェックとしても使える。

命名問題の38件は、添付データ内のIDが既存問題と完全に一致していた。既存側は視覚手がかりを個別に説明するpromptを持ち、添付側はカテゴリ汎用promptが多いため、今回は既存側を残した。これは添付案の却下ではなく、同一概念の二重出題を避けるマッピングである。

Before/After 40件はID衝突がないためすべて追加した。ただし既存 `d-*` との意味的な近さは残る。単独の問題としては成立するが、`all` 出題時に反復が強く感じられる可能性がある。

## 残っていること

- [ ] **問題データ増加に伴う初期バンドルを分割する** — `TODO.md` に登録済み。dynamic importによる問題データまたはプレビューの遅延読み込みを検討する。
- [ ] **Before/After問題の概念的近接を棚卸しする** — `TODO.md` に登録済み。既存 `d-*` と追加 `ba-*` の反復を許容するか、統合・再分類するかを決める。
- 正式なブラインドテストは未実施。今回は全問の構造・描画・視認差分のスモーク確認まで。
