# TODO

## To Be Implemented

- [ ] **実機・支援技術でクイズUIの操作感を検証する** Modern Web Guidance適用後のmobile実機ブラウザ、VoiceOver/TalkBack、200%以上の文字拡大で、回答・比較・コピー・次へ進む操作が失われないことを確認する。背景と既知の未検証範囲は [Modern Web Guidance適用メモ](docs/sketch/ja/2026-12-22-modern-web-guidance-responsive-ui.md) を参照。
- [ ] **問題データ増加に備えて初期バンドルを分割する** PR #7由来の162件追加後は294問でJS chunkが1,035.53 kB（gzip 267.11 kB）となり、Viteの500 kB警告が出ている。問題データまたはpreviewをdynamic importなどで遅延読み込みし、mobileの初期読み込みを軽くする。背景は [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](docs/sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) を参照。
- [ ] **PR #7由来問題と既存問題の概念的近接を棚卸しする** `ba-*` と既存 `d-*` にはボタン階層・tabular-nums・focus ringなど近い題材があり、命名問題にも `n-marquee` / `n-logo-marquee` などの近接があり得る。反復練習として許容するか、統合・再分類するかを決める。背景は [PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](docs/sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) を参照。
