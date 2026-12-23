import type { QuizQuestion } from '../types/quiz';
import { NORMALIZED_GENERATED_NAMING_QUESTIONS } from './generatedQuestions';
import { NAMING_QUESTIONS_EXTRA } from './namingQuestionsExtra';

const EXISTING_NAMING_QUESTIONS: QuizQuestion[] = [
  // レイアウト構造 (7)
  {
    id: 'n-bento-grid',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '大きさの異なるカードを組み合わせて敷き詰める、このレイアウトは何と呼ぶ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ベントーグリッド', en: 'Bento Grid' },
      { id: 'b', ja: 'マソンリーグリッド', en: 'Masonry Grid', diffNote: '画像などの高さを揃えず、レンガのように下へ詰める配置。' },
      { id: 'c', ja: 'カルーセル', en: 'Carousel', diffNote: '横にスライドして次々と項目を切り替える表示形式。' },
      { id: 'd', ja: 'ホーリーグレイルレイアウト', en: 'Holy Grail Layout', diffNote: 'ヘッダー・フッター・左右サイドバー・中央本文の5分割構造。' },
    ],
    explanation: '弁当箱の仕切りのように、グリッド上でサイズや縦横比に強弱をつけたカードを整然と並べる手法です。機能の紹介セクションやダッシュボードで主役を際立たせるときに重宝します。',
    phrases: [
      { ja: '特徴紹介はサイズに強弱をつけたベントーグリッドで並べて', en: 'Arrange the feature cards in a Bento Grid with varied spans' },
      { ja: '1つ目のカードだけ横2列分にして視線を集めたい', en: 'Make the primary tile span 2 columns for hierarchy' },
    ],
  },
  {
    id: 'n-masonry-grid',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '列ごとの高さを揃えずに、縦方向の隙間を詰めて敷き詰めるこの配置は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'マソンリーグリッド', en: 'Masonry Grid' },
      { id: 'b', ja: 'ベントーグリッド', en: 'Bento Grid', diffNote: '全体の外枠が矩形にきっちり揃う構成。' },
      { id: 'c', ja: 'データテーブル', en: 'Data Table', diffNote: '行と列の軸が厳密に一致した表形式。' },
      { id: 'd', ja: 'スプリットスクリーン', en: 'Split Screen', diffNote: '画面を大きく左右2分割して対比させる構成。' },
    ],
    explanation: '石積み（Masonry）のように、要素ごとに異なる高さを維持したまま隙間なく下へ敷き詰めるレイアウトです。写真ギャラリーやSNSの投稿一覧でよく使われます。',
    phrases: [
      { ja: '縦横比がバラバラの画像なのでマソンリーグリッドにして', en: 'Use a Masonry Grid to avoid uneven vertical gaps' },
      { ja: '行の高さを揃えずにPinterestみたいに詰めて並べたい', en: 'Pack cards tightly by column height like a masonry layout' },
    ],
  },
  {
    id: 'n-holy-grail',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '上部ヘッダー・下部フッター・左右サイドバー・中央本文の5領域に分かれた定番構造は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ホーリーグレイルレイアウト', en: 'Holy Grail Layout' },
      { id: 'b', ja: 'スプリットスクリーン', en: 'Split Screen', diffNote: '画面を均等または非均等に2分割するシンプルな構成。' },
      { id: 'c', ja: 'ワンカラムレイアウト', en: 'Single Column Layout', diffNote: 'サイドバーを持たず中央1列に集中させる構成。' },
      { id: 'd', ja: 'マスターディテール', en: 'Master-Detail View', diffNote: '左の一覧で選んだ項目の詳細を右に表示する2ペイン構成。' },
    ],
    explanation: 'Webレイアウトの古典的な理想形（聖杯）として知られる5領域構成です。管理画面やドキュメントサイト（左に目次、中央に本文、右に見出し一覧）で今も現役です。',
    phrases: [
      { ja: '左ナビ・中央本文・右目次のホーリーグレイル構成にして', en: 'Use a Holy Grail layout with left nav, main content, and right TOC' },
      { ja: 'モバイルでは左右のペインを折りたたんで1列にしたい', en: 'Collapse sidebars on mobile into a single column' },
    ],
  },
  {
    id: 'n-split-screen',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '画面を大きく2つの面（例：左にビジュアル、右にフォームや本文）に分けるレイアウトは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'スプリットスクリーン', en: 'Split Screen' },
      { id: 'b', ja: 'ヒーローオーバーレイ', en: 'Hero Overlay', diffNote: '全面背景の上に直接文字を重ねる構成。' },
      { id: 'c', ja: 'メガメニュー', en: 'Mega Menu', diffNote: 'ヘッダーから大きく展開する多列ナビゲーションパネル。' },
      { id: 'd', ja: 'ドロワー', en: 'Drawer', diffNote: '必要なときだけ画面端からスライドして出てくるパネル。' },
    ],
    explanation: 'ログイン画面や製品紹介でよく使われる2分割構成です。情報とビジュアルを競合させず、両方の面積を均等または6:4などで整理できます。',
    phrases: [
      { ja: 'ログイン画面は左ビジュアル・右フォームのスプリットスクリーンで', en: 'Design the login page as a 50/50 split screen' },
      { ja: 'スマホ幅では縦積みに切り替えてほしい', en: 'Stack the split panes vertically on mobile viewports' },
    ],
  },
  {
    id: 'n-sticky-header',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'スクロールしても画面上部に張り付いたまま残る、このナビゲーション領域は何と呼ぶ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'スティッキーヘッダー', en: 'Sticky Header' },
      { id: 'b', ja: 'フローティングアクションボタン', en: 'Floating Action Button (FAB)', diffNote: '画面右下に浮かせて配置する丸い主要操作ボタン。' },
      { id: 'c', ja: 'ブレッドクラム', en: 'Breadcrumb', diffNote: '現在地の階層構造を「ホーム > カテゴリ」のように示すUI。' },
      { id: 'd', ja: 'アンカーリンク', en: 'Anchor Link', diffNote: 'ページ内の特定セクションへジャンプするリンク。' },
    ],
    explanation: 'ページを下に読み進めても常に主要ナビや戻る操作にアクセスできるよう、上端に固定するヘッダーです。モバイルでは高さを抑えて本文の邪魔をしないのがコツです。',
    phrases: [
      { ja: 'ヘッダーはスクロール追従のスティッキーヘッダーにして', en: 'Make the top bar a sticky header' },
      { ja: '本文が透けて見にくいので薄いぼかし背景を敷いて', en: 'Add a subtle backdrop blur behind the sticky header' },
    ],
  },
  {
    id: 'n-sidebar-shell',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '左側に固定メニュー列を持ち、右側の広い作業領域を切り替える管理画面の定番枠組みは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'サイドバーナビゲーション（アプリシェル）', en: 'Sidebar Shell' },
      { id: 'b', ja: 'メガメニュー', en: 'Mega Menu', diffNote: 'ホバーやクリック時だけ一時的に開く巨大なドロップダウン。' },
      { id: 'c', ja: 'ボトムナビゲーション', en: 'Bottom Navigation Bar', diffNote: 'モバイル画面下端に並ぶ3〜5個の主要タブ。' },
      { id: 'd', ja: 'トップタブバー', en: 'Top Tab Bar', diffNote: '上部に横並びでセクションを切り替えるタブUI。' },
    ],
    explanation: 'SaaSやダッシュボードの基本構造です。項目数が多くなっても縦に並べやすく、スマホ幅ではハンバーガーメニューから開くドロワーに変換するのが一般的です。',
    phrases: [
      { ja: '全体は左固定のサイドバー付きのアプリシェル構造にして', en: 'Use a persistent sidebar app shell layout' },
      { ja: '画面が狭いときはサイドバーを折りたためるようにしたい', en: 'Make the sidebar collapsible into a drawer on mobile' },
    ],
  },
  {
    id: 'n-master-detail',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: '左の一覧から項目を選ぶと、右ペインに詳細内容が表示されるメールアプリ等の構成は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'マスターディテール', en: 'Master-Detail View' },
      { id: 'b', ja: 'アコーディオン', en: 'Accordion', diffNote: 'その場で縦に開閉して詳細を表示するUI。' },
      { id: 'c', ja: 'ステッパー', en: 'Stepper', diffNote: '手順を1→2→3の順に進める進行ナビ。' },
      { id: 'd', ja: 'ウィザード', en: 'Wizard', diffNote: '複数ステップを順に完了させて入力を終える画面フロー。' },
    ],
    explanation: '一覧（Master）と詳細（Detail）を同時に見渡せるため、画面遷移を繰り返さずに次々と確認・編集できる効率的な構成です。',
    phrases: [
      { ja: '受信箱みたいにマスターディテール構成で一覧と詳細を並べて', en: 'Use a master-detail split view for list and details' },
      { ja: 'スマホでは一覧から詳細へ画面遷移する形に切り替えたい', en: 'Navigate from list to detail view on small screens' },
    ],
  },

  // ナビゲーション (7)
  {
    id: 'n-breadcrumb',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '「ホーム / 設定 / 通知」のように、現在の階層位置と親ページへの経路を示すUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ブレッドクラム（パンくずリスト）', en: 'Breadcrumb' },
      { id: 'b', ja: 'ステッパー', en: 'Stepper', diffNote: '作業の手順や完了状況（Step 1 → Step 2）を示すUI。' },
      { id: 'c', ja: 'ページネーション', en: 'Pagination', diffNote: '一覧の1ページ目・2ページ目を切り替える番号ナビ。' },
      { id: 'd', ja: 'セグメンテッドコントロール', en: 'Segmented Control', diffNote: '同じ階層の表示モードを切り替える一体型ボタン。' },
    ],
    explanation: '階層が深いECサイトやドキュメントで、ユーザーが「今どこにいるか」と「1つ上へ戻る経路」を一瞬で把握するために配置します。',
    phrases: [
      { ja: '詳細ページの上部にパンくずリストを置いて階層を戻れるようにして', en: 'Add breadcrumbs at the top of the detail page' },
      { ja: '区切り文字はスラッシュにして現在地だけ強調なしにしたい', en: 'Use slash separators and mute parent breadcrumb links' },
    ],
  },
  {
    id: 'n-segmented-control',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '2〜4個の排他的な表示切替を、一つの枠内に並べて選んだ側を浮かせるこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'セグメンテッドコントロール', en: 'Segmented Control' },
      { id: 'b', ja: 'ブレッドクラム', en: 'Breadcrumb', diffNote: '階層の経路を表すリンクの並び。' },
      { id: 'c', ja: 'チェックボックスグループ', en: 'Checkbox Group', diffNote: '複数の項目を同時に選択できる入力UI。' },
      { id: 'd', ja: 'スプリットボタン', en: 'Split Button', diffNote: '主操作ボタンとドロップダウン矢印が合体したボタン。' },
    ],
    explanation: '「日 / 週 / 月」や「Before / After」のように、同じ領域内の状態や表示形式を素早く切り替えるのに最適です。タブよりも操作感がくっきり出ます。',
    phrases: [
      { ja: '月次・年次の切り替えはセグメンテッドコントロールにして', en: 'Use a segmented control to toggle monthly and annual views' },
      { ja: '選択中だけ白背景＋薄い影にして他と区別したい', en: 'Style the active segment as a raised white pill inside the track' },
    ],
  },
  {
    id: 'n-stepper',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '複数ステップのフォームや注文フローで「完了・現在・未完了」を示すこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ステッパー', en: 'Stepper' },
      { id: 'b', ja: 'タイムライン', en: 'Timeline', diffNote: '過去の出来事や履歴を時系列に記録して見せる表示。' },
      { id: 'c', ja: 'ブレッドクラム', en: 'Breadcrumb', diffNote: 'ページの親子階層を示すナビゲーション。' },
      { id: 'd', ja: 'プログレスバー', en: 'Progress Bar', diffNote: '単一の進捗率（例：65%）を連続した棒で示す表示。' },
    ],
    explanation: '入力・確認・完了など「あと何ステップで終わるか」を明示してユーザーの離脱を防ぐUIです。横幅が狭いスマホでは番号と現在ステップ名のみにするとすっきり収まります。',
    phrases: [
      { ja: '登録フローの上部に3段階のステッパーを配置して', en: 'Add a 3-step horizontal stepper above the signup form' },
      { ja: '完了したステップはチェックアイコンに変えてほしい', en: 'Show a checkmark icon on completed steps' },
    ],
  },
  {
    id: 'n-bottom-nav',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'スマホ画面の下端に固定し、親指で主要3〜5画面を切り替えるこのナビは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ボトムナビゲーション', en: 'Bottom Navigation Bar' },
      { id: 'b', ja: 'スティッキーヘッダー', en: 'Sticky Header', diffNote: '画面の上端に固定するナビゲーション領域。' },
      { id: 'c', ja: 'ボトムシート', en: 'Bottom Sheet', diffNote: '画面下部から引き出して詳細や操作を出すパネル。' },
      { id: 'd', ja: 'トースト通知', en: 'Toast Notification', diffNote: '操作結果を一時的に知らせて自動で消える通知。' },
    ],
    explanation: 'モバイルの親指が届きやすいゾーンに主要機能（ホーム・検索・通知など）を配置する定番パターンです。項目は3〜5個に絞り、短いラベルを添えます。',
    phrases: [
      { ja: 'モバイルの主要遷移は下固定のボトムナビにして', en: 'Use a fixed bottom navigation bar for primary mobile routes' },
      { ja: '項目は4つまでにして、iPhoneのセーフエリア余白も確保して', en: 'Limit to 4 tabs and include bottom safe-area padding' },
    ],
  },
  {
    id: 'n-underline-tabs',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '選択中の項目だけに下線（インジケーター）を引いて切り替えるこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'アンダーラインタブ', en: 'Underline Tabs' },
      { id: 'b', ja: 'セグメンテッドコントロール', en: 'Segmented Control', diffNote: '囲われたトラックの中でボタンを浮かせて切り替えるUI。' },
      { id: 'c', ja: 'ページネーション', en: 'Pagination', diffNote: 'データ一覧の前後ページを移動するナビ。' },
      { id: 'd', ja: 'タグクラウド', en: 'Tag Cloud', diffNote: '関連キーワードを並列に並べる一覧。' },
    ],
    explanation: '背景を塗りつぶさないため画面が軽く見え、設定画面やプロフィール画面のカテゴリ切り替えで定番の表現です。',
    phrases: [
      { ja: '画面上部の切り替えはスッキリしたアンダーラインタブにして', en: 'Switch sections with clean underline tabs' },
      { ja: '全体の薄い区切り線と、選択タブの青い下線を揃えたい', en: 'Align the active accent underline flush with the hairline divider' },
    ],
  },
  {
    id: 'n-pagination',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '長い一覧を複数ページに分割し、「前へ・1・2・3・次へ」と移動するこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ページネーション', en: 'Pagination' },
      { id: 'b', ja: '無限スクロール', en: 'Infinite Scroll', diffNote: '下端に達すると次の項目を自動で読み込み続ける方式。' },
      { id: 'c', ja: 'ステッパー', en: 'Stepper', diffNote: '作業手順の完了状況を表す進行インジケーター。' },
      { id: 'd', ja: 'カルーセル', en: 'Carousel', diffNote: 'バナーやカードを横方向にスライドさせる表示。' },
    ],
    explanation: '検索結果や管理画面の表で、「何ページ目を見ているか」を明確にしつつ特定ページへ戻れるようにする仕組みです。',
    phrases: [
      { ja: '一覧の下にページ番号付きのページネーションを置いて', en: 'Add numbered pagination controls below the list' },
      { ja: 'スマホでは前後ボタンと現在ページ数だけの簡潔な表示にして', en: 'Simplify pagination to Prev, current/total, and Next on mobile' },
    ],
  },
  {
    id: 'n-command-palette',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '画面中央に浮かび、文字検索だけでページ移動や操作を素早く実行するこのモーダルは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'コマンドパレット', en: 'Command Palette' },
      { id: 'b', ja: 'コンボボックス', en: 'Combobox', diffNote: 'フォーム内の1項目を選ぶための検索付き入力欄。' },
      { id: 'c', ja: 'ツールチップ', en: 'Tooltip', diffNote: 'ホバー時に短い補足文字だけ出す小さな吹き出し。' },
      { id: 'd', ja: 'ポップオーバー', en: 'Popover', diffNote: '特定のボタン付近に開く小規模な操作パネル。' },
    ],
    explanation: 'ショートカット（⌘K / Ctrl+K）で開くキーボード中心の検索ランチャーです。メニューを探す手間をなくし、パワーユーザーの操作速度を大きく上げます。',
    phrases: [
      { ja: 'Cmd+Kで開くコマンドパレットで各機能へジャンプできるようにして', en: 'Add a Cmd+K command palette for quick navigation and actions' },
      { ja: '右端にショートカットキーのヒントを等幅フォントで添えて', en: 'Display keyboard shortcut hints right-aligned in monospace' },
    ],
  },

  // 入力・操作 (7)
  {
    id: 'n-combobox',
    kind: 'naming',
    category: '入力・操作',
    prompt: 'キーワード入力による絞り込みと、候補リストからの選択が一体化したこの入力欄は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'コンボボックス（オートコンプリート）', en: 'Combobox' },
      { id: 'b', ja: 'ネイティブセレクト', en: 'Select Dropdown', diffNote: '文字入力による絞り込みを持たない選択リスト。' },
      { id: 'c', ja: 'コマンドパレット', en: 'Command Palette', diffNote: 'アプリ全体の操作や遷移を実行する中央モーダル。' },
      { id: 'd', ja: 'テキストエリア', en: 'Textarea', diffNote: '複数行の自由記述を入力する枠。' },
    ],
    explanation: '都道府県や担当者など選択肢が多いとき、スクロールで探す手間を減らすための入力コンポーネントです。',
    phrases: [
      { ja: '選択肢が50件以上あるので、検索できるコンボボックスにして', en: 'Replace the plain select with a searchable combobox' },
      { ja: '該当なしの場合は「見つかりません」とインラインで出して', en: 'Show an empty state row when no matching option is found' },
    ],
  },
  {
    id: 'n-toggle-switch',
    kind: 'naming',
    category: '入力・操作',
    prompt: '設定の「オン / オフ」を即座に切り替える、このつまみ付きのスライド部品は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'トグルスイッチ', en: 'Toggle Switch' },
      { id: 'b', ja: 'チェックボックス', en: 'Checkbox', diffNote: '送信ボタンを押してから反映する複数選択や同意確認向け。' },
      { id: 'c', ja: 'ラジオボタン', en: 'Radio Button', diffNote: '複数の選択肢から1つだけを選ぶための丸いボタン。' },
      { id: 'd', ja: 'レンジスライダー', en: 'Range Slider', diffNote: '連続した数値や範囲をつまみで調整するUI。' },
    ],
    explanation: '物理スイッチのように「今すぐ切り替わる」設定項目に向いています。保存ボタンを押すまで反映されないフォームにはチェックボックスの方が誤解が少なくなります。',
    phrases: [
      { ja: '通知の有効・無効は即時反映のトグルスイッチにして', en: 'Use a toggle switch for instant on/off notification settings' },
      { ja: '色だけでなくON/OFFのラベルや状態差がわかるようにしたい', en: 'Pair the toggle state with a clear label, not color alone' },
    ],
  },
  {
    id: 'n-range-slider',
    kind: 'naming',
    category: '入力・操作',
    prompt: 'つまみを左右に動かして価格帯や音量などの数値を直感的に調整するこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'レンジスライダー', en: 'Range Slider' },
      { id: 'b', ja: 'プログレスバー', en: 'Progress Bar', diffNote: '読み込みや達成度を表示するだけの読み取り専用バー。' },
      { id: 'c', ja: 'ステッパー入力', en: 'Number Stepper', diffNote: '「−」「＋」ボタンで数値を1ずつ増減させる入力欄。' },
      { id: 'd', ja: 'トグルスイッチ', en: 'Toggle Switch', diffNote: 'ON/OFFの2値だけを切り替える部品。' },
    ],
    explanation: '厳密な数字のタイピングよりも「だいたいこのくらい」と感覚的に調整したいときに適しています。現在値と単位（例：`12,000円`）を必ず近くに添えます。',
    phrases: [
      { ja: '価格フィルターは最小・最大をつまみで動かせるスライダーにして', en: 'Add a dual-thumb range slider for price filtering' },
      { ja: 'つまみの近くに現在の数値と単位を等幅フォントで表示して', en: 'Display the live numeric value and unit using tabular numerals' },
    ],
  },
  {
    id: 'n-filter-chips',
    kind: 'naming',
    category: '入力・操作',
    prompt: '絞り込み条件や付与したタグを、小さな横並びボタンとして選択・削除するこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'フィルターチップ（タグ）', en: 'Filter Chips' },
      { id: 'b', ja: 'アンダーラインタブ', en: 'Underline Tabs', diffNote: 'ページ内の別ビューへ大きく切り替えるためのタブ。' },
      { id: 'c', ja: 'バッジ', en: 'Badge', diffNote: '未読件数や状態を示すだけでクリック操作を持たない表示。' },
      { id: 'd', ja: 'ブレッドクラム', en: 'Breadcrumb', diffNote: '階層構造をたどるためのリンク列。' },
    ],
    explanation: 'タップで素早く条件をON/OFFしたり、「×」で解除したりできる操作部品です。スマホでは横スクロールまたは折り返しで指が届きやすい高さ（40px以上）にします。',
    phrases: [
      { ja: 'カテゴリ絞り込みは複数選択できるフィルターチップにして', en: 'Use multi-select filter chips for category filtering' },
      { ja: '選択中の条件は×アイコンで個別に解除できるようにしたい', en: 'Include a dismiss button on applied filter chips' },
    ],
  },
  {
    id: 'n-dropzone',
    kind: 'naming',
    category: '入力・操作',
    prompt: '点線の枠内にファイルをドラッグ＆ドロップ、またはタップして添付させるこの領域は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ファイルドロップゾーン', en: 'File Dropzone' },
      { id: 'b', ja: 'スケルトンローダー', en: 'Skeleton Loader', diffNote: '読み込み中に中身の大枠をグレーの帯で示す仮表示。' },
      { id: 'c', ja: 'エンプティステート', en: 'Empty State', diffNote: 'データが0件のときに状況と次の行動を示す画面。' },
      { id: 'd', ja: 'アラートバナー', en: 'Alert Banner', diffNote: '重要な注意やエラーを上部に伝える帯状の通知。' },
    ],
    explanation: '標準の小さな「ファイルを選択」ボタンよりも押下領域が広く、対応形式や容量上限（例：`PNG / JPG · 最大10MB`）を明記して迷いを減らせます。',
    phrases: [
      { ja: '画像アップロード欄は点線枠のドロップゾーンにして', en: 'Build a dashed-border file dropzone for uploads' },
      { ja: '対応拡張子と上限サイズを補助テキストで書いておいて', en: 'Show accepted file types and max size below the prompt' },
    ],
  },
  {
    id: 'n-split-button',
    kind: 'naming',
    category: '入力・操作',
    prompt: '左側の主操作（「公開する」）と右側の矢印（関連操作メニュー）が一体化したボタンは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'スプリットボタン', en: 'Split Button' },
      { id: 'b', ja: 'セグメンテッドコントロール', en: 'Segmented Control', diffNote: '表示モードや期間を排他的に切り替えるための選択UI。' },
      { id: 'c', ja: 'アクションシート', en: 'Action Sheet', diffNote: 'スマホ画面下部から複数の選択肢を一覧表示するシート。' },
      { id: 'd', ja: 'フローティングアクションボタン', en: 'FAB', diffNote: '画面右下に浮く単一の丸い作成ボタン。' },
    ],
    explanation: '最もよく使う操作（例：今すぐ公開）を1タップで実行しつつ、予約公開や下書き保存などの副操作を場所を取らずに収納できる便利な部品です。',
    phrases: [
      { ja: '「保存」と「別名で保存」を1つのスプリットボタンにまとめて', en: 'Combine Save and Save As options into a split button' },
      { ja: '左の主ボタンと右の矢印の間に細い縦線を入れて区別したい', en: 'Separate the main action and chevron with a subtle vertical divider' },
    ],
  },
  {
    id: 'n-date-range-picker',
    kind: 'naming',
    category: '入力・操作',
    prompt: '開始日と終了日の期間をカレンダー上で連続ハイライトして選ぶこの入力UIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: '日付範囲ピッカー', en: 'Date Range Picker' },
      { id: 'b', ja: 'ステッパー', en: 'Stepper', diffNote: '手順の進行状況を示すUI。' },
      { id: 'c', ja: 'タイムライン', en: 'Timeline', diffNote: '出来事を時系列の縦軸に並べて閲覧する表示。' },
      { id: 'd', ja: 'カルーセル', en: 'Carousel', diffNote: '横にスライドしてカードを切り替えるUI。' },
    ],
    explanation: '予約サイトや分析画面の期間指定で使います。開始日と終了日を濃い色、間の期間を淡い色で帯状につなぐと選択範囲が一目で伝わります。',
    phrases: [
      { ja: '集計期間はカレンダーの日付範囲ピッカーで選べるようにして', en: 'Use a date range picker to select start and end dates' },
      { ja: '「過去7日」「過去30日」のプリセットボタンも横に添えたい', en: 'Include quick presets like Last 7 Days and Last 30 Days' },
    ],
  },

  // フィードバック・オーバーレイ (6)
  {
    id: 'n-toast',
    kind: 'naming',
    category: 'フィードバック',
    prompt: '「コピーしました」のように操作結果を一時的に浮かせて数秒後に消えるこの通知は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'トースト通知（スナックバー）', en: 'Toast Notification' },
      { id: 'b', ja: 'モーダルダイアログ', en: 'Modal Dialog', diffNote: 'ユーザーの操作を止めて確認や入力を求める中央の窓。' },
      { id: 'c', ja: 'アラートバナー', en: 'Alert Banner', diffNote: 'ページ上部に常設・継続表示される重要なお知らせ帯。' },
      { id: 'd', ja: 'ツールチップ', en: 'Tooltip', diffNote: 'ホバー時に対象要素のすぐ横に出る短い補足説明。' },
    ],
    explanation: 'ユーザーの作業を遮らずに完了フィードバックを返す軽量通知です。「元に戻す（Undo）」ボタンを添えると安心感がぐっと上がります。',
    phrases: [
      { ja: '保存完了時は作業を止めないトースト通知で知らせて', en: 'Show a non-blocking toast notification after saving' },
      { ja: '削除時は「元に戻す」付きのトーストを5秒表示したい', en: 'Add an Undo action inside the deletion toast' },
    ],
  },
  {
    id: 'n-skeleton',
    kind: 'naming',
    category: 'フィードバック',
    prompt: 'データ読み込み中に、最終レイアウトの形をしたグレーの仮ブロックを見せるこの手法は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'スケルトンローダー', en: 'Skeleton Loader' },
      { id: 'b', ja: 'エンプティステート', en: 'Empty State', diffNote: '読み込みが終わってデータが本当に0件だったときの表示。' },
      { id: 'c', ja: 'スピナー', en: 'Spinner', diffNote: '構造を示さず回転アニメーションだけで待機を伝える部品。' },
      { id: 'd', ja: 'プログレスバー', en: 'Progress Bar', diffNote: '完了までの割合を棒の伸びで表現するインジケーター。' },
    ],
    explanation: '回転スピナーだけよりも待ち時間の体感が短くなり、データが読み込まれた瞬間に画面がガクッと跳ねるレイアウトシフト（CLS）も防げます。',
    phrases: [
      { ja: 'カード読み込み中はスピナーではなくスケルトンローダーにして', en: 'Use skeleton placeholders instead of a centered spinner' },
      { ja: '実際の文字行数やサムネイル比率に形を合わせておいて', en: 'Match the skeleton shapes closely to the final card layout' },
    ],
  },
  {
    id: 'n-empty-state',
    kind: 'naming',
    category: 'フィードバック',
    prompt: '検索結果や一覧が0件のときに、状況説明と次のアクションを案内するこの表示は？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'エンプティステート', en: 'Empty State' },
      { id: 'b', ja: 'スケルトンローダー', en: 'Skeleton Loader', diffNote: 'データ取得中の一時的な仮枠表示。' },
      { id: 'c', ja: 'エラーページ（404）', en: '404 Error Page', diffNote: 'URLが存在しないときの専用エラー画面。' },
      { id: 'd', ja: 'ポップオーバー', en: 'Popover', diffNote: 'ボタンを押したときに対象付近に開く小パネル。' },
    ],
    explanation: '真っ白な画面のままだと故障やバグに見えるため、「まだ項目がありません」＋「最初の項目を作成」や条件リセットボタンを置いて次の行動へ導きます。',
    phrases: [
      { ja: '0件時は空白にせずエンプティステートと解除ボタンを出して', en: 'Design an empty state with a clear message and reset CTA' },
      { ja: '理由を1行で短く伝えて、すぐ次の行動が取れるようにしたい', en: 'Pair a brief explanation with one obvious next action' },
    ],
  },
  {
    id: 'n-drawer',
    kind: 'naming',
    category: 'フィードバック',
    prompt: '背景をうっすら暗くしつつ、画面の右端（または左端）からスライドして開くこのパネルは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ドロワー（サイドシート）', en: 'Drawer / Side Sheet' },
      { id: 'b', ja: 'モーダルダイアログ', en: 'Modal Dialog', diffNote: '画面中央に独立してポップアップするウィンドウ。' },
      { id: 'c', ja: 'ボトムシート', en: 'Bottom Sheet', diffNote: 'モバイル画面の下端から引き上げるスライドパネル。' },
      { id: 'd', ja: 'アコーディオン', en: 'Accordion', diffNote: 'ページ内の行が縦に展開する折りたたみUI。' },
    ],
    explanation: '一覧画面の文脈を背後に残したまま、詳細編集やフィルター条件・メニューなどの広い作業スペースを出せるUIです。',
    phrases: [
      { ja: '詳細編集は別ページに遷移せず右側のドロワーで開いて', en: 'Open the item editor in a right-side drawer' },
      { ja: '背景タップとEscキーの両方で閉じられるようにして', en: 'Allow dismissing the drawer via backdrop click or Escape' },
    ],
  },
  {
    id: 'n-bottom-sheet',
    kind: 'naming',
    category: 'フィードバック',
    prompt: '上部に小さな横棒（グラブハンドル）を持ち、スマホの下端からせり上がるこのパネルは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ボトムシート', en: 'Bottom Sheet' },
      { id: 'b', ja: 'ボトムナビゲーション', en: 'Bottom Navigation Bar', diffNote: '画面下に常設してタブ移動を行うバー。' },
      { id: 'c', ja: 'トースト通知', en: 'Toast Notification', diffNote: '数秒で自動的に消える短い完了メッセージ。' },
      { id: 'd', ja: 'サイドシート', en: 'Side Sheet', diffNote: '画面の左右端からスライドして現れるパネル。' },
    ],
    explanation: '片手操作の親指が自然に届く領域へ絞り込み・共有・確認メニューを展開できる、モバイルで最も使いやすいオーバーレイ形式です。',
    phrases: [
      { ja: 'スマホでの並べ替えメニューは下から出るボトムシートにして', en: 'Present sort options in a mobile bottom sheet' },
      { ja: '上端中央にグラブハンドルを置いてドラッグできそうな見た目にしたい', en: 'Add a centered grab handle bar at the top of the sheet' },
    ],
  },
  {
    id: 'n-popover',
    kind: 'naming',
    category: 'フィードバック',
    prompt: '特定のボタンをクリックした際、その直下に小さな操作パネルを浮かせるこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ポップオーバー', en: 'Popover' },
      { id: 'b', ja: 'ツールチップ', en: 'Tooltip', diffNote: 'ホバー時だけ短いテキストを表示する、操作ボタンを持たない吹き出し。' },
      { id: 'c', ja: 'ドロワー', en: 'Drawer', diffNote: '画面端から大きく全高でスライドインするパネル。' },
      { id: 'd', ja: 'トースト通知', en: 'Toast Notification', diffNote: '画面端に一時表示されて自動で消える完了通知。' },
    ],
    explanation: 'ツールチップと違い、内部にボタン・入力欄・チェックボックスなどのインタラクティブな操作を含められるのが特徴です。',
    phrases: [
      { ja: '共有ボタンの直下に開くポップオーバーでURLコピーを出して', en: 'Trigger a popover anchored below the Share button' },
      { ja: '外側をクリックしたら自動で閉じる挙動にして', en: 'Dismiss the popover on outside click' },
    ],
  },

  // 情報表示・セクション (5)
  {
    id: 'n-accordion',
    kind: 'naming',
    category: '情報表示',
    prompt: '見出し行をタップすると、その下に詳細本文が縦に折りたたまれ開閉するこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'アコーディオン', en: 'Accordion' },
      { id: 'b', ja: 'アンダーラインタブ', en: 'Underline Tabs', diffNote: '横並びの見出しを切り替えて同じ領域を差し替えるUI。' },
      { id: 'c', ja: 'カルーセル', en: 'Carousel', diffNote: 'カードを横にスライドさせて見せるUI。' },
      { id: 'd', ja: 'タイムライン', en: 'Timeline', diffNote: '時系列に沿って出来事を縦に並べるUI。' },
    ],
    explanation: 'FAQや設定項目の詳細など、全員が常に読むわけではない長文を折りたたんで画面の見通しを良くする定番パターンです。',
    phrases: [
      { ja: 'よくある質問は開閉できるアコーディオンで整理して', en: 'Organize the FAQ section as a vertical accordion' },
      { ja: '右端の矢印アイコンを開閉に合わせて180度回転させて', en: 'Rotate the trailing chevron icon when expanded' },
    ],
  },
  {
    id: 'n-carousel',
    kind: 'naming',
    category: '情報表示',
    prompt: '横並びのスライドを矢印やスワイプで送り、下部ドットで位置を示すこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'カルーセル', en: 'Carousel' },
      { id: 'b', ja: 'ページネーション', en: 'Pagination', diffNote: '一覧データ全体をページ番号ごとに丸ごと切り替えるナビ。' },
      { id: 'c', ja: 'アコーディオン', en: 'Accordion', diffNote: '見出し行を縦に開閉して詳細を出す折りたたみUI。' },
      { id: 'd', ja: 'ベントーグリッド', en: 'Bento Grid', diffNote: '大きさの異なるカードを一画面に敷き詰める配置。' },
    ],
    explanation: '限られた高さの中に複数の画像やカードを入れたいときに使いますが、重要な情報ほど2枚目以降に隠すと見られにくくなる点に注意します。',
    phrases: [
      { ja: '商品ギャラリーはスワイプ対応のカルーセルにして', en: 'Build a swipeable image carousel with indicator dots' },
      { ja: '次のカードが少しだけ右端に見えるようにしてスワイプを促して', en: 'Peek the next card slightly to hint horizontal scrolling' },
    ],
  },
  {
    id: 'n-timeline',
    kind: 'naming',
    category: '情報表示',
    prompt: '縦の軸線と節点の丸で、変更履歴や配送状況などの時系列の出来事を表すこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'タイムライン', en: 'Timeline' },
      { id: 'b', ja: 'ステッパー', en: 'Stepper', diffNote: 'これから完了する入力手順や進捗を示すナビ。' },
      { id: 'c', ja: 'ブレッドクラム', en: 'Breadcrumb', diffNote: 'ページの親子階層リンク。' },
      { id: 'd', ja: 'データテーブル', en: 'Data Table', diffNote: '複数の属性を列ごとに揃えて並べる表。' },
    ],
    explanation: '過去のイベント・更新ログ・注文履歴などを時間の流れに沿って直感的に追わせる表示です。',
    phrases: [
      { ja: '案件の活動ログは縦軸のタイムラインで並べて', en: 'Display the activity history as a vertical timeline' },
      { ja: '時刻は控えめなグレー＋等幅数字で右または上端に揃えて', en: 'Format timestamps with muted tabular numerals' },
    ],
  },
  {
    id: 'n-avatar-stack',
    kind: 'naming',
    category: '情報表示',
    prompt: '丸いユーザーアイコンを少し重ねて並べ、末尾に「+4」と省略表示するこのUIは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'アバタースタック（グループ）', en: 'Avatar Stack' },
      { id: 'b', ja: 'フィルターチップ', en: 'Filter Chips', diffNote: '絞り込み条件を選択・解除するための小さなボタン群。' },
      { id: 'c', ja: 'KPIスタットカード', en: 'Stat Card', diffNote: '重要指標の数値と増減を見せる要約カード。' },
      { id: 'd', ja: 'ページネーション', en: 'Pagination', diffNote: 'ページ番号を切り替える移動ナビ。' },
    ],
    explanation: '共同編集者や参加メンバーの人数を狭い幅で直感的に伝える表現です。各円の縁に背景と同じ色の細いリング（`ring-2 ring-white`）をつけると重なりがくっきり見えます。',
    phrases: [
      { ja: '参加メンバーはアバタースタックにして、5人目以降は+Nでまとめて', en: 'Render collaborators as an overlapping avatar stack with a +N counter' },
      { ja: '重なりが潰れないように白い2pxの縁取りをつけて', en: 'Add a 2px white ring around each stacked avatar' },
    ],
  },
  {
    id: 'n-tooltip',
    kind: 'naming',
    category: '情報表示',
    prompt: 'アイコンや用語にカーソルを合わせたときだけ現れる、短い補足文字の吹き出しは？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ツールチップ', en: 'Tooltip' },
      { id: 'b', ja: 'ポップオーバー', en: 'Popover', diffNote: 'クリックで開き、ボタンやフォームを内蔵できるパネル。' },
      { id: 'c', ja: 'トースト通知', en: 'Toast Notification', diffNote: '操作完了などを画面端に一時通知する帯。' },
      { id: 'd', ja: 'プレースホルダー', en: 'Placeholder', diffNote: '入力欄の内側にあらかじめ表示される薄い記入例。' },
    ],
    explanation: 'アイコンのみのボタンや専門用語の意味を、画面を煩雑にせず補足するUIです。ただしモバイルではホバーがないため、必須情報は本文へ直接書きます。',
    phrases: [
      { ja: 'アイコンボタンにはホバー時に名前が出るツールチップをつけて', en: 'Add concise tooltips to icon-only buttons on hover' },
      { ja: '操作が必要な大事な説明はツールチップに入れず画面に表示して', en: 'Keep essential instructions visible rather than hiding them in tooltips' },
    ],
  },
  ...NAMING_QUESTIONS_EXTRA,
];

const EXISTING_NAMING_IDS = new Set(EXISTING_NAMING_QUESTIONS.map((question) => question.id));

export const GENERATED_NAMING_ADDITIONS: QuizQuestion[] =
  NORMALIZED_GENERATED_NAMING_QUESTIONS.filter(
    (question) => !EXISTING_NAMING_IDS.has(question.id),
  );

export const NAMING_QUESTIONS: QuizQuestion[] = [
  ...EXISTING_NAMING_QUESTIONS,
  ...GENERATED_NAMING_ADDITIONS,
];
