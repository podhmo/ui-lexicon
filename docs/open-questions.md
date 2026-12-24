# Open questions

## Open questions

- [ ] **layout-question-scale-mix**: 200問化するとき、canonical family中心の命名問題に加えて、variant識別・説明文マッチング・Before/After問題をどの割合で混ぜるか。選択肢は「family中心＋variant識別を一部混ぜる」「variant名も正式な正解にする」「画面種別ではなく構造パターン名を正解にする」。証拠は [初期レイアウト問題バッチのcollection基盤での検証メモ](sketch/ja/2026-12-23-layout-question-first-batch-verification.md)、[クイズ問題の品質管理・追加仕組みの検討](sketch/ja/2026-12-23-question-quality-management-system.md)、[UIレイアウトクイズ題材ソース調査](sketch/ja/2026-12-23-ui-layout-quiz-source-survey.md)、[PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md)。
- [ ] **composition-interpretation-question-format**: 造語的な複合ラベルを `naming` から分けたうえで、第3の問題形式をどう設計するか。選択肢は「複合UIを見て構造説明文を選ぶ」「コンポーネント作成ニュアンスの説明文を選ぶ」「構造説明文からUI previewを選ぶ」。前提は `naming` を業界で通用するUI名称の学習に限定し、project-localな合成語を正式名称として覚えさせないこと。証拠は [造語的な回答語彙と第3問題形式の検討 spike](sketch/ja/2026-12-24-coined-answer-labels-spike.md)。
- [ ] **improvement-question-answer-granularity**: Before/After問題の正解を修正指示文に寄せるか、原則・調整概念名も許容するか。選択肢は「命令形の修正指示だけに統一する」「原則・調整概念も改善モード内で許容する」「原則・調整概念を別submodeに分ける」。証拠は [造語的な回答語彙と第3問題形式の検討 spike](sketch/ja/2026-12-24-coined-answer-labels-spike.md)。
