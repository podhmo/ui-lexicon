# Open questions

## Open questions

- [ ] **layout-question-scale-mix**: 200問化するとき、canonical family中心の命名問題に加えて、variant識別・説明文マッチング・Before/After問題をどの割合で混ぜるか。選択肢は「family中心＋variant識別を一部混ぜる」「variant名も正式な正解にする」「画面種別ではなく構造パターン名を正解にする」。証拠は [初期レイアウト問題バッチのcollection基盤での検証メモ](sketch/ja/2026-12-23-layout-question-first-batch-verification.md)、[クイズ問題の品質管理・追加仕組みの検討](sketch/ja/2026-12-23-question-quality-management-system.md)、[UIレイアウトクイズ題材ソース調査](sketch/ja/2026-12-23-ui-layout-quiz-source-survey.md)、[PR #7の200問データセットをfrozen referenceとcollectionへ引き継ぐ](sketch/ja/2026-12-23-ui-lexicon-200-frozen-reference.md)。
- [ ] **composition-mode-display-name**: 第3形式のユーザー-facingな表示名を何にするか。選択肢は「構造理解のまま進める」「構成意図当てなど目的をより強く示す名前にする」「まとまり認識と作成ニュアンスを別modeに分ける」。spikeでは同一modeに入れたが、正式名はユーザー判断が必要。証拠は [構造理解クイズ形式の検討とspike](sketch/ja/2026-12-24-composition-interpretation-format-spike.md)。
- [ ] **composition-english-visibility**: 構造理解で英語対訳を回答後まで隠す方針を正式採用するか。選択肢は「spike通り回答後だけ出す」「短い英語要約だけ回答前に出す」「日英併記のまま長さを許容する」。390×844px相当ではscrollHeightが844pxから995pxへ増えた。証拠は [構造理解クイズ形式の検討とspike](sketch/ja/2026-12-24-composition-interpretation-format-spike.md)。
- [ ] **composition-schema-separation**: 学習目的と出題刺激をどうschema化するか。選択肢は「`kind`を増やし続ける」「`exerciseType` / `stimulusType` / `stimulusRef`へ分離する」「composition専用の独立previewだけを持たせる」。正式化前に決めないと、同じ刺激に複数の学習目的を持たせにくい。証拠は [構造理解クイズ形式の検討とspike](sketch/ja/2026-12-24-composition-interpretation-format-spike.md)。
- [ ] **naming-canonicality-curation-policy**: `naming`に残す語彙のcanonical判定を誰がどの基準で行うか。選択肢は「業界標準らしさを人が個別判定する」「registry title一致を優先するが例外を人が残す」「確立語・自然な複合構造名・場面variantの3段階で保持/移動/削除を決める」。証拠は [構造理解クイズ形式の検討とspike](sketch/ja/2026-12-24-composition-interpretation-format-spike.md) と [namingのcanonical語彙フィルタ](sketch/ja/2026-12-24-naming-canonical-filter.md)。
