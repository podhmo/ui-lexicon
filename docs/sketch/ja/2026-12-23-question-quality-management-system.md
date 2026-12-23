# クイズ問題の品質管理・追加仕組みの検討

## 目的

PR #7（200問データセット組み込み）とPR #9（初期レイアウト問題バッチ検証）をマージする前に、今後も問題を追加し続けられるように、次の3点を支える仕組みを決める。

1. 問題の品質を継続的に確認する
2. 問題候補・実装済み問題・品質問題を管理する
3. 新しい問題を安全に追加する

非目標:

- PR #7/#9 の内容そのものをmainへ先取りして大量追加すること
- 正解名の粒度（canonical family / variant）をこの調査で確定すること
- 人間の被験者による正答率・確信度の測定

## 結論

**候補プール・自動品質ゲート・目視レビュー・不具合管理を分ける四層構成にするのがよい。** それぞれの役割を1か所に混ぜず、次の対応関係にする。

| 層 | 置き場所 | 管理するもの |
| --- | --- | --- |
| 候補プール | `docs/data/` のmachine-readable JSON | 出題前の題材、出典、ライセンス、選別理由 |
| 自動品質ゲート | `scripts/validate-questions.tsx` とCI | ID、4択、正解、誤答説明、フレーズ、preview描画、Before/After差分 |
| 目視レビュー | `scripts/render-preview-contact-sheets.tsx` が生成するcontact sheet | 構造が正解名を表すか、誤答と区別できるか、モーションが静止画で失われていないか |
| 品質問題管理 | GitHub Issueフォーム | 実装済み問題の誤り、曖昧さ、表示崩れ、アクセシビリティ問題 |

状態は別台帳で二重管理せず、置き場所から判断する。候補JSONにだけあるものは「候補」、`src/data/` に入ったものは「実装済み」、CIとcontact sheetレビューを通ったものは「検証済み」、mainにマージされたものは「公開済み」とする。品質上の問題は問題データへコメントを足すのではなくGitHub Issueで追跡する。

この結論には不確かさが残る。現時点では個人開発かつPRレビューは主にDevin経由なので、Issueフォームが厳格すぎると運用負荷になる可能性がある。ただし、200問規模になるとPR本文やsketch reportだけでは未修正の品質問題を追えないため、最低限のIssueフォームは必要と判断した。

## 方法

参照したbranchと evidence:

- PR #7 branch `devin/1797991224-import-ui-lexicon-200`
  - `scripts/validate-questions.tsx`
  - `scripts/render-preview-contact-sheets.tsx`
  - `docs/sketch/ja/2026-12-23-ui-lexicon-200-import-validation.md`
- PR #8 branch `devin/1797991970-layout-question-batch`（PR #9 のbase）
  - `scripts/validate-quiz-data.mjs`
  - `docs/data/README.md`
  - `sourceId` による候補と問題の紐付け
- PR #9 branch `devin/1797993072-layout-question-verification`
  - `docs/sketch/ja/2026-12-23-layout-question-first-batch-verification.md`
  - canonical familyを正解名にし、variant名は問題ID・解説・`phrases` で扱う第1バッチ方針
- PR #6 branch `devin/1797989941-quiz-source-candidates`
  - `docs/data/README.md`
  - `docs/data/initial-layout-candidates.json`
  - `scripts/collect-quiz-sources.mjs`

main側の現状は、問題データが `src/data/namingQuestions*.ts` / `src/data/diffQuestions*.ts` に直接書かれ、previewも `src/components/previews/` に直接書かれる。2026-12-23時点のmainには、問題データ専用の構造検証、描画検証、候補プール、品質Issueの入口がない。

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

PR #7 の検証では274問、errors 0、warnings 0だった。ただしバンドルサイズは1,052.80 kB（gzip 271.87 kB）に増え、Viteの500 kB警告が出ている。問題追加は品質だけでなく配信サイズにも影響する。

### PR #9 / PR #8 から分かったこと

初期レイアウト20件では、構造検証だけでは足りず、実際に描画して初めて次の問題が見つかった。

1. preview helperの背景色競合で表示が消える
2. stickyという名前なのにscrollしない静的previewだった
3. marqueeという名前なのに横移動しないpreviewだった

したがって、品質ゲートは「データが存在する」だけでなく「previewが正解名の構造・動作を示す」ことを確認対象にする必要がある。ただし動作の意味判定は完全自動化しにくいので、contact sheetとブラウザ確認を併用する。

PR #8 では `sourceId` が追加され、問題と候補プールを紐付けられるようになった。この仕組みは、問題がどの出典から来たか、ライセンス確認が必要な素材かを追ううえで有効だ。

### PR #6 から分かったこと

候補プールは `docs/data/` にmachine-readable JSONとして置く設計がすでに試されている。候補は完成した出題文ではなく、出典URL、説明文、family、license、選別方法を持つ。この分離は、外部題材をそのままアプリデータへ混ぜないうえで有効だ。

一方、現状のmainにはこの置き場所がないため、PR #6/#8/#9/#7 を個別に見ると、候補管理・実装・検証がそれぞれのbranchに散らばっている。main側に先に共通の枠組みを置くことで、後続PRはデータ追加に集中できる。

## 解釈

次の選択肢を比較した。

| 選択肢 | 利点 | 却下/採用理由 |
| --- | --- | --- |
| A. 問題追加ごとにPR本文とsketch reportへ検証結果を書く | 追加の仕組みが要らない | 却下。未修正の品質問題と候補の状態を横断検索しにくい。 |
| B. すべての状態を1つの巨大なJSON台帳に持つ | 機械処理しやすい | 却下。問題本体と状態管理が二重化し、mainの `src/data/` とずれる。 |
| C. `docs/data/` の候補JSON + CI検証 + contact sheet + Issue管理 | 役割が分かれ、既存branchの成果を再利用できる | 採用。 |
| D. 外部CMSやspreadsheetを正にする | 非エンジニアが編集しやすい | 却下。現状はstaticクライアントのみで、出典・レビュー・バージョン管理をGitへ寄せた方が一貫する。 |

品質ゲートは2種類に分けるのがよい。

1. **機械判定できるエラー**: ID重複、4択欠落、正解ID不整合、preview描画失敗、Before/After完全一致など。CIで落とす。
2. **人が意味を判定するレビュー**: 正解名とpreviewの対応、誤答の紛らわしさ、語彙として自然か、モーション名と動作の一致。contact sheetとブラウザで確認し、問題があればIssue化する。

`sourceId` は任意項目として導入するのがよい。既存64問に後付けで全部入力する必要はなく、新規追加や外部候補由来の問題から使う。必須化すると既存問題の大規模書き換えが必要になり、今回の整備目的から外れる。

## 残っていること

このレポートの結論から、次の作業を `TODO.md` へ回す。

- 候補プール、品質ゲート、目視レビュー、品質Issueの運用ルールをmainへ実装する
- 問題データ検証をCIで実行する
- 実装後も残る制約（正解名とpreview対応の意味判定、モーションの最終確認）は人によるレビュー手順として `docs/data/README.md` に残す

未決定の設計論点は open question にしない。今回は運用の土台を決める範囲であり、正解名の粒度や200問の問題タイプ配分はPR #9側の既存open questionで引き続き扱う。
