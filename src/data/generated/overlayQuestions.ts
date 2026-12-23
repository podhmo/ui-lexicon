import type { GeneratedQuizQuestion } from './generatedTypes';

export const OVERLAY_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-bottom-sheet',
    category: 'モーダル・メニュー',
    prompt: '画面下端からせり上がり、上部につまみ（グラバー）を備えて背景を薄暗くするUIパーツは何ですか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'ボトムシート', en: 'Bottom Sheet' },
      {
        id: 'b',
        label: 'ドロワー（サイドシート）',
        en: 'Drawer (Side Sheet)',
        diffNote: '左右の端から横方向にスライドして出てくる。下端から立ち上がるのはボトムシート。',
      },
      {
        id: 'c',
        label: 'アラートダイアログ',
        en: 'Alert Dialog',
        diffNote: '画面中央に小さく出て即座の判断（削除・破棄など）を迫る確認箱。下端密着ではない。',
      },
      {
        id: 'd',
        label: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: '画面中央に浮かぶ汎用的なオーバーレイ枠。モバイルの親指操作を想定した下端出現は別物。',
      },
    ],
    explanation:
      'ボトムシートは主にモバイルやレスポンシブ画面で、画面下端からスライドインするパネルです。上部中央のグラバーでスワイプ開閉でき、共有メニューや絞り込み条件などの補足操作を親指圏内に収めます。',
    phrases: [
      {
        ja: 'スマホではフィルターをモーダルではなくボトムシートで出して',
        en: 'On mobile, open the filters in a bottom sheet instead of a modal',
      },
      {
        ja: 'ボトムシートを下にスワイプしたら閉じられるようにしよう',
        en: 'Let users swipe down on the bottom sheet to dismiss it',
      },
    ],
  },
  {
    id: 'n-lightbox',
    category: 'モーダル・メニュー',
    prompt: '暗転した背景の中央に写真や画像を大きく表示し、閉じるボタンや前後送りで鑑賞に集中させるUIパーツは何ですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        label: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: 'フォームや設定など汎用コンテンツ用の白い枠。画像鑑賞に特化した暗転拡大表示ではない。',
      },
      { id: 'b', label: 'ライトボックス', en: 'Lightbox' },
      {
        id: 'c',
        label: 'カルーセル',
        en: 'Carousel',
        diffNote: 'ページ内に埋め込まれた横スライドUI。画面全体を暗転して拡大オーバーレイする仕組みではない。',
      },
      {
        id: 'd',
        label: '比較スライダー',
        en: 'Comparison Slider',
        diffNote: '2枚の画像を縦線で左右に仕切って見比べる部品。単一画像の暗転ズームとは用途が異なる。',
      },
    ],
    explanation:
      'ライトボックスはサムネイルをクリックした際に周囲を暗く落とし、画像や動画を画面いっぱいに拡大表示するオーバーレイです。ギャラリーでは前後切り替えやキャプション表示、拡大縮小と組み合わせて使われます。',
    phrases: [
      {
        ja: '記事内の画像をクリックしたらライトボックスで拡大したい',
        en: 'Clicking an inline image should open it in a lightbox',
      },
      {
        ja: 'ライトボックスの右上に閉じるボタン、左右に送り矢印を置いて',
        en: 'Put a close button in the top-right and prev/next arrows in the lightbox',
      },
    ],
  },
  {
    id: 'n-alert-dialog',
    category: 'モーダル・メニュー',
    prompt: '背景操作を完全にブロックし、破壊的操作や重要な警告に対して明確な二択の判断を求める中央のUIパーツは何ですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        label: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: '編集フォームや詳細閲覧など幅広い用途に使う汎用枠。背景クリックで閉じない強制確認に特化したものがアラートダイアログ。',
      },
      {
        id: 'b',
        label: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: 'ページ本文の流れの中に埋め込む通知帯。作業を強制中断してモーダルで二択を迫るものではない。',
      },
      { id: 'c', label: 'アラートダイアログ', en: 'Alert Dialog' },
      {
        id: 'd',
        label: 'トースト',
        en: 'Toast',
        diffNote: '画面隅に数秒だけ出て自動で消える完了通知。ユーザーの選択を強制して作業を止めることはしない。',
      },
    ],
    explanation:
      'アラートダイアログはデータ削除や未保存の破棄など、取り返しのつかない操作の直前に割り込む確認用モーダルです。原則として背景クリックやEscだけで安易に消さず、キャンセルと実行ボタンの明示選択を促します。',
    phrases: [
      {
        ja: '削除前にアラートダイアログを挟んで誤操作を防ごう',
        en: 'Add an alert dialog before deletion to prevent accidental clicks',
      },
      {
        ja: 'アラートダイアログの実行ボタンは赤の破壊的スタイルにして',
        en: 'Style the confirm button in the alert dialog as destructive red',
      },
    ],
  },
  {
    id: 'n-popover',
    category: 'モーダル・メニュー',
    prompt: 'ボタンなどの要素を起点に小さな吹き出し状で開き、入力や切り替えなどの対話的な中身を持てるUIパーツは何ですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        label: 'ツールチップ',
        en: 'Tooltip',
        diffNote: 'ホバーで出る読み取り専用の短い説明。ボタンやスイッチなど操作できる要素を中に入れない。',
      },
      {
        id: 'b',
        label: 'ドロップダウンメニュー',
        en: 'Dropdown Menu',
        diffNote: '縦並びの選択肢やコマンド一覧を選ぶリスト特化型。フォームやトグルなど自由な部品を詰めるのはポップオーバー。',
      },
      {
        id: 'c',
        label: 'コンテキストメニュー（右クリックメニュー）',
        en: 'Contextual Menu',
        diffNote: '右クリック座標に出現する対象固有のアクション一覧。トリガー要素に矢印で紐づく設定パネルとは別物。',
      },
      { id: 'd', label: 'ポップオーバー', en: 'Popover' },
    ],
    explanation:
      'ポップオーバーは特定のトリガー要素の近くに浮かび上がる、軽量で非モーダルなパネルです。ツールチップと異なりクリックやタップで開き、内部にフォーム・トグル・カラーピッカーなどのインタラクティブなUIを配置できます。',
    phrases: [
      {
        ja: '共有設定は画面遷移させず、ボタン横のポップオーバーで完結させて',
        en: 'Handle share settings in a popover next to the button without navigating away',
      },
      {
        ja: '外をクリックしたらポップオーバーが自動で閉じるようにして',
        en: 'Close the popover automatically when clicking outside',
      },
    ],
  },
  {
    id: 'n-bubble-menu',
    category: 'モーダル・メニュー',
    prompt: 'テキストを選択した瞬間に選択範囲の真上へ浮かび上がり、太字やリンクなどの書式操作を提供するUIパーツは何ですか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'バブルメニュー', en: 'Bubble Menu' },
      {
        id: 'b',
        label: 'バルクアクションバー（一括操作バー）',
        en: 'Bulk Action Bar',
        diffNote: 'テーブルや一覧で複数行をチェックした際に画面下部などに固定出現するバー。選択テキスト直上には出ない。',
      },
      {
        id: 'c',
        label: 'コンテキストメニュー（右クリックメニュー）',
        en: 'Contextual Menu',
        diffNote: '右クリックで開く縦長リスト。文字選択だけで真上に横並びアイコンが出る書式ツールとは異なる。',
      },
      {
        id: 'd',
        label: 'フローティングツールバー',
        en: 'Floating Toolbar',
        diffNote: '画面の決まった隅や下部中央に常駐してキャンバス全体を操作する帯。選択範囲に追従して浮かぶものではない。',
      },
    ],
    explanation:
      'バブルメニュー（フローティング書式メニュー）は、エディタ上で文字列をドラッグ選択したときに選択箇所の直上に現れるコンパクトな横並びバーです。視線を動かさず太字・斜体・リンク挿入などを素早く適用できます。',
    phrases: [
      {
        ja: '文字を選択したら真上にバブルメニューが出るエディタにしたい',
        en: 'Show a bubble menu directly above selected text in the editor',
      },
      {
        ja: 'バブルメニューには太字・斜体・下線・リンクの4つだけ入れて',
        en: 'Keep only bold, italic, underline, and link in the bubble menu',
      },
    ],
  },
  {
    id: 'n-split-button',
    category: 'モーダル・メニュー',
    prompt: '1つのボタンが縦線で2つに分かれ、左が即座の既定アクション、右の下向き矢印が関連メニューを開くUIパーツは何ですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        label: 'メニューボタン',
        en: 'Menu Button',
        diffNote: 'ボタン全体が1つのトリガーで、押すと必ずメニューが開く。ワンクリックで主アクションを即実行する左側がない。',
      },
      { id: 'b', label: 'スプリットボタン', en: 'Split Button' },
      {
        id: 'c',
        label: 'セグメントコントロール',
        en: 'Segmented Control',
        diffNote: '並列のタブや表示モードを切り替えて選択状態を維持する部品。主操作と追加メニューの分割ではない。',
      },
      {
        id: 'd',
        label: 'ドロップダウンメニュー',
        en: 'Dropdown Menu',
        diffNote: 'トリガーの下に展開されるリストそのものを指す。即実行ボタンと矢印部が一体になった複合ボタンではない。',
      },
    ],
    explanation:
      'スプリットボタンは、最もよく使う既定アクション（例：保存・公開）を左側の主領域に割り当てつつ、右側の小さな矢印領域から「下書き保存」「予約公開」などの派生アクションを展開できる効率的なコントロールです。',
    phrases: [
      {
        ja: '公開ボタンは予約公開も選べるようにスプリットボタンにして',
        en: 'Turn Publish into a split button so users can also schedule posts',
      },
      {
        ja: 'スプリットボタンの左右の境界線を少しはっきりさせて押し間違いを防いで',
        en: 'Make the divider in the split button clearer to avoid misclicks',
      },
    ],
  },
  {
    id: 'n-modal-dialog',
    category: 'モーダル・メニュー',
    prompt: '背面を暗転させて操作を制限し、画面中央に浮かんでフォーム入力や詳細確認など幅広い作業を行わせるUIパーツは何ですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        label: 'アラートダイアログ',
        en: 'Alert Dialog',
        diffNote: '削除確認などの緊急・破壊的な二択判断に特化した狭い確認箱。汎用的な入力フォームなどを載せるのはモーダルダイアログ。',
      },
      {
        id: 'b',
        label: 'ドロワー（サイドシート）',
        en: 'Drawer (Side Sheet)',
        diffNote: '画面の左右端から縦長にスライドインするパネル。画面中央に独立した箱として浮かぶものではない。',
      },
      { id: 'c', label: 'モーダルダイアログ', en: 'Modal Dialog' },
      {
        id: 'd',
        label: 'ボトムシート',
        en: 'Bottom Sheet',
        diffNote: '画面下端に密着してせり上がるパネル。デスクトップ中心の中央配置オーバーレイとは異なる。',
      },
    ],
    explanation:
      'モーダルダイアログは現在の画面を離れずに、新規作成フォーム・詳細プレビュー・設定変更などのタスクに集中させる中央配置のオーバーレイです。閉じるボタン・キャンセル・確定の導線を備え、背面操作をブロックします。',
    phrases: [
      {
        ja: 'ユーザー招待はページ遷移せずモーダルダイアログで開いて',
        en: 'Open the invite form in a modal dialog instead of a new page',
      },
      {
        ja: 'モーダルダイアログ表示中は背景のスクロールをロックして',
        en: 'Lock background scrolling while the modal dialog is open',
      },
    ],
  },
  {
    id: 'n-drawer',
    category: 'モーダル・メニュー',
    prompt: '画面の左右端からスライドインして縦いっぱいに展開し、詳細編集やフィルターを収めるパネルは何ですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        label: 'ボトムシート',
        en: 'Bottom Sheet',
        diffNote: '画面下端から上方向に出てくる。左右端から高さフルで引き出すのはドロワー。',
      },
      {
        id: 'b',
        label: 'サイドバーシェル',
        en: 'Sidebar Shell',
        diffNote: 'ページ構造として常時左側に固定されているナビゲーション枠。必要に応じて一時的に重ねて出すパネルではない。',
      },
      {
        id: 'c',
        label: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: '画面中央に浮かぶ箱型オーバーレイ。左右の端を起点に縦長に引き出す構造ではない。',
      },
      { id: 'd', label: 'ドロワー（サイドシート）', en: 'Drawer (Side Sheet)' },
    ],
    explanation:
      'ドロワー（サイドシート）は画面の左端または右端からスライドして現れる縦長パネルです。一覧画面の文脈を背後に残しながら、詳細情報の閲覧・編集フォーム・高度な絞り込み条件などの情報量が多いUIを収めるのに向いています。',
    phrases: [
      {
        ja: '行をクリックしたら右側からドロワーを開いて詳細を表示して',
        en: 'Open a right-side drawer with item details when a row is clicked',
      },
      {
        ja: 'デスクトップではドロワー、スマホではボトムシートに切り替えたい',
        en: 'Use a drawer on desktop and switch to a bottom sheet on mobile',
      },
    ],
  },
  {
    id: 'n-command-palette',
    category: 'モーダル・メニュー',
    prompt: 'キーボードショートカット（⌘Kなど）で中央上部に呼び出し、ページ移動や操作実行を文字入力だけで完結させるUIは何ですか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'コマンドパレット（⌘K）', en: 'Command Palette' },
      {
        id: 'b',
        label: 'スポットライト検索',
        en: 'Spotlight Search',
        diffNote: 'ファイルやコンテンツの横断検索が主目的。アプリ内の操作実行・ショートカット一覧まで担うのはコマンドパレット。',
      },
      {
        id: 'c',
        label: 'オートコンプリート検索',
        en: 'Autocomplete Search',
        diffNote: 'ヘッダー等の通常の検索窓の下に候補を出す部品。画面全体をオーバーレイしてキーボードでコマンド実行する枠ではない。',
      },
      {
        id: 'd',
        label: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: '汎用的な中央ダイアログ。入力欄＋グループ化されたアクション候補＋ショートカットバッジの定型とは別物。',
      },
    ],
    explanation:
      'コマンドパレットは⌘KやCtrl+Kで瞬時に開くキーボード中心のランチャーです。曖昧検索で画面遷移・設定変更・新規作成などのコマンドを絞り込み、各行にショートカットキーを表示してパワーユーザーの操作を高速化します。',
    phrases: [
      {
        ja: '⌘Kで開くコマンドパレットにテーマ切替と新規作成を入れて',
        en: 'Add theme switching and create actions to the ⌘K command palette',
      },
      {
        ja: 'コマンドパレットの各行の右端にショートカットキーを表示して',
        en: 'Show keyboard shortcut hints on the right side of each command palette row',
      },
    ],
  },
  {
    id: 'n-context-menu',
    category: 'モーダル・メニュー',
    prompt: '特定の要素上で右クリック（または長押し）した位置に出現し、その対象に対する操作一覧を並べるUIパーツは何ですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        label: 'ドロップダウンメニュー（プルダウン）',
        en: 'Dropdown Menu',
        diffNote: '決まったトリガーボタンの直下に開くメニュー。カーソル座標を起点に右クリックで開くものではない。',
      },
      { id: 'b', label: 'コンテキストメニュー（右クリックメニュー）', en: 'Contextual Menu' },
      {
        id: 'c',
        label: 'ポップオーバー',
        en: 'Popover',
        diffNote: 'ボタンに紐づけてフォームやトグルなど自由な中身を出す吹き出し。右クリック座標に出る操作リストではない。',
      },
      {
        id: 'd',
        label: 'バブルメニュー',
        en: 'Bubble Menu',
        diffNote: 'テキスト選択範囲の真上に自動で浮かぶ横並びの書式バー。右クリックで縦に開く項目リストではない。',
      },
    ],
    explanation:
      'コンテキストメニュー（右クリックメニュー）は、クリックした対象の「文脈（コンテキスト）」に応じた操作（コピー・複製・削除など）をポインター位置に展開します。区切り線やショートカット表記を添えて一覧性を高めます。',
    phrases: [
      {
        ja: 'キャンバス上の要素を右クリックしたらコンテキストメニューを出して',
        en: 'Show a contextual menu when right-clicking an item on the canvas',
      },
      {
        ja: '削除だけ赤字にしてコンテキストメニューの一番下に区切り線で分けよう',
        en: 'Put Delete at the bottom of the contextual menu in red below a divider',
      },
    ],
  },
  {
    id: 'n-dropdown-menu',
    category: 'モーダル・メニュー',
    prompt: '画面上のボタンや項目をクリックすると直下に縦長リストとして展開され、選択肢や操作を選ぶ定番UIパーツは何ですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        label: 'メニューボタン',
        en: 'Menu Button',
        diffNote: 'リストを開く「ボタン側」の呼び方。直下に垂れ下がる縦長リスト全体を指すのがドロップダウンメニュー。',
      },
      {
        id: 'b',
        label: 'メガメニュー',
        en: 'Mega Menu',
        diffNote: '画面幅いっぱいに複数カラムでカテゴリやバナーを並べる巨大なナビゲーションパネル。単列の小さなリストではない。',
      },
      { id: 'c', label: 'ドロップダウンメニュー（プルダウン）', en: 'Dropdown Menu' },
      {
        id: 'd',
        label: 'コンテキストメニュー（右クリックメニュー）',
        en: 'Contextual Menu',
        diffNote: '右クリックや長押しでカーソル位置に出現するメニュー。トリガーボタンの直下に開くものではない。',
      },
    ],
    explanation:
      'ドロップダウンメニュー（プルダウン）は、トリガー要素の真下（スペース不足時は上）に縦一列で展開するメニューパネルです。項目グループを区切り線で整理し、チェックマークやショートカット表示を添えることもあります。',
    phrases: [
      {
        ja: '並び替えはボタン直下のドロップダウンメニューで選べるようにして',
        en: 'Let users pick the sort order from a dropdown menu under the button',
      },
      {
        ja: '画面下端に近いときはドロップダウンメニューが上向きに開くようにして',
        en: 'Flip the dropdown menu upward when it is near the bottom edge',
      },
    ],
  },
  {
    id: 'n-menu-button',
    category: 'モーダル・メニュー',
    prompt: 'ラベルと下向きシェブロンが一体化し、ボタン全体を押すと必ず関連アクションの一覧が開くUIパーツは何ですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        label: 'スプリットボタン',
        en: 'Split Button',
        diffNote: '左側の主操作と右側の矢印ボタンが縦線で分離されている。全体が1つのトリガーなのはメニューボタン。',
      },
      {
        id: 'b',
        label: 'ドロップダウンメニュー（プルダウン）',
        en: 'Dropdown Menu',
        diffNote: '開いた後に表示される縦長のリストパネル自体を指す。その引き金となるボタン本体がメニューボタン。',
      },
      {
        id: 'c',
        label: 'ミートボールメニュー（横3点）',
        en: 'Meatball Menu',
        diffNote: 'テキストを持たず横並びの3点リーダー（…）だけで省スペースに収めるアイコン型ボタン。',
      },
      { id: 'd', label: 'メニューボタン', en: 'Menu Button' },
    ],
    explanation:
      'メニューボタンは明確なラベルと下向き矢印（シェブロン）を備え、クリックすると必ず操作リストを開く単一トリガーのボタンです。スプリットボタンと違って誤クリックの心配がなく、アクション群をまとめて提示できます。',
    phrases: [
      {
        ja: 'エクスポート形式が3つあるからメニューボタンにまとめよう',
        en: 'Group the three export formats under a single menu button',
      },
      {
        ja: 'ここは即実行させずに必ず選ばせたいのでメニューボタンにして',
        en: 'Use a menu button here so users always choose an option explicitly',
      },
    ],
  },
  {
    id: 'n-submenu',
    category: 'モーダル・メニュー',
    prompt: 'メニュー内の「›」付き項目にホバーまたはフォーカスすると、その真横へ第2階層のリストが展開されるUIは何ですか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'サブメニュー（横展開メニュー）', en: 'Submenu' },
      {
        id: 'b',
        label: 'カスケーダー',
        en: 'Cascader',
        diffNote: '都道府県＞市区町村のような階層データを「入力値」として選ぶフォーム部品。操作メニューの横展開ではない。',
      },
      {
        id: 'c',
        label: 'ドリルダウンメニュー（同枠切替）',
        en: 'Drill-Down Menu',
        diffNote: '同じパネル枠の中身を差し替えて下層へ潜る方式。真横に別パネルを重ねて開くものではない。',
      },
      {
        id: 'd',
        label: 'メガメニュー',
        en: 'Mega Menu',
        diffNote: 'グローバルナビ下部に全幅の複数カラムを一度に開く大型パネル。階層項目から横に連鎖展開するものではない。',
      },
    ],
    explanation:
      'サブメニュー（横展開メニュー）は、親メニュー項目を起点に隣接する別パネルとして第2・第3階層の選択肢を開きます。デスクトップで階層を保ったまま操作を整理できますが、階層が深くなりすぎると操作しづらくなるため通常は2階層までに抑えます。',
    phrases: [
      {
        ja: '「エクスポート」の横にサブメニューを出してPDFとCSVを並べて',
        en: 'Open a submenu beside Export listing PDF and CSV',
      },
      {
        ja: 'サブメニューの階層は深くしすぎず最大2段までにしよう',
        en: 'Cap submenu nesting at two levels so it stays easy to navigate',
      },
    ],
  },
  {
    id: 'n-drill-down-menu',
    category: 'モーダル・メニュー',
    prompt: '「›」を押すと新しい横パネルは開かず、同じメニュー枠の中で下層一覧へ切り替わり、戻るリンクで階層を往復するUIは何ですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        label: 'サブメニュー（横展開メニュー）',
        en: 'Submenu',
        diffNote: '親パネルを残したまま真横に子パネルを追加表示する。同じ枠内を丸ごと差し替えるのがドリルダウンメニュー。',
      },
      { id: 'b', label: 'ドリルダウンメニュー（同枠切替）', en: 'Drill-Down Menu' },
      {
        id: 'c',
        label: 'カスケーダー',
        en: 'Cascader',
        diffNote: '複数列を横に並べて階層値を選択する入力コントロール。単一枠のスライド切替ではない。',
      },
      {
        id: 'd',
        label: 'アコーディオン',
        en: 'Accordion',
        diffNote: '見出しの下へ縦方向に開閉して同一ページに展開する部品。パネル全体を下層画面に切り替える方式ではない。',
      },
    ],
    explanation:
      'ドリルダウンメニューは、狭いパネル幅やモバイル画面でも階層構造を破綻させずに移動できるよう、単一枠の内容を下層メニューへ丸ごと差し替えるUIです。上部の「← 戻る」ヘッダーで親階層へ簡単に戻れます。',
    phrases: [
      {
        ja: '幅が狭いので横展開ではなくドリルダウンメニューで下層を切り替えたい',
        en: 'Use a drill-down menu instead of a flyout submenu since width is tight',
      },
      {
        ja: 'ドリルダウンメニューの上部には戻る矢印と現在の階層タイトルを出して',
        en: 'Show a back arrow and the current level title at the top of the drill-down menu',
      },
    ],
  },
  {
    id: 'n-meatball-menu',
    category: 'モーダル・メニュー',
    prompt: '横並びの3つの点（⋯）をボタンとして表示し、カードやヘッダーの補助的な「その他」操作をまとめるUIは何ですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        label: 'ケバブメニュー（縦3点）',
        en: 'Kebab Menu',
        diffNote: '3つの点が縦方向に並ぶアイコン（⋮）。横並び（⋯）がミートボールメニュー。',
      },
      {
        id: 'b',
        label: 'ワッフルメニュー',
        en: 'Waffle Menu',
        diffNote: '3×3の9点グリッドで、関連アプリやサービスの切り替えランチャーを開くアイコン。',
      },
      { id: 'c', label: 'ミートボールメニュー（横3点）', en: 'Meatball Menu' },
      {
        id: 'd',
        label: 'ハンバーガーメニュー',
        en: 'Hamburger Menu',
        diffNote: '横3本線のアイコンで、サイト全体のナビゲーション引き出しを開く。個別項目の補助操作用ではない。',
      },
    ],
    explanation:
      'ミートボールメニュー（横3点リーダー）は、水平に並んだ3つのドットで「その他・追加オプション」を示す省スペースなトリガーです。投稿カード上部やモーダルヘッダーなど、横方向の余白に合わせて配置されることが多くあります。',
    phrases: [
      {
        ja: 'カード右上のミートボールメニューに編集・複製・削除を格納して',
        en: 'Put edit, duplicate, and delete inside the card’s meatball menu',
      },
      {
        ja: 'ここは横並びに統一したいので縦3点ではなくミートボールメニューにして',
        en: 'Use a horizontal meatball menu here instead of the vertical three dots',
      },
    ],
  },
  {
    id: 'n-kebab-menu',
    category: 'モーダル・メニュー',
    prompt: '縦並びの3つの点（⋮）をボタンとして表示し、テーブル行や一覧アイテム右端で補助操作メニューを開くUIは何ですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        label: 'ミートボールメニュー（横3点）',
        en: 'Meatball Menu',
        diffNote: '3つの点が横方向に並ぶアイコン（⋯）。縦方向（⋮）がケバブメニュー。',
      },
      {
        id: 'b',
        label: 'ワッフルメニュー',
        en: 'Waffle Menu',
        diffNote: '3×3の9点グリッドで、スイート内の別アプリへ切り替えるためのアイコン。',
      },
      {
        id: 'c',
        label: 'メニューボタン',
        en: 'Menu Button',
        diffNote: 'テキストのラベルと下向き矢印を持つ通常のボタン。縦3点だけのアイコン型トリガーではない。',
      },
      { id: 'd', label: 'ケバブメニュー（縦3点）', en: 'Kebab Menu' },
    ],
    explanation:
      'ケバブメニュー（縦3点リーダー）は串に刺さった具材のように縦に並んだ3つのドットで構成され、モバイルのアプリバーやテーブル各行の右端など、横幅を節約したい場所のアクションメニュー起動ボタンとして定番です。',
    phrases: [
      {
        ja: 'テーブルの各行の右端にケバブメニューを置いて詳細操作をまとめて',
        en: 'Place a kebab menu at the end of each table row for secondary actions',
      },
      {
        ja: 'ケバブメニューのタップ領域は見た目より広めの44pxにしておいて',
        en: 'Give the kebab menu button a 44px tap target even though the icon is small',
      },
    ],
  },
  {
    id: 'n-bulk-action-bar',
    category: 'モーダル・メニュー',
    prompt: '一覧やテーブルで複数行をチェック選択すると画面下部などに浮かび上がり、件数表示と一括削除・移動などの操作を提供するUIは何ですか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', label: 'バルクアクションバー（一括操作バー）', en: 'Bulk Action Bar' },
      {
        id: 'b',
        label: 'バブルメニュー',
        en: 'Bubble Menu',
        diffNote: 'テキスト選択範囲の直上に浮かぶ書式ツール。複数行チェック時に画面下部に現れる一括操作帯とは異なる。',
      },
      {
        id: 'c',
        label: 'フローティングツールバー',
        en: 'Floating Toolbar',
        diffNote: 'キャンバスやエディタ上で常に使える描画・編集ツール群。チェック選択に連動して件数と一括操作を出すものではない。',
      },
      {
        id: 'd',
        label: 'スティッキーフッター',
        en: 'Sticky Footer',
        diffNote: 'フォームの保存ボタン等を常時画面下端に貼り付ける固定帯。選択状態に応じて一時出現する一括操作バーではない。',
      },
    ],
    explanation:
      'バルクアクションバーは複数選択モードと連動して出現し、「3件選択中」といった件数カウンター・全解除ボタン・一括ステータス変更・一括削除などを提供します。非選択時は隠れて画面を広く保てます。',
    phrases: [
      {
        ja: '行を1件以上チェックしたら画面下部にバルクアクションバーを出して',
        en: 'Show a bulk action bar at the bottom once at least one row is checked',
      },
      {
        ja: 'バルクアクションバーに選択件数と「選択解除」ボタンを必ず入れよう',
        en: 'Include the selected count and a Clear selection button in the bulk action bar',
      },
    ],
  },
  {
    id: 'n-floating-toolbar',
    category: 'モーダル・メニュー',
    prompt: '画面の上に独立したカプセル状の帯として浮かび、図形追加・拡大縮小・ペン切替などの作業ツールをいつでも呼び出せるUIは何ですか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        label: 'フローティングナビバー',
        en: 'Floating Navbar',
        diffNote: 'ホームや料金などサイト内のページ移動リンクを並べる帯。キャンバス上で作業ツールを切り替える帯とは異なる。',
      },
      { id: 'b', label: 'フローティングツールバー', en: 'Floating Toolbar' },
      {
        id: 'c',
        label: 'バブルメニュー',
        en: 'Bubble Menu',
        diffNote: '文字選択の直上だけに一時出現する書式バー。画面内に常駐して全体ツールを切り替えるものではない。',
      },
      {
        id: 'd',
        label: 'バルクアクションバー（一括操作バー）',
        en: 'Bulk Action Bar',
        diffNote: '複数アイテム選択時にだけ現れ、件数と一括処理を出すバー。常駐の編集ツール群とは目的が異なる。',
      },
    ],
    explanation:
      'フローティングツールバーはホワイトボードやデザインツールなどで、画面端や下部中央に影付きの角丸バーとして浮かせておくツール群です。キャンバスを最大限に広げたまま、選択・描画・コメント・ズームなどを切り替えられます。',
    phrases: [
      {
        ja: 'キャンバスを広く使いたいからツール群はフローティングツールバーにしよう',
        en: 'Use a floating toolbar so the canvas stays as wide as possible',
      },
      {
        ja: 'フローティングツールバーで現在アクティブなツールを強調表示して',
        en: 'Highlight the active tool state inside the floating toolbar',
      },
    ],
  },
  {
    id: 'n-fab',
    category: 'モーダル・メニュー',
    prompt: '画面右下に影付きで浮かぶ丸型（または角丸ピル型）のボタンで、その画面で最も代表的な「新規作成」などの主アクションを1つ担うUIは何ですか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        label: 'チャットランチャー（右下サポートボタン）',
        en: 'Chat Launcher',
        diffNote: '問い合わせやサポートチャットを開くための専用ボタン。アプリ本体の主アクション（作成・投稿等）を実行するのがFAB。',
      },
      {
        id: 'b',
        label: 'トップへ戻るボタン',
        en: 'Back to Top',
        diffNote: 'スクロール後にページ先頭へ戻るだけの補助ボタン。主要アクションの常設ボタンではない。',
      },
      { id: 'c', label: 'フローティングアクションボタン（FAB）', en: 'Floating Action Button (FAB)' },
      {
        id: 'd',
        label: 'フローティングツールバー',
        en: 'Floating Toolbar',
        diffNote: '複数の作業ツールを横一列に並べた帯。単一の最優先アクションを象徴する丸型ボタンとは異なる。',
      },
    ],
    explanation:
      'フローティングアクションボタン（FAB）は、その画面で最も頻度の高い建設的主アクション（新規投稿・メール作成・タスク追加など）を1つだけ強調する浮遊ボタンです。原則として画面に1つだけに絞り、他のボタンと乱立させません。',
    phrases: [
      {
        ja: '一覧画面の右下に新規タスク追加のFABを配置して',
        en: 'Place a FAB in the bottom-right corner to create a new task',
      },
      {
        ja: 'FABは1画面1つまでに絞って、他の固定ボタンと重ならないようにして',
        en: 'Limit FABs to one per screen and keep them clear of other fixed buttons',
      },
    ],
  },
  {
    id: 'n-chat-launcher',
    category: 'モーダル・メニュー',
    prompt: '画面右下に常駐する吹き出し型の浮遊ボタンで、押すと問い合わせやヘルプチャットの小窓を開くUIは何ですか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        label: 'フローティングアクションボタン（FAB）',
        en: 'Floating Action Button (FAB)',
        diffNote: '新規作成などアプリ本体の主アクションを担うボタン。サポート窓口や問い合わせ専用はチャットランチャー。',
      },
      {
        id: 'b',
        label: 'トップへ戻るボタン',
        en: 'Back to Top',
        diffNote: 'スクロール位置を最上部へ戻すだけの単機能ボタン。会話小窓を開くトリガーではない。',
      },
      {
        id: 'c',
        label: 'ポップオーバー',
        en: 'Popover',
        diffNote: 'ページ内要素に紐づく汎用的な吹き出しパネル。右下に常時固定されるサポート起動ボタンとは別物。',
      },
      { id: 'd', label: 'チャットランチャー（右下サポートボタン）', en: 'Chat Launcher' },
    ],
    explanation:
      'チャットランチャーはWebサイトやSaaS画面の右下に常駐し、未読バッジや吹き出しマークでサポート窓口・AIアシスタントの存在を示すボタンです。クリックすると同じ位置からミニチャットウィンドウが展開します。',
    phrases: [
      {
        ja: '右下のチャットランチャーに未読件数の赤いバッジを付けて',
        en: 'Add a red unread badge to the chat launcher in the bottom-right',
      },
      {
        ja: 'スマホの決済画面では誤タップ防止でチャットランチャーを非表示にして',
        en: 'Hide the chat launcher on mobile checkout to prevent accidental taps',
      },
    ],
  },
];
