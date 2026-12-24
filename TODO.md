# TODO

## To Be Implemented

- [ ] **実機・支援技術でクイズUIの操作感を検証する** Modern Web Guidance適用後のmobile実機ブラウザ、VoiceOver/TalkBack、200%以上の文字拡大で、回答・比較・コピー・次へ進む操作が失われないことを確認する。背景と既知の未検証範囲は [Modern Web Guidance適用メモ](docs/sketch/ja/2026-12-22-modern-web-guidance-responsive-ui.md) を参照。
- [ ] **命名問題の概念的近接を棚卸しする** `ba-*` と既存 `d-*` にはボタン階層・tabular-nums・focus ringなど近い題材があり、`layout-expansion-*` にもEmpty State、Accordion、Timeline、Card Grid、Link-in-Bio Cardなどgenericな既存正解名を内包するvariantがある。反復練習として許容するか、統合・再分類・正解語彙の再設計をするか決める。背景は [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](docs/sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) と [初期レイアウト残り180件の追加検証](docs/sketch/ja/2026-12-23-layout-expansion-180-verification.md) を参照。
- [-] **naming正解語彙のcanonicality台帳を作る** strict canonical 117件とborderline 37件の第2passは `src/data/canonicalNamingQuestions.ts` に入れたが、borderlineのpromote/drop判断、compound / scene-variantの全件判定、少なくともBrok由来200件のregistry title・layer・sourceId・判定メモは未整理。最終curate基準は未確定なので、学習者の既知感ではなく外部証拠で再判定できる材料を揃える。背景は [構造理解クイズ形式の検討とspike](docs/sketch/ja/2026-12-24-composition-interpretation-format-spike.md) 、 [namingのcanonical語彙フィルタ](docs/sketch/ja/2026-12-24-naming-canonical-filter.md) 、 [naming canonical語彙のborderline再分類](docs/sketch/ja/2026-12-24-naming-canonical-borderline-review.md) を参照。
