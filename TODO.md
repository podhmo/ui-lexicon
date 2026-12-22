# TODO

## To Be Implemented

- [x] **AI Studio/Antigravity由来のscaffold残滓を削除する** `.env.example`、`metadata.json`、`package.json`、`vite.config.ts` に残っているserver-side Gemini / Cloud Run / AI Studio前提の依存・設定・コメントを整理し、staticなVite appとして成立させる。1PRで実施する。
- [ ] **GitHub Pagesで公開できる構成にする** static build outputをGitHub PagesにdeployするworkflowとViteのbase path設定を追加し、公開URLでクイズが動く状態にする。1PRで実施する。
- [ ] **新しいクイズ問題の候補を集める場所を決める** UI改善前後や命名の違いが分かる題材を継続的に集められる置き場所（docs、issue template、data sourceなど）を調べて決める。決まったら集約手順をドキュメント化し、必要なら最初の候補を登録する。
