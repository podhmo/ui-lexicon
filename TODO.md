# TODO

## To Be Implemented

- [ ] **実機・支援技術でクイズUIの操作感を検証する** Modern Web Guidance適用後のmobile実機ブラウザ、VoiceOver/TalkBack、200%以上の文字拡大で、回答・比較・コピー・次へ進む操作が失われないことを確認する。背景と既知の未検証範囲は [Modern Web Guidance適用メモ](docs/sketch/ja/2026-12-22-modern-web-guidance-responsive-ui.md) を参照。
- [ ] **命名問題の概念的近接を棚卸しする** `ba-*` と既存 `d-*` にはボタン階層・tabular-nums・focus ringなど近い題材があり、`layout-expansion-*` にもEmpty State、Accordion、Timeline、Card Grid、Link-in-Bio Cardなどgenericな既存正解名を内包するvariantがある。反復練習として許容するか、統合・再分類・正解語彙の再設計をするか決める。背景は [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](docs/sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) と [初期レイアウト残り180件の追加検証](docs/sketch/ja/2026-12-23-layout-expansion-180-verification.md) を参照。
- [ ] **naming正解の語彙定着度をcurateする** `npm run analyze:answer-lexicon` の出力をreview queueとして、`established` / `project-local` / `unknown` を人が判定する。`project-local` な複合ラベルは `naming` から外すか、構造理解形式へ移す対象として抽出する。背景は [造語的な回答語彙と第3問題形式の検討 spike](docs/sketch/ja/2026-12-24-coined-answer-labels-spike.md) を参照。
