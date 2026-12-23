import type { GeneratedQuizQuestion } from './generatedTypes';

export const NAV_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-breadcrumb',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '現在のページがサイト階層の中のどこにあるかを区切り記号付きで並べ、上位階層へワンクリックで戻れるこのUIは何と呼びますか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ブレッドクラム（パンくずリスト）', en: 'Breadcrumb' },
      {
        id: 'b',
        ja: 'ステッパー',
        en: 'Stepper',
        diffNote: '手順や入力フローの進行段階を示すUIで、サイト階層の親子関係を表すものではありません。',
      },
      {
        id: 'c',
        ja: 'ページネーション',
        en: 'Pagination',
        diffNote: '同列の複数ページ（1, 2, 3…）を切り替えるUIで、階層の深さや上位カテゴリは示しません。',
      },
      {
        id: 'd',
        ja: 'パスバー',
        en: 'Path Bar',
        diffNote: '主にOSやファイル管理アプリでディレクトリパスや編集可能なアドレスを表示するバーで、Webページの階層案内とは文脈が異なります。',
      },
    ],
    explanation:
      'サイトのトップから現在ページまでの階層経路を「ホーム › カテゴリ › 詳細」のように示すナビゲーションです。現在位置の把握と、上位階層への素早い移動を助けます。',
    phrases: [
      { ja: '詳細ページの上部に、トップへ戻れるパンくずリストを配置してください。', en: 'Add a breadcrumb trail above the detail page so users can jump back up.' },
      { ja: 'パンくずの最後の項目は現在ページなのでリンクにしないでください。', en: 'Keep the last breadcrumb item non-clickable since it represents the current page.' },
    ],
  },
  {
    id: 'n-segmented-control',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '連結された枠の中で複数の選択肢から1つを選び、アクティブな項目がスライドや背景塗りで切り替わるこのUIは何と呼びますか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'トップタブバー',
        en: 'Top Tab Bar',
        diffNote: '下線などでコンテンツ領域全体を切り替える構造が多く、閉じたピル型・枠型の単一選択バーという印象が薄いUIです。',
      },
      { id: 'b', ja: 'セグメンテッドコントロール', en: 'Segmented Control' },
      {
        id: 'c',
        ja: 'チョイスカード',
        en: 'Choice Cards',
        diffNote: '説明文やアイコンを持つ独立したカード群から選ぶUIで、コンパクトな1行バーではありません。',
      },
      {
        id: 'd',
        ja: 'スプリットボタン',
        en: 'Split Button',
        diffNote: '主アクションとサブアクションのメニューを開く矢印が合体したボタンで、表示モードの排他選択には使いません。',
      },
    ],
    explanation:
      '同じコンテキスト内で表示形式（例：日／週／月、リスト／グリッド）などを相互排他的に切り替えるためのコンパクトなコントロールです。iOSや各種デザインシステムで定番です。',
    phrases: [
      { ja: '日・週・月の切り替えはセグメンテッドコントロールにしてください。', en: 'Use a segmented control to switch between Day, Week, and Month views.' },
      { ja: '選択肢は3〜4個程度に収めて、セグメントの幅を均等にしてください。', en: 'Keep it to 3–4 options with equal-width segments.' },
    ],
  },
  {
    id: 'n-stepper',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '複数ステップの入力や手続きを、番号付きノードと接続線で「完了・現在・未完了」の状態とともに示すこのUIは何と呼びますか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: '情報階層の深さを示すナビゲーションで、時系列や作業の進行ステップは表しません。',
      },
      {
        id: 'b',
        ja: 'タイムライン',
        en: 'Timeline',
        diffNote: '過去の出来事や履歴を時系列に並べて閲覧するUIで、ユーザーが順に完了させていく手続きフローとは異なります。',
      },
      { id: 'c', ja: 'ステッパー', en: 'Stepper' },
      {
        id: 'd',
        ja: 'プログレスバー',
        en: 'Progress Bar',
        diffNote: '連続的な完了率を1本の棒で示すだけで、各段階の名前や個別ステップの状態は表しません。',
      },
    ],
    explanation:
      '注文手続きやオンボーディングなどのマルチステップフローで、全体の工程数と現在地、各ステップの完了状態を視覚化します。クリックして戻れる設計にもよく使われます。',
    phrases: [
      { ja: 'チェックアウトフローの上部に3段階のステッパーを入れてください。', en: 'Place a 3-step stepper at the top of the checkout flow.' },
      { ja: '完了済みのステップだけクリックして戻れるようにしてください。', en: 'Allow users to click back only on completed steps.' },
    ],
  },
  {
    id: 'n-bottom-nav',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'モバイル画面の最下部に固定され、親指で届く位置に主要セクションへのアイコンと短いラベルを並べるこのUIは何と呼びますか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'トップタブバー',
        en: 'Top Tab Bar',
        diffNote: '画面上部に配置され、同一機能内のサブビューを切り替えるのに使うことが多いUIです。',
      },
      {
        id: 'b',
        ja: 'ナビゲーションレール',
        en: 'Navigation Rail',
        diffNote: 'タブレットやデスクトップの画面左端に縦方向で配置する細幅ナビゲーションです。',
      },
      {
        id: 'c',
        ja: 'フローティングナビバー',
        en: 'Floating Navbar',
        diffNote: '画面端から余白を取って浮かせて配置するバーで、画面下端いっぱいに固定する標準バーとは造形が異なります。',
      },
      { id: 'd', ja: 'ボトムナビゲーション（タブバー）', en: 'Bottom Navigation Bar' },
    ],
    explanation:
      'モバイルアプリの主要3〜5画面をワンタップで行き来するための下部固定ナビゲーションです。片手操作でも親指が届きやすい位置に配置されます。',
    phrases: [
      { ja: 'モバイル版は主要4項目をボトムナビに集約してください。', en: 'Consolidate the 4 primary destinations into the bottom navigation bar on mobile.' },
      { ja: '現在のタブはアイコンの色とラベルを強調表示してください。', en: 'Highlight the active tab with a distinct icon color and label.' },
    ],
  },
  {
    id: 'n-waffle-menu',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '3×3の小さなドットや正方形の格子アイコンを押すと、同一スイート内の別アプリ一覧がグリッドで開くこのUIは何と呼びますか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ワッフルメニュー（アプリランチャー）', en: 'Waffle Menu (App Launcher)' },
      {
        id: 'b',
        ja: 'ハンバーガーメニュー',
        en: 'Hamburger Menu',
        diffNote: '3本線のアイコンでサイト内ナビゲーションやドロワーを開くUIで、アプリスイート間の切り替え格子とは異なります。',
      },
      {
        id: 'c',
        ja: 'ミートボールメニュー（横3点）',
        en: 'Meatball Menu',
        diffNote: '横並びの3点リーダーで、特定アイテムに対する補助操作（編集・削除など）を開くオーバーフローメニューです。',
      },
      {
        id: 'd',
        ja: 'アカウントメニュー（ユーザーメニュー）',
        en: 'Account Menu (User Menu)',
        diffNote: 'アバターからプロフィール設定やログアウトなど、ユーザー自身の操作を開くメニューです。',
      },
    ],
    explanation:
      'Google WorkspaceやMicrosoft 365のように、複数の関連アプリを行き来するためのアプリ切り替えメニューです。3×3の格子アイコンが焼き菓子に見えることから名付けられました。',
    phrases: [
      { ja: 'ヘッダー左上のワッフルメニューから各ツールへ切り替えられるようにしてください。', en: 'Let users switch between tools via the waffle menu in the top-left header.' },
      { ja: 'アプリランチャーの中は3列グリッドで並べてください。', en: 'Lay out the app launcher items in a 3-column grid.' },
    ],
  },
  {
    id: 'n-scrollspy',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '本文のスクロール位置に連動して、ナビゲーション側の該当セクションのアクティブ表示が自動で切り替わる仕組みは何と呼びますか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'アンカーリンク（ページ内リンク）',
        en: 'Anchor Link',
        diffNote: 'クリックしたときに特定の見出しへジャンプする仕組みそのもので、スクロール位置に応じた自動ハイライトは含みません。',
      },
      { id: 'b', ja: 'スクロールスパイ', en: 'Scrollspy' },
      {
        id: 'c',
        ja: 'スクロールエッジフェード',
        en: 'Scroll Edge Fade',
        diffNote: '横や縦に続きがあることを端のグラデーションで示唆する視覚表現で、現在セクションの追跡表示ではありません。',
      },
      {
        id: 'd',
        ja: 'オンページ目次（TOC）',
        en: 'Table of Contents (On this page)',
        diffNote: '見出し一覧というコンポーネント全体を指し、スクロール位置を追跡してハイライトする「連動挙動」そのものとは区別されます。',
      },
    ],
    explanation:
      '画面内に入っているセクションを検知し、目次やナビゲーション上の対応リンクを自動的にアクティブ化するインタラクションです。長いドキュメントでの現在地把握に役立ちます。',
    phrases: [
      { ja: '右カラムの目次にスクロールスパイを入れて、読んでいる章を強調してください。', en: 'Add scrollspy to the right-hand TOC to highlight the section in view.' },
      { ja: '見出しが画面上部から100px以内に入ったらアクティブを切り替えてください。', en: 'Switch the active scrollspy item when a heading crosses 100px from the top.' },
    ],
  },
  {
    id: 'n-floating-navbar',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '画面の上下端から余白を取って配置され、角丸と影によってコンテンツの上に浮かんで見えるナビゲーションバーは何と呼びますか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'スティッキーヘッダー',
        en: 'Sticky Header',
        diffNote: '画面上端いっぱいに張り付いてスクロールに追従するバーで、周囲の余白や宙に浮いたピル型造形は前提としません。',
      },
      {
        id: 'b',
        ja: 'フローティングツールバー',
        en: 'Floating Toolbar',
        diffNote: '選択中の要素の編集（太字・色変更など）を行う操作バーで、ページ遷移やサイト全体のナビゲーション用ではありません。',
      },
      { id: 'c', ja: 'フローティングナビバー', en: 'Floating Navbar' },
      {
        id: 'd',
        ja: 'ボトムナビゲーション（タブバー）',
        en: 'Bottom Navigation Bar',
        diffNote: '主にモバイルの下端に隙間なく固定するタブバーで、余白を取って浮かせるピル型デザインとは異なります。',
      },
    ],
    explanation:
      '画面幅いっぱいに敷かず、左右や上下に余白を残して角丸・シャドウ・背景ぼかし等で浮かせるナビゲーションバーです。LPやポートフォリオ、モダンなWebアプリでよく使われます。',
    phrases: [
      { ja: 'ヘッダーは全幅ではなく、角丸のフローティングナビバーにしてください。', en: 'Make the header a rounded floating navbar instead of full-width.' },
      { ja: '背後のコンテンツが透けるように軽くブラーをかけてください。', en: 'Apply a subtle backdrop blur so underlying content shows through.' },
    ],
  },
  {
    id: 'n-top-tab-bar',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '画面やセクションの上部に横並びで配置され、選択中の項目を下線インジケーターで示しながら表示領域を切り替えるUIは何と呼びますか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'セグメンテッドコントロール',
        en: 'Segmented Control',
        diffNote: '枠で囲まれたボタン群の背景塗りで切り替えるUIで、下線付きの横長タブ列とは視覚構造が異なります。',
      },
      {
        id: 'b',
        ja: 'ボトムナビゲーション（タブバー）',
        en: 'Bottom Navigation Bar',
        diffNote: 'モバイル画面の最下部に固定され、アプリ全体の主要セクションを行き来するナビゲーションです。',
      },
      {
        id: 'c',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: '上位から下位への階層経路を示すUIで、同列のビューを切り替えるタブではありません。',
      },
      { id: 'd', ja: 'トップタブバー', en: 'Top Tab Bar' },
    ],
    explanation:
      '同一ページや同一カテゴリ内の関連ビュー（例：概要／メンバー／設定）を切り替える上部タブです。下線インジケーターが現在選択中のタブを明快に示します。',
    phrases: [
      { ja: 'プロジェクト画面の上部に「概要・タスク・設定」のトップタブバーを置いてください。', en: 'Add a top tab bar for Overview, Tasks, and Settings on the project page.' },
      { ja: '選択中のタブは太字と下線インジケーターで示してください。', en: 'Indicate the active tab with bold text and a bottom underline.' },
    ],
  },
  {
    id: 'n-rail-navigation',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '画面の左端に細長い縦帯として配置され、主にアイコンと短いラベルで主要画面を切り替えるこのUIは何と呼びますか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ナビゲーションレール', en: 'Navigation Rail' },
      {
        id: 'b',
        ja: 'サイドバー',
        en: 'Sidebar Navigation',
        diffNote: '幅が広く、階層ツリーや長いメニューラベルを常時展開できる左カラムで、細幅のアイコン中心バーとは異なります。',
      },
      {
        id: 'c',
        ja: 'ボトムナビゲーション（タブバー）',
        en: 'Bottom Navigation Bar',
        diffNote: 'モバイルの下端に横並びで配置するバーで、中〜大画面の左端に縦置きするものではありません。',
      },
      {
        id: 'd',
        ja: 'ドロワー',
        en: 'Drawer',
        diffNote: '通常は隠れており、ボタンを押したときに画面端からスライドインするパネルです。',
      },
    ],
    explanation:
      'タブレットやデスクトップの画面左端に常設される省スペースな縦型ナビゲーションです。コンテンツ領域を広く保ちつつ主要セクションへ素早く移動できます。',
    phrases: [
      { ja: 'タブレット幅ではボトムナビを左端のナビゲーションレールに切り替えてください。', en: 'Switch the bottom bar to a left-side navigation rail on tablet widths.' },
      { ja: 'レールの幅は64〜80px程度に収めて、アイコン下に短いラベルを置いてください。', en: 'Keep the rail 64–80px wide with short labels beneath each icon.' },
    ],
  },
  {
    id: 'n-hamburger-menu',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '横3本線のアイコンで表され、クリックすると折りたたまれたサイト全体のナビゲーションメニューが開くこのUIは何と呼びますか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'ワッフルメニュー（アプリランチャー）',
        en: 'Waffle Menu (App Launcher)',
        diffNote: '3×3の格子アイコンで同一スイート内の別アプリへ切り替えるランチャーです。',
      },
      { id: 'b', ja: 'ハンバーガーメニュー', en: 'Hamburger Menu' },
      {
        id: 'c',
        ja: 'ミートボールメニュー（横3点）',
        en: 'Meatball Menu',
        diffNote: '横並び3点のアイコンで、カードや行ごとの補助アクションを開くメニューです。',
      },
      {
        id: 'd',
        ja: 'ケバブメニュー（縦3点）',
        en: 'Kebab Menu',
        diffNote: '縦並び3点のアイコンで、特定オブジェクトのコンテキスト操作を開くオーバーフローメニューです。',
      },
    ],
    explanation:
      '主にモバイルや狭い画面でヘッダーの項目を折りたたむためのメニューアイコンです。押すとドロワーやドロップダウンで主要リンク一覧が表示されます。',
    phrases: [
      { ja: 'スマホ幅ではグローバルナビをハンバーガーメニューに格納してください。', en: 'Collapse the global nav into a hamburger menu on mobile widths.' },
      { ja: 'ハンバーガーアイコンを押したら右側からドロワーを開いてください。', en: 'Open a drawer from the right when the hamburger icon is tapped.' },
    ],
  },
  {
    id: 'n-mega-menu',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'ヘッダーのカテゴリをホバーまたはクリックした際、複数カラムで多数のリンクや説明を一括展開する大型パネルは何と呼びますか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'ドロップダウンメニュー',
        en: 'Dropdown Menu',
        diffNote: '単一列のシンプルなリストが開くUIで、複数カラムや見出し・説明文を一覧する大型パネルではありません。',
      },
      {
        id: 'b',
        ja: 'ドリルダウンメニュー',
        en: 'Drill-down Menu',
        diffNote: '項目を押すたびに同じ枠内で次の階層へスライドして潜っていくUIで、全体を一望させる構造ではありません。',
      },
      { id: 'c', ja: 'メガメニュー', en: 'Mega Menu' },
      {
        id: 'd',
        ja: 'カスケーダー',
        en: 'Cascader',
        diffNote: '階層データを横並びの列に1段ずつ展開して選択値を確定するフォーム入力寄りのUIです。',
      },
    ],
    explanation:
      'ECサイトや大規模サービスで、膨大なカテゴリ・サブカテゴリ・注目コンテンツを複数カラムで一度に俯瞰できるようにする展開型ナビゲーションです。',
    phrases: [
      { ja: '「製品」メニューの下は3カラムのメガメニューにして説明文も添えてください。', en: 'Turn the Products item into a 3-column mega menu with short descriptions.' },
      { ja: 'モバイルではメガメニューを使わず、アコーディオン式のドロワーに切り替えてください。', en: 'Replace the mega menu with an accordion drawer on mobile.' },
    ],
  },
  {
    id: 'n-pagination',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '一覧データの下部に「前へ」「1 2 3 … 12」「次へ」を並べ、任意のページ番号へ直接移動できるこのUIは何と呼びますか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'ページコントロール（インジケータードット）',
        en: 'Page Control (Dots)',
        diffNote: 'カルーセル等の少数スライド位置を小さな丸で示すUIで、番号指定や大量データの一覧分割には向きません。',
      },
      {
        id: 'b',
        ja: '無限スクロール',
        en: 'Infinite Scroll',
        diffNote: '末尾に近づくと自動で次の項目を読み込み続ける方式で、ページ番号で区切って移動するUIではありません。',
      },
      {
        id: 'c',
        ja: 'もっと見るボタン',
        en: 'Load More Button',
        diffNote: 'ボタンを押して同じリストの下に追加読み込みする方式で、ページ番号へのジャンプはできません。',
      },
      { id: 'd', ja: 'ページネーション', en: 'Pagination' },
    ],
    explanation:
      '検索結果やテーブルなどの大量データを一定件数ごとのページに分割し、前後や特定ページ番号へ移動できるようにするナビゲーションです。総件数や現在位置を把握しやすいのが利点です。',
    phrases: [
      { ja: 'テーブル下部に前後ボタン付きのページネーションを配置してください。', en: 'Add pagination with Previous/Next buttons below the table.' },
      { ja: 'ページ数が10を超える場合は途中を「…」で省略してください。', en: 'Truncate intermediate page numbers with an ellipsis when there are more than 10 pages.' },
    ],
  },
  {
    id: 'n-page-control-dots',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'スワイプ可能なカードやスライドの下部に小さな丸を横並びで置き、全枚数と現在のスライド位置を示すUIは何と呼びますか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ページコントロール（インジケータードット）', en: 'Page Control (Dots)' },
      {
        id: 'b',
        ja: 'ページネーション',
        en: 'Pagination',
        diffNote: '番号と前後ボタンで大量の一覧ページを移動するUIで、少数スライドの簡易インジケーターではありません。',
      },
      {
        id: 'c',
        ja: 'カルーセル',
        en: 'Carousel',
        diffNote: 'スライドして中身を切り替えるコンテンツ領域全体の名称で、下部のドット部品そのものを指しません。',
      },
      {
        id: 'd',
        ja: 'ステッパー',
        en: 'Stepper',
        diffNote: '完了・現在・未完了という手順の進行状態を示すUIで、対等なスライドの閲覧位置表示とは用途が異なります。',
      },
    ],
    explanation:
      'カルーセルやオンボーディング画面で「全部で何枚あり、今何枚目か」を控えめに伝えるドット状のインジケーターです。現在のドットを濃くしたり横長（ピル）にしたりして強調します。',
    phrases: [
      { ja: 'オンボーディングの下部にページコントロールのドットを置いてください。', en: 'Place page control dots at the bottom of the onboarding slides.' },
      { ja: '現在のスライドのドットだけ少し横長のピル形にしてください。', en: 'Stretch the active page control dot into a short pill shape.' },
    ],
  },
  {
    id: 'n-anchor-link',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'クリックすると別ページへ遷移せず、同一ページ内の特定の見出しやセクション（`#id`）へ直接ジャンプするリンクは何と呼びますか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'スクロールスパイ',
        en: 'Scrollspy',
        diffNote: 'スクロール位置に応じてナビゲーション側のアクティブ表示を自動更新する連動機能そのものを指します。',
      },
      { id: 'b', ja: 'アンカーリンク（ページ内リンク）', en: 'Anchor Link' },
      {
        id: 'c',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: '別ページをまたぐサイト階層の上下関係を示すUIで、同一ページ内の移動リンクではありません。',
      },
      {
        id: 'd',
        ja: 'バックトゥトップボタン',
        en: 'Back-to-Top Button',
        diffNote: '画面隅に浮かべて最上部へ戻す専用ボタンで、各見出しへ個別に飛ぶリンクとは異なります。',
      },
    ],
    explanation:
      'URLフラグメント（`#section`）を使って同じドキュメント内の任意の位置へ移動するリンクです。見出し横のリンクアイコンからURLをコピーできるパターンも一般的です。',
    phrases: [
      { ja: '各見出しにアンカーリンクを付けて、該当箇所のURLを共有できるようにしてください。', en: 'Add anchor links to each heading so users can share direct URLs.' },
      { ja: '固定ヘッダーに隠れないよう、`scroll-margin-top` を設定してください。', en: 'Set `scroll-margin-top` so anchor link targets aren’t hidden behind the sticky header.' },
    ],
  },
  {
    id: 'n-back-to-top',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '長いページをスクロールした後に画面右下へ現れ、押すとページの先頭まで一気に戻してくれる上向き矢印ボタンは何と呼びますか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'FAB（フローティングアクションボタン）',
        en: 'Floating Action Button (FAB)',
        diffNote: '「新規作成」などその画面の最重要アクションを起動するボタンで、先頭への移動という補助ナビ専用ではありません。',
      },
      {
        id: 'b',
        ja: 'チャットランチャー',
        en: 'Chat Launcher',
        diffNote: 'サポートや問い合わせ用のチャットウィジェットを開くボタンで、スクロール制御は行いません。',
      },
      { id: 'c', ja: 'バックトゥトップボタン', en: 'Back-to-Top Button' },
      {
        id: 'd',
        ja: 'アンカーリンク（ページ内リンク）',
        en: 'Anchor Link',
        diffNote: '本文や目次の中に置かれて特定セクションへ飛ぶリンク全般を指し、右下に出現する先頭復帰ボタンとは区別されます。',
      },
    ],
    explanation:
      '縦に長い記事や一覧ページで、ユーザーが一定量スクロールしたときに表示される先頭復帰ボタンです。スムーススクロールと組み合わせて使われるのが一般的です。',
    phrases: [
      { ja: '300px以上スクロールしたら右下にバックトゥトップボタンを表示してください。', en: 'Show a back-to-top button in the bottom-right after scrolling 300px.' },
      { ja: 'クリック時はスムーススクロールでページ最上部まで戻してください。', en: 'Smooth-scroll back to the top when clicked.' },
    ],
  },
  {
    id: 'n-account-menu',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'ヘッダー右上のアバターや名前を押すと開き、プロフィール・設定・ログアウトなどが並ぶメニューは何と呼びますか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'ワッフルメニュー（アプリランチャー）',
        en: 'Waffle Menu (App Launcher)',
        diffNote: '3×3アイコンから関連アプリの一覧を開くランチャーで、ユーザー個人の設定やログアウトとは異なります。',
      },
      {
        id: 'b',
        ja: 'ポップオーバー',
        en: 'Popover',
        diffNote: '要素の近くに浮かせる汎用パネルの器を指し、アカウント操作専用という意味合いは持ちません。',
      },
      {
        id: 'c',
        ja: 'ドロップダウンメニュー',
        en: 'Dropdown Menu',
        diffNote: '下に展開するメニュー全般の総称で、ユーザー情報ヘッダーやサインアウトを含む定型パターンを特定しません。',
      },
      { id: 'd', ja: 'アカウントメニュー（ユーザーメニュー）', en: 'Account Menu (User Menu)' },
    ],
    explanation:
      'ログイン中のユーザー自身の情報（名前・メールアドレス）や、プロフィール・請求・設定・ログアウトといった個人向けアクションをまとめるメニューです。',
    phrases: [
      { ja: '右上のアバターを押したらアカウントメニューが開くようにしてください。', en: 'Open the account menu when clicking the avatar in the top-right.' },
      { ja: 'ログアウト項目は区切り線で分けて最下部に配置してください。', en: 'Place Sign out at the bottom below a divider.' },
    ],
  },
  {
    id: 'n-path-bar',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'ファイル管理ツールやエディタの上部にあり、現在のディレクトリ経路をセグメント表示して階層移動できるバーは何と呼びますか？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'パスバー', en: 'Path Bar' },
      {
        id: 'b',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: 'Webサイトの記事・カテゴリ階層を示す本文側の案内で、アプリやファイラーのアドレス欄的な経路バーとは文脈が異なります。',
      },
      {
        id: 'c',
        ja: 'ステータスバー',
        en: 'Status Bar',
        diffNote: 'ウィンドウ最下部に文字数・接続状態・行数などの補助情報を表示するバーで、移動操作は主目的ではありません。',
      },
      {
        id: 'd',
        ja: 'コマンドパレット',
        en: 'Command Palette',
        diffNote: 'ショートカット等で中央に呼び出し、キーワード検索から操作やファイルを実行するオーバーレイUIです。',
      },
    ],
    explanation:
      'IDEやクラウドストレージ、ファイラーなどで現在のフォルダ／ファイル経路を示すバーです。各フォルダ名をクリックして移動したり、パスをコピーしたりできます。',
    phrases: [
      { ja: 'ファイル一覧の上部に、親フォルダへ戻れるパスバーを置いてください。', en: 'Add a path bar above the file list so users can jump to parent folders.' },
      { ja: 'パスバーの右端に「パスをコピー」アイコンを入れてください。', en: 'Include a copy-path icon at the right end of the path bar.' },
    ],
  },
  {
    id: 'n-fat-footer',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: 'ページの最下部に複数カラムのリンク群やサイトマップ、サービス概要などを大きくまとめた領域は何と呼びますか？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'メガメニュー',
        en: 'Mega Menu',
        diffNote: 'ヘッダーから一時的に開く大型ドロップダウンパネルで、ページ末尾に常時表示されるフッターではありません。',
      },
      { id: 'b', ja: 'ファットフッター（大型サイトマップフッター）', en: 'Fat Footer' },
      {
        id: 'c',
        ja: 'スティッキーフッター',
        en: 'Sticky Footer',
        diffNote: '画面下端に常に固定表示する細いバーで、大量のサイトマップリンクを並べる大型領域ではありません。',
      },
      {
        id: 'd',
        ja: 'オンページ目次（TOC）',
        en: 'Table of Contents (On this page)',
        diffNote: '1つの記事内の見出し一覧をサイドに表示するUIで、サイト全体のリンク集をページ末尾に置くものではありません。',
      },
    ],
    explanation:
      'コーポレートサイトやSaaSなどで、ページ末尾に「製品／サポート／会社情報／法的情報」といったカテゴリ別リンクを複数列で整理した大型フッターです。',
    phrases: [
      { ja: 'LPの最後は4カラム構成のファットフッターで主要リンクを整理してください。', en: 'Organize primary links in a 4-column fat footer at the bottom of the page.' },
      { ja: '著作権表示とプライバシーポリシーはフッター最下段にまとめてください。', en: 'Put the copyright notice and privacy policy in the bottom strip of the footer.' },
    ],
  },
  {
    id: 'n-toc-sidebar',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '記事やドキュメントの横に配置され、そのページ内の見出し構造をインデント付きリストで一覧表示するUIは何と呼びますか？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'スクロールスパイ',
        en: 'Scrollspy',
        diffNote: 'スクロール位置に合わせて現在地を自動ハイライトする「挙動」を指し、見出し一覧パネルそのものではありません。',
      },
      {
        id: 'b',
        ja: 'サイドバー',
        en: 'Sidebar Navigation',
        diffNote: 'サイトやアプリ内の別ページへ移動するための左ナビゲーションで、単一ページ内の見出し一覧ではありません。',
      },
      { id: 'c', ja: 'オンページ目次（TOC）', en: 'Table of Contents (On this page)' },
      {
        id: 'd',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: '上位から現在ページまでの階層経路を1行で示すUIで、ページ内の見出し構成は表示しません。',
      },
    ],
    explanation:
      '技術ドキュメントや長文記事の右カラムなどに置かれ、H2／H3などの見出しを階層的に並べる目次です。全体の構成を一目で把握し、読みたい節へすぐ飛べます。',
    phrases: [
      { ja: 'ドキュメント詳細ページの右側にオンページ目次を固定表示してください。', en: 'Pin an on-page table of contents to the right side of the doc page.' },
      { ja: 'H2とH3だけ拾って、H3は少しインデントして表示してください。', en: 'Include only H2 and H3 headings, with H3 slightly indented.' },
    ],
  },
  {
    id: 'n-skip-link',
    kind: 'naming',
    category: 'ナビゲーション',
    prompt: '通常は見えないがキーボードのTabフォーカス時だけページ最上部に現れ、ヘッダーを飛ばして本文へ直接移動できるリンクは何と呼びますか？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'アンカーリンク（ページ内リンク）',
        en: 'Anchor Link',
        diffNote: '一般のページ内ジャンプ全般を指し、フォーカス時のみ現れて繰り返しナビを回避する専用機能は特定しません。',
      },
      {
        id: 'b',
        ja: 'バックトゥトップボタン',
        en: 'Back-to-Top Button',
        diffNote: 'ページ末尾付近から先頭へ戻るためのボタンで、先頭から本文へ飛ばすアクセシビリティ機能ではありません。',
      },
      {
        id: 'c',
        ja: 'ブレッドクラム（パンくずリスト）',
        en: 'Breadcrumb',
        diffNote: '現在の階層位置を示す可視ナビゲーションで、ヘッダーをスキップするための隠しリンクではありません。',
      },
      { id: 'd', ja: 'スキップリンク', en: 'Skip Link' },
    ],
    explanation:
      'キーボード操作やスクリーンリーダーの利用者が、毎ページ共通のヘッダーや長いナビゲーションをスキップしてメインコンテンツ（`#main`）へ素早く移動するためのアクセシビリティ用リンクです。',
    phrases: [
      { ja: 'アクセシビリティ対応として、`body` 直下に「本文へスキップ」のスキップリンクを入れてください。', en: 'Add a skip link directly inside `body` for keyboard accessibility.' },
      { ja: '普段は視覚的に隠し、`:focus` 時だけ左上に表示してください。', en: 'Keep the skip link visually hidden and reveal it in the top-left on `:focus`.' },
    ],
  },
];
