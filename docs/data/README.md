# クイズ問題の候補プールと追加手順

このディレクトリは、`src/data/namingQuestions*.ts` と `src/data/diffQuestions*.ts` に追加する前の題材を置く候補プールです。ここにあるJSONは完成した出題文ではなく、出典・説明文・ライセンス・選別理由を確認できる正規化済み素材です。

## 状態の考え方

問題の状態を別の台帳で二重管理せず、置き場所で判断します。

1. **candidate**: `docs/data/` の候補JSONにだけ存在する
2. **implemented**: `src/data/` の問題データに入った
3. **verified**: `npm run validate:questions` が通り、contact sheetかブラウザで人がpreviewを確認した
4. **published**: mainにマージされ、GitHub Pagesへデプロイされた

品質上の問題（正解が曖昧、previewが実態と違う、誤答が弱すぎる、表示崩れなど）は問題データへコメントとして残さず、GitHub Issueで追跡します。新しい題材は「Question candidate」、既存問題の不具合は「Question quality」のIssueフォームを使います。

## 候補JSONの形式

候補ファイルは `*-candidates.json` とし、少なくとも次の形にします。

```json
{
  "generatedAt": "2026-12-23T00:00:00.000Z",
  "purpose": "layout quiz candidates",
  "license": "CC BY 4.0 など、候補集約元のライセンス",
  "attribution": "候補集約元の帰属表示",
  "candidates": [
    {
      "id": "source-stable-id",
      "name": "machine-readable name",
      "title": "表示名",
      "type": "layout / section / component / flow など",
      "description": "出典にある構造・挙動の説明文",
      "url": "https://example.com/source",
      "registryItemUrl": "https://example.com/source/item",
      "family": "Canonical Family",
      "fit": "なぜクイズ題材に向くか"
    }
  ]
}
```

必須なのは `candidates` の各要素の `id`, `name`, `title`, `type`, `description`, `url` です。候補が1件でもあるファイルでは `license` を必須とし、`attribution` が空なら警告にします。検証は次で実行できます。

```sh
npm run validate:candidates
```

特定ファイルだけを確認するときはパスを渡します。

```sh
npm run validate:candidates -- docs/data/example-candidates.json
```

## 出典とライセンス

- 収集元とライセンスを確認し、再利用条件が不明な素材はコピーしない。
- スクリーンショットや元HTML/CSSの再配布はしない。previewは `src/components/previews/` に主旨を残した簡略なlive HTML/Tailwind previewとして自作する。
- 出典の英語説明文は証拠として使う。クイズ文・解説・`phrases` は日本語で新しく書き、機械的な逐語訳をそのまま使わない。
- 外部候補から作った問題には `sourceId` を付け、候補JSONの `id` と対応させる。既存問題への後付けは必須ではない。

## 追加手順

1. `docs/data/` の候補JSONから題材を選ぶ。新しい題材なら、先に候補JSONへ `id`、出典URL、説明文、ライセンスを登録する。
2. 正解にする語を決める。canonical familyとvariantのどちらを正解にするか未確定なら、そのバッチの判断をPRまたはsketch reportへ明示する。
3. 誤答3件は同じ大分類だが構造が違うものから選び、各誤答に「なぜ違うか」が分かる `diffNote` を書く。
4. previewを `src/components/previews/` に実装する。正解名の構造的特徴が見えることが必須で、装飾だけ似せたpreviewにしない。
5. `src/data/` に問題を追加する。`phrases` は実務で使える指示文にし、単なる用語の対訳だけにしない。
6. 次の品質ゲートを通す。

```sh
npm run lint
npm run validate:questions
npm run validate:candidates
npm run build
```

7. 目視レビュー用にcontact sheetを生成する。

```sh
npm run render:contact-sheets
npm run render:contact-sheets -- --ids n-example,d-example
npm run render:contact-sheets -- --kind naming --page-size 8
```

8. contact sheetかブラウザで、previewが正解名の構造・挙動を示すか、誤答と区別できるか、Before/Afterの差分が分かるかを確認する。sticky、marquee、carouselなど動作名の問題は静止構造だけでなく実際の動作もブラウザで確認する。
9. 問題が見つかったら、修正できるものは同じPRで直す。今回直さない品質問題は「Question quality」Issueへ切り、PR本文からリンクする。

## 自動検証と人のレビューの分担

`validate:questions` は少なくとも次を確認します。

- 問題IDの一意性
- 4択と選択肢IDの一意性
- `correctOptionId` が選択肢に存在する
- 正解に `diffNote` がなく、誤答に `diffNote` がある
- 解説と2件以上の日英 `phrases` がある
- naming previewがReactとして描画できる
- Before/After previewが両方描画でき、完全一致しない
- 正解語がpreview可視テキストへ写り込んでいないか（警告）
- `sourceId` が `docs/data/` の候補JSONへ解決できるか

自動検証では、previewが正解名を意味的に表しているか、誤答が十分に紛らわしいか、日本語が自然かは判定できません。そのためcontact sheetとブラウザ確認を品質ゲートに含めます。

## バッチ追加の目安

- 20〜40件単位で追加し、一度に大量追加しない。
- 1バッチでは同じ粒度の正解名を使い、family/variantが混ざる場合は選択肢側で意図的に区別する。
- 追加PRには、対象候補の範囲、正解粒度、contact sheetでの確認範囲、未対応Issueを書く。
