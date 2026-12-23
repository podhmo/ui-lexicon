import type { GeneratedQuizQuestion } from './generatedTypes';

export const BA_PART1_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'ba-button-hierarchy',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: 'ボタン階層の明確化',
        termEn: 'Button Hierarchy',
      },
      {
        id: 'b',
        termJa: '破壊的操作の視覚抑制',
        termEn: 'Muted Destructive Action',
        diffNote: '削除などの危険な操作だけ強い赤塗りを抑える手法で、通常ボタン3段階の整理全体ではありません。',
      },
      {
        id: 'c',
        termJa: '補助操作のゴースト化',
        termEn: 'Tertiary Ghost Button',
        diffNote: '補助ボタン1種類を枠なし・背景なしにする局所調整であり、主ボタンや副ボタンとの階層設計全体とは範囲が異なります。',
      },
      {
        id: 'd',
        termJa: '主CTAの一本化',
        termEn: 'Single Primary CTA',
        diffNote: '画面内の強い塗りの主ボタンを1つに絞る原則ですが、ここでは各ボタンの役割差を塗り・アウトライン・リンク風に整理しています。',
      },
    ],
    explanation:
      'すべてのボタンが同じ強い塗りで並ぶと視線が分散し、どれを押すべきか迷います。主要操作を塗り（Primary）、副操作を枠線（Secondary）、補助操作をテキスト（Tertiary）に割り当てることで、瞬時に優先順位が判断できます。',
    phrases: [
      {
        ja: 'ボタンの優先度を整理して、主要操作は塗り・副操作は枠線・補助はテキストの3階層にしてください。',
        en: 'Establish clear button hierarchy: solid fill for primary, outline for secondary, and text-only for tertiary actions.',
      },
      {
        ja: '同じ強さのボタンが並んでいるので、一番押してほしい操作だけ目立つ階層に落としてください。',
        en: 'All buttons compete visually; tone down the secondary and tertiary ones so the primary action stands out.',
      },
    ],
  },
  {
    id: 'ba-destructive-weight',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: 'ボタン階層の明確化',
        termEn: 'Button Hierarchy',
        diffNote: '通常操作のPrimary/Secondary/Tertiary全般の整理を指し、危険操作の色圧を下げる焦点とは異なります。',
      },
      {
        id: 'b',
        termJa: '破壊的操作の視覚抑制',
        termEn: 'Muted Destructive Action',
      },
      {
        id: 'c',
        termJa: 'セマンティック色と視覚ウェイトの分離',
        termEn: 'Semantic Color vs. Visual Weight',
        diffNote: 'エラー・成功などの意味色全般を強弱から切り離す設計思想で、削除ボタンの誤クリック防止の具体調整とは粒度が異なります。',
      },
      {
        id: 'd',
        termJa: '補助操作のゴースト化',
        termEn: 'Tertiary Ghost Button',
        diffNote: '色味のない補助操作を背景・枠なしにする手法で、赤系で意味を保ったまま圧を下げる調整とは異なります。',
      },
    ],
    explanation:
      '確認モーダル以外の通常画面に真っ赤なベタ塗りの削除ボタンがあると、保存などの主操作以上に視線を奪い誤操作を招きます。赤のテキスト色や淡い枠線に抑えることで、危険性を示しつつ普段は静かに保てます。',
    phrases: [
      {
        ja: '削除ボタンが真っ赤で強すぎるので、枠線か赤テキストに抑えて保存ボタンより目立たないようにしてください。',
        en: 'Mute the destructive action using a subtle outline or red text so it does not overpower the primary save button.',
      },
      {
        ja: '通常画面の破壊的操作はトーンダウンし、確認ダイアログ内でのみ強い赤塗りを使ってください。',
        en: 'Keep destructive buttons visually quiet in regular views and reserve solid red fills for confirmation dialogs.',
      },
    ],
  },
  {
    id: 'ba-ghost-tertiary',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: 'ボタン階層の明確化',
        termEn: 'Button Hierarchy',
        diffNote: '複数ボタンの優先順位体系全体を指す言葉で、低優先ボタンの背景・枠を落とす単一手法より広い概念です。',
      },
      {
        id: 'b',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: 'カードやリスト全体の囲み線を減らすレイアウト調整で、ボタン単体をホバー時のみ面が出る補助スタイルにする処理とは異なります。',
      },
      {
        id: 'c',
        termJa: '補助操作のゴースト化',
        termEn: 'Tertiary Ghost Button',
      },
      {
        id: 'd',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
        diffNote: '補足テキストやメタ情報のコントラストを下げる調整で、操作可能なボタンのスタイル変更ではありません。',
      },
    ],
    explanation:
      'カードやツールバーの隅にある補助ボタンまで枠線やグレー背景を付けると視覚ノイズが増えます。通常時は背景・枠線を持たないゴーストボタンにすることで、画面をすっきりさせながら操作の余地を保てます。',
    phrases: [
      {
        ja: 'サブの操作ボタンは枠線を外して、テキストだけのゴーストボタンにしてください。',
        en: 'Convert the tertiary action into a ghost button with no border or background fill at rest.',
      },
      {
        ja: 'キャンセルや詳細リンクが箱っぽく見えるので、ホバー時だけ薄く背景が出るスタイルにしてください。',
        en: 'Remove the boxy outline on secondary links and show a subtle tint only on hover.',
      },
    ],
  },
  {
    id: 'ba-single-primary-cta',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: 'ボタン階層の明確化',
        termEn: 'Button Hierarchy',
        diffNote: 'Primary/Secondary/Tertiaryの見た目ルール全般で、特に「強い塗りを1つだけ残す」制約に着目した調整ではありません。',
      },
      {
        id: 'b',
        termJa: '余白による注目要素の分離',
        termEn: 'Whitespace Isolation',
        diffNote: '対象要素の周囲に広い余白を空けて目立たせる空間調整で、ボタンの色数を絞る処理とは異なります。',
      },
      {
        id: 'c',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
        diffNote: '説明文などの非インタラクティブ情報を薄くする手法で、複数CTAの競合解消ではありません。',
      },
      {
        id: 'd',
        termJa: '主CTAの一本化',
        termEn: 'Single Primary CTA',
      },
    ],
    explanation:
      '同じ画面やダイアログに複数の「濃い塗りボタン」が存在すると、ユーザーは毎回どれが主導線なのか考えさせられます。1ビュー1プライマリを徹底し、他を枠線やリンクに落とすことで意思決定が速くなります。',
    phrases: [
      {
        ja: '濃い塗りの主CTAが2つ以上並んでいるので、最も重要な1つだけに絞ってください。',
        en: 'There are multiple competing primary buttons; keep only one solid primary CTA per view.',
      },
      {
        ja: 'メインアクション以外をセカンダリに落として、この画面で押すべきボタンを1本化してください。',
        en: 'Demote the other actions to secondary styles so the user has a single unmistakable primary CTA.',
      },
    ],
  },
  {
    id: 'ba-deemphasize-secondary',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
      },
      {
        id: 'b',
        termJa: 'ラベルと値の強弱差',
        termEn: 'Label vs. Value Contrast',
        diffNote: '項目名と入力値・データ値のペアに対する対比設計で、文章や補足情報全般のトーンダウンとは少し焦点が異なります。',
      },
      {
        id: 'c',
        termJa: 'メタデータの薄色化',
        termEn: 'Muted Metadata',
        diffNote: '更新日・件数・作成者などの付帯メタ情報に特化した薄色処理で、本文中の補足情報全体より対象が限定的です。',
      },
      {
        id: 'd',
        termJa: '3段階テキスト階層',
        termEn: 'Three-Level Text Hierarchy',
        diffNote: '見出し・本文・補足の3層全体を体系立てて組む調整で、副情報を下げる一点変化とは異なります。',
      },
    ],
    explanation:
      '画面内のすべてのテキストが濃い黒と近いサイズで描かれていると、情報の重要度が分かりません。補足や補助的な文言のコントラストとサイズを下げるだけで、主役の情報が一気に読みやすくなります。',
    phrases: [
      {
        ja: '補足文まで濃くてうるさいので、副情報はサイズと色を落としてトーンダウンしてください。',
        en: 'De-emphasize the secondary text with a lighter gray and slightly smaller size so the main content leads.',
      },
      {
        ja: '主役の情報だけが先に目に入るように、それ以外の補助情報を一段下げてください。',
        en: 'Lower the visual prominence of supporting details so the primary message can be scanned first.',
      },
    ],
  },
  {
    id: 'ba-label-value-contrast',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
        diffNote: '補足文全般の優先度を下げる手法で、項目名（ラベル）とデータ値（バリュー）のペア対比に特化した表現ではありません。',
      },
      {
        id: 'b',
        termJa: 'ラベルと値の強弱差',
        termEn: 'Label vs. Value Contrast',
      },
      {
        id: 'c',
        termJa: 'KPI数値の主役化',
        termEn: 'KPI Metric Emphasis',
        diffNote: 'ダッシュボードの単一指標を超大サイズで見せる調整で、複数項目が並ぶKey-Valueリストとは構成が異なります。',
      },
      {
        id: 'd',
        termJa: 'テーブル見出しの薄色化',
        termEn: 'Muted Table Headers',
        diffNote: '表組みのヘッダー行の主張を抑える処理で、フォーム詳細やサマリーのKey-Valueペアとは対象が異なります。',
      },
    ],
    explanation:
      'ユーザーが見たいのは「ステータス」「担当者」という項目名そのものではなく、その値です。ラベルを小さめ・薄色にし、値に濃い色としっかりしたウェイトを与えると、詳細画面の走査速度が大幅に上がります。',
    phrases: [
      {
        ja: '詳細項目のラベルと値が同じ強さで見づらいので、ラベルを薄く小さく、値を濃くしてください。',
        en: 'Increase contrast between labels and values by making labels smaller and muted while keeping values dark and clear.',
      },
      {
        ja: 'ユーザーが探しているのは値なので、項目名は引き気味にデザインしてください。',
        en: 'Treat field labels as quiet guides and let the actual data values carry the visual weight.',
      },
    ],
  },
  {
    id: 'ba-muted-metadata',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
        diffNote: '補助文や説明テキスト全体を抑える広い原則で、タイムスタンプ・件数・IDなどの付帯情報特化ではありません。',
      },
      {
        id: 'b',
        termJa: 'アイコンとテキストの視覚バランス',
        termEn: 'Icon-to-Text Visual Balance',
        diffNote: 'アイコンの線幅・サイズ・色濃度を文字に揃える調整で、メタデータ自体の色を薄める処理とは異なります。',
      },
      {
        id: 'c',
        termJa: 'メタデータの薄色化',
        termEn: 'Muted Metadata',
      },
      {
        id: 'd',
        termJa: 'テーブル見出しの薄色化',
        termEn: 'Muted Table Headers',
        diffNote: 'データテーブルの列ヘッダーに限定した調整で、フィードやカード内の日時・件数表示とは異なります。',
      },
    ],
    explanation:
      '記事やタスク一覧で日時・ID・更新者まで本文と同じ濃さで並ぶと、本当に読むべきタイトルが埋もれてしまいます。メタデータは薄色かつ小さめにまとめることで、必要な時だけ確認できる軽やかなUIになります。',
    phrases: [
      {
        ja: '更新日時や作成者などのメタデータが主張しすぎているので、薄いグレーで小さめにしてください。',
        en: 'Mute metadata like timestamps, authors, and counts with a lighter neutral color and smaller font size.',
      },
      {
        ja: 'タイトルとメタ情報が競合しないように、付帯情報のコントラストを一段下げてください。',
        en: 'Soften the supporting metadata so item titles remain effortless to scan.',
      },
    ],
  },
  {
    id: 'ba-three-level-hierarchy',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: 'サイズとウェイトの単一強調',
        termEn: "Combine Don't Multiply Levers",
        diffNote: '1箇所の強調でサイズ・太さ・色を全部盛りにせず1〜2要素に絞る原則で、3層構成の確立とは別の観点です。',
      },
      {
        id: 'b',
        termJa: '副情報のトーンダウン',
        termEn: 'De-emphasize Secondary Info',
        diffNote: '補足情報だけを下げる局所操作で、見出し・本文・補足の3段階すべてを設計し直す調整とは異なります。',
      },
      {
        id: 'c',
        termJa: '見出し上＞下の余白配分',
        termEn: 'Asymmetric Heading Spacing',
        diffNote: '見出し前後の縦マージン比率の調整で、文字サイズ・太さ・色による階層差そのものではありません。',
      },
      {
        id: 'd',
        termJa: '3段階テキスト階層',
        termEn: 'Three-Level Text Hierarchy',
      },
    ],
    explanation:
      'カードや記事ブロックの文字がすべて同じサイズ・濃さだとフラットで読みにくくなります。Primary（見出し）、Secondary（本文）、Tertiary（補足）の3レベルに明確な段差を設けるのが基本です。',
    phrases: [
      {
        ja: '文字が全部同じように見えるので、見出し・本文・補足の3段階で明確な階層をつけてください。',
        en: 'Create a clear three-level text hierarchy across title, body copy, and supporting caption.',
      },
      {
        ja: '色・サイズ・太さを組み合わせて、3層の読み順が直感的に分かるように整理してください。',
        en: 'Separate primary, secondary, and tertiary text levels using distinct size, weight, and color tokens.',
      },
    ],
  },
  {
    id: 'ba-size-vs-weight',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 3,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: 'サイズとウェイトの単一強調',
        termEn: "Combine Don't Multiply Levers",
      },
      {
        id: 'b',
        termJa: '3段階テキスト階層',
        termEn: 'Three-Level Text Hierarchy',
        diffNote: 'ブロック内の3層構造を作る手法で、強調手段の過剰な重ねがけを引き算する原則とは異なります。',
      },
      {
        id: 'c',
        termJa: 'KPI数値の主役化',
        termEn: 'KPI Metric Emphasis',
        diffNote: '数値をラベルより大きく際立たせる構成で、強調レバーの掛け算を抑える汎用ルールとは焦点が異なります。',
      },
      {
        id: 'd',
        termJa: '字間（トラッキング）の調整',
        termEn: 'Tracking Adjustment',
        diffNote: '文字同士の水平間隔を詰めたり広げたりする微調整で、サイズ・ウェイト・色の重複整理ではありません。',
      },
    ],
    explanation:
      '強調したいときに「大きく＋極太＋アクセント色＋下線」のように手段を重ねると、画面が騒がしく野暮ったくなります。サイズかウェイト、あるいは色のいずれか1軸に絞るだけで、洗練された強弱が生まれます。',
    phrases: [
      {
        ja: '強調のためにサイズも太さも色も全部盛りにしているので、1〜2個の要素に絞って上品にしてください。',
        en: "Don't stack size, bold weight, color, and uppercase all at once—pick one or two levers for emphasis.",
      },
      {
        ja: '見出しがうるさく見えるので、サイズ差がある分ウェイトを少し落として引き算してください。',
        en: 'When text is already larger, reduce the font weight slightly instead of multiplying emphasis styles.',
      },
    ],
  },
  {
    id: 'ba-kpi-emphasis',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: 'ラベルと値の強弱差',
        termEn: 'Label vs. Value Contrast',
        diffNote: '汎用的な項目名と値の対比設計ですが、ここではダッシュボードの主要指標（数値＋変化率）を主役化しています。',
      },
      {
        id: 'b',
        termJa: 'KPI数値の主役化',
        termEn: 'KPI Metric Emphasis',
      },
      {
        id: 'c',
        termJa: '等幅数字（Tabular Nums）の適用',
        termEn: 'Tabular Numerals',
        diffNote: '数字ごとの文字幅を揃えて縦列を整えるフォント機能で、数値サイズを主役級に拡大する調整とは異なります。',
      },
      {
        id: 'd',
        termJa: 'サイズとウェイトの単一強調',
        termEn: "Combine Don't Multiply Levers",
        diffNote: '強調軸を重ねすぎない引き算の原則で、主要数値を大きく引き立てるカード設計とは方向が異なります。',
      },
    ],
    explanation:
      'サマリーカードで「今月の売上」というラベルと「¥4,820,000」が近いサイズだと、ダッシュボードを一瞥して状況を掴めません。数値に圧倒的なサイズ差を与え、ラベルや単位を脇役に置くことが鉄則です。',
    phrases: [
      {
        ja: 'KPIカードは数値が主役なので、数字を大きく太くしてラベルと変化率は小さく添えてください。',
        en: 'Make the KPI figure the clear focal point with a large bold font, keeping the label and delta subtle.',
      },
      {
        ja: 'ダッシュボードをパッと見て分かるように、指標の金額・件数だけサイズを2段以上上げてください。',
        en: 'Scale up the primary metric dramatically so users can read the dashboard status at a glance.',
      },
    ],
  },
  {
    id: 'ba-spacing-scale',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
        diffNote: '関連要素同士を近づけて別グループを離す意味的な余白設計で、数値の刻みを4/8px系に揃える規則化とは異なります。',
      },
      {
        id: 'b',
        termJa: '内側余白（パディング）の拡張',
        termEn: 'Generous Container Padding',
        diffNote: 'コンテナ内側の余白を全体的に広げてゆとりを出す調整で、不規則な端数ピクセルを統一スケールに直す処理ではありません。',
      },
      {
        id: 'c',
        termJa: '余白スケールの統一（4/8px系）',
        termEn: 'Constrained Spacing Scale',
      },
      {
        id: 'd',
        termJa: '見出し上＞下の余白配分',
        termEn: 'Asymmetric Heading Spacing',
        diffNote: '見出しの前後の余白を非対称にする局所ルールで、画面全体の余白トークンの統一とは範囲が異なります。',
      },
    ],
    explanation:
      '7px・13px・21pxのように感覚で付けた余白が混在すると、画面全体がちぐはぐでアマチュアっぽく見えます。4px/8pxの倍数スケールにスナップさせるだけで、一貫性と整列感が劇的に向上します。',
    phrases: [
      {
        ja: '余白の値がバラバラなので、4px/8px系のスケール（8・12・16・24pxなど）に統一してください。',
        en: 'Snap arbitrary spacing values onto a constrained 4px/8px spacing scale for visual consistency.',
      },
      {
        ja: '端数ピクセルの余白が混ざっている箇所を整理して、一定のリズムで揃えてください。',
        en: 'Replace irregular margins and paddings with consistent tokens from the spacing scale.',
      },
    ],
  },
  {
    id: 'ba-proximity-grouping',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '余白スケールの統一（4/8px系）',
        termEn: 'Constrained Spacing Scale',
        diffNote: '余白の数値単位を規則化する調整で、関連要素を近づけて別グループと離す対比構造とは観点が異なります。',
      },
      {
        id: 'b',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: '囲み線や区切り線を消す処理そのもので、余白の大小関係で意味的なまとまりを作る調整とは異なります。',
      },
      {
        id: 'c',
        termJa: '見出し上＞下の余白配分',
        termEn: 'Asymmetric Heading Spacing',
        diffNote: '近接の原則を「見出しと段落」に応用した特定パターンで、フォームやカード群全般のグルーピングより限定的です。',
      },
      {
        id: 'd',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
      },
    ],
    explanation:
      'フォームのラベルと入力欄が次の項目まで均等間隔で並ぶと、どのラベルがどの欄のものか迷います。同じグループ内は狭く、別グループ間は明確に広く取るだけで、構造が自然に理解できます。',
    phrases: [
      {
        ja: 'すべての間隔が均一で区切りが見えないので、関連要素を近づけてグループ間を広く空けてください。',
        en: 'Use proximity to group related items tighter together while adding larger gaps between distinct groups.',
      },
      {
        ja: '線を描かずに、余白の狭い・広いの差だけで情報のまとまりが分かるようにしてください。',
        en: 'Communicate grouping through tighter intra-group spacing and wider inter-group spacing instead of borders.',
      },
    ],
  },
  {
    id: 'ba-generous-padding',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '内側余白（パディング）の拡張',
        termEn: 'Generous Container Padding',
      },
      {
        id: 'b',
        termJa: '余白スケールの統一（4/8px系）',
        termEn: 'Constrained Spacing Scale',
        diffNote: '不規則なピクセル値を倍数スケールに揃える作業で、コンテナ内のゆとり自体を増やす調整とは異なります。',
      },
      {
        id: 'c',
        termJa: '余白による注目要素の分離',
        termEn: 'Whitespace Isolation',
        diffNote: '特定のCTAや見出しの周囲を空けて視線を集める演出で、コンテナ全体の呼吸感を確保する内側余白とは目的が異なります。',
      },
      {
        id: 'd',
        termJa: '薄い影と階層的Elevation',
        termEn: 'Layered Elevation Shadow',
        diffNote: '箱の浮き感や奥行きをシャドウで表現する調整で、内部の余白拡張ではありません。',
      },
    ],
    explanation:
      'カード内のテキストやボタンが枠線のすぐ近くまで迫っていると、圧迫感が出て読みにくくなります。上下左右のパディングを1段階〜2段階広げるだけで、コンテンツに高級感と可読性が生まれます。',
    phrases: [
      {
        ja: 'カードの中身が枠に近くて窮屈なので、内側のパディングをもっとゆったり広げてください。',
        en: 'Give the container more generous internal padding so the content has room to breathe.',
      },
      {
        ja: '文字とボーダーが張り付いているので、p-2 程度から p-6 相当まで余白を拡張してください。',
        en: 'Increase container padding to prevent text and buttons from feeling cramped against the edges.',
      },
    ],
  },
  {
    id: 'ba-whitespace-isolation',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '内側余白（パディング）の拡張',
        termEn: 'Generous Container Padding',
        diffNote: '枠の内側全体を均等に広げて読みやすくする調整で、特定の主役要素だけ周囲を空けて浮かび上がらせる手法とは異なります。',
      },
      {
        id: 'b',
        termJa: '余白による注目要素の分離',
        termEn: 'Whitespace Isolation',
      },
      {
        id: 'c',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: '不要な線を取り払う整理であり、主役要素の周囲に意図的に広い空白を作って際立たせる強調手法とは目的が異なります。',
      },
      {
        id: 'd',
        termJa: '主CTAの一本化',
        termEn: 'Single Primary CTA',
        diffNote: '強調ボタンの数を1つに減らす構成ルールで、空間を使って注目を集める調整そのものではありません。',
      },
    ],
    explanation:
      '強調したい要素ほど枠線や派手な色を重ねたくなりますが、実は最も強力な強調手段は「周囲に余白を空けること」です。周辺情報から少し離して独立させるだけで、静かに圧倒的な存在感が出ます。',
    phrases: [
      {
        ja: '重要なCTAが周りの要素に埋もれているので、上下に十分な余白を空けて孤立させてください。',
        en: 'Isolate the key call-to-action with generous surrounding whitespace so it naturally draws the eye.',
      },
      {
        ja: '派手な枠で囲む代わりに、余白で主役ブロックを切り離して目立たせてください。',
        en: 'Use breathing room rather than extra decoration to give the focal element clear visual prominence.',
      },
    ],
  },
  {
    id: 'ba-heading-spacing',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
        diffNote: '一般的な要素同士のグループ化原則で、見出しの「上マージン＞下マージン」という非対称比率に特化した名称ではありません。',
      },
      {
        id: 'b',
        termJa: '行間（行送り）の調整',
        termEn: 'Line-Height Adjustment',
        diffNote: '同じ段落内の行同士の間隔調整で、見出しの前（上）と後ろ（下）のマージン配分とは異なります。',
      },
      {
        id: 'c',
        termJa: '見出し上＞下の余白配分',
        termEn: 'Asymmetric Heading Spacing',
      },
      {
        id: 'd',
        termJa: '余白スケールの統一（4/8px系）',
        termEn: 'Constrained Spacing Scale',
        diffNote: '余白値の刻み方を統一するルールで、見出し前後の上下非対称バランスそのものではありません。',
      },
    ],
    explanation:
      '見出しの上下余白が同じだと、上の段落に付随しているのか下の段落の見出しなのか曖昧になります。上を広く、下を狭く配分する（例: 上24px / 下6px）ことで、セクションの切れ目が一目で読めます。',
    phrases: [
      {
        ja: '見出しの上下が同じ余白だと所属が曖昧なので、上を広く下を狭く調整してください。',
        en: 'Use asymmetric heading spacing with noticeably more margin above each heading than below it.',
      },
      {
        ja: '見出しが直後の本文にくっついて見えるように、上マージンを広げて下マージンを詰めてください。',
        en: 'Pull headings closer to the paragraph they introduce and add more space above them to separate sections.',
      },
    ],
  },
  {
    id: 'ba-border-reduction',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 1,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '薄い背景色差での面分離',
        termEn: 'Surface Tint Separation',
        diffNote: '白とごく薄いグレーの面で領域を分ける具体的な代替手法で、まずは多重枠線・罫線を取り払う引き算とは焦点が異なります。',
      },
      {
        id: 'b',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
        diffNote: '余白の距離感で要素を束ねる配置原則で、過剰なボックス枠を削る処理そのものではありません。',
      },
      {
        id: 'c',
        termJa: '区切り線の薄色化',
        termEn: 'Subtle Dividers',
        diffNote: '水平の区切り線を残したまま色を淡くする調整で、枠線自体を削減する処理とは異なります。',
      },
      {
        id: 'd',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
      },
    ],
    explanation:
      '外枠・内枠・アイテム枠と何重にもボーダーを引くと、画面が「線だらけの表」のように窮屈になります。余白や配置で区別できる箇所は思い切って枠線を削除すると、情報が一気にすっきりします。',
    phrases: [
      {
        ja: '枠線が重なってごちゃついて見えるので、余白で区切れるボーダーは減らしてください。',
        en: 'Reduce redundant nested borders and let whitespace and alignment define the structure.',
      },
      {
        ja: '箱の中にもう一つ箱の枠がある状態をやめて、もっとクリーンで開放的な見た目に整理してください。',
        en: 'Eliminate heavy box-inside-box borders to declutter the layout and improve readability.',
      },
    ],
  },
  {
    id: 'ba-subtle-background-shift',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '薄い背景色差での面分離',
        termEn: 'Surface Tint Separation',
      },
      {
        id: 'b',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: '線を減らす引き算全般を指す言葉で、淡いサーフェス色の差を使って面を区切る手法までは示していません。',
      },
      {
        id: 'c',
        termJa: '薄い影と階層的Elevation',
        termEn: 'Layered Elevation Shadow',
        diffNote: 'ドロップシャドウでZ軸の浮きを作る調整で、平面のまま色差で面を切り替える手法とは異なります。',
      },
      {
        id: 'd',
        termJa: '淡色背景のステータスバッジ',
        termEn: 'Tinted Status Badge',
        diffNote: '「進行中」「完了」など小さなラベルピルへの適用で、カードやセクション全体の面分離ではありません。',
      },
    ],
    explanation:
      '真っ黒や濃いグレーの枠線で囲む代わりに、背景を `#f8fafc` などの淡いトーンにし、カードを白（`#ffffff`）にするだけで、線を使わずに美しく領域が分離できます。',
    phrases: [
      {
        ja: '枠線の代わりに、薄いグレーの背景色と白いカードの面差で領域を分けてください。',
        en: 'Replace heavy borders with a subtle background tint shift between the canvas and cards.',
      },
      {
        ja: '線を使わずにフラットなまま境界が分かるよう、ごく淡いサーフェス色の段差をつけてください。',
        en: 'Separate adjacent sections using gentle surface color contrast rather than crisp outlines.',
      },
    ],
  },
  {
    id: 'ba-divider-soften',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: '枠線そのものを消すアプローチで、リストの区切り線を残したまま目立たない色まで薄くする調整とは異なります。',
      },
      {
        id: 'b',
        termJa: '区切り線の薄色化',
        termEn: 'Subtle Dividers',
      },
      {
        id: 'c',
        termJa: 'テーブル見出しの薄色化',
        termEn: 'Muted Table Headers',
        diffNote: '列名ヘッダーの文字色を抑える調整で、水平ディバイダー線の濃さ変更ではありません。',
      },
      {
        id: 'd',
        termJa: 'フォーカスリングの明確化',
        termEn: 'Clear Focus Ring',
        diffNote: 'キーボード操作時の選択枠をはっきり見せるアクセシビリティ調整で、静的な区切り線とは逆の目的です。',
      },
    ],
    explanation:
      'リストやメニューの区切り線が濃いと、視線が縦ではなく横に引っ張られ、文字より先に線が主張します。`#e2e8f0` や `slate-100/200` 相当のごく淡い色に落とすことで、視線の流れが滑らかになります。',
    phrases: [
      {
        ja: 'リストの区切り線が濃すぎて文字より目立つので、ごく薄いグレーまでトーンダウンしてください。',
        en: 'Soften the horizontal dividers to a very subtle gray so they guide scanning without competing with text.',
      },
      {
        ja: '線は残したまま、主張しすぎない程度の繊細な区切り線に調整してください。',
        en: 'Keep the dividers for row separation, but drop their contrast significantly for a lighter look.',
      },
    ],
  },
  {
    id: 'ba-card-elevation',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 2,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '罫線・枠線の削減',
        termEn: 'Reduce Borders',
        diffNote: '囲み線を取り除く処理に焦点を当てた表現で、柔らかい影で高さ（Elevation）を作る調整までは指しません。',
      },
      {
        id: 'b',
        termJa: '薄い背景色差での面分離',
        termEn: 'Surface Tint Separation',
        diffNote: '背景のフラットな色差だけで領域を分ける手法で、シャドウによる立体的な奥行き表現とは異なります。',
      },
      {
        id: 'c',
        termJa: '薄い影と階層的Elevation',
        termEn: 'Layered Elevation Shadow',
      },
      {
        id: 'd',
        termJa: '入れ子角丸の同心調整',
        termEn: 'Concentric Border Radius',
        diffNote: '外側と内側の角丸半径をパディングに応じて揃える幾何調整で、シャドウによる奥行き表現とは異なります。',
      },
    ],
    explanation:
      '濃くて狭いドロップシャドウは不自然で古めかしい印象を与えます。ぼかしが大きく不透明度がごく低い影を薄く重ねることで、自然に浮き上がる現代的な階層感（Elevation）が作れます。',
    phrases: [
      {
        ja: '影が濃くて硬いので、不透明度を落とした柔らかい薄い影に変えて自然な浮き感を出してください。',
        en: 'Replace the harsh dark shadow with a soft, subtle layered elevation shadow.',
      },
      {
        ja: 'モーダルやカードの重なり順が分かるように、薄いドロップシャドウで階層的Elevationをつけてください。',
        en: 'Use subtle layered shadows to convey elevation and clear depth between background and cards.',
      },
    ],
  },
  {
    id: 'ba-nested-radius',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    difficulty: 3,
    prompt: 'Before と After を比べたとき、もっとも的確に当てはまる視覚調整はどれですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '薄い影と階層的Elevation',
        termEn: 'Layered Elevation Shadow',
        diffNote: 'シャドウで高さ・奥行きを表現する手法で、外側と内側の角丸カーブの幾何学的な整合とは異なります。',
      },
      {
        id: 'b',
        termJa: '内側余白（パディング）の拡張',
        termEn: 'Generous Container Padding',
        diffNote: 'コンテナ内の余白量そのものを増やす調整で、余白量に応じて角丸半径を計算し直す処理とは異なります。',
      },
      {
        id: 'c',
        termJa: '画像ブリード（端まで配置）カード',
        termEn: 'Full-Bleed Card Media',
        diffNote: 'サムネイル画像をカードの端に余白なしで広げるレイアウト手法で、パディング越しに入れ子になった角丸の同心調整とは異なります。',
      },
      {
        id: 'd',
        termJa: '入れ子角丸の同心調整',
        termEn: 'Concentric Border Radius',
      },
    ],
    explanation:
      '外側カードと内側要素（画像やボタン）に同じ角丸半径をそのまま適用すると、四隅の余白が膨らんで歪んで見えます。`R_outer = R_inner + padding` を意識して同心円状に調整すると、細部の完成度が一段上がります。',
    phrases: [
      {
        ja: 'カードと中身の角丸が同じで角の余白が歪むので、「外側R = 内側R + パディング」の同心角丸にしてください。',
        en: 'Make the nested border radii concentric using outerRadius = innerRadius + padding.',
      },
      {
        ja: '入れ子になった角のカーブが自然に並行になるように、内側の角丸を少し小さく調整してください。',
        en: 'Reduce the inner border radius so the corners curve smoothly in parallel with the outer container.',
      },
    ],
  },
];
