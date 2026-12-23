import type { GeneratedQuizQuestion } from './generatedTypes';

export const BA_PART2_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'ba-max-line-length',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '本文行長の制限（45〜75文字）',
    termEn: 'Constrained Line Length',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '1行が長すぎると視線の折り返しで次の行を見失いやすく、疲労感が増す。欧文45〜75文字・和文25〜40文字程度（`max-w-prose` 等）に制限することでリズムよく読める。',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '本文行長の制限（45〜75文字）',
        termEn: 'Constrained Line Length',
      },
      {
        id: 'b',
        termJa: 'フォーム横幅の適正化',
        termEn: 'Constrain Form Width',
        diffNote: '入力欄とラベルの視線移動を抑える調整。記事や説明文の折り返し可読性とは対象が異なる。',
      },
      {
        id: 'c',
        termJa: '文字サイズ別の行間調整',
        termEn: 'Optimal Line Height',
        diffNote: '上下の行どうしの間隔を変える調整。横幅の広がりそのものは解消しない。',
      },
      {
        id: 'd',
        termJa: '長文の左揃え化',
        termEn: 'Left-Align Body Copy',
        diffNote: '行頭を揃えて読み始めを安定させる調整。1行あたりの文字数はそのまま。',
      },
    ],
    phrases: [
      {
        ja: '本文の横幅を 65ch 程度に制限して、1行が長くなりすぎないようにしてください。',
        en: 'Cap the body text measure around 65ch so lines stay comfortable to scan.',
      },
      {
        ja: 'ワイド画面でも記事カラムを全幅に広げず、max-w-prose で読みやすい幅に収めてください。',
        en: 'Avoid full-width paragraphs on wide screens; constrain the reading column with max-w-prose.',
      },
    ],
  },
  {
    id: 'ba-line-height-adjust',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '文字サイズ別の行間調整',
    termEn: 'Optimal Line Height',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '小さな本文はゆとりのある行間（1.6〜1.75）で読みやすくなり、大きな見出しはタイトな行間（1.15〜1.25）でひとつの塊としてまとまる。全要素に同じ行間を当てないのがコツ。',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '本文行長の制限（45〜75文字）',
        termEn: 'Constrained Line Length',
        diffNote: '1行の文字数を横幅で抑える調整。見出しと本文の上下の詰まりや間延びは直らない。',
      },
      {
        id: 'b',
        termJa: '文字サイズ別の行間調整',
        termEn: 'Optimal Line Height',
      },
      {
        id: 'c',
        termJa: '見出し周辺の余白バランス',
        termEn: 'Heading Spacing Balance',
        diffNote: '見出しの前後ブロックとの距離を調整する手法。複数行に折り返した際の行送りは別概念。',
      },
      {
        id: 'd',
        termJa: '字間（トラッキング）の微調整',
        termEn: 'Letter Spacing Adjustment',
        diffNote: '横方向の文字どうしの隙間を変える調整。縦方向の行どうしの間隔とは軸が異なる。',
      },
    ],
    phrases: [
      {
        ja: '大きな見出しは行間を 1.15〜1.2 に詰め、本文は 1.65 程度まで広げてください。',
        en: 'Tighten line-height to 1.15–1.2 on large headings and loosen body text to around 1.65.',
      },
      {
        ja: 'フォントサイズに応じて line-height を変えて、見出しのスカスカ感と本文の窮屈さを解消してください。',
        en: 'Scale line-height inversely with font size so headings feel cohesive and paragraphs breathe.',
      },
    ],
  },
  {
    id: 'ba-tracking-adjust',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '字間（トラッキング）の微調整',
    termEn: 'Letter Spacing Adjustment',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '大きな見出しは負の字間（`tracking-tight`）で締まりを出し、小さな全大文字ラベルは正の字間（`tracking-wider`）で判別性を高める。文字サイズと大文字小文字で最適な字間は逆になる。',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '文字サイズ別の行間調整',
        termEn: 'Optimal Line Height',
        diffNote: '縦方向の行送り幅を変える調整。横方向の文字の詰まりや開き具合は変わらない。',
      },
      {
        id: 'b',
        termJa: '表ヘッダーの控えめ化',
        termEn: 'De-emphasize Table Headers',
        diffNote: 'テーブル列名の色や重みを下げてデータ行を際立たせる手法。見出し全体の字間最適化とは別。',
      },
      {
        id: 'c',
        termJa: '字間（トラッキング）の微調整',
        termEn: 'Letter Spacing Adjustment',
      },
      {
        id: 'd',
        termJa: 'サイズとウェイトの使い分け',
        termEn: 'Size vs. Weight Hierarchy',
        diffNote: '文字の大きさと太さで情報階層を作る手法。文字間の微細な光学調整ではない。',
      },
    ],
    phrases: [
      {
        ja: '大見出しは letter-spacing を少しマイナスに、全大文字の小さなラベルは広めに調整してください。',
        en: 'Apply slightly negative tracking to large display headings and wider tracking to small uppercase labels.',
      },
      {
        ja: 'ALL CAPS のセクション名が詰まって読みにくいので、tracking-widest 程度に開いてください。',
        en: 'Open up the letter spacing on the uppercase label so the glyphs separate cleanly.',
      },
    ],
  },
  {
    id: 'ba-left-align-body',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '長文の左揃え化',
    termEn: 'Left-Align Body Copy',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '複数行の説明文を中央揃えにすると行ごとに開始位置がズレて視線が迷う。左揃えにすることで垂直の基準線が生まれ、高速に読み進められるようになる。',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '本文行長の制限（45〜75文字）',
        termEn: 'Constrained Line Length',
        diffNote: '1行の文字数を抑える調整。中央揃えのままでは行頭のガタつきは残る。',
      },
      {
        id: 'b',
        termJa: '等幅数字（tabular-nums）の適用',
        termEn: 'Tabular Numerals',
        diffNote: '数字のグリフ幅を統一して縦の桁を揃える調整。文章の揃え位置とは無関係。',
      },
      {
        id: 'c',
        termJa: '表数値の右揃え化',
        termEn: 'Right-Align Numeric Columns',
        diffNote: '表内の数値列を右端基準で比較しやすくする調整。長文テキストには左揃えが基本。',
      },
      {
        id: 'd',
        termJa: '長文の左揃え化',
        termEn: 'Left-Align Body Copy',
      },
    ],
    phrases: [
      {
        ja: '3行以上の説明文は中央揃えをやめて左揃えにし、行頭を一直線にしてください。',
        en: 'Left-align paragraphs longer than two lines so the eye has a consistent starting edge.',
      },
      {
        ja: 'カード内の本文テキストが center 揃えで読みにくいので、text-left に変更してください。',
        en: 'Switch the card body copy from centered to left-aligned for faster scanning.',
      },
    ],
  },
  {
    id: 'ba-right-align-numbers',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '表数値の右揃え化',
    termEn: 'Right-Align Numeric Columns',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '金額・件数などの数値列を右揃えにすると一の位・十の位・百の位が縦に並び、桁数の違いによる大小比較が一瞬で可能になる。列ヘッダーも合わせて右揃えにする。',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '表数値の右揃え化',
        termEn: 'Right-Align Numeric Columns',
      },
      {
        id: 'b',
        termJa: '等幅数字（tabular-nums）の適用',
        termEn: 'Tabular Numerals',
        diffNote: '数字1文字ずつの幅を揃えるフォント機能。左揃えのままでは桁の比較性は大きく落ちる。',
      },
      {
        id: 'c',
        termJa: '長文の左揃え化',
        termEn: 'Left-Align Body Copy',
        diffNote: '複数行の文章の行頭を揃える調整。数値列の位取り比較には逆効果。',
      },
      {
        id: 'd',
        termJa: '表ヘッダーの控えめ化',
        termEn: 'De-emphasize Table Headers',
        diffNote: '列見出しの色やウェイトを落とす調整。数値セルの揃え方向は変わらない。',
      },
    ],
    phrases: [
      {
        ja: '金額・数量・割合の列はヘッダーも含めて右揃えにし、桁で比較しやすくしてください。',
        en: 'Right-align numeric columns along with their headers so values compare by magnitude.',
      },
      {
        ja: 'テキスト列は左揃え、数値列は右揃えに分けてテーブルの視認性を上げてください。',
        en: 'Keep text columns left-aligned and numeric columns right-aligned for cleaner scanning.',
      },
    ],
  },
  {
    id: 'ba-tabular-nums',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '等幅数字（tabular-nums）の適用',
    termEn: 'Tabular Numerals',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      'プロポーショナル数字では `1` が細く `8` が太いため、右揃えにしても縦の桁がわずかにズレる。`tabular-nums`（`font-variant-numeric: tabular-nums`）で全数字を等幅に揃える。',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '表数値の右揃え化',
        termEn: 'Right-Align Numeric Columns',
        diffNote: '列全体の基準端を右に揃える配置調整。右揃え済みでも数字自体の幅が違うと小数点や位がズレる。',
      },
      {
        id: 'b',
        termJa: '等幅数字（tabular-nums）の適用',
        termEn: 'Tabular Numerals',
      },
      {
        id: 'c',
        termJa: 'KPI数値の強調',
        termEn: 'KPI Emphasis',
        diffNote: '主要指標のサイズや太さを引き上げる階層調整。数字同士のグリフ幅揃えではない。',
      },
      {
        id: 'd',
        termJa: 'ベースライン揃え',
        termEn: 'Baseline Alignment',
        diffNote: '異なるサイズのテキスト下端を横一列に揃える調整。縦列の数字幅揃えとは軸が異なる。',
      },
    ],
    phrases: [
      {
        ja: '金額やカウントダウン数値に tabular-nums を当てて、縦の桁ブレと横揺れを防いでください。',
        en: 'Enable tabular-nums on prices and counters so digits align vertically without horizontal jitter.',
      },
      {
        ja: '右揃えにした表でも小数点やカンマの位置がズレるので、font-variant-numeric: tabular-nums を指定してください。',
        en: 'Apply font-variant-numeric: tabular-nums so decimal points and commas line up down the column.',
      },
    ],
  },
  {
    id: 'ba-table-header-mute',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '表ヘッダーの控えめ化',
    termEn: 'De-emphasize Table Headers',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '表ヘッダーに濃い背景と太黒文字を使うと、肝心のデータ行より目立ってしまう。サイズを少し下げ、文字色を中程度のグレー、背景を極薄または透明にすることでデータが主役になる。',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: 'ラベルと値の対比',
        termEn: 'Label-Value Contrast',
        diffNote: '詳細画面やカードの項目名と値の関係を整える原則。データテーブルの列見出し全体のトーン抑制より範囲が広い。',
      },
      {
        id: 'b',
        termJa: '区切り線の弱体化',
        termEn: 'Soften Dividers',
        diffNote: '罫線の色や太さを落としてノイズを減らす調整。見出しセルの塗りや文字の重みとは別要素。',
      },
      {
        id: 'c',
        termJa: '表ヘッダーの控えめ化',
        termEn: 'De-emphasize Table Headers',
      },
      {
        id: 'd',
        termJa: '表数値の右揃え化',
        termEn: 'Right-Align Numeric Columns',
        diffNote: '数値の配置を右端に寄せて比較性を高める調整。ヘッダーの視覚的重みは変わらない。',
      },
    ],
    phrases: [
      {
        ja: 'テーブルヘッダーが重すぎるので、背景を薄くして小さめのミュート文字に抑えてください。',
        en: 'Tone down the table header with a lighter background and smaller, muted text so rows stand out.',
      },
      {
        ja: '主役はデータ行なので、列名ヘッダーは控えめなグレーと中程度のウェイトに下げてください。',
        en: 'Let the data cells lead by softening column headers to a muted gray and medium weight.',
      },
    ],
  },
  {
    id: 'ba-form-width-cap',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'フォーム横幅の適正化',
    termEn: 'Constrain Form Width',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '画面幅いっぱいに引き伸ばされた入力欄は、何文字くらい入力すべきか直感的に分からず、視線の往復距離も長くなる。`max-w-md` 程度の適正幅に収めると操作しやすい。',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: 'フォームの1カラム化',
        termEn: 'Single-Column Form Flow',
        diffNote: '横に並べた複数項目を縦1列に積み直す調整。各入力欄の横幅が長すぎる問題は解消しない。',
      },
      {
        id: 'b',
        termJa: '本文行長の制限（45〜75文字）',
        termEn: 'Constrained Line Length',
        diffNote: '段落テキストの折り返し幅を整えるタイポグラフィ調整。UI部品としての入力欄設計とは対象が異なる。',
      },
      {
        id: 'c',
        termJa: 'ラベルの上配置化',
        termEn: 'Top-Aligned Form Labels',
        diffNote: '項目名を左横から入力欄の直上に移す調整。入力フィールド自体の横伸びには効かない。',
      },
      {
        id: 'd',
        termJa: 'フォーム横幅の適正化',
        termEn: 'Constrain Form Width',
      },
    ],
    phrases: [
      {
        ja: '入力欄が横に間延びしているので、フォーム全体の最大幅を 420px〜480px 程度に絞ってください。',
        en: 'Constrain the form container to around 420–480px so inputs do not stretch awkwardly wide.',
      },
      {
        ja: '氏名やメール欄を画面全幅にせず、想定入力長に見合う max-w-md の幅に収めてください。',
        en: 'Match input widths to expected content length instead of spanning the full viewport.',
      },
    ],
  },
  {
    id: 'ba-single-column-form',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'フォームの1カラム化',
    termEn: 'Single-Column Form Flow',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '2〜3カラムで横に項目を並べると視線がZ字に揺れ、入力漏れや誤順序の原因になる。1カラム縦積みに統一することで、視線とフォーカス移動が一直線になり完了率が上がる。',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: 'フォームの1カラム化',
        termEn: 'Single-Column Form Flow',
      },
      {
        id: 'b',
        termJa: 'フォーム横幅の適正化',
        termEn: 'Constrain Form Width',
        diffNote: '入力欄が横に長すぎないよう最大幅を抑える調整。複数列のZ字視線移動は解消しない。',
      },
      {
        id: 'c',
        termJa: 'ラベルの上配置化',
        termEn: 'Top-Aligned Form Labels',
        diffNote: 'ラベルと入力欄の位置関係（横並び→縦積み）を変える調整。フォーム全体の列数構成とは別。',
      },
      {
        id: 'd',
        termJa: '任意項目のみ明示',
        termEn: 'Mark Optional Fields Only',
        diffNote: '必須／任意のバッジ表記を整理してノイズを減らす調整。レイアウトの流れは変わらない。',
      },
    ],
    phrases: [
      {
        ja: '入力フォームの2カラム配置をやめて、上から下に一直線で進める1カラムにしてください。',
        en: 'Convert the multi-column form into a single vertical column so users scan straight down.',
      },
      {
        ja: '視線が左右に行ったり来たりしないよう、各フィールドを縦1列に積み直してください。',
        en: 'Stack fields in one column to eliminate zig-zag scanning across the form.',
      },
    ],
  },
  {
    id: 'ba-label-above-field',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'ラベルの上配置化',
    termEn: 'Top-Aligned Form Labels',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      'ラベルを入力欄の左横に置くとラベル幅のバラつきで視線が横に飛び、モバイル対応も崩れやすい。入力欄の直上に配置すれば視線移動が最小になり、長いラベルでも破綻しない。',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: 'フォームの1カラム化',
        termEn: 'Single-Column Form Flow',
        diffNote: '複数フィールドを縦1列に並べる構成調整。1つのフィールド内でのラベルと入力欄の位置関係とは別。',
      },
      {
        id: 'b',
        termJa: 'ラベルの上配置化',
        termEn: 'Top-Aligned Form Labels',
      },
      {
        id: 'c',
        termJa: 'ラベルと値の対比',
        termEn: 'Label-Value Contrast',
        diffNote: '色や太さで項目名と入力値・表示値の強弱をつける手法。配置の向き（左→上）を変えるものではない。',
      },
      {
        id: 'd',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
        diffNote: '余白の大小で関連要素をまとめる一般原則。フォームでラベルを上に揃える具体的パターンより抽象度が高い。',
      },
    ],
    phrases: [
      {
        ja: 'ラベルを入力欄の左横から直上へ移して、視線がまっすぐ下に落ちるようにしてください。',
        en: 'Move field labels above the inputs instead of beside them for faster vertical scanning.',
      },
      {
        ja: '横並びラベルだと項目名の長さで隙間がバラつくので、上配置に統一してください。',
        en: 'Switch to top-aligned labels so varying label lengths stop breaking horizontal alignment.',
      },
    ],
  },
  {
    id: 'ba-optional-marker',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '任意項目のみ明示',
    termEn: 'Mark Optional Fields Only',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      'ほとんどの項目が必須なのに毎回赤い `*` や「必須」バッジを付けると視覚ノイズだらけになる。大多数のルールは省略し、例外である「任意」項目だけを控えめに明示する方が親切。',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: 'フォームの1カラム化',
        termEn: 'Single-Column Form Flow',
        diffNote: '入力項目の列構成を縦1列にする調整。必須・任意の表記ノイズには触れない。',
      },
      {
        id: 'b',
        termJa: '補助情報の控えめ化',
        termEn: 'Muted Metadata',
        diffNote: '日時や件数などの補足文字の色を落とす手法。必須マークを省いて例外だけ示す設計判断とは別。',
      },
      {
        id: 'c',
        termJa: '任意項目のみ明示',
        termEn: 'Mark Optional Fields Only',
      },
      {
        id: 'd',
        termJa: 'ラベルの上配置化',
        termEn: 'Top-Aligned Form Labels',
        diffNote: 'ラベルを入力欄の直上に配置する調整。マーカーの種類や頻度の最適化ではない。',
      },
    ],
    phrases: [
      {
        ja: '必須マークの赤いアスタリスクを全部外して、例外の任意項目にだけ控えめに「任意」と付けてください。',
        en: 'Remove repetitive required asterisks and label only the optional fields with subtle text.',
      },
      {
        ja: '大半が必須なら必須をデフォルト扱いにして、任意の欄だけ (Optional) を添えてください。',
        en: 'Assume required by default when most fields are mandatory, and mark only optional ones.',
      },
    ],
  },
  {
    id: 'ba-semantic-vs-weight',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '意味色と視覚重みの分離',
    termEn: 'Semantic Color vs. Visual Weight',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '「削除」や「拒否」だからといって常に真っ赤な塗りボタンにすると、本来の主操作（保存・承認）より目立って誤操作を招く。色相（意味）と塗り・サイズ（視覚重み）は分けて設計する。',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '破壊的操作の視覚重み抑制',
        termEn: 'De-emphasize Destructive Actions',
        diffNote: '削除ボタン等を弱める具体例だが、本問は「赤（意味）を保ちつつ主ボタンと重みを分離する」原則そのものを問う。',
      },
      {
        id: 'b',
        termJa: '薄色背景＋濃文字バッジ',
        termEn: 'Soft Tinted Badge',
        diffNote: 'ステータスラベルの配色パターン。ボタン階層における意味色と重要度の切り分けとは用途が異なる。',
      },
      {
        id: 'c',
        termJa: '文字コントラスト比の改善',
        termEn: 'Accessible Color Contrast',
        diffNote: '読める濃さまで輝度差を広げる調整。どちらの操作を主役にするかという階層設計ではない。',
      },
      {
        id: 'd',
        termJa: '意味色と視覚重みの分離',
        termEn: 'Semantic Color vs. Visual Weight',
      },
    ],
    phrases: [
      {
        ja: '削除ボタンは赤い意味色を残しつつアウトラインかテキストにして、主操作より重みを下げてください。',
        en: 'Keep the destructive semantic color as an outline or ghost style so the primary action still leads.',
      },
      {
        ja: '警告色を使うことと一番目立たせることを切り離し、視覚的な優先順位を設計し直してください。',
        en: 'Decouple semantic hue from visual weight so secondary dangerous actions do not outshine the primary CTA.',
      },
    ],
  },
  {
    id: 'ba-tinted-badge',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '薄色背景＋濃文字バッジ',
    termEn: 'Soft Tinted Badge',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '原色塗りのバッジ＋白文字は画面内で強く主張しすぎて目が疲れる。同じ色相の極薄ティント背景に濃い文字色を合わせると、意味とコントラストを保ったまま洗練された印象になる。',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: '薄色背景＋濃文字バッジ',
        termEn: 'Soft Tinted Badge',
      },
      {
        id: 'b',
        termJa: '意味色と視覚重みの分離',
        termEn: 'Semantic Color vs. Visual Weight',
        diffNote: '主操作と破壊的操作の重要度を切り分ける設計原則。バッジの具体的な背景・文字配色レシピとは粒度が異なる。',
      },
      {
        id: 'c',
        termJa: '面の色差による階層分け',
        termEn: 'Subtle Background Shift',
        diffNote: 'ページやカードの領域境界をわずかな背景差で分ける手法。ステータスチップの表現ではない。',
      },
      {
        id: 'd',
        termJa: '文字コントラスト比の改善',
        termEn: 'Accessible Color Contrast',
        diffNote: '文字の読めなさを輝度差で解決する調整。原色塗りが強すぎる問題の解決とは方向が逆になる場合がある。',
      },
    ],
    phrases: [
      {
        ja: '原色ベタ塗りのバッジを、同系色の薄い背景＋濃い文字色（例: bg-emerald-50 text-emerald-700）に変えてください。',
        en: 'Replace solid saturated badges with a soft tinted background and dark matching text.',
      },
      {
        ja: 'ステータスチップが悪目立ちするので、背景の彩度を落として落ち着いたピル表示にしてください。',
        en: 'Soften status pills using a light tint fill so they communicate state without shouting.',
      },
    ],
  },
  {
    id: 'ba-contrast-wcag',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '文字コントラスト比の改善',
    termEn: 'Accessible Color Contrast',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '薄すぎるグレー文字は見た目が上品に見えても、屋外や高齢ユーザー・低品質モニターでは読めなくなる。通常本文は背景とのコントラスト比 4.5:1 以上（WCAG AA）を確保する。',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: '補助テキストの弱体化',
        termEn: 'De-emphasize Secondary Text',
        diffNote: '主情報との差をつけるために文字を控えめにする手法。下げすぎた可読性を引き上げる本問とは逆方向。',
      },
      {
        id: 'b',
        termJa: '文字コントラスト比の改善',
        termEn: 'Accessible Color Contrast',
      },
      {
        id: 'c',
        termJa: '意味色と視覚重みの分離',
        termEn: 'Semantic Color vs. Visual Weight',
        diffNote: '赤などの意味色とボタンの目立ち具合を分けて設計する原則。読める輝度差の確保とは目的が異なる。',
      },
      {
        id: 'd',
        termJa: '画像上テキストの暗幕敷き',
        termEn: 'Gradient Scrim Over Image',
        diffNote: '写真など背景が複雑な場合に半透明グラデーションを挟む手法。単色背景上の文字色調整とは手段が異なる。',
      },
    ],
    phrases: [
      {
        ja: '薄グレーのテキストが読みにくいので、背景とのコントラスト比 4.5:1 以上まで濃くしてください。',
        en: 'Darken the low-contrast gray text so it meets at least a 4.5:1 WCAG AA ratio against its background.',
      },
      {
        ja: '「おしゃれだけど読めない」状態になっているので、本文と補足文字の輝度差を確保してください。',
        en: 'Increase text-to-background luminance contrast to restore comfortable legibility.',
      },
    ],
  },
  {
    id: 'ba-scrim-over-image',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '画像上テキストの暗幕敷き',
    termEn: 'Gradient Scrim Over Image',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '写真やグラデーション背景に直接白文字を載せると、明るい部分に重なった箇所が消えてしまう。文字側に向かって暗くなる半透明グラデーション（スクリム）を敷くことで写真の雰囲気を保ちつつ確実に読める。',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: '文字コントラスト比の改善',
        termEn: 'Accessible Color Contrast',
        diffNote: '単色背景上の文字色濃度を調整する一般原則。背景画像にグラデーション層を挟む専用手法とは異なる。',
      },
      {
        id: 'b',
        termJa: '画像のカード端ブリード',
        termEn: 'Edge-Bleed Card Media',
        diffNote: '画像をカードの枠端までぴったり広げるレイアウト調整。重なるテキストの可読性は上がらない。',
      },
      {
        id: 'c',
        termJa: '画像上テキストの暗幕敷き',
        termEn: 'Gradient Scrim Over Image',
      },
      {
        id: 'd',
        termJa: 'アスペクト比統一とトリミング',
        termEn: 'Consistent Aspect Crop',
        diffNote: '複数画像の縦横比を揃えて歪みやガタつきを防ぐ調整。文字背景の視認性確保ではない。',
      },
    ],
    phrases: [
      {
        ja: '画像上の白文字が埋もれないよう、下から上へ抜ける黒の半透明グラデーションを敷いてください。',
        en: 'Add a bottom-to-top dark gradient scrim behind the overlay text so it stays legible over bright areas.',
      },
      {
        ja: '写真の良さを消さずに文字だけ読みやすくしたいので、テキスト領域にスクリムを重ねてください。',
        en: 'Layer a subtle dark scrim under the headline instead of obscuring the entire image with a flat box.',
      },
    ],
  },
  {
    id: 'ba-image-bleed-card',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: '画像のカード端ブリード',
    termEn: 'Edge-Bleed Card Media',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      'カードの内側パディングに画像を閉じ込めると余計な額縁が生まれ窮屈に見える。画像をカードの左右・上端までブリード（裁ち落とし）させ、テキスト部だけに余白を与えるとスッキリまとまる。',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '入れ子角丸の曲率調和',
        termEn: 'Nested Border Radius',
        diffNote: '内側角丸 = 外側角丸 − パディングで曲率を合わせる調整。画像自体の余白をなくす配置とは別。',
      },
      {
        id: 'b',
        termJa: 'ゆとりあるパディング確保',
        termEn: 'Generous Padding',
        diffNote: '要素内側の余白を広げて開放感を出す調整。本問は逆に画像周りの内側余白を取り除く。',
      },
      {
        id: 'c',
        termJa: 'アスペクト比統一とトリミング',
        termEn: 'Consistent Aspect Crop',
        diffNote: '画像の縦横比率を固定してトリミングする調整。カード端まで広げるかどうかとは別軸。',
      },
      {
        id: 'd',
        termJa: '画像のカード端ブリード',
        termEn: 'Edge-Bleed Card Media',
      },
    ],
    phrases: [
      {
        ja: 'サムネイル画像をカードの端まで広げて、テキスト領域にだけパディングを付けてください。',
        en: 'Bleed the card image edge-to-edge and apply padding only to the text content below.',
      },
      {
        ja: 'カード内の画像に付いている余白をなくし、overflow-hidden で外枠の角丸に沿って切り抜いてください。',
        en: 'Remove inner padding around the media and clip it cleanly to the card radius with overflow-hidden.',
      },
    ],
  },
  {
    id: 'ba-image-aspect-crop',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'アスペクト比統一とトリミング',
    termEn: 'Consistent Aspect Crop',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '元画像の縦横比がバラバラだとカードグリッドの高さがガタつき、強制伸縮すると被写体が歪む。`aspect-[16/9]` などの固定比率＋`object-cover` で美しく統一できる。',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termJa: 'アスペクト比統一とトリミング',
        termEn: 'Consistent Aspect Crop',
      },
      {
        id: 'b',
        termJa: '画像のカード端ブリード',
        termEn: 'Edge-Bleed Card Media',
        diffNote: '画像の左右・上端の余白をなくしてカード枠に沿わせる調整。比率の統一や歪み防止とは別。',
      },
      {
        id: 'c',
        termJa: '画像上テキストの暗幕敷き',
        termEn: 'Gradient Scrim Over Image',
        diffNote: '画像の上に文字を載せる際の半透明グラデーション。カード同士の高さ揃えには効かない。',
      },
      {
        id: 'd',
        termJa: 'ベースライン揃え',
        termEn: 'Baseline Alignment',
        diffNote: '横並びの異なるサイズの文字の下端を揃える調整。画像メディアの比率統一とは対象が異なる。',
      },
    ],
    phrases: [
      {
        ja: 'カード画像を aspect-video と object-cover で統一して、一覧の高さが揃うようにしてください。',
        en: 'Lock all card thumbnails to aspect-video with object-cover so grid rows stay evenly aligned.',
      },
      {
        ja: '元画像の比率が違っても潰れたり飛び出したりしないよう、固定比率でトリミングしてください。',
        en: 'Crop varying media dimensions into a consistent aspect ratio without distorting the subject.',
      },
    ],
  },
  {
    id: 'ba-icon-text-balance',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'アイコンと文字の太さ・余白調整',
    termEn: 'Icon-Text Optical Balance',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      'アイコンが大きすぎたり色が濃すぎたり、文字に密着しすぎていると視覚的に重くバラついて見える。文字サイズと視覚的な濃さに合わせてアイコン寸法・色・間隔を微調整する。',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termJa: 'ベースライン揃え',
        termEn: 'Baseline Alignment',
        diffNote: '異なるフォントサイズのテキスト下端を揃える垂直位置調整。アイコンと文字の重み・間隔の最適化とは別。',
      },
      {
        id: 'b',
        termJa: 'アイコンと文字の太さ・余白調整',
        termEn: 'Icon-Text Optical Balance',
      },
      {
        id: 'c',
        termJa: '補助情報の控えめ化',
        termEn: 'Muted Metadata',
        diffNote: '日時やタグなどの副次テキストを弱める手法。アイコンとのサイズ・距離の釣り合いとは異なる。',
      },
      {
        id: 'd',
        termJa: '近接によるグルーピング',
        termEn: 'Proximity Grouping',
        diffNote: 'セクション間の余白差で情報の塊を作る一般原則。アイコンと隣り合う1ラベルの光学バランス調整より広い。',
      },
    ],
    phrases: [
      {
        ja: 'アイコンが文字に対して主張しすぎているので、少し小さく・色を控えめにして間隔も適度に空けてください。',
        en: 'Scale down and slightly soften the leading icon, then give it balanced breathing room next to the text.',
      },
      {
        ja: 'ラベルとアイコンの視覚的な重みを揃えて、ひとまとまりのUI部品として馴染ませてください。',
        en: 'Optically balance icon weight, color, and gap with the adjacent label so they read as one unit.',
      },
    ],
  },
  {
    id: 'ba-baseline-alignment',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'ベースライン揃え',
    termEn: 'Baseline Alignment',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '大きな金額と小さな通貨記号や単位（`/月` など）を中央揃えにすると、単位が宙に浮いて不安定に見える。`items-baseline` で文字のベースラインを一致させると自然で整った横並びになる。',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termJa: 'アイコンと文字の太さ・余白調整',
        termEn: 'Icon-Text Optical Balance',
        diffNote: '図形アイコンと文字の寸法・色・間隔を釣り合わせる調整。異サイズ文字同士の下端揃えではない。',
      },
      {
        id: 'b',
        termJa: '等幅数字（tabular-nums）の適用',
        termEn: 'Tabular Numerals',
        diffNote: '数字の横幅を統一して縦列の桁を揃えるフォント機能。単位テキストとの縦方向揃えとは軸が異なる。',
      },
      {
        id: 'c',
        termJa: 'ベースライン揃え',
        termEn: 'Baseline Alignment',
      },
      {
        id: 'd',
        termJa: '表数値の右揃え化',
        termEn: 'Right-Align Numeric Columns',
        diffNote: 'テーブル列の数値を右端揃えにして比較する調整。単一行内の価格と単位の揃え方とは別。',
      },
    ],
    phrases: [
      {
        ja: '大きな価格と小さな「/月」や単位ラベルは中央揃えではなく、items-baseline で下端を揃えてください。',
        en: 'Align mixed-size figures and unit labels on their baseline rather than vertically centering them.',
      },
      {
        ja: '文字サイズの違う要素を並べるときは、ベースラインを一本通して視覚的な安定感を出してください。',
        en: 'Use baseline alignment when pairing large numbers with smaller suffixes so they sit on a shared line.',
      },
    ],
  },
  {
    id: 'ba-focus-ring',
    kind: 'diff',
    category: '視覚調整（Before/After）',
    termJa: 'フォーカスリングの視認化',
    termEn: 'Visible Focus Ring',
    prompt: 'BeforeからAfterへの視覚調整として、最も適切な改善テクニックはどれか？',
    explanation:
      '`outline-none` だけでフォーカス表示を消すと、キーボード操作やアクセシビリティ利用者が現在位置を完全に失う。`focus-visible:ring-2 ring-offset-2` で明確かつ洗練されたリングを表示する。',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termJa: '文字コントラスト比の改善',
        termEn: 'Accessible Color Contrast',
        diffNote: '文字色と背景色の輝度差を高める調整。キーボード操作時の現在地インジケーターとは別要素。',
      },
      {
        id: 'b',
        termJa: '区切り線の弱体化',
        termEn: 'Soften Dividers',
        diffNote: '要素間の線を目立たなくしてノイズを減らす調整。フォーカス状態の強調とは真逆の目的。',
      },
      {
        id: 'c',
        termJa: '枠線の削減',
        termEn: 'Border Reduction',
        diffNote: '常時表示の囲み線を減らして余白で整理する手法。操作中のフォーカスリング表示は維持すべき。',
      },
      {
        id: 'd',
        termJa: 'フォーカスリングの視認化',
        termEn: 'Visible Focus Ring',
      },
    ],
    phrases: [
      {
        ja: 'outline-none のままにせず、focus-visible:ring-2 と ring-offset-2 で分かりやすいフォーカスリングを付けてください。',
        en: 'Replace bare outline-none with a crisp focus-visible ring and offset for keyboard users.',
      },
      {
        ja: 'Tabキーで移動したときに今どこを選択しているか一目で分かるよう、操作中の枠をはっきり表示してください。',
        en: 'Make keyboard focus states unmistakably visible so navigation position is never lost.',
      },
    ],
  },
];
