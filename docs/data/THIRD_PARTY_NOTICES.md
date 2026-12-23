# Third-party notices for quiz source data

`docs/data/*.json` は以下の公開データソースを正規化した候補メタデータを含みます。各ソースの著作権はそれぞれの権利者に帰属します。

## Brok UI open registry

- Source: <https://brokui.dev/r/open/registry.json>
- License: MIT License（open core）。収集対象はregistry内で `license=open` と宣言されたitemsのみです。
- Attribution: Brok UI open core — <https://brokui.dev/license>
- Note: Pro itemsは収集しません。Blade実装ではなく、layout名・説明文・preview URLなどのメタデータを題材候補として利用します。2026-12-23時点ではregistry内support linkの `JoshJML/JML-blocks` repositoryがpublicに見えないため、説明文を製品へ大量転記する前にupstream licenseの所在を再確認します。

## devl

- Source: <https://devl.dev/r/registry.json>
- License: MIT License（devl自身）。Copyright (c) 2026 Sean Brydon。
- Attribution: devl by Sean Brydon — <https://github.com/sean-brydon/devl.dev>
- Note: devl componentsが依存するcoss ui implementationはAGPL-3.0です。本リポジトリではcoss uiの実装コードを取り込まず、説明文メタデータだけを候補として利用します。

## Kibo UI

- Source: <https://www.kibo-ui.com/r/registry.json>
- License: MIT License。
- Attribution: Kibo UI — <https://github.com/shadcnblocks/kibo>

## Watermelon UI registry

- Source: <https://github.com/WatermelonCorp/watermellon-registry>
- License: MIT License。
- Attribution: Watermelon UI registry — <https://github.com/WatermelonCorp/watermellon-registry>
- Note: React/Tailwind実装の参照・改造に使える公開sourceです。本JSONではregistry上の名前・family・依存・source URLだけを収集し、実装code自体は複製していません。

## Google Screen2Words

- Source: <https://github.com/google-research-datasets/screen2words>
- License: CC BY 4.0（annotations）
- Attribution: Screen2Words dataset by Google Research — <https://github.com/google-research-datasets/screen2words>
- Note: RICO screenshots自体にはアプリ著作物が含まれ得るため、画像は再配布せずsummary textだけを言語候補として利用します。

## Google Widget Captioning

- Source: <https://github.com/google-research-datasets/widget-caption>
- License: CC BY 4.0（annotations）
- Attribution: Widget Captioning dataset by Google Research — <https://github.com/google-research-datasets/widget-caption>
- Note: `datasetId=nr` は対応画面が公開されていないため、生成データでは `datasetId=rc` のcaptionだけを使います。

## The Component Gallery

- Source: <https://component.gallery/components/>
- License: 明示なし。
- Note: 名前・別名・件数・リンクをreference metadataとして使い、説明文のbulk copyはしません。各design system exampleの権利は個別に確認が必要です。
