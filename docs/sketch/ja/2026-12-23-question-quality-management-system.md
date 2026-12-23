# クイズ問題の品質管理・追加仕組みの検討

## 目的

PR #7（200問データセット組み込み）とPR #9（初期レイアウト問題バッチ検証）をマージする前に、今後も問題を追加し続けられるように、次の3点を支える仕組みを決める。

1. 問題の品質を継続的に確認する
2. 問題の取り込み・取り外しと出典を追跡する
3. 新しい問題を安全かつ手軽に追加する

非目標:

- PR #7/#9 の内容そのものをmainへ先取りして大量追加すること
- 正解名の粒度（canonical family / variant）をこの調査で確定すること
- 人間の被験者による正答率・確信度の測定
- 候補の事前登録や厳密な状態遷移を必須化すること

## 結論

**厳密な候補管理ではなく、batch単位の軽い取り込み・取り外し・トレースにするのがよい。** 具体的には、次の4つだけを仕組み化する。

| 仕組み | 役割 |
| --- | --- |
| `QUESTION_COLLECTIONS` registry | 問題batchを1か所で有効化・無効化する |
| collection/questionの出典メタデータ | 問題がどこから来たかを後からたどれるようにする |
| `validate:questions` | 追加後に構造とpreview描画を機械検証する |
| contact sheet + `trace:questions` | 人が見る確認面と、問題→collection→出典の追跡面を出す |

状態は厳密に管理しない。`QUESTION_COLLECTIONS` に入っている問題が有効で、外したものは無効とするだけにする。候補JSONやIssueフォームを必須の事前ゲートにはしない。外部題材の調査メモや候補JSONを作ること自体は自由だが、それはアプリへ取り込むための一時資料であり、正の管理台帳にはしない。

この方針は、当初検討した「候補プール・Issueフォーム・状態管理を分ける四層構成」より軽い。フィードバックでは、厳密な管理よりも「手軽な取り込み取り外しとトレース」「事前登録ではなく検証手順」が求められたため、中央台帳を減らす方向へ修正した。

不確かさは残る。問題数が数百件を超え、複数人で同時編集するようになれば、collection registryだけでは衝突やレビュー負荷が増える可能性がある。ただし現状は個人開発かつbatch追加中心なので、厳密な管理コストより取り外しやすさを優先する。

## 方法

参照したbranchと evidence:

- PR #7 branch `devin/1797991224-import-ui-lexicon-200`
  - `scripts/validate-questions.tsx`
  - `scripts/render-preview-contact-sheets.tsx`
  - `src/data/generated/` と `src/components/previews/generated/` のbatch分割
- PR #8 branch `devin/1797991970-layout-question-batch`（PR #9 のbase）
  - `sourceId` による問題と外部題材の紐付け
  - `scripts/validate-quiz-data.mjs`
- PR #9 branch `devin/1797993072-layout-question-verification`
  - `docs/sketch/ja/2026-12-23-layout-question-first-batch-verification.md`
- PR #6 branch `devin/1797989941-quiz-source-candidates`
  - `docs/data/initial-layout-candidates.json`
  - `scripts/collect-quiz-sources.mjs`

main側の現状は、問題データが `src/data/namingQuestions*.ts` / `src/data/diffQuestions*.ts` に直接書かれ、previewも `src/components/previews/` に直接書かれる。2026-12-23時点のmainには、問題データ専用の構造検証、描画検証、batchの取り外し点、出典トレースの仕組みがない。

## 観測

### PR #7 から分かったこと

200問データセットでは、取り込み時に次の品質確認が必要だった。

- IDの一意性
- 4択と `correctOptionId` の一致
- 誤答3件への `diffNote`
- 解説と日英フレーズの存在
- 命名previewのReact描画
- Before/After previewの描画と差分
- 正解用語がpreview可視テキストへ写り込んでいないか
- 生成データのschema揺れの正規化
- 既存問題とのID・概念重複

またPR #7は、生成問題をcategoryごとのfileに分け、previewもrecordとして合成している。この構造は厳密な管理台帳ではないが、batchの取り込み・取り外しとは相性がよい。

### PR #9 / PR #8 から分かったこと

初期レイアウト20件では、構造検証だけでは足りず、実際に描画して初めて次の問題が見つかった。

1. preview helperの背景色競合で表示が消える
2. stickyという名前なのにscrollしない静的previewだった
3. marqueeという名前なのに横移動しないpreviewだった

したがって、品質ゲートは事前登録の有無ではなく、追加後に「データが存在する」「previewが正解名の構造・動作を示す」を確認する必要がある。ただし動作の意味判定は完全自動化しにくいので、contact sheetとブラウザ確認を併用する。

`sourceId` は、中央台帳へ登録しなくても問題から外部題材をたどる手がかりになる。ただし必須化すると手軽な追加を妨げるため、任意のtrace情報として扱うのがよい。

### PR #6 から分かったこと

候補プールJSONは外部題材を集める一時資料として有効だ。一方、それを正の管理対象にすると、問題本体・候補・状態の二重管理が起きる。200件規模でも、候補JSONを残し続ける必要はなく、取り込んだbatch側に出典メタデータを持たせれば十分なことが多い。

## 解釈

次の選択肢を比較した。

| 選択肢 | 利点 | 却下/採用理由 |
| --- | --- | --- |
| A. 候補JSON・状態台帳・Issueフォームを必須化する | 厳密に追跡できる | 却下。管理コストが高く、事前登録が追加の入口になる。 |
| B. 問題データへ直接追加し、PR本文だけで検証する | 最も手軽 | 却下。取り外し単位が不明確で、あとから出典を追いにくい。 |
| C. batch registry + 任意の出典メタデータ + 追加後検証 | 取り込み・取り外しが軽く、必要なtraceだけ残る | 採用。 |
| D. 外部CMSやspreadsheetを正にする | 非エンジニアが編集しやすい | 却下。staticクライアントとGitレビューから外れ、traceが分断される。 |

品質確認は2種類に分ける。

1. **機械判定できるエラー**: ID重複、4択欠落、正解ID不整合、preview描画失敗、Before/After完全一致など。CIで落とす。
2. **人が意味を判定するレビュー**: 正解名とpreviewの対応、誤答の紛らわしさ、語彙として自然か、モーション名と動作の一致。contact sheetとブラウザで確認する。

`sourceId` やcollectionの `source` は必須ではなく、外部題材から作った場合に書くtrace情報とする。管理台帳へ事前登録するのではなく、取り込んだ結果から逆引きできることが重要だ。

## 残っていること

この結論を、次の形で実装対象にする。

- `QUESTION_COLLECTIONS` によるbatch有効化・無効化
- `CUSTOM_NAMING_PREVIEWS` / `CUSTOM_DIFF_PREVIEWS` によるpreview batch合成
- `npm run trace:questions` による問題・collection・出典の逆引き
- `npm run validate:questions` とcontact sheetを中心にした検証手順
- 運用手順の durable documentation は `docs/question-development.md` に置く

未決定の設計論点は open question にしない。正解名の粒度や200問の問題タイプ配分は、PR #9側の既存open questionで引き続き扱う。
