import type { GeneratedQuizQuestion } from './generatedTypes';

export const DATA_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-comparison-slider',
    category: 'data',
    prompt: '左右のハンドルをドラッグして、同一フレームに重ねた「変更前」と「変更後」の画像を切り替えて見比べるこのUIパターンは？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        labelJa: '比較スライダー（Before/Afterスライダー）',
        labelEn: 'Comparison Slider',
      },
      {
        id: 'b',
        labelJa: 'ウィンドウスプリッター',
        labelEn: 'Window Splitter',
        diffNote: '独立した2つのペインの「幅の比率」を変える部品。同一画像の重ね合わせ比較ではない。',
      },
      {
        id: 'c',
        labelJa: 'カルーセル',
        labelEn: 'Carousel',
        diffNote: '複数スライドを1枚ずつ横に送り切るUI。同一座標で前後を半分ずつ重ねて見比べられない。',
      },
      {
        id: 'd',
        labelJa: 'マルチサムスライダー',
        labelEn: 'Multi-Thumb Slider',
        diffNote: '数値の下限・上限の2点を選ぶレンジ入力。画像やビューを重ねて切り替える境界線ではない。',
      },
    ],
    explanation:
      '同一サイズの2つのビュー（Before/After画像など）を重ね、中央のドラッグ可能な境界線で表示領域（clip）を伸縮させて差分を直感的に確認するUIです。',
    phrases: [
      {
        ja: '画像のBefore/Afterをドラッグで見比べられる比較スライダーを置いてください',
        en: 'Add a comparison slider so users can drag to compare the before and after images.',
      },
      {
        ja: '中央のハンドルを左右に動かして切り替える比較スライダーにしてください',
        en: 'Use a before/after comparison slider with a draggable vertical divider.',
      },
    ],
  },
  {
    id: 'n-donut-chart',
    category: 'data',
    prompt: '円グラフの中央をくり抜き、構成比を示しつつ真ん中に合計値やサマリーを重ねられるこのチャートは？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        labelJa: 'パイチャート（円グラフ）',
        labelEn: 'Pie Chart',
        diffNote: '中心が塗りつぶされた円。中央の穴がないため合計KPIなどを内側に配置できない。',
      },
      {
        id: 'b',
        labelJa: 'ドーナツチャート',
        labelEn: 'Donut Chart',
      },
      {
        id: 'c',
        labelJa: 'メーター（使用量ゲージ）',
        labelEn: 'Meter',
        diffNote: '単一指標が上限に対してどの位置にあるかを表す部品。複数カテゴリの構成比を分割しない。',
      },
      {
        id: 'd',
        labelJa: 'プログレスバー',
        labelEn: 'Progress Bar',
        diffNote: '処理やタスクの進行率を直線バーで示すUI。複数セグメントの割合と合計の同時表示には不向き。',
      },
    ],
    explanation:
      'パイチャートの中心部を空白にしたリング状の円グラフです。角度・弧長で割合を比較できるだけでなく、中央のスペースに総数やラベルを置けるのが特徴です。',
    phrases: [
      {
        ja: '中央に合計金額を表示したドーナツチャートでカテゴリ構成比を見せてください',
        en: 'Show the category breakdown as a donut chart with the total amount in the center.',
      },
      {
        ja: '内訳はドーナツチャートにして、リングの太さを細めに調整してください',
        en: 'Use a donut chart for the breakdown with a slightly thinner ring width.',
      },
    ],
  },
  {
    id: 'n-meter',
    category: 'data',
    prompt: '既知の最小値〜最大値の範囲に対して、現在の使用量や残量・スコア水準を色分けバーで示すこのUIは？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        labelJa: 'プログレスバー',
        labelEn: 'Progress Bar',
        diffNote: '完了に向かう「作業の進捗」を表すUI。ストレージ残量やCPU負荷のような静的・計測値ではない。',
      },
      {
        id: 'b',
        labelJa: 'ドーナツチャート',
        labelEn: 'Donut Chart',
        diffNote: '全体の100%を複数カテゴリで分け合う構成比チャート。単一メトリックの閾値判定が主目的ではない。',
      },
      {
        id: 'c',
        labelJa: 'メーター（使用量ゲージ）',
        labelEn: 'Meter',
      },
      {
        id: 'd',
        labelJa: 'スライダー',
        labelEn: 'Slider',
        diffNote: 'ユーザーがドラッグして値を変更する入力コントロール。読み取り専用の計測・使用量表示ではない。',
      },
    ],
    explanation:
      'HTMLの `<meter>` 要素に相当する表示専用コンポーネントです。ディスク容量やバッテリー残量、安全域／警告域などの範囲内における現在水準を視覚化します。',
    phrases: [
      {
        ja: 'ストレージ使用量を80%以上で警告色になるメーターで表示してください',
        en: 'Display storage usage with a meter that switches to a warning color above 80%.',
      },
      {
        ja: 'ここは進行中の処理ではないので、プログレスバーではなくメーターにしてください',
        en: 'This is a current capacity reading rather than an ongoing task, so use a meter instead of a progress bar.',
      },
    ],
  },
  {
    id: 'n-pie-chart',
    category: 'data',
    prompt: '中心まで塗りつぶされた円を扇形に分割し、全体に対する各カテゴリの構成比を表すこのチャートは？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        labelJa: 'ドーナツチャート',
        labelEn: 'Donut Chart',
        diffNote: '中央をくり抜いたリング形状。中心に余白がありテキストを重ねる点が異なる。',
      },
      {
        id: 'b',
        labelJa: '積み上げ棒グラフ',
        labelEn: 'Stacked Bar Chart',
        diffNote: '長方形のバーを直交軸上に積む表現。複数系列や時系列推移の比較に強く円形ではない。',
      },
      {
        id: 'c',
        labelJa: 'ツリーマップ（面積比タイル）',
        labelEn: 'Treemap',
        diffNote: '矩形タイルの面積で階層や割合を示す図。扇形の角度分割ではなく四角形の入れ子で構成される。',
      },
      {
        id: 'd',
        labelJa: 'パイチャート（円グラフ）',
        labelEn: 'Pie Chart',
      },
    ],
    explanation:
      '全体（100%）を扇形の面積・角度で切り分けて割合を見せる基本的な円グラフです。カテゴリ数が少ない単一系列の構成比に向いています。',
    phrases: [
      {
        ja: '流入チャネルの割合をシンプルなパイチャートで表示してください',
        en: 'Show the acquisition channel share with a simple pie chart.',
      },
      {
        ja: '上位4項目と「その他」にまとめた円グラフ（パイチャート）にしてください',
        en: 'Group the data into the top four categories plus "Other" in a pie chart.',
      },
    ],
  },
  {
    id: 'n-data-table',
    category: 'data',
    prompt: '列ヘッダーにソート矢印を備え、数値や日付など構造化されたレコードを行と列で整理するこのUIは？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        labelJa: 'データテーブル（ソート付き表）',
        labelEn: 'Data Table',
      },
      {
        id: 'b',
        labelJa: 'ツリーグリッド（階層表）',
        labelEn: 'Treegrid',
        diffNote: '行の中に親子階層と展開/折りたたみトグルを持つ表。フラットなレコード一覧が主ではない。',
      },
      {
        id: 'c',
        labelJa: 'リスト行（一覧アイテム）',
        labelEn: 'List Row',
        diffNote: '1行ごとに情報を束ねる縦リスト部品。複数列での整列比較や列ヘッダーによるソートを持たない。',
      },
      {
        id: 'd',
        labelJa: 'ゼブラストライプ（縞模様行）',
        labelEn: 'Alternating Row Colors (Zebra Striping)',
        diffNote: '交互の行背景色で横視線追いを助ける「装飾手法」であり、表コンポーネント自体の名称ではない。',
      },
    ],
    explanation:
      '構造化データを列ごとに揃え、ソート・フィルタ・数値の右揃えなどで横断比較しやすくした表コンポーネントです。',
    phrases: [
      {
        ja: '各列のヘッダーで昇順・降順にソートできるデータテーブルにしてください',
        en: 'Make it a data table where users can sort ascending or descending by column header.',
      },
      {
        ja: '金額列を右揃えにして桁比較しやすいデータテーブルを実装してください',
        en: 'Build a data table with right-aligned numeric columns for easy comparison.',
      },
    ],
  },
  {
    id: 'n-treegrid',
    category: 'data',
    prompt: '複数列のテーブル構造を保ちながら、行ごとに親子階層を展開・折りたたみできるこのUIは？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        labelJa: 'データテーブル（ソート付き表）',
        labelEn: 'Data Table',
        diffNote: '原則フラットな行の集合。行のネストや展開トグルによる親子階層の表現がない。',
      },
      {
        id: 'b',
        labelJa: 'ツリーグリッド（階層表）',
        labelEn: 'Treegrid',
      },
      {
        id: 'c',
        labelJa: 'ツリービュー（階層リスト）',
        labelEn: 'Tree View',
        diffNote: '単一カラムの階層リスト。サイズ・更新日・ステータスなど複数列のグリッドを持たない。',
      },
      {
        id: 'd',
        labelJa: 'アコーディオン',
        labelEn: 'Accordion',
        diffNote: '見出しの下に任意コンテンツを縦に展開する部品。多列テーブルの行と列を揃えて比較できない。',
      },
    ],
    explanation:
      'ツリービュー（親子階層の開閉）とデータグリッド（複数列での比較）を融合したUIです。予算の内訳表やファイル一覧などに使われます。',
    phrases: [
      {
        ja: '部門→チームの階層を展開でき、横に金額と人数も並ぶツリーグリッドにしてください',
        en: 'Use a treegrid so department and team rows can expand while keeping amount and headcount columns aligned.',
      },
      {
        ja: '複数列のまま親子行を折りたためるツリーグリッドで表現してください',
        en: 'Represent this as a treegrid with expandable parent-child rows across multiple columns.',
      },
    ],
  },
  {
    id: 'n-tree-view',
    category: 'data',
    prompt: 'インデントと開閉矢印を使い、フォルダとファイルのような親子階層を単一列で示すこのUIは？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        labelJa: 'ツリーグリッド（階層表）',
        labelEn: 'Treegrid',
        diffNote: '複数列の属性セルを並べる表形式。単一列のシンプルな階層ナビゲーションではない。',
      },
      {
        id: 'b',
        labelJa: 'アコーディオン',
        labelEn: 'Accordion',
        diffNote: '同列に並んだ複数セクションを開閉する部品。通常は深い入れ子構造（インデント階層）を表現しない。',
      },
      {
        id: 'c',
        labelJa: 'ツリービュー（階層リスト）',
        labelEn: 'Tree View',
      },
      {
        id: 'd',
        labelJa: 'ディスクロージャー（単一開閉）',
        labelEn: 'Disclosure',
        diffNote: '1つの詳細領域を開閉するだけの最小構成。親子ノードを再帰的にたどるリストではない。',
      },
    ],
    explanation:
      'ネストした階層構造をインデントとトグルで直感的に閲覧・選択するリストです。サイドバーのディレクトリ構成やドキュメント目次に適しています。',
    phrases: [
      {
        ja: '左サイドバーにフォルダ構成をたどれるツリービューを配置してください',
        en: 'Place a tree view in the left sidebar for navigating the folder hierarchy.',
      },
      {
        ja: '矢印キーでも親子ノードを移動・開閉できるツリービューにしてください',
        en: 'Make it an accessible tree view that supports expanding and collapsing nodes with arrow keys.',
      },
    ],
  },
  {
    id: 'n-accordion',
    category: 'data',
    prompt: '複数の見出しバーを縦に積み重ね、クリックで各セクションの本文を開閉するこのUIパターンは？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        labelJa: 'ディスクロージャー（単一開閉）',
        labelEn: 'Disclosure',
        diffNote: '独立した「単一」の開閉要素。複数見出しをグループ化して一覧管理する構成ではない。',
      },
      {
        id: 'b',
        labelJa: 'ツリービュー（階層リスト）',
        labelEn: 'Tree View',
        diffNote: '親子インデントで深い階層ノードをたどるリスト。本文パネルを縦に展開する見出し群ではない。',
      },
      {
        id: 'c',
        labelJa: 'ドリルダウンメニュー',
        labelEn: 'Drill-Down Menu',
        diffNote: '選択のたびに階層全体が次画面へスライド遷移するメニュー。同じ縦リスト上で開閉しない。',
      },
      {
        id: 'd',
        labelJa: 'アコーディオン',
        labelEn: 'Accordion',
      },
    ],
    explanation:
      '複数のセクション見出しを縦に並べ、必要な項目だけ展開して縦方向の画面領域を節約するUIです。FAQや設定カテゴリで広く使われます。',
    phrases: [
      {
        ja: 'FAQページは質問をクリックすると回答が開くアコーディオンにしてください',
        en: 'Build the FAQ section as an accordion where clicking a question reveals its answer.',
      },
      {
        ja: '同時に1つだけ開く排他制御のアコーディオンにしてください',
        en: 'Use an accordion that allows only one panel to be expanded at a time.',
      },
    ],
  },
  {
    id: 'n-disclosure',
    category: 'data',
    prompt: '単一のトリガーを押して、補足情報や詳細設定など1つの隠し領域だけを表示・非表示にするこのUIは？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        labelJa: 'ディスクロージャー（単一開閉）',
        labelEn: 'Disclosure',
      },
      {
        id: 'b',
        labelJa: 'アコーディオン',
        labelEn: 'Accordion',
        diffNote: '複数の開閉見出しを1セットに積み重ねた構造。単一のトグル＆パネルではない。',
      },
      {
        id: 'c',
        labelJa: 'ポップオーバー',
        labelEn: 'Popover',
        diffNote: '既存レイアウトの上に浮いて重なるオーバーレイ。周囲の要素を下に押し下げて展開しない。',
      },
      {
        id: 'd',
        labelJa: 'ドロップダウンメニュー',
        labelEn: 'Dropdown Menu',
        diffNote: 'アクションや選択肢をフローティング表示するメニュー。本文フロー内の詳細開示ではない。',
      },
    ],
    explanation:
      'HTMLの `<details>` / `<summary>` に対応する最小単位の開閉UIです。普段使わない高度な設定などを畳んで認知負荷を下げます。',
    phrases: [
      {
        ja: '「詳細設定を表示」というディスクロージャーの中に上級者向け項目を畳んでください',
        en: 'Collapse the advanced options inside a "Show advanced settings" disclosure.',
      },
      {
        ja: '複数見出しのアコーディオンではなく、単体のディスクロージャーで十分です',
        en: 'A single disclosure widget is enough here rather than a full accordion.',
      },
    ],
  },
  {
    id: 'n-timeline',
    category: 'data',
    prompt: '縦の接続線とドットに沿って、発生した出来事やマイルストーンを時系列に並べるこのUIは？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        labelJa: 'ステッパー',
        labelEn: 'Stepper',
        diffNote: 'これから完了させる「手順・入力フロー」の現在地を示すUI。過去ログの時系列記録ではない。',
      },
      {
        id: 'b',
        labelJa: 'タイムライン（時系列履歴）',
        labelEn: 'Timeline',
      },
      {
        id: 'c',
        labelJa: 'アクティビティストリーム',
        labelEn: 'Activity Stream',
        diffNote: '誰が何をしたかという最新ログをフィード形式で流すUI。縦軸ノードで履歴や工程を結ぶ表現が弱め。',
      },
      {
        id: 'd',
        labelJa: 'カレンダービュー',
        labelEn: 'Calendar View',
        diffNote: '曜日・月単位のマス目に予定を配置する2次元グリッド。1本の軸で出来事を縦に連結しない。',
      },
    ],
    explanation:
      '配送状況、変更履歴、プロジェクトの歩みなど、時間軸に沿った連続的な出来事をノードと線で視覚化するパターンです。',
    phrases: [
      {
        ja: '注文から配送完了までの履歴を縦のタイムラインで表示してください',
        en: 'Display the history from order placement to delivery as a vertical timeline.',
      },
      {
        ja: '日時とステータス変更の内容をタイムライン形式で追えるようにしてください',
        en: 'Present the timestamps and status changes in a chronological timeline.',
      },
    ],
  },
  {
    id: 'n-avatar-group',
    category: 'data',
    prompt: '複数の丸いプロフィール画像を少しずつ重ねて横並びにし、はみ出た人数を「+N」で畳むこのUIは？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        labelJa: 'プレゼンスインジケーター',
        labelEn: 'Presence Indicator',
        diffNote: 'オンライン／離席中など単一ユーザーの在席状態を示す小ドット。複数メンバーの重なり表示ではない。',
      },
      {
        id: 'b',
        labelJa: 'バッジ',
        labelEn: 'Badge',
        diffNote: '未読件数やラベルを小さく示す装飾タグ。メンバーの顔写真やイニシャルを重ねた集合体ではない。',
      },
      {
        id: 'c',
        labelJa: 'アバターグループ（重なりアイコン）',
        labelEn: 'Avatar Group',
      },
      {
        id: 'd',
        labelJa: 'メディアオブジェクト',
        labelEn: 'Media Object',
        diffNote: '左の画像と右のテキスト説明を並べるレイアウト部品。複数アイコンの重複スタックではない。',
      },
    ],
    explanation:
      'ネガティブマージンで複数のアバターを重ね、省スペースで参加者・共同編集者・チームメンバーの存在感と人数（+N）を伝えるUIです。',
    phrases: [
      {
        ja: 'カードの右下に共同編集者のアバターグループを配置して、4人目以降は「+N」にしてください',
        en: 'Place a collaborator avatar group at the bottom right of the card and collapse overflow into "+N".',
      },
      {
        ja: '各アイコンに白枠を付けて重なりをくっきりさせたアバターグループにしてください',
        en: 'Add white rings around each item in the avatar group so the overlap stays crisp.',
      },
    ],
  },
  {
    id: 'n-carousel',
    category: 'data',
    prompt: '複数のカードやバナーを横並びで1画面ずつ送り、左右の矢印や下部ドットで切り替えるこのUIは？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        labelJa: 'マーキー（電光掲示板）',
        labelEn: 'Marquee',
        diffNote: 'テキストやロゴを途切れなく自動スクロールさせ続けるUI。手動でスライド単位に止めて送れない。',
      },
      {
        id: 'b',
        labelJa: '比較スライダー（Before/Afterスライダー）',
        labelEn: 'Comparison Slider',
        diffNote: '重ねた2画像を境界線で切り替えて見比べるUI。複数枚のコンテンツを順送りするものではない。',
      },
      {
        id: 'c',
        labelJa: 'ページコントロール（ドット）',
        labelEn: 'Page Control Dots',
        diffNote: '現在何枚目かを示す「ドット部分だけ」の部品。スライド本体や前後ボタンを含む全体ではない。',
      },
      {
        id: 'd',
        labelJa: 'カルーセル',
        labelEn: 'Carousel',
      },
    ],
    explanation:
      '限られた表示領域の中で複数のスライドを左右に切り替えるスライダーです。前後ナビゲーションやインジケータードットと組み合わせて使います。',
    phrases: [
      {
        ja: '特集バナーは左右矢印とドット付きのカルーセルで切り替えられるようにしてください',
        en: 'Display the featured banners in a carousel with prev/next arrows and indicator dots.',
      },
      {
        ja: 'スマホではスワイプ操作でめくれるカルーセルにしてください',
        en: 'Make the carousel swipeable on mobile devices.',
      },
    ],
  },
  {
    id: 'n-sparkline',
    category: 'data',
    prompt: '軸や目盛り・凡例を省き、カード内や表のセル内に埋め込んで推移の傾向だけを一瞬で伝える極小チャートは？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        labelJa: 'スパークライン（極小折れ線）',
        labelEn: 'Sparkline',
      },
      {
        id: 'b',
        labelJa: '積み上げ棒グラフ',
        labelEn: 'Stacked Bar Chart',
        diffNote: '複数カテゴリの内訳を軸付きで積み上げる通常チャート。余白を削ぎ落としたインライン傾向線ではない。',
      },
      {
        id: 'c',
        labelJa: 'ヒートマップ（濃淡グリッド）',
        labelEn: 'Heatmap',
        diffNote: '2次元のマス目の色の濃さで密度を表す図。時間推移の小さな波形をセル内に収める表現ではない。',
      },
      {
        id: 'd',
        labelJa: 'KPIカード（指標カード）',
        labelEn: 'KPI Card (Stat Card)',
        diffNote: '重要数値・増減率などをまとめる「カード全体」の容器。その中に埋め込まれる極小グラフ自体ではない。',
      },
    ],
    explanation:
      'Edward Tufteが広めた「単語サイズのグラフィック」です。軸ラベルを排して増減トレンドの把握に集中させるため、KPIカードやテーブルセルと相性抜群です。',
    phrases: [
      {
        ja: '各銘柄の行に直近30日の値動きを示すスパークラインを埋め込んでください',
        en: 'Embed a sparkline showing the 30-day trend inside each ticker row.',
      },
      {
        ja: '軸やラベルは出さず、傾向だけわかるスパークラインを数値の横に置いてください',
        en: 'Place a minimal sparkline without axes or labels next to the metric.',
      },
    ],
  },
  {
    id: 'n-heatmap',
    category: 'data',
    prompt: '行×列のマス目（グリッド）の色の濃淡だけで、数値の大小や活動の偏りを直感的に示すこの図表は？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        labelJa: 'カレンダービュー',
        labelEn: 'Calendar View',
        diffNote: '各マスに日付と予定テキストを載せるUI。色の濃淡でデータ密度を可視化するのが主目的ではない。',
      },
      {
        id: 'b',
        labelJa: 'ヒートマップ（濃淡グリッド）',
        labelEn: 'Heatmap',
      },
      {
        id: 'c',
        labelJa: 'スパークライン（極小折れ線）',
        labelEn: 'Sparkline',
        diffNote: '1系列の連続推移を細長い極小グラフで示す表現。2次元マトリクスの色濃淡ではない。',
      },
      {
        id: 'd',
        labelJa: 'ツリーマップ（面積比タイル）',
        labelEn: 'Treemap',
        diffNote: 'タイルの「面積の大きさ」で量を表す図。均等サイズのグリッドを濃淡だけで比較しない。',
      },
    ],
    explanation:
      '2つの軸（例：曜日×時間帯、週×曜日）の交差セルを値の大きさに応じて色分けするビジュアライゼーションです。GitHubのコントリビューショングラフが代表例です。',
    phrases: [
      {
        ja: '曜日×時間帯のアクセス集中度をヒートマップで可視化してください',
        en: 'Visualize traffic density by day of week and hour using a heatmap.',
      },
      {
        ja: 'コントリビューション履歴を5段階の濃淡ヒートマップで表示してください',
        en: 'Show the contribution history as a five-level intensity heatmap.',
      },
    ],
  },
  {
    id: 'n-stacked-bar-chart',
    category: 'data',
    prompt: '1本の棒を複数の色分けセグメントに積み上げ、カテゴリ別の「内訳」と「合計」を同時に比較するこのチャートは？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        labelJa: 'パイチャート（円グラフ）',
        labelEn: 'Pie Chart',
        diffNote: '単一時点の割合を円で見せる図。複数月・複数グループの合計量と内訳を並べて比較できない。',
      },
      {
        id: 'b',
        labelJa: 'ドーナツチャート',
        labelEn: 'Donut Chart',
        diffNote: '中心を抜いた円グラフ。複数カテゴリの総量変化を横軸に並べて追う用途には向かない。',
      },
      {
        id: 'c',
        labelJa: '積み上げ棒グラフ',
        labelEn: 'Stacked Bar Chart',
      },
      {
        id: 'd',
        labelJa: 'ツリーマップ（面積比タイル）',
        labelEn: 'Treemap',
        diffNote: '全体面積を矩形タイルで敷き詰める階層図。直交軸に沿って棒の高さを比べる形式ではない。',
      },
    ],
    explanation:
      '棒グラフの各バーを要素ごとに分割して縦（または横）に積み上げたグラフです。月次売上のチャネル内訳と総売上の推移を一度に確認できます。',
    phrases: [
      {
        ja: '月別の売上推移をプラン別の積み上げ棒グラフで表示してください',
        en: 'Show monthly revenue as a stacked bar chart broken down by plan.',
      },
      {
        ja: '100%積み上げ棒グラフにして、構成比の推移を見やすくしてください',
        en: 'Switch to a 100% stacked bar chart to highlight shifts in composition over time.',
      },
    ],
  },
  {
    id: 'n-treemap',
    category: 'data',
    prompt: '長方形の領域を入れ子の矩形タイルに分割し、各タイルの「面積の大きさ」で比率や規模を示すこのチャートは？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        labelJa: '弁当グリッド（Bento Grid）',
        labelEn: 'Bento Grid',
        diffNote: '機能紹介やダッシュボードの見栄え用の非対称レイアウト。数値に比例してタイル面積が決まらない。',
      },
      {
        id: 'b',
        labelJa: 'パイチャート（円グラフ）',
        labelEn: 'Pie Chart',
        diffNote: '円を扇形で割る表現。カテゴリ数が多くなると極細の扇形ができてラベルが重なりやすい。',
      },
      {
        id: 'c',
        labelJa: 'ヒートマップ（濃淡グリッド）',
        labelEn: 'Heatmap',
        diffNote: '同じ大きさのマス目を色の濃淡で比較する表。値に比例してタイルの縦横サイズが変わらない。',
      },
      {
        id: 'd',
        labelJa: 'ツリーマップ（面積比タイル）',
        labelEn: 'Treemap',
      },
    ],
    explanation:
      'データ量に比例した大きさの四角形を隙間なく敷き詰めるチャートです。ポートフォリオの構成比やディスク使用量の内訳など、多数項目の比較に優れます。',
    phrases: [
      {
        ja: 'ポートフォリオの銘柄比率を面積でわかるツリーマップで表示してください',
        en: 'Display portfolio allocations as a treemap sized by market value.',
      },
      {
        ja: 'カテゴリごとに大枠を分けたツリーマップで予算配分を比較できるようにしてください',
        en: 'Use a grouped treemap so users can compare budget allocation across categories by area.',
      },
    ],
  },
  {
    id: 'n-kpi-card',
    category: 'data',
    prompt: '指標名・大きな現在値・前期比の増減バッジをコンパクトな1枚の枠にまとめたダッシュボードの定番部品は？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        labelJa: 'KPIカード（指標カード）',
        labelEn: 'KPI Card (Stat Card)',
      },
      {
        id: 'b',
        labelJa: 'スパークライン（極小折れ線）',
        labelEn: 'Sparkline',
        diffNote: '推移を示す「極小グラフ単体」のこと。指標名や大きな現在値・比較バッジを含む枠全体ではない。',
      },
      {
        id: 'c',
        labelJa: 'カードグリッド',
        labelEn: 'Card Grid',
        diffNote: 'カードを格子状に並べる「レイアウト構造」。1枚ごとの数値・前期比の表現パターンではない。',
      },
      {
        id: 'd',
        labelJa: 'メーター（使用量ゲージ）',
        labelEn: 'Meter',
        diffNote: '上限値に対する現在位置をゲージバーで示す部品。主役の大きな数値と前期比トレンドの要約とは異なる。',
      },
    ],
    explanation:
      'ダッシュボード上部に横並びで置かれる要約タイルです。ラベル・主数値・前期間比（デルタ）の3要素で意思決定に必要な数値を即座に把握させます。',
    phrases: [
      {
        ja: 'ダッシュボード最上部にMRR・継続率・新規獲得のKPIカードを3枚並べてください',
        en: 'Place three KPI cards across the top of the dashboard for MRR, retention, and new signups.',
      },
      {
        ja: '前月比の増減バッジ（+12.4%）を右上に添えたKPIカードにしてください',
        en: 'Include a month-over-month delta badge (+12.4%) in the top right of each stat card.',
      },
    ],
  },
  {
    id: 'n-list-row',
    category: 'data',
    prompt: 'アイコン・タイトル・補足テキスト・右端の補助情報や操作ボタンを水平1行に整えた反復アイテムは？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        labelJa: 'メディアオブジェクト',
        labelEn: 'Media Object',
        diffNote: '左メディア＋右本文の汎用レイアウト概念。行全体のタップ領域や末尾アクションを含む一覧行の約束事までは指さない。',
      },
      {
        id: 'b',
        labelJa: 'リスト行（一覧アイテム）',
        labelEn: 'List Row',
      },
      {
        id: 'c',
        labelJa: 'データテーブル（ソート付き表）',
        labelEn: 'Data Table',
        diffNote: '列ヘッダーを持ち複数列を縦に厳密整列させる表。モバイルやメニューの一覧項目には重すぎる。',
      },
      {
        id: 'd',
        labelJa: 'ゼブラストライプ（縞模様行）',
        labelEn: 'Alternating Row Colors (Zebra Striping)',
        diffNote: '交互に背景色を変える「視覚スタイル」の名称であり、一覧アイテムの構造そのものではない。',
      },
    ],
    explanation:
      '設定画面・通知一覧・連絡先リストなどの最小構成単位です。左のサムネイル／アイコン、中央の主副テキスト、右のメタ情報やシェブロンで構成されます。',
    phrases: [
      {
        ja: '設定画面はアイコンと右向き矢印を備えたシンプルなリスト行で統一してください',
        en: 'Keep the settings screen consistent with clean list rows featuring a leading icon and trailing chevron.',
      },
      {
        ja: '各リスト行の右端にステータスバッジと更新日時を配置してください',
        en: 'Align the status badge and updated date to the trailing edge of each list row.',
      },
    ],
  },
  {
    id: 'n-zebra-striping',
    category: 'data',
    prompt: '一覧表の偶数行と奇数行に交互の淡い背景色を付け、横に長い行でも視線がずれにくくする視覚テクニックは？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        labelJa: 'データテーブル（ソート付き表）',
        labelEn: 'Data Table',
        diffNote: 'ソートや列整理を備えた表コンポーネント全体。交互の背景色という視覚パターンだけを指す語ではない。',
      },
      {
        id: 'b',
        labelJa: 'リスト行（一覧アイテム）',
        labelEn: 'List Row',
        diffNote: '一覧を構成する1行単位のパーツ。行同士を交互に塗り分けるスタイリング手法ではない。',
      },
      {
        id: 'c',
        labelJa: 'ゼブラストライプ（縞模様行）',
        labelEn: 'Alternating Row Colors (Zebra Striping)',
      },
      {
        id: 'd',
        labelJa: '区切り線の緩和（ボーダー弱化）',
        labelEn: 'Softened Dividers',
        diffNote: '罫線を薄く細くしてノイズを減らす手法。背景色を交互に塗って水平追従性を高める技法とは異なる。',
      },
    ],
    explanation:
      '罫線を強く引かずに横方向の視線追従（スキャナビリティ）を改善する手法です。列数が多い表やワイド画面のデータ閲覧で効果を発揮します。',
    phrases: [
      {
        ja: '列数が多く横に見失いやすいので、表にゼブラストライプを入れてください',
        en: 'Add zebra striping to the table so wide rows are easier to scan horizontally.',
      },
      {
        ja: '濃い罫線の代わりに、ごく淡いゼブラストライプで視認性を確保してください',
        en: 'Replace heavy horizontal borders with subtle alternating row colors for readability.',
      },
    ],
  },
  {
    id: 'n-activity-stream',
    category: 'data',
    prompt: '「誰が・何を・いつ行ったか」という更新ログをアバター付きで時系列フィード状に流し続けるこのUIは？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        labelJa: 'タイムライン（時系列履歴）',
        labelEn: 'Timeline',
        diffNote: '出来事を1本の軸とノードで結び工程・変遷を見せる構造。複数ユーザーの行動通知フィードとは印象が異なる。',
      },
      {
        id: 'b',
        labelJa: 'チャットバブル',
        labelEn: 'Chat Bubble',
        diffNote: '双方向の会話を左右の吹き出しで表現するUI。システムやチームのイベントログ一覧ではない。',
      },
      {
        id: 'c',
        labelJa: '無限スクロール',
        labelEn: 'Infinite Scroll',
        diffNote: 'スクロール末尾で次ページを自動取得する「読み込み方式」。ログアイテムの表現パターンではない。',
      },
      {
        id: 'd',
        labelJa: 'アクティビティストリーム',
        labelEn: 'Activity Stream',
      },
    ],
    explanation:
      'コラボツールやSaaSの管理画面で、コメント・ファイルアップロード・ステータス更新などのイベントを最新順に表示し、チームの動きを共有するUIです。',
    phrases: [
      {
        ja: '右ペインにメンバーの編集履歴を追えるアクティビティストリームを追加してください',
        en: 'Add an activity stream in the right pane to track team edits and events.',
      },
      {
        ja: 'アバター・操作内容・相対時刻（「3分前」）を1行にしたアクティビティストリームにしてください',
        en: 'Format each item in the activity stream with an avatar, action summary, and relative timestamp.',
      },
    ],
  },
];
