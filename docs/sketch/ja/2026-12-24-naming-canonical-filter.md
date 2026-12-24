# namingのcanonical語彙フィルタ

## 目的

`naming` を業界で通用するUI名称の学習へ戻し、場面variantや構造説明的な合成語を出題対象から外せるようにする。今回の範囲は、保守的なcanonical allowlistと、それを使う出題filterの実装である。

非目的:

- compound / scene-variant の全件台帳を完成させること
- 非canonicalな問題を削除・改名すること
- canonical判定の最終policyを確定させること

## 結論

第1passとして、386件のnaming問題のうち154件をcanonical扱いにし、開始画面のswitchで絞り込めるようにした。既定はONであり、ONのときは `名前当て` が154問、`ミックス` は250問になる。OFFにすると従来通り386問・482問を使う。

Brok由来200件では3件だけをcanonicalに残した。これはBrok由来の多くが、UI構造や場面を説明する合成句であり、正式なUI用語というより構造理解の題材に向く、という既存spikeの解釈と一致する。

## 方法

対象revisionはこのbranchの作業時点のmain `6a11b11`。canonical IDは `src/data/canonicalNamingQuestions.ts` にcollection別のallowlistとして保持し、`questionCollectionsForMode` とquestion loadingでfilterする。

確認コマンド:

```sh
npm run lint
npm run validate:questions
npm run build
```

## 観測

collection別のcanonical件数:

| collection | canonical / naming |
| --- | --- |
| core-naming | 30/32 |
| extra-naming | 25/32 |
| layout-first-batch | 1/20 |
| layout-expansion-part1 | 1/30 |
| layout-expansion-part2 | 0/30 |
| layout-expansion-part3 | 1/30 |
| layout-expansion-part4 | 0/30 |
| layout-expansion-part5 | 0/30 |
| layout-expansion-part6 | 0/30 |
| generated200-layout | 7/12 |
| generated200-nav | 9/12 |
| generated200-form | 13/19 |
| generated200-overlay | 10/12 |
| generated200-feedback | 13/15 |
| generated200-data | 15/16 |
| generated200-motion | 12/16 |
| generated200-ai | 17/20 |
| total | 154/386 |

filter後のpool:

| mode | canonical filter ON | OFF |
| --- | --- | --- |
| 名前当て | 154問 | 386問 |
| ミックス | 250問 | 482問 |
| 構造理解 | 8問 | 8問 |
| Before/After | 88問 | 88問 |

canonicalに入れた例:

- `Toggle Switch`
- `Command Palette`
- `Data Table`
- `Skip Link`
- `Infinite Scroll`
- `Cookie Consent Banner`

canonicalから外した例:

- `Search-Led Hero` — 構造を説明する合成句
- `Vinyl Music Player` — 題材・見た目を含む場面variant
- `Pricing Tier Matrix` — 意味は通じるが固定語というより生成された複合名に見える
- `Password Visibility Toggle` — 実務で通じるが、独立した定着UI名称かは微妙
- `Selectable Radio Cards` — radio card系の自然な複合構造名で、canonical判定は保留

## 解釈

今回のcanonical判定は保守的なallowlistであり、漏れを許容する方向に倒した。`naming` の学習目的は「確実に通用する名称を覚える」ことなので、borderlineな語を入れすぎる方が害が大きいと判断した。一方で `Suggested Prompts` や `Thinking Indicator` のような新しめのAI UI語彙は、既に複数productで見られるパターンとして残している。ここは最終curateで見直し候補である。

却下した案:

- 非canonicalな問題を削除する — 構造理解やvariant識別の題材として使えるため残す
- Brok registry titleとの一致だけで判定する — registry title自体がcanonicalとは限らず、プロジェクト内で正規化された語もあるため
- 語数だけで自動判定する — `Toggle Switch` のような短い正式語と `Vinyl Music Player` のような場面variantを分けられないため

## 残っていること

actionableな残作業は `TODO.md` のcanonicality台帳entryを更新して残す。未決定の最終policyは `docs/open-questions.md` の `naming-canonicality-curation-policy` に残る。

特に残る論点:

- borderlineとして外した語をcanonicalへ戻すか
- AI UI語彙のような新しい語をどこまでcanonicalとみなすか
- compound / scene-variant / canonicalの全件台帳をどこまで厳密に作るか
