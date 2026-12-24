# UI Lexicon

ライブ描画されたUIコンポーネントとBefore/After比較を使って、UI用語・構造理解・修正指示の言い方を鍛える4択クイズアプリです。

- 出題モード: ミックス、名前当て、構造理解、Before/After
- 名前当てを定着したUI用語だけに絞る切替付き
- 問題数: 5問、10問、全問
- 日英の語彙セットと解説付き
- API keyやbackend serverなしで動くstaticなVite + Reactアプリ

## 公開URL

GitHub Pagesでの公開を前提にしています。

<https://podhmo.github.io/ui-lexicon/>

## 開発

```sh
npm install
npm run dev
```

Viteの `base` が `/ui-lexicon/` なので、開発サーバーでは `http://localhost:3000/ui-lexicon/` を開きます。

### 確認

```sh
npm run lint
npm run validate:questions
npm run build
```

production buildは `dist/` に出力されます。`npm run preview` でも `/ui-lexicon/` 配下で確認できます。

クイズ問題batchの追加・取り外し・トレース方法は [docs/question-development.md](docs/question-development.md) を参照してください。

## GitHub Pages

`.github/workflows/deploy.yml` が `main` へのpushまたはmanual dispatchでbuildし、`dist/` をGitHub Pagesへdeployします。repository設定でPages sourceを `GitHub Actions` にしてください。

## ディレクトリ構成

```text
src/
  components/       quiz画面と結果画面
  components/previews/  問題用のlive UI preview
  data/             クイズ問題データ
  types/            quiz型定義
skills/todo-md/     repository-local TODO workflow
```

## タスク管理

`TODO.md` は `.agents/skills/todo-md/SKILL.md` のworkflowで管理します。
