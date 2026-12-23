- [x] **AI Studio/Antigravity由来のscaffold残滓を削除する** `.env.example`、`metadata.json`、`package.json`、`vite.config.ts` に残っているserver-side Gemini / Cloud Run / AI Studio前提の依存・設定・コメントを整理し、staticなVite appとして成立させる。1PRで実施する。
- [x] **GitHub Pagesで公開できる構成にする** static build outputをGitHub PagesにdeployするworkflowとViteのbase path設定を追加し、公開URLでクイズが動く状態にする。1PRで実施する。
- [x] **新しいクイズ問題の候補を集める場所を決める** UI改善前後や命名の違いが分かる題材を継続的に集められる置き場所（docs、issue template、data sourceなど）を調べて決める。決まったら集約手順をドキュメント化し、必要なら最初の候補を登録する。

- [x] **初期レイアウト候補から第1バッチの問題を作る** `docs/data/initial-layout-candidates.json` から20〜40件を選び、live preview・日本語問題文・4択・解説・日英フレーズを実装する。正解粒度と問題タイプ配分はopen questionの決着に従う。背景は [UIレイアウトクイズ題材ソース調査](docs/sketch/ja/2026-12-23-ui-layout-quiz-source-survey.md) を参照。
