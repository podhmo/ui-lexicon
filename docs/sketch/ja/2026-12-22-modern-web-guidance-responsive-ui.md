# Modern Web Guidance適用メモ: PC/mobile UI改善

## 目的

- `npx modern-web-guidance@latest install` で導入した Modern Web Guidance を参照し、UI Lexicon をPC/mobileの両方で操作しやすくする。
- 変更はUIの操作性、アクセシビリティ、レスポンシブ挙動に限定する。
- 非ゴール: 全面リデザイン、クイズ内容の変更、依存ライブラリ追加、実機・スクリーンリーダーでの完全な検証。

## 結論

Modern Web Guidance 1.0.5（`GoogleChrome/modern-web-guidance` commit `f86bda736bdb4cf7391e097b74adb0c2c8b700d0`）を `skills/modern-web-guidance/SKILL.md` だけのthinなskillとして導入し、`.agents/skills/modern-web-guidance` からは既存skillと同じsymlink構成で参照するようにした。guide本体はvendorせず、利用時に `npx` 経由でsearch/retrieveする。主に次のガイダンスを適用した。

- `responsive-design`: `min-h-dvh` でモバイルブラウザの動的ビューポートに追従するようにした。
- `form-factor-adaptation`: safe-area inset、固定フッター分の `scroll-padding`、44px以上のタッチターゲット、320px幅での横はみ出し防止を意識した。
- `typography`: 固定 `height` ではなく `min-height` を使い、本文の `overflow-wrap`、見出しの `text-wrap: balance`、本文側の `text-wrap: pretty` を設定した。
- `natural-interactions`: `:focus-visible` の明確化、PC向けキーボードショートカット表示、比較スライダーでの縦スクロールを妨げない `touch-pan-y` を採用した。
- `accessibility`: 選択状態の `aria-pressed`、グループ名、回答済み選択肢の `aria-disabled`、正誤通知の polite live region、装飾アイコンとコピーボタンの名前付けを整理した。
- `copy-button`: コピー成功/失敗を色だけに依存せず、可視メッセージと `role="status"` で通知するようにした。

不確かさは残る。Chrome DevTools Protocolによるエミュレーションでは確認したが、実機のAndroid/iOSブラウザやVoiceOver/TalkBackでは検証していない。

## 方法

- Node.js: v24.20.0
- npm: 11.19.0
- modern-web-guidance: 1.0.5
- 作業ブランチ: `devin/1797953419-modern-web-guidance-responsive-ui`
- 変更コミット:
  - `4b4b449 chore: install modern web guidance skill`
  - `55ff8fc fix: improve viewport safe-area and focus foundations`
  - `0821245 fix: make start controls responsive and accessible`
  - `a7d36b0 fix: improve compare control semantics and touch input`
  - `1f576fb fix: improve quiz feedback and keyboard usability`
  - `ab04186 fix: let result actions grow with text`
- 確認コマンド: `npm run lint`、`npm run build`
- 表示確認: Chrome DevTools Protocolで 320px / 375px / 768px / 1280px 幅をエミュレートし、start・quiz・answered画面を確認した。

インストール時、`skills.sh` のSnyk監査が「prompt injection detected in skill instructions」のcritical判定を返した。内容は unpinned な `npx -y modern-web-guidance@latest` の使用指示、`legacy-scan.mjs` を見ずにスキャン結果を0にしない指示、wildcard許可の推奨に対する heuristic な警告で、悪意あるコードの検出ではなかった。公式 `GoogleChrome/modern-web-guidance` のskill本文を確認したうえで、ユーザー指定のinstallを完了するために `--bypass-audit --telemetry=false` を付けて導入した。

## 観測

- `npm run lint` はpassした。
- `npm run build` はpassした。
- 320px / 375px / 768px / 1280px 幅のstart・quiz画面で `document.documentElement.scrollWidth <= clientWidth` を確認し、横方向 overflow はなかった。
- 375px幅では、mode/count選択と主要CTAがviewport内に収まり、回答後は下部固定CTAが表示された。
- 1280px幅では、回答後の「次の問題へ」が解説カード上部に表示され、解説末尾までscrollしなくても次へ進めるようになった。

## 解釈

- container queryは今回採用しなかった。今回変更したのはpage-levelのquiz layoutであり、viewport breakpointのほうが意図を簡潔に表現できたためである。再利用componentを独立に最適化するときは `size-aware-styling` / container queryを再検討する。
- `legacy-scan` は実行しなかった。今回は特定機能の改善であり、skillの指引する「broadでopen-endedなmodernization」の条件に合わないためである。
- quiz内の教材previewに含まれる固定サイズや `whitespace-nowrap` は、UIの良し悪しを教える題材として意図された表現なので残した。アプリ外殻の操作要素だけを対象にした。
- Invoker Commands (`command` / `commandfor`) は今回採用しなかった。copy操作はReact内の単純なclick handlerで不足なく、新しいAPIのfallbackを追加するほどの複雑さを持ち込みたくなかったためである。一方でcopy-buttonガイドのフィードバック原則は採用した。

## 残っていること

- 実機mobileブラウザとVoiceOver/TalkBackでの操作確認は未実施。`TODO.md` に検証タスクとして振り分けた。
- 画面幅の極端な拡大率（200%〜500%）での目視確認は未実施。必要なら実機検証とあわせて行う。
