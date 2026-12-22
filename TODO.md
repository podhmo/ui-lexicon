# TODO

## To Be Implemented

- [x] **AI Studio/Antigravity由来のscaffold残滓を削除する** `.env.example`、`metadata.json`、`package.json`、`vite.config.ts` に残っているserver-side Gemini / Cloud Run / AI Studio前提の依存・設定・コメントを整理し、staticなVite appとして成立させる。1PRで実施する。
- [x] **GitHub Pagesで公開できる構成にする** static build outputをGitHub PagesにdeployするworkflowとViteのbase path設定を追加し、公開URLでクイズが動く状態にする。1PRで実施する。
- [ ] **新しいクイズ問題の候補を集める場所を決める** UI改善前後や命名の違いが分かる題材を継続的に集められる置き場所（docs、issue template、data sourceなど）を調べて決める。決まったら集約手順をドキュメント化し、必要なら最初の候補を登録する。
- [ ] **実機・支援技術でクイズUIの操作感を検証する** Modern Web Guidance適用後のmobile実機ブラウザ、VoiceOver/TalkBack、200%以上の文字拡大で、回答・比較・コピー・次へ進む操作が失われないことを確認する。背景と既知の未検証範囲は [Modern Web Guidance適用メモ](docs/sketch/ja/2026-12-22-modern-web-guidance-responsive-ui.md) を参照。
