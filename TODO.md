# TODO

## To Be Implemented

- [ ] **実機・支援技術でクイズUIの操作感を検証する** Modern Web Guidance適用後のmobile実機ブラウザ、VoiceOver/TalkBack、200%以上の文字拡大で、回答・比較・コピー・次へ進む操作が失われないことを確認する。背景と既知の未検証範囲は [Modern Web Guidance適用メモ](docs/sketch/ja/2026-12-22-modern-web-guidance-responsive-ui.md) を参照。
- [ ] **問題データ増加に備えて初期バンドルを分割する** 現行132問でもJS chunkが546.01 kBでViteの500 kB警告が出ており、PR #7で274問へ増やした検証では1,052.80 kB（gzip 271.87 kB）だった。問題データまたはpreviewをdynamic importなどで遅延読み込みし、mobileの初期読み込みを軽くする。背景は [PR #7の200問データセットをfrozen referenceとして引き継ぐ](docs/sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md) を参照。
