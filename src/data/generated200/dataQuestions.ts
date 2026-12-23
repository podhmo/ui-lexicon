import type { QuizQuestion } from '../../types/quiz';

export const GENERATED200_DATA_QUESTIONS: QuizQuestion[] = [
  {
    "id": "n-comparison-slider",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "左右のハンドルをドラッグして、同一フレームに重ねた「変更前」と「変更後」の画像を切り替えて見比べるこのUIパターンは？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "比較スライダー（Before/Afterスライダー）",
        "en": "Comparison Slider"
      },
      {
        "id": "b",
        "ja": "ウィンドウスプリッター",
        "en": "Window Splitter",
        "diffNote": "独立した2つのペインの「幅の比率」を変える部品。同一画像の重ね合わせ比較ではない。"
      },
      {
        "id": "c",
        "ja": "カルーセル",
        "en": "Carousel",
        "diffNote": "複数スライドを1枚ずつ横に送り切るUI。同一座標で前後を半分ずつ重ねて見比べられない。"
      },
      {
        "id": "d",
        "ja": "マルチサムスライダー",
        "en": "Multi-Thumb Slider",
        "diffNote": "数値の下限・上限の2点を選ぶレンジ入力。画像やビューを重ねて切り替える境界線ではない。"
      }
    ],
    "explanation": "同一サイズの2つのビュー（Before/After画像など）を重ね、中央のドラッグ可能な境界線で表示領域（clip）を伸縮させて差分を直感的に確認するUIです。",
    "phrases": [
      {
        "ja": "画像のBefore/Afterをドラッグで見比べられる比較スライダーを置いてください",
        "en": "Add a comparison slider so users can drag to compare the before and after images."
      },
      {
        "ja": "中央のハンドルを左右に動かして切り替える比較スライダーにしてください",
        "en": "Use a before/after comparison slider with a draggable vertical divider."
      }
    ]
  },
  {
    "id": "n-donut-chart",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "円グラフの中央をくり抜き、構成比を示しつつ真ん中に合計値やサマリーを重ねられるこのチャートは？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "パイチャート（円グラフ）",
        "en": "Pie Chart",
        "diffNote": "中心が塗りつぶされた円。中央の穴がないため合計KPIなどを内側に配置できない。"
      },
      {
        "id": "b",
        "ja": "ドーナツチャート",
        "en": "Donut Chart"
      },
      {
        "id": "c",
        "ja": "メーター（使用量ゲージ）",
        "en": "Meter",
        "diffNote": "単一指標が上限に対してどの位置にあるかを表す部品。複数カテゴリの構成比を分割しない。"
      },
      {
        "id": "d",
        "ja": "プログレスバー",
        "en": "Progress Bar",
        "diffNote": "処理やタスクの進行率を直線バーで示すUI。複数セグメントの割合と合計の同時表示には不向き。"
      }
    ],
    "explanation": "パイチャートの中心部を空白にしたリング状の円グラフです。角度・弧長で割合を比較できるだけでなく、中央のスペースに総数やラベルを置けるのが特徴です。",
    "phrases": [
      {
        "ja": "中央に合計金額を表示したドーナツチャートでカテゴリ構成比を見せてください",
        "en": "Show the category breakdown as a donut chart with the total amount in the center."
      },
      {
        "ja": "内訳はドーナツチャートにして、リングの太さを細めに調整してください",
        "en": "Use a donut chart for the breakdown with a slightly thinner ring width."
      }
    ]
  },
  {
    "id": "n-meter",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "既知の最小値〜最大値の範囲に対して、現在の使用量や残量・スコア水準を色分けバーで示すこのUIは？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "プログレスバー",
        "en": "Progress Bar",
        "diffNote": "完了に向かう「作業の進捗」を表すUI。ストレージ残量やCPU負荷のような静的・計測値ではない。"
      },
      {
        "id": "b",
        "ja": "ドーナツチャート",
        "en": "Donut Chart",
        "diffNote": "全体の100%を複数カテゴリで分け合う構成比チャート。単一メトリックの閾値判定が主目的ではない。"
      },
      {
        "id": "c",
        "ja": "メーター（使用量ゲージ）",
        "en": "Meter"
      },
      {
        "id": "d",
        "ja": "スライダー",
        "en": "Slider",
        "diffNote": "ユーザーがドラッグして値を変更する入力コントロール。読み取り専用の計測・使用量表示ではない。"
      }
    ],
    "explanation": "HTMLの `<meter>` 要素に相当する表示専用コンポーネントです。ディスク容量やバッテリー残量、安全域／警告域などの範囲内における現在水準を視覚化します。",
    "phrases": [
      {
        "ja": "ストレージ使用量を80%以上で警告色になるメーターで表示してください",
        "en": "Display storage usage with a meter that switches to a warning color above 80%."
      },
      {
        "ja": "ここは進行中の処理ではないので、プログレスバーではなくメーターにしてください",
        "en": "This is a current capacity reading rather than an ongoing task, so use a meter instead of a progress bar."
      }
    ]
  },
  {
    "id": "n-pie-chart",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "中心まで塗りつぶされた円を扇形に分割し、全体に対する各カテゴリの構成比を表すこのチャートは？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "ドーナツチャート",
        "en": "Donut Chart",
        "diffNote": "中央をくり抜いたリング形状。中心に余白がありテキストを重ねる点が異なる。"
      },
      {
        "id": "b",
        "ja": "積み上げ棒グラフ",
        "en": "Stacked Bar Chart",
        "diffNote": "長方形のバーを直交軸上に積む表現。複数系列や時系列推移の比較に強く円形ではない。"
      },
      {
        "id": "c",
        "ja": "ツリーマップ（面積比タイル）",
        "en": "Treemap",
        "diffNote": "矩形タイルの面積で階層や割合を示す図。扇形の角度分割ではなく四角形の入れ子で構成される。"
      },
      {
        "id": "d",
        "ja": "パイチャート（円グラフ）",
        "en": "Pie Chart"
      }
    ],
    "explanation": "全体（100%）を扇形の面積・角度で切り分けて割合を見せる基本的な円グラフです。カテゴリ数が少ない単一系列の構成比に向いています。",
    "phrases": [
      {
        "ja": "流入チャネルの割合をシンプルなパイチャートで表示してください",
        "en": "Show the acquisition channel share with a simple pie chart."
      },
      {
        "ja": "上位4項目と「その他」にまとめた円グラフ（パイチャート）にしてください",
        "en": "Group the data into the top four categories plus \"Other\" in a pie chart."
      }
    ]
  },
  {
    "id": "n-data-table",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "列ヘッダーにソート矢印を備え、数値や日付など構造化されたレコードを行と列で整理するこのUIは？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "データテーブル（ソート付き表）",
        "en": "Data Table"
      },
      {
        "id": "b",
        "ja": "ツリーグリッド（階層表）",
        "en": "Treegrid",
        "diffNote": "行の中に親子階層と展開/折りたたみトグルを持つ表。フラットなレコード一覧が主ではない。"
      },
      {
        "id": "c",
        "ja": "リスト行（一覧アイテム）",
        "en": "List Row",
        "diffNote": "1行ごとに情報を束ねる縦リスト部品。複数列での整列比較や列ヘッダーによるソートを持たない。"
      },
      {
        "id": "d",
        "ja": "ゼブラストライプ（縞模様行）",
        "en": "Alternating Row Colors (Zebra Striping)",
        "diffNote": "交互の行背景色で横視線追いを助ける「装飾手法」であり、表コンポーネント自体の名称ではない。"
      }
    ],
    "explanation": "構造化データを列ごとに揃え、ソート・フィルタ・数値の右揃えなどで横断比較しやすくした表コンポーネントです。",
    "phrases": [
      {
        "ja": "各列のヘッダーで昇順・降順にソートできるデータテーブルにしてください",
        "en": "Make it a data table where users can sort ascending or descending by column header."
      },
      {
        "ja": "金額列を右揃えにして桁比較しやすいデータテーブルを実装してください",
        "en": "Build a data table with right-aligned numeric columns for easy comparison."
      }
    ]
  },
  {
    "id": "n-treegrid",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "複数列のテーブル構造を保ちながら、行ごとに親子階層を展開・折りたたみできるこのUIは？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "データテーブル（ソート付き表）",
        "en": "Data Table",
        "diffNote": "原則フラットな行の集合。行のネストや展開トグルによる親子階層の表現がない。"
      },
      {
        "id": "b",
        "ja": "ツリーグリッド（階層表）",
        "en": "Treegrid"
      },
      {
        "id": "c",
        "ja": "ツリービュー（階層リスト）",
        "en": "Tree View",
        "diffNote": "単一カラムの階層リスト。サイズ・更新日・ステータスなど複数列のグリッドを持たない。"
      },
      {
        "id": "d",
        "ja": "アコーディオン",
        "en": "Accordion",
        "diffNote": "見出しの下に任意コンテンツを縦に展開する部品。多列テーブルの行と列を揃えて比較できない。"
      }
    ],
    "explanation": "ツリービュー（親子階層の開閉）とデータグリッド（複数列での比較）を融合したUIです。予算の内訳表やファイル一覧などに使われます。",
    "phrases": [
      {
        "ja": "部門→チームの階層を展開でき、横に金額と人数も並ぶツリーグリッドにしてください",
        "en": "Use a treegrid so department and team rows can expand while keeping amount and headcount columns aligned."
      },
      {
        "ja": "複数列のまま親子行を折りたためるツリーグリッドで表現してください",
        "en": "Represent this as a treegrid with expandable parent-child rows across multiple columns."
      }
    ]
  },
  {
    "id": "n-tree-view",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "インデントと開閉矢印を使い、フォルダとファイルのような親子階層を単一列で示すこのUIは？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "ツリーグリッド（階層表）",
        "en": "Treegrid",
        "diffNote": "複数列の属性セルを並べる表形式。単一列のシンプルな階層ナビゲーションではない。"
      },
      {
        "id": "b",
        "ja": "アコーディオン",
        "en": "Accordion",
        "diffNote": "同列に並んだ複数セクションを開閉する部品。通常は深い入れ子構造（インデント階層）を表現しない。"
      },
      {
        "id": "c",
        "ja": "ツリービュー（階層リスト）",
        "en": "Tree View"
      },
      {
        "id": "d",
        "ja": "ディスクロージャー（単一開閉）",
        "en": "Disclosure",
        "diffNote": "1つの詳細領域を開閉するだけの最小構成。親子ノードを再帰的にたどるリストではない。"
      }
    ],
    "explanation": "ネストした階層構造をインデントとトグルで直感的に閲覧・選択するリストです。サイドバーのディレクトリ構成やドキュメント目次に適しています。",
    "phrases": [
      {
        "ja": "左サイドバーにフォルダ構成をたどれるツリービューを配置してください",
        "en": "Place a tree view in the left sidebar for navigating the folder hierarchy."
      },
      {
        "ja": "矢印キーでも親子ノードを移動・開閉できるツリービューにしてください",
        "en": "Make it an accessible tree view that supports expanding and collapsing nodes with arrow keys."
      }
    ]
  },
  {
    "id": "n-disclosure",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "単一のトリガーを押して、補足情報や詳細設定など1つの隠し領域だけを表示・非表示にするこのUIは？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "ディスクロージャー（単一開閉）",
        "en": "Disclosure"
      },
      {
        "id": "b",
        "ja": "アコーディオン",
        "en": "Accordion",
        "diffNote": "複数の開閉見出しを1セットに積み重ねた構造。単一のトグル＆パネルではない。"
      },
      {
        "id": "c",
        "ja": "ポップオーバー",
        "en": "Popover",
        "diffNote": "既存レイアウトの上に浮いて重なるオーバーレイ。周囲の要素を下に押し下げて展開しない。"
      },
      {
        "id": "d",
        "ja": "ドロップダウンメニュー",
        "en": "Dropdown Menu",
        "diffNote": "アクションや選択肢をフローティング表示するメニュー。本文フロー内の詳細開示ではない。"
      }
    ],
    "explanation": "HTMLの `<details>` / `<summary>` に対応する最小単位の開閉UIです。普段使わない高度な設定などを畳んで認知負荷を下げます。",
    "phrases": [
      {
        "ja": "「詳細設定を表示」というディスクロージャーの中に上級者向け項目を畳んでください",
        "en": "Collapse the advanced options inside a \"Show advanced settings\" disclosure."
      },
      {
        "ja": "複数見出しのアコーディオンではなく、単体のディスクロージャーで十分です",
        "en": "A single disclosure widget is enough here rather than a full accordion."
      }
    ]
  },
  {
    "id": "n-avatar-group",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "複数の丸いプロフィール画像を少しずつ重ねて横並びにし、はみ出た人数を「+N」で畳むこのUIは？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "プレゼンスインジケーター",
        "en": "Presence Indicator",
        "diffNote": "オンライン／離席中など単一ユーザーの在席状態を示す小ドット。複数メンバーの重なり表示ではない。"
      },
      {
        "id": "b",
        "ja": "バッジ",
        "en": "Badge",
        "diffNote": "未読件数やラベルを小さく示す装飾タグ。メンバーの顔写真やイニシャルを重ねた集合体ではない。"
      },
      {
        "id": "c",
        "ja": "アバターグループ（重なりアイコン）",
        "en": "Avatar Group"
      },
      {
        "id": "d",
        "ja": "メディアオブジェクト",
        "en": "Media Object",
        "diffNote": "左の画像と右のテキスト説明を並べるレイアウト部品。複数アイコンの重複スタックではない。"
      }
    ],
    "explanation": "ネガティブマージンで複数のアバターを重ね、省スペースで参加者・共同編集者・チームメンバーの存在感と人数（+N）を伝えるUIです。",
    "phrases": [
      {
        "ja": "カードの右下に共同編集者のアバターグループを配置して、4人目以降は「+N」にしてください",
        "en": "Place a collaborator avatar group at the bottom right of the card and collapse overflow into \"+N\"."
      },
      {
        "ja": "各アイコンに白枠を付けて重なりをくっきりさせたアバターグループにしてください",
        "en": "Add white rings around each item in the avatar group so the overlap stays crisp."
      }
    ]
  },
  {
    "id": "n-heatmap",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "行×列のマス目（グリッド）の色の濃淡だけで、数値の大小や活動の偏りを直感的に示すこの図表は？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "カレンダービュー",
        "en": "Calendar View",
        "diffNote": "各マスに日付と予定テキストを載せるUI。色の濃淡でデータ密度を可視化するのが主目的ではない。"
      },
      {
        "id": "b",
        "ja": "ヒートマップ（濃淡グリッド）",
        "en": "Heatmap"
      },
      {
        "id": "c",
        "ja": "スパークライン（極小折れ線）",
        "en": "Sparkline",
        "diffNote": "1系列の連続推移を細長い極小グラフで示す表現。2次元マトリクスの色濃淡ではない。"
      },
      {
        "id": "d",
        "ja": "ツリーマップ（面積比タイル）",
        "en": "Treemap",
        "diffNote": "タイルの「面積の大きさ」で量を表す図。均等サイズのグリッドを濃淡だけで比較しない。"
      }
    ],
    "explanation": "2つの軸（例：曜日×時間帯、週×曜日）の交差セルを値の大きさに応じて色分けするビジュアライゼーションです。GitHubのコントリビューショングラフが代表例です。",
    "phrases": [
      {
        "ja": "曜日×時間帯のアクセス集中度をヒートマップで可視化してください",
        "en": "Visualize traffic density by day of week and hour using a heatmap."
      },
      {
        "ja": "コントリビューション履歴を5段階の濃淡ヒートマップで表示してください",
        "en": "Show the contribution history as a five-level intensity heatmap."
      }
    ]
  },
  {
    "id": "n-stacked-bar-chart",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "1本の棒を複数の色分けセグメントに積み上げ、カテゴリ別の「内訳」と「合計」を同時に比較するこのチャートは？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "パイチャート（円グラフ）",
        "en": "Pie Chart",
        "diffNote": "単一時点の割合を円で見せる図。複数月・複数グループの合計量と内訳を並べて比較できない。"
      },
      {
        "id": "b",
        "ja": "ドーナツチャート",
        "en": "Donut Chart",
        "diffNote": "中心を抜いた円グラフ。複数カテゴリの総量変化を横軸に並べて追う用途には向かない。"
      },
      {
        "id": "c",
        "ja": "積み上げ棒グラフ",
        "en": "Stacked Bar Chart"
      },
      {
        "id": "d",
        "ja": "ツリーマップ（面積比タイル）",
        "en": "Treemap",
        "diffNote": "全体面積を矩形タイルで敷き詰める階層図。直交軸に沿って棒の高さを比べる形式ではない。"
      }
    ],
    "explanation": "棒グラフの各バーを要素ごとに分割して縦（または横）に積み上げたグラフです。月次売上のチャネル内訳と総売上の推移を一度に確認できます。",
    "phrases": [
      {
        "ja": "月別の売上推移をプラン別の積み上げ棒グラフで表示してください",
        "en": "Show monthly revenue as a stacked bar chart broken down by plan."
      },
      {
        "ja": "100%積み上げ棒グラフにして、構成比の推移を見やすくしてください",
        "en": "Switch to a 100% stacked bar chart to highlight shifts in composition over time."
      }
    ]
  },
  {
    "id": "n-treemap",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "長方形の領域を入れ子の矩形タイルに分割し、各タイルの「面積の大きさ」で比率や規模を示すこのチャートは？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "弁当グリッド（Bento Grid）",
        "en": "Bento Grid",
        "diffNote": "機能紹介やダッシュボードの見栄え用の非対称レイアウト。数値に比例してタイル面積が決まらない。"
      },
      {
        "id": "b",
        "ja": "パイチャート（円グラフ）",
        "en": "Pie Chart",
        "diffNote": "円を扇形で割る表現。カテゴリ数が多くなると極細の扇形ができてラベルが重なりやすい。"
      },
      {
        "id": "c",
        "ja": "ヒートマップ（濃淡グリッド）",
        "en": "Heatmap",
        "diffNote": "同じ大きさのマス目を色の濃淡で比較する表。値に比例してタイルの縦横サイズが変わらない。"
      },
      {
        "id": "d",
        "ja": "ツリーマップ（面積比タイル）",
        "en": "Treemap"
      }
    ],
    "explanation": "データ量に比例した大きさの四角形を隙間なく敷き詰めるチャートです。ポートフォリオの構成比やディスク使用量の内訳など、多数項目の比較に優れます。",
    "phrases": [
      {
        "ja": "ポートフォリオの銘柄比率を面積でわかるツリーマップで表示してください",
        "en": "Display portfolio allocations as a treemap sized by market value."
      },
      {
        "ja": "カテゴリごとに大枠を分けたツリーマップで予算配分を比較できるようにしてください",
        "en": "Use a grouped treemap so users can compare budget allocation across categories by area."
      }
    ]
  },
  {
    "id": "n-kpi-card",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "指標名・大きな現在値・前期比の増減バッジをコンパクトな1枚の枠にまとめたダッシュボードの定番部品は？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "KPIカード（指標カード）",
        "en": "KPI Card (Stat Card)"
      },
      {
        "id": "b",
        "ja": "スパークライン（極小折れ線）",
        "en": "Sparkline",
        "diffNote": "推移を示す「極小グラフ単体」のこと。指標名や大きな現在値・比較バッジを含む枠全体ではない。"
      },
      {
        "id": "c",
        "ja": "カードグリッド",
        "en": "Card Grid",
        "diffNote": "カードを格子状に並べる「レイアウト構造」。1枚ごとの数値・前期比の表現パターンではない。"
      },
      {
        "id": "d",
        "ja": "メーター（使用量ゲージ）",
        "en": "Meter",
        "diffNote": "上限値に対する現在位置をゲージバーで示す部品。主役の大きな数値と前期比トレンドの要約とは異なる。"
      }
    ],
    "explanation": "ダッシュボード上部に横並びで置かれる要約タイルです。ラベル・主数値・前期間比（デルタ）の3要素で意思決定に必要な数値を即座に把握させます。",
    "phrases": [
      {
        "ja": "ダッシュボード最上部にMRR・継続率・新規獲得のKPIカードを3枚並べてください",
        "en": "Place three KPI cards across the top of the dashboard for MRR, retention, and new signups."
      },
      {
        "ja": "前月比の増減バッジ（+12.4%）を右上に添えたKPIカードにしてください",
        "en": "Include a month-over-month delta badge (+12.4%) in the top right of each stat card."
      }
    ]
  },
  {
    "id": "n-list-row",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "アイコン・タイトル・補足テキスト・右端の補助情報や操作ボタンを水平1行に整えた反復アイテムは？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "メディアオブジェクト",
        "en": "Media Object",
        "diffNote": "左メディア＋右本文の汎用レイアウト概念。行全体のタップ領域や末尾アクションを含む一覧行の約束事までは指さない。"
      },
      {
        "id": "b",
        "ja": "リスト行（一覧アイテム）",
        "en": "List Row"
      },
      {
        "id": "c",
        "ja": "データテーブル（ソート付き表）",
        "en": "Data Table",
        "diffNote": "列ヘッダーを持ち複数列を縦に厳密整列させる表。モバイルやメニューの一覧項目には重すぎる。"
      },
      {
        "id": "d",
        "ja": "ゼブラストライプ（縞模様行）",
        "en": "Alternating Row Colors (Zebra Striping)",
        "diffNote": "交互に背景色を変える「視覚スタイル」の名称であり、一覧アイテムの構造そのものではない。"
      }
    ],
    "explanation": "設定画面・通知一覧・連絡先リストなどの最小構成単位です。左のサムネイル／アイコン、中央の主副テキスト、右のメタ情報やシェブロンで構成されます。",
    "phrases": [
      {
        "ja": "設定画面はアイコンと右向き矢印を備えたシンプルなリスト行で統一してください",
        "en": "Keep the settings screen consistent with clean list rows featuring a leading icon and trailing chevron."
      },
      {
        "ja": "各リスト行の右端にステータスバッジと更新日時を配置してください",
        "en": "Align the status badge and updated date to the trailing edge of each list row."
      }
    ]
  },
  {
    "id": "n-zebra-striping",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "一覧表の偶数行と奇数行に交互の淡い背景色を付け、横に長い行でも視線がずれにくくする視覚テクニックは？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "データテーブル（ソート付き表）",
        "en": "Data Table",
        "diffNote": "ソートや列整理を備えた表コンポーネント全体。交互の背景色という視覚パターンだけを指す語ではない。"
      },
      {
        "id": "b",
        "ja": "リスト行（一覧アイテム）",
        "en": "List Row",
        "diffNote": "一覧を構成する1行単位のパーツ。行同士を交互に塗り分けるスタイリング手法ではない。"
      },
      {
        "id": "c",
        "ja": "ゼブラストライプ（縞模様行）",
        "en": "Alternating Row Colors (Zebra Striping)"
      },
      {
        "id": "d",
        "ja": "区切り線の緩和（ボーダー弱化）",
        "en": "Softened Dividers",
        "diffNote": "罫線を薄く細くしてノイズを減らす手法。背景色を交互に塗って水平追従性を高める技法とは異なる。"
      }
    ],
    "explanation": "罫線を強く引かずに横方向の視線追従（スキャナビリティ）を改善する手法です。列数が多い表やワイド画面のデータ閲覧で効果を発揮します。",
    "phrases": [
      {
        "ja": "列数が多く横に見失いやすいので、表にゼブラストライプを入れてください",
        "en": "Add zebra striping to the table so wide rows are easier to scan horizontally."
      },
      {
        "ja": "濃い罫線の代わりに、ごく淡いゼブラストライプで視認性を確保してください",
        "en": "Replace heavy horizontal borders with subtle alternating row colors for readability."
      }
    ]
  },
  {
    "id": "n-activity-stream",
    "kind": "naming",
    "category": "データ表示",
    "prompt": "「誰が・何を・いつ行ったか」という更新ログをアバター付きで時系列フィード状に流し続けるこのUIは？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "タイムライン（時系列履歴）",
        "en": "Timeline",
        "diffNote": "出来事を1本の軸とノードで結び工程・変遷を見せる構造。複数ユーザーの行動通知フィードとは印象が異なる。"
      },
      {
        "id": "b",
        "ja": "チャットバブル",
        "en": "Chat Bubble",
        "diffNote": "双方向の会話を左右の吹き出しで表現するUI。システムやチームのイベントログ一覧ではない。"
      },
      {
        "id": "c",
        "ja": "無限スクロール",
        "en": "Infinite Scroll",
        "diffNote": "スクロール末尾で次ページを自動取得する「読み込み方式」。ログアイテムの表現パターンではない。"
      },
      {
        "id": "d",
        "ja": "アクティビティストリーム",
        "en": "Activity Stream"
      }
    ],
    "explanation": "コラボツールやSaaSの管理画面で、コメント・ファイルアップロード・ステータス更新などのイベントを最新順に表示し、チームの動きを共有するUIです。",
    "phrases": [
      {
        "ja": "右ペインにメンバーの編集履歴を追えるアクティビティストリームを追加してください",
        "en": "Add an activity stream in the right pane to track team edits and events."
      },
      {
        "ja": "アバター・操作内容・相対時刻（「3分前」）を1行にしたアクティビティストリームにしてください",
        "en": "Format each item in the activity stream with an avatar, action summary, and relative timestamp."
      }
    ]
  }
];
