# 初期レイアウト残り180件の追加検証

## 目的

Brok UI open registry由来の初期レイアウト候補200件のうち、`layout-first-batch` へ未採用だった180件を、現実のUIとして意味のある命名問題として追加できたかを記録する。アプリ全体のバンドル分割や実機検証、問題間の概念的近接の最終判断はここでは扱わない。

## 結論

180件は `layout-expansion-part1`〜`part6` の6 collectionへ採用できた。自動検証とcontact sheetの目視確認では、fallbackへの退避や明らかなHTML崩れは残っていない。

既存問題との完全一致する正解名は0件だった。一方、Empty State、Accordion、Timeline、Card Grid、Link-in-Bio Cardなどgenericな既存正解名を内包するvariantはある。「残り180件を全部追加する」要求を優先し、今回はこれらを除外せず、文脈・状態・操作対象を問題文と正解名へ入れた具体variantとして区別する方針にした。厳密に概念の重複も避けるなら、全部追加とは両立しないため、別途棚卸しが必要である。

## 方法

- 候補母集団: 旧PR #6固定revisionの `initial-layout-candidates.json` 200件
- 採用済み20件: `layout-first-batch`
- 追加対象: 上記200件から採用済み20件を除いた180件
- 追加先: `src/data/layoutExpansionQuestions.ts`、`src/components/previews/LayoutExpansionPreview.tsx`
- 実行コマンド:

```sh
npm run lint
npm run validate:questions
npm run build
npm run render:contact-sheets -- --out /tmp/ui-lexicon-contact-sheets
```

追加で、candidate coverage scriptと全問題の正解名重複scriptを実行し、生成されたcontact sheet 8〜22ページをブラウザで目視確認した。

## 観測

- coverage: candidates 200、expected 180、specs 180、missing 0、extra 0
- `validate:questions`: questions 474、naming 386、diff 88、collections 21、sourceTaggedQuestions 200、errors 0、warnings 0
- 全474問の正解名について、正規化後の完全一致は0件。新規180問と既存294問の完全一致も0件。
- `npm run lint` は成功した。
- `npm run build` は成功した。出力はJS 1,475.64 kB（gzip 347.07 kB）、CSS 120.41 kB（gzip 17.68 kB）で、Viteの500 kB chunk警告が出ている。
- contact sheetは474問・40ページとして生成できた。
- `trace:questions` では474問をtraceでき、うち180問が `nl2-*`、200問がquestion-level `sourceId` を持っていた。
- 目視確認では、初期版で見つかった表組みの1列化、空白グラフ、アクセント色が効かない問題、モーダル下部の欠け、slug条件不一致によるgeneric previewへの退避を修正した。修正後のcontact sheetではこれらは再現しなかった。
- 実アプリのE2E確認では、拡張6バッチ代表を含む10問完走、誤答・正答フィードバック、結果画面、390px幅での次へ遷移、既存命名問題とBefore/After modeの回帰が通った。console errorはなかった。
- 同じE2E確認で、`nl2-image-text-row` / `nl2-features-alternating` の完全同一preview、payment methods / API keys・header search / app navbar・docs layout / workspace shellの近似、sports breakdownの点数不整合、product category editorialの3列要件不一致が見つかった。これらはpreview実装を分岐・修正し、修正後は対象4組のnormalized rendered HTMLが一致しないこと、sportsのQ1〜Q3合計とTOTが一致すること、product categoryが3列・件数・Shop導線を持つことを確認した。

## 解釈

previewは実装を180個の独立した画面として書くのではなく、layout archetypeごとのschema-driven rendererへ寄せ、候補ごとの構造差が分かる分岐を足した。これによりshort codeで全体をカバーしつつ、表、週間カレンダー、世界時計、mega-menu、shoppable reels、checkout subscriptionなど、問題文の識別に必要な差を表示できた。

「既存のものにない問題」の解釈には不確実さが残る。正解名の完全一致はないが、generic名を含むvariantは概念的に近い。今回は「同じ問題文や同じ正解名の重複がない」ことを下限とし、variant識別問題として成立するよう具体化した。variantの反復練習を許容しない方針なら、近接概念を統合するか正解語彙を再設計する必要がある。

アプリの開始画面にはcollection選択UIはなく、拡張collectionは名前当てpoolへ登録される形になっている。今回の要求は問題を追加することであり、collection選択UIの追加ではないため、ここでは仕様変更しなかった。

初期バンドルはさらに大きくなった。今回の追加を劣化とみなして遅延読み込みを同時に入れる案もあったが、問題追加とbundle分割を混ぜるとreview対象が大きくなるため分けた。

## 残っていること

- [TODO.md](../../../../TODO.md) の初期バンドル分割、および概念的近接の棚卸しへ引き継ぐ。
- contact sheetは生成物なのでコミットしない。実ブラウザでの動作確認や実機検証は既存TODOの範囲である。
