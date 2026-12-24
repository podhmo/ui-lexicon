# naming正解語彙のcanonicality台帳 pass1

## 目的

`TODO.md` の「naming正解語彙のcanonicality台帳を作る」に対応し、386件のnaming正解について、後から外部証拠で再判定できる材料を作る。少なくともBrok由来200件について、registry title、layer、sourceId、判定メモを揃える。

非目的:

- borderline 37件のpromote/dropを最終決定すること
- canonical / contextual / compound / scene-variantの最終curate policyを決めること
- pass1分類だけで問題を削除・改名・移動すること
- 全語について外部design system文献を網羅調査すること

## 結論

386件分のpass1台帳を [naming-canonicality-ledger.csv](../../data/naming-canonicality-ledger.csv) として作った。Brok由来200件はすべて、正しい `blocks/` / `pages/` prefixへ修正したうえで、現行Brok open registry上のtitle・layer・type・description・componentsUsedと結びついた。200件はすべて `layer=pattern` で、180件が `registry:block`、20件が `registry:page` だった。

調査中に、Brok expansion側20件の `sourceId` が実際には `brok:pages/...` なのに `brok:blocks/...` と記録されていたことが分かった。このbranchで修正した。したがって、以前の「180件だけが現行registryに残る」という観測は、registryからの削除ではなくsourceIdのprefix誤りを反映していた可能性が高い。

pass1の語形分類は次の通り。これは最終curateではなく、再review用の粗い仕分けである。

| naming form pass1 | 件数 |
| --- | ---: |
| scene-variant | 173 |
| established-or-lexicalized-term | 110 |
| compound-description | 74 |
| effect-vocabulary | 18 |
| feature-or-flow-vocabulary | 11 |
| total | 386 |

重要な注意として、`established-or-lexicalized-term` は現行strict canonical ledgerを入力に使っている。つまり独立した外部証拠判定ではない。外部証拠の初期bundleでは、strict canonical 117件中45件だけがplatformまたはexact-name evidenceを持ち、17件がalias/embedded evidenceだけ、55件は今回の証拠bundle内でdirect evidenceを持たなかった。これは非canonicalという意味ではなく、次の外部証拠調査が必要なcoverage gapである。

## 方法

対象revisionはmain `07f341e` にこのbranchの修正を足した作業treeである。次を実行した。

```sh
npm run build:naming-ledger
npm run lint
npm run validate:questions
```

台帳生成scriptは `scripts/build-naming-canonicality-ledger.ts`。出力は `docs/data/naming-canonicality-ledger.csv` で、1行目を含め387行ある。再生成コマンドは `npm run build:naming-ledger` に登録した。

使用した外部証拠bundle:

| source | 用途 | version / retrieval |
| --- | --- | --- |
| fixed `ui-quiz-source-snapshot.json` (`da4f3c6`) | component.gallery taxonomy、devl/kibo registry candidates、Brok frozen metadata | snapshot generatedAt `2026-12-23T01:51:42.752Z` |
| Brok UI open registry | 現在のregistry title、layer、type、description、componentsUsed | registry version 12、issuedAt `2026-12-16T02:58:23Z`、886 items |
| shadcn/ui `r/index.json` | component名のexact/embedded match | 65 items |
| WAI-ARIA APG | pattern名が対応するものへの手動mapping | URLは台帳の各行 |

pass1の語形分類は機械判定ではなく、正解label、collection、既存canonical/borderline ledger、Brok registry metadataを使ったreview用ヒューリスティックである。`classification_confidence=low` の57件は特に再review前提である。

## 観測

### 全体分布

| axis | 分布 |
| --- | --- |
| source group | Brok layout 200、generated200 122、core/extra 64 |
| current status | strict canonical 117、borderline 37、unclassified 232 |
| evidence strength | platform-or-exact-name 71、alias-or-embedded-only 46、source-registry-only 167、none 102 |
| classification confidence | medium 329、low 57 |

source group別の語形:

| source group | established-or-lexicalized-term | compound-description | scene-variant | effect-vocabulary | feature-or-flow-vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: |
| Brok layout 200 | 0 | 32 | 168 | 0 | 0 |
| core/extra 64 | 47 | 14 | 3 | 0 | 0 |
| generated200 122 | 63 | 28 | 2 | 18 | 11 |

current status別の語形:

| current status | established-or-lexicalized-term | compound-description | scene-variant | effect-vocabulary | feature-or-flow-vocabulary |
| --- | ---: | ---: | ---: | ---: | ---: |
| strict canonical 117 | 110 | 0 | 0 | 7 | 0 |
| borderline 37 | 0 | 17 | 6 | 6 | 8 |
| unclassified 232 | 0 | 57 | 167 | 5 | 3 |

strict canonicalにeffect語が7件残っているのは、canonical性と語形が直交するためである。例えば `Marquee` や `Parallax Scrolling` はmotion vocabularyであり、それ自体がただちに非canonicalという意味ではない。

### Brok 200件のregistry metadata

修正後、Brok由来200件はすべて現行registryで見つかった。layerは200件とも `pattern` だった。type別では `registry:block` 180件、`registry:page` 20件だった。

prefixを修正した20件:

| question id | 修正後sourceId |
| --- | --- |
| `nl2-error-page-500-oversized` | `brok:pages/error-page-500-oversized` |
| `nl2-resource-page-edit` | `brok:pages/resource-page-edit` |
| `nl2-admin-worklist` | `brok:pages/admin-worklist` |
| `nl2-tracker-calendar` | `brok:pages/tracker-calendar` |
| `nl2-project-overview` | `brok:pages/project-overview` |
| `nl2-atomist` | `brok:pages/atomist` |
| `nl2-landing-mobile-saas` | `brok:pages/landing-mobile-saas` |
| `nl2-maintenance-page` | `brok:pages/maintenance-page` |
| `nl2-resume` | `brok:pages/resume` |
| `nl2-status-page` | `brok:pages/status-page` |
| `nl2-app-shell-workspace` | `brok:pages/app-shell-workspace` |
| `nl2-dashboard-support` | `brok:pages/dashboard-support` |
| `nl2-blog-post-related` | `brok:pages/blog-post-related` |
| `nl2-about-page-story` | `brok:pages/about-page-story` |
| `nl2-integrations-page-mega-menu` | `brok:pages/integrations-page-mega-menu` |
| `nl2-error-page-404-masked` | `brok:pages/error-page-404-masked` |
| `nl2-admin-record` | `brok:pages/admin-record` |
| `nl2-shop-listing` | `brok:pages/shop-listing` |
| `nl2-tracker-board` | `brok:pages/tracker-board` |
| `nl2-project-kickoff` | `brok:pages/project-kickoff` |

180件の拡張batchにはlocalなlayout archetypeも記録した。多い順では `hero` 23、`grid` 22、`dashboard` 19、`form` 15、`split` 15、`shell` 10だった。第1batch 20件にはこのlocal archetype fieldがないため空欄である。

### borderline 37件の証拠状況

borderline 37件のうち、platform-or-exact-name evidenceがあったのは7件、alias/embeddedだけは2件、Brok source metadataだけは3件、今回のbundleでdirect evidenceがなかったのは25件だった。

特に `feature-or-flow-vocabulary` に分類した11件はすべて、今回の外部証拠bundleではdirect evidenceなしだった。`effect-vocabulary` 18件も17件がdirect evidenceなしだった。これは、AI UI語彙やmotion effect語彙が今回使ったcomponent registry系sourceではカバーされにくいことを示す。したがって、これらのpromote/dropはcomponent catalog中心の証拠だけでは決められない。

### `sourceId` 修正の影響

`sourceId` 修正前は、20件が `blocks/` と `pages/` の違いでregistry lookupに失敗した。修正後は200/200件がcurrent registryへ解決でき、20件の正しいtypeは `registry:page` と分かる。例えば `nl2-status-page` は `brok:pages/status-page`、registry titleは `Status Page`、typeは `registry:page`、layerは `pattern` である。

## 解釈

台帳から見える主な構造は、Brok layout 200件がcanonical termの集合ではなく、ほぼscene-variantまたはcompound descriptionの集合だということである。pass1では168件がscene-variant、32件がcompound-descriptionだった。この32件も低confidenceの境界例なので、canonical化できるという意味ではない。

一方、core/extraとgenerated200には、component/control名として外部taxonomyやregistryへ結びつく語が多い。ただし、strict canonicalだからといって外部証拠が自動的に揃っているわけではない。今回のbundleではstrict 117件中55件がdirect evidenceなしだった。`Bento Grid`、`Master-Detail View`、`Floating Action Button`、`Sparkline`、motion/effect語、AI UI adjacent語などは、別途design system、platform documentation、 established UX writingを当てる必要がある。

Brok registry metadataはcanonical性の証拠ではない。`layer=pattern`、`componentsUsed`、`useWhen` は、むしろ複合UIの構造理解問題へ移すときの材料として有用である。`source-registry-only` の行は「Brokに存在するpattern」であることは示せても、「業界で通用する名前」であることは示せない。

却下した案:

- registry titleをcanonical rootとしてそのまま採用する — `Hero Search` や `Status Page` はregistry内の管理名であって、業界標準名とは限らないため
- pass1分類で問題をすぐ削除・移動する — 低confidence57件を含み、最終curate policyも未決定なため
- 外部証拠がない語を非canonicalと断定する — 今回のbundleはcomponent registry寄りで、layout、motion、AI UI語彙のcoverageに偏りがあるため

## 残っていること

未決定の設計判断は既存の `docs/open-questions.md` に残す。

- `naming-canonicality-curation-policy`: どの外部証拠階層を採用するか
- `question-concept-overlap-policy`: canonical naming、contextual naming、scene-variant構造識別、Before/After drillをどう分けるか

actionableな残作業は `TODO.md` のcanonicality entryを更新して残す。主な残りは次の通り。

- strict canonical 117件のdirect evidence gap 55件を、design system / platform documentation / established UX writingで個別に補う
- borderline 37件のpromote/dropを、policy決定後に台帳のevidence列へ反映する
- `classification_confidence=low` の57件を人手reviewする
- effect / feature / AI UI語彙はcomponent catalog以外の証拠源を別途決める

`npm run validate:questions` はerrors 0、warnings 0だった。`npm run lint` も成功した。
