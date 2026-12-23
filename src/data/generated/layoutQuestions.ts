import type { GeneratedQuizQuestion } from './generatedTypes';

export const LAYOUT_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-bento-grid',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'ベントーグリッド', en: 'Bento Grid' },
      {
        id: 'b',
        ja: 'マソンリーグリッド',
        en: 'Masonry Grid',
        diffNote: '列方向へ高さをバラして詰める方式で、縦横の行・列スパンを揃えて矩形を埋める設計ではない。',
      },
      {
        id: 'c',
        ja: '均等カードグリッド',
        en: 'Card Grid',
        diffNote: '全カードが同一サイズで並ぶのが前提。大・中・小の面積差で視線の強弱をつける点が異なる。',
      },
      {
        id: 'd',
        ja: 'KPIカード',
        en: 'KPI Card',
        diffNote: '単一指標の数値や増減を見せる部品単位の名称であり、画面全体の格子配置パターンではない。',
      },
    ],
    explanation:
      '弁当箱の仕切りのように、大きさの異なる角丸タイルを厳密なグリッドの行・列スパン（row-span / col-span）で隙間なく組み合わせるレイアウト。重要度に応じてタイル面積を変えられるため、製品紹介やダッシュボードで頻用されます。',
    phrases: [
      {
        ja: '機能紹介セクションをベントーグリッドで組んで、主力機能だけ2×2の大きなタイルにして。',
        en: 'Build the features section as a bento grid, making the hero feature a 2x2 tile.',
      },
      {
        ja: 'モバイルでは1列に崩し、デスクトップでは4列のベントーグリッドに再配置して。',
        en: 'Collapse to a single column on mobile and arrange into a 4-column bento grid on desktop.',
      },
    ],
  },
  {
    id: 'n-masonry-grid',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'ベントーグリッド',
        en: 'Bento Grid',
        diffNote: '行と列のスパンを意図的に組んで矩形の枠内にピタリと収める構造。可変高さの自動詰め込みとは別物。',
      },
      { id: 'b', ja: 'マソンリーグリッド', en: 'Masonry Grid' },
      {
        id: 'c',
        ja: '均等カードグリッド',
        en: 'Card Grid',
        diffNote: '行の高さを全カードで揃えるため、要素の高さがバラつくと下に余白ができる点が決定的に違う。',
      },
      {
        id: 'd',
        ja: 'スタッキングカード（重なりスクロール）',
        en: 'Stacking Cards',
        diffNote: 'スクロールに応じてカード同士がZ軸方向に重なり合う演出で、複数列のタイル配置ではない。',
      },
    ],
    explanation:
      'レンガ積み（masonry）のように、列幅を揃えたまま高さの異なるカードを縦方向の隙間なく詰め込むレイアウト。画像ギャラリーやピンボード型のSNSなど、アスペクト比が混在するコンテンツを効率よく並べるのに適しています。',
    phrases: [
      {
        ja: '投稿一覧は縦横比がバラバラなので、余白が出ないマソンリーグリッドにして。',
        en: 'Since post aspect ratios vary, use a masonry grid so there are no awkward vertical gaps.',
      },
      {
        ja: '3列のマソンリーグリッドで、短い列から順に新規アイテムを流し込んで。',
        en: 'Lay out a 3-column masonry grid that places each new item into the shortest column.',
      },
    ],
  },
  {
    id: 'n-holy-grail',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'サイドバーナビゲーション（アプリシェル）',
        en: 'Sidebar Shell',
        diffNote: '左サイドバー＋メインの2分割が基本で、右の補助列や全幅フッターまで揃えた5領域構造ではない。',
      },
      {
        id: 'b',
        ja: '3カラムレイアウト',
        en: 'Three-Column Layout',
        diffNote: '縦3列に分割すること自体を指し、上下の全幅ヘッダー・フッターを含む古典的な5領域構成を限定しない。',
      },
      { id: 'c', ja: 'ホーリーグレイルレイアウト', en: 'Holy Grail Layout' },
      {
        id: 'd',
        ja: 'ワンカラムレイアウト',
        en: 'Single Column Layout',
        diffNote: '左右にナビゲーションや補足列を持たない1列構成で、領域分割の構造がまったく異なる。',
      },
    ],
    explanation:
      '全幅ヘッダー・全幅フッターに挟まれた中央を「左ナビ・メイン本文・右補足（目次や広告）」の3列で分割する古典的な5領域レイアウト。かつてCSSでの実装が難しかったため「聖杯（Holy Grail）」と呼ばれています。',
    phrases: [
      {
        ja: 'ドキュメントサイトはヘッダー・フッター付きのホーリーグレイルレイアウトにして。',
        en: 'Use a holy grail layout with full-width header and footer for the docs site.',
      },
      {
        ja: '狭い画面では左右サイドバーを折り畳んで中央メイン領域を優先表示して。',
        en: 'Collapse the left and right sidebars on narrow screens to prioritize the main content.',
      },
    ],
  },
  {
    id: 'n-split-screen',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'マスターディテール',
        en: 'Master-Detail View',
        diffNote: '一覧の選択項目に連動して詳細ペインが切り替わる構造。左右が独立した2画面訴求ではない。',
      },
      {
        id: 'b',
        ja: '非対称レイアウト',
        en: 'Asymmetric Layout',
        diffNote: '比率や余白を大きくずらして緊張感を作るのが特徴で、均等（50/50）な画面2分割を主旨としない。',
      },
      {
        id: 'c',
        ja: 'ヒーローオーバーレイ',
        en: 'Hero Overlay',
        diffNote: '背景全面のビジュアルの上に文字を重ねる構成であり、左右に領域を分けて並べるものではない。',
      },
      { id: 'd', ja: 'スプリットスクリーン', en: 'Split Screen' },
    ],
    explanation:
      'ビューポートを左右（または上下）に大きく2分割し、片側にビジュアルやブランド訴求、もう片側にフォームや説明文などを対比配置するレイアウト。ログイン画面や2つの選択肢を見せるLPで定番です。',
    phrases: [
      {
        ja: 'ログイン画面はスプリットスクリーンにして、左にビジュアル、右にフォームを置いて。',
        en: 'Design the login page as a split screen with artwork on the left and the form on the right.',
      },
      {
        ja: '左右50:50のスプリットスクリーンで、プランAとプランBを並列比較させて。',
        en: 'Use a 50/50 split screen to let users compare Plan A and Plan B side by side.',
      },
    ],
  },
  {
    id: 'n-sticky-header',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'フローティングナビバー',
        en: 'Floating Navbar',
        diffNote: '画面端から余白を空けて宙に浮かせるカプセル型などが特徴。上端に隙間なく張り付く構造とは異なる。',
      },
      { id: 'b', ja: 'スティッキーヘッダー', en: 'Sticky Header' },
      {
        id: 'c',
        ja: 'スクロール時非表示ヘッダー',
        en: 'Hide-on-Scroll Header',
        diffNote: '下スクロールで画面外へ引っ込み、上スクロールで再表示される挙動。常時上端固定ではない。',
      },
      {
        id: 'd',
        ja: 'スティッキーフッター',
        en: 'Sticky Footer',
        diffNote: '固定される位置が画面の下端（またはページ最下部）であり、上端のナビ領域ではない。',
      },
    ],
    explanation:
      'ページを下へスクロールしてもビューポート上端に張り付いて残り続けるヘッダー（position: sticky / fixed）。長いページでも主要ナビゲーションや検索・CTAへいつでもアクセスできる利点があります。',
    phrases: [
      {
        ja: 'スクロールしても主要メニューを見失わないよう、ヘッダーはスティッキーにして。',
        en: 'Make the header sticky so primary navigation stays visible while scrolling.',
      },
      {
        ja: 'スティッキーヘッダーに半透明ブラーと下線を入れて、背後の本文と区別して。',
        en: 'Add a subtle blur and bottom border to the sticky header to separate it from scrolling content.',
      },
    ],
  },
  {
    id: 'n-sidebar-shell',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'サイドバーナビゲーション（アプリシェル）', en: 'Sidebar Shell' },
      {
        id: 'b',
        ja: 'ホーリーグレイルレイアウト',
        en: 'Holy Grail Layout',
        diffNote: '全幅ヘッダー・左右サイドバー・全幅フッターの5領域構成で、Webアプリの標準的な2領域外枠とは異なる。',
      },
      {
        id: 'c',
        ja: 'マスターディテール',
        en: 'Master-Detail View',
        diffNote: 'データ一覧と選択項目の詳細を並べるペイン構成。アプリ全体の階層メニュー外枠ではない。',
      },
      {
        id: 'd',
        ja: 'レールナビゲーション',
        en: 'Rail Navigation',
        diffNote: 'アイコン中心の極めて細い縦帯（幅56〜72px程度）を指し、ラベル付きメニューを持つサイドバーより狭い。',
      },
    ],
    explanation:
      '左側に固定幅のナビゲーション用サイドバー（ロゴ・階層メニュー・アカウント設定）、右側に可変幅のメイン作業領域を配置するWebアプリケーションの標準骨格（App Shell）。管理画面やSaaSで最も広く採用されます。',
    phrases: [
      {
        ja: '管理画面全体は左固定のサイドバーナビゲーション（アプリシェル）で統一して。',
        en: 'Wrap the admin console in a persistent sidebar shell with a left navigation panel.',
      },
      {
        ja: 'メイン領域だけ縦スクロールし、サイドバーシェル自体は固定されるように組んで。',
        en: 'Keep the sidebar shell fixed while allowing only the main workspace to scroll.',
      },
    ],
  },
  {
    id: 'n-master-detail',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: '画面を2分割してビジュアルや訴求を対比する構成。一覧の選択状態と詳細表示の連動が主旨ではない。',
      },
      {
        id: 'b',
        ja: 'サイドバーナビゲーション（アプリシェル）',
        en: 'Sidebar Shell',
        diffNote: '左ペインが画面遷移用の機能メニューであり、レコードの一覧（リスト）を選択して右で読む構造ではない。',
      },
      {
        id: 'c',
        ja: 'ウィンドウスプリッター（リサイズ境界）',
        en: 'Window Splitter',
        diffNote: 'ペイン間の境界をドラッグして幅比率を変えるUI操作機構そのものを指す名称。',
      },
      { id: 'd', ja: 'マスターディテール', en: 'Master-Detail View' },
    ],
    explanation:
      '左ペインにアイテムの一覧（マスター）、右ペインに選択中アイテムの詳細（ディテール）を並べて表示するパターン。メールクライアントやチャット、設定画面など、一覧を切り替えながら素早く確認する業務UIの定番です。',
    phrases: [
      {
        ja: '問い合わせ一覧はページ遷移させず、マスターディテールで右ペインに詳細を出して。',
        en: 'Use a master-detail view for inquiries so clicking a row opens details in the right pane.',
      },
      {
        ja: '左のマスターリストで選択中の行をハイライトし、キーボードの上下でも切り替えられるようにして。',
        en: 'Highlight the active item in the master list and support arrow-key navigation.',
      },
    ],
  },
  {
    id: 'n-single-column-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'ホーリーグレイルレイアウト',
        en: 'Holy Grail Layout',
        diffNote: '左右にサイドバーを持つ3列＋上下2領域の複合構成で、読む流れを1列に絞る設計とは正反対。',
      },
      {
        id: 'b',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: 'ビューポートを2領域に分割して並列表示する構成。単一の縦フローではない。',
      },
      { id: 'c', ja: 'ワンカラムレイアウト', en: 'Single Column Layout' },
      {
        id: 'd',
        ja: '3カラムレイアウト',
        en: 'Three-Column Layout',
        diffNote: '複数の縦列を並べて情報を同時提示する構造で、本文への集中を促す1列設計とは異なる。',
      },
    ],
    explanation:
      'サイドバーや複数列の並列配置を排し、すべての要素を中央の1本の縦フローに積み上げるレイアウト。記事・ブログ・入力フォーム・LPなど、ユーザーの視線と行動を一方向に集中させたい場面に最適です。',
    phrases: [
      {
        ja: '離脱を減らすため、申込フォームは気が散らないワンカラムレイアウトにして。',
        en: 'Use a single column layout for the signup form to reduce distractions and drop-off.',
      },
      {
        ja: '記事本文は1行60〜70文字程度に収まるワンカラムレイアウトで中央寄せにして。',
        en: 'Center the article in a single column layout with a comfortable 60–70 character line length.',
      },
    ],
  },
  {
    id: 'n-three-column-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: '3カラムレイアウト', en: 'Three-Column Layout' },
      {
        id: 'b',
        ja: 'ホーリーグレイルレイアウト',
        en: 'Holy Grail Layout',
        diffNote: '上下に全幅ヘッダー・全幅フッターを伴う5領域の定型パターンを特に指す名称。',
      },
      {
        id: 'c',
        ja: 'マスターディテール',
        en: 'Master-Detail View',
        diffNote: '一覧と詳細の2ペイン連動が基本。独立した3つの縦列を並べる構造ではない。',
      },
      {
        id: 'd',
        ja: 'サイドバーナビゲーション（アプリシェル）',
        en: 'Sidebar Shell',
        diffNote: '左ナビ＋右メインの2領域が基本形で、右側に第3の補足・関連カラムを持つ前提ではない。',
      },
    ],
    explanation:
      '画面を左・中央・右の3つの縦カラムに分割し、ナビゲーション・メインストリーム・補足情報（トレンドや目次、インスペクタ）を同時に提示するレイアウト。SNSや高機能なWebアプリでよく使われます。',
    phrases: [
      {
        ja: 'SNSのタイムライン画面は左メニュー・中央投稿・右トレンドの3カラムレイアウトにして。',
        en: 'Structure the social feed as a three-column layout: nav, timeline, and trends.',
      },
      {
        ja: 'タブレット幅では右カラムを非表示にして2カラムへ段階的に落として。',
        en: 'Hide the right column on tablet widths to step down cleanly to two columns.',
      },
    ],
  },
  {
    id: 'n-card-grid',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'ベントーグリッド',
        en: 'Bento Grid',
        diffNote: '大小異なるスパンのタイルで強弱をつける構造。全カードを同じ比率・大きさで揃える配置ではない。',
      },
      { id: 'b', ja: '均等カードグリッド', en: 'Card Grid' },
      {
        id: 'c',
        ja: 'マソンリーグリッド',
        en: 'Masonry Grid',
        diffNote: '各カードの高さが不揃いのまま縦に詰め込まれる配置。行・列の基準線を揃える均等配列と異なる。',
      },
      {
        id: 'd',
        ja: 'メディアオブジェクト',
        en: 'Media Object',
        diffNote: 'サムネイルと本文を横並びに組む単一アイテムの部品構造で、複数枚を格子状に並べるレイアウトではない。',
      },
    ],
    explanation:
      '同じ幅・同じ高さ（あるいは統一された比率）のカードを一定のガター（余白）で格子状に並べる最も基本的なコレクション表示。EC商品一覧や記事一覧など、対等な要素をスキャン・比較させる場面に適しています。',
    phrases: [
      {
        ja: '商品一覧は画像比率を4:3で統一した3列の均等カードグリッドにして。',
        en: 'Display products in a 3-column card grid with uniform 4:3 image ratios.',
      },
      {
        ja: '本文の長さが違ってもボタン位置が揃うよう、均等カードグリッドの行高さを揃えて。',
        en: 'Keep row heights equal in the card grid so action buttons stay aligned across each row.',
      },
    ],
  },
  {
    id: 'n-hero-overlay',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: 'ビジュアルとテキストを左右の別領域に並べて配置するため、画像の上に文字を重ねる構造ではない。',
      },
      {
        id: 'b',
        ja: 'フルブリード（全幅背景）',
        en: 'Full-Bleed Layout',
        diffNote: '要素がビューポートの端から端まで伸びる幅の概念。上にキャッチコピーやCTAを重ねる積層表現に限らない。',
      },
      { id: 'c', ja: 'ヒーローオーバーレイ', en: 'Hero Overlay' },
      {
        id: 'd',
        ja: '非対称レイアウト',
        en: 'Asymmetric Layout',
        diffNote: '左右の重量や余白バランスを意図的に崩す構成で、背景全面へのテキスト重層が本質ではない。',
      },
    ],
    explanation:
      'ファーストビューの全面ビジュアル（写真・グラデーション・動画）の上に、暗めのスクリム（半透明オーバーレイ）を敷いてキャッチコピーとCTAボタンを直接重ねる構成。第一印象のインパクトを最大化できます。',
    phrases: [
      {
        ja: 'トップのファーストビューはヒーローオーバーレイにして、文字が読みやすいよう暗めのグラデーションを敷いて。',
        en: 'Use a hero overlay above the fold with a dark gradient scrim so the headline stays legible.',
      },
      {
        ja: 'ヒーローオーバーレイの上に置くCTAボタンは背景に埋もれない高コントラスト色にして。',
        en: 'Give the CTA over the hero overlay a high-contrast color so it stands out clearly.',
      },
    ],
  },
  {
    id: 'n-full-bleed',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'センタリングコンテナ',
        en: 'Centered Container',
        diffNote: '最大幅を制限して左右に余白を作る設計で、画面端まで要素を伸ばす全幅構成とは真逆。',
      },
      {
        id: 'b',
        ja: 'ヒーローオーバーレイ',
        en: 'Hero Overlay',
        diffNote: 'ファーストビューの背景上にテキストとCTAを重ねる積層構成を指し、横幅の拡張概念そのものではない。',
      },
      {
        id: 'c',
        ja: 'スティッキーフッター',
        en: 'Sticky Footer',
        diffNote: '縦方向の固定位置に関するパターンであり、横幅いっぱいに広げる表現ではない。',
      },
      { id: 'd', ja: 'フルブリード（全幅背景）', en: 'Full-Bleed Layout' },
    ],
    explanation:
      '印刷用語の「裁ち落とし（bleed）」に由来し、背景帯・画像・セクションをコンテナの左右余白から飛び出させてビューポートの端から端（100vw）までいっぱいに広げる手法。記事の途中に視覚的な区切りを作る際にも多用されます。',
    phrases: [
      {
        ja: '本文は中央コンテナに収めつつ、アクセント帯だけフルブリードで端から端まで広げて。',
        en: 'Keep prose inside a centered container, but make the accent band full-bleed edge to edge.',
      },
      {
        ja: '写真セクションは左右の余白をなくしてフルブリード表示にして。',
        en: 'Remove horizontal gutters on the photo section so it renders full-bleed.',
      },
    ],
  },
  {
    id: 'n-container-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'センタリングコンテナ', en: 'Centered Container' },
      {
        id: 'b',
        ja: 'フルブリード（全幅背景）',
        en: 'Full-Bleed Layout',
        diffNote: 'ビューポートの左右端まで要素を広げる方式。最大幅で止めて左右に余白を残す設計とは逆。',
      },
      {
        id: 'c',
        ja: 'ワンカラムレイアウト',
        en: 'Single Column Layout',
        diffNote: 'コンテンツを1列の縦フローに並べる構成原則を指す。内部に複数列を持てる「最大幅＋中央寄せの枠」とは別概念。',
      },
      {
        id: 'd',
        ja: '均等カードグリッド',
        en: 'Card Grid',
        diffNote: '同サイズのカードを格子状に並べる中身側の配置パターンで、外枠の幅制御そのものではない。',
      },
    ],
    explanation:
      'コンテンツに最大幅（例：max-w-5xl / 1200px）を設定し、左右マージンを自動（mx-auto）にして画面中央に配置する外枠レイアウト。大画面モニターで1行が長くなりすぎて可読性が落ちるのを防ぎます。',
    phrases: [
      {
        ja: '大画面で横に間延びしないよう、各セクションの中身はセンタリングコンテナで囲んで。',
        en: 'Wrap section contents in a centered container so layouts do not stretch on wide monitors.',
      },
      {
        ja: 'センタリングコンテナはmax-width 1140px・左右padding 24pxで共通化して。',
        en: 'Standardize the centered container at max-width 1140px with 24px horizontal padding.',
      },
    ],
  },
  {
    id: 'n-sticky-footer',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'スティッキーヘッダー',
        en: 'Sticky Header',
        diffNote: '上端に固定されるナビゲーション帯であり、下端のフッター・操作帯ではない。',
      },
      {
        id: 'b',
        ja: 'ボトムナビゲーション',
        en: 'Bottom Navigation',
        diffNote: '主にモバイル向けの画面切り替えタブバー。著作権情報や補助操作を置くフッター構造とは用途が異なる。',
      },
      { id: 'c', ja: 'スティッキーフッター', en: 'Sticky Footer' },
      {
        id: 'd',
        ja: '一括操作バー',
        en: 'Bulk Action Bar',
        diffNote: '一覧で複数項目を選択したときだけ出現する条件付きツールバー。常設の下端フッターではない。',
      },
    ],
    explanation:
      'コンテンツが少ないページでもフッターが画面の途中に浮き上がらず、常にビューポートの最下部（またはスクロール下端）に張り付いて表示されるレイアウト。Flexboxの縦方向min-h-screen構成などで実装されます。',
    phrases: [
      {
        ja: '検索結果が0件のときも下に間が空かないよう、スティッキーフッターで最下部に留めて。',
        en: 'Use a sticky footer so it stays pinned to the bottom even when search results are empty.',
      },
      {
        ja: '長い設定フォームの保存ボタンは、常に押せるようスティッキーフッターに入れて。',
        en: 'Place the save button in a sticky footer so it stays accessible on long forms.',
      },
    ],
  },
  {
    id: 'n-window-splitter',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'マスターディテール',
        en: 'Master-Detail View',
        diffNote: '一覧選択と詳細表示の連動パターン自体を指し、境界線をドラッグして幅変更する構造を主眼としない。',
      },
      { id: 'b', ja: 'ウィンドウスプリッター（リサイズ境界）', en: 'Window Splitter' },
      {
        id: 'c',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: '静的・対比的な2画面分割レイアウトであり、可変比率を調整する境界ハンドルを持つとは限らない。',
      },
      {
        id: 'd',
        ja: 'リサイズハンドル',
        en: 'Resize Handle',
        diffNote: '角や辺に付く小さな掴み部品単体の名称。画面を複数ペインに割って比率調整する構成全体ではない。',
      },
    ],
    explanation:
      '隣接する2つのペインの間にドラッグ可能な境界線（セパレータ）を設け、ユーザーが左右や上下の幅比率を自在に調整できるレイアウト。コードエディタやIDE、分析ツールで多用されます。',
    phrases: [
      {
        ja: 'エディタとプレビューの間はウィンドウスプリッターにして、幅をドラッグで変えられるようにして。',
        en: 'Add a window splitter between the editor and preview so users can drag to resize them.',
      },
      {
        ja: 'ウィンドウスプリッターには最小幅の制約を入れて、片側のペインが完全に潰れないようにして。',
        en: 'Enforce a min-width on the window splitter so neither pane can collapse completely.',
      },
    ],
  },
  {
    id: 'n-media-object',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: '均等カードグリッド',
        en: 'Card Grid',
        diffNote: '複数の縦積みカードを格子状に並べるレイアウト全体。画像とテキストを横並びにする単一構造ではない。',
      },
      {
        id: 'b',
        ja: 'リスト行',
        en: 'List Row',
        diffNote: 'データ項目を縦に列挙する1行単位の汎用呼称。左メディア＋右本文という明確な2スロット構造を限定しない。',
      },
      {
        id: 'c',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: 'ビューポート全体を大きく2分割するマクロな構造。コメントや通知に使う小型の横並びパターンではない。',
      },
      { id: 'd', ja: 'メディアオブジェクト', en: 'Media Object' },
    ],
    explanation:
      '固定サイズの画像・アバター・サムネイル（メディア）を片側に置き、隣にタイトルと説明文を縦に積んだテキスト領域を回り込ませず配置する基本パターン。コメント欄・通知・検索結果などで反復利用されます。',
    phrases: [
      {
        ja: 'コメント一覧の各項目は、左アバター・右本文のメディアオブジェクトで統一して。',
        en: 'Build each comment item as a media object with the avatar on the left and copy on the right.',
      },
      {
        ja: 'テキストが長くなっても画像の下に回り込まないメディアオブジェクト構造にして。',
        en: 'Ensure text never wraps beneath the thumbnail in the media object layout.',
      },
    ],
  },
  {
    id: 'n-asymmetric-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: '均等（50/50）な2分割を基本とし、意図的な重心の偏りや余白のズラしを主目的としない。',
      },
      { id: 'b', ja: '非対称レイアウト', en: 'Asymmetric Layout' },
      {
        id: 'c',
        ja: 'ベントーグリッド',
        en: 'Bento Grid',
        diffNote: '大小のタイルを矩形のグリッド枠に隙間なく敷き詰める手法。大胆な余白と不均等比率で動きを出す構成と異なる。',
      },
      {
        id: 'd',
        ja: 'ヒーローオーバーレイ',
        en: 'Hero Overlay',
        diffNote: '背景全面ビジュアルの上に文字を重ねる積層構造で、左右のサイズや余白の不均等さが本質ではない。',
      },
    ],
    explanation:
      '左右の比率（例：7:3や2:1）・高さ・余白をあえて不均等に配分し、画面にリズムと緊張感を生むレイアウト。均整の取れた対称構成よりも視線を特定の主役へ強く誘導できるため、ポートフォリオやブランドサイトで好まれます。',
    phrases: [
      {
        ja: 'ブランドの世界観を出したいので、左右7:3の非対称レイアウトで余白を効かせて。',
        en: 'Give the page an editorial feel using a 7:3 asymmetric layout with generous whitespace.',
      },
      {
        ja: '見出しを左に大きく寄せ、右側に縦長の写真をズラした非対称レイアウトにして。',
        en: 'Anchor a large headline on the left and offset a tall photo on the right for an asymmetric layout.',
      },
    ],
  },
  {
    id: 'n-z-pattern-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'a',
    options: [
      { id: 'a', ja: 'Zパターンレイアウト', en: 'Z-Pattern Layout' },
      {
        id: 'b',
        ja: 'Fパターンレイアウト',
        en: 'F-Pattern Layout',
        diffNote: '文字量の多い一覧・記事を左端起点で水平に何度もなぞる視線誘導で、対角線にCTAへ落とす構成ではない。',
      },
      {
        id: 'c',
        ja: 'ヒーローオーバーレイ',
        en: 'Hero Overlay',
        diffNote: '画像の上に文字を重ねるビジュアル手法の名称であり、視線動線の幾何パターンではない。',
      },
      {
        id: 'd',
        ja: 'スプリットスクリーン',
        en: 'Split Screen',
        diffNote: '画面を左右2つに分ける領域分割の手法。左上→右上→左下→右下という4点の動線設計とは別概念。',
      },
    ],
    explanation:
      '人間の視線が「左上（ロゴ）→右上（ナビ/ログイン）→左下（ビジュアル/補足）→右下（主要CTA）」とアルファベットのZ字を描く特性に沿った配置。テキストが少ないLPや登録画面でコンバージョンを誘導するのに有効です。',
    phrases: [
      {
        ja: 'LPのファーストビューは視線が迷わないZパターンレイアウトで、右下にCTAを置いて。',
        en: 'Follow a Z-pattern layout above the fold, finishing with the primary CTA at the bottom right.',
      },
      {
        ja: '対角線の途中に装飾を置きすぎず、Zパターンレイアウトの視線導線をクリアに保って。',
        en: 'Keep the diagonal path uncluttered so the Z-pattern layout guides the eye straight to the action.',
      },
    ],
  },
  {
    id: 'n-f-pattern-layout',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        ja: 'Zパターンレイアウト',
        en: 'Z-Pattern Layout',
        diffNote: '要素の少ないLPで右上から左下へ斜めに視線を流す動線。文字量の多い縦一覧を流し読みする構造ではない。',
      },
      {
        id: 'b',
        ja: 'ワンカラムレイアウト',
        en: 'Single Column Layout',
        diffNote: '列数を1つに絞る物理的な構造名。見出しの左揃え起点で流し読みを促す視線パターンとは別軸。',
      },
      {
        id: 'c',
        ja: '3カラムレイアウト',
        en: 'Three-Column Layout',
        diffNote: '画面を縦3列に分ける構造であり、左端の垂直スキャン＋上部の水平スキャンという読解特性を指さない。',
      },
      { id: 'd', ja: 'Fパターンレイアウト', en: 'F-Pattern Layout' },
    ],
    explanation:
      '情報量・テキスト量の多いページで、ユーザーが「上端を横に読み→少し下がって少し短く横に読み→あとは左端を縦に流し読みする」F字型の視線行動に合わせた配置。重要なキーワードや見出しを左側に置くことで発見性が高まります。',
    phrases: [
      {
        ja: '検索結果や記事一覧は、流し読みしやすいFパターンレイアウトで重要語を左揃えにして。',
        en: 'Use an F-pattern layout for text-heavy results, front-loading key terms on the left.',
      },
      {
        ja: '見出しの先頭に結論を置くことで、Fパターンレイアウトの垂直スキャンで内容を拾えるようにして。',
        en: 'Start each heading with the takeaway so readers scanning the F-pattern catch the point quickly.',
      },
    ],
  },
  {
    id: 'n-stacking-cards',
    kind: 'naming',
    category: 'レイアウト構造',
    prompt: 'このUIレイアウト構造の名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        ja: 'ベントーグリッド',
        en: 'Bento Grid',
        diffNote: '同一平面上に大小タイルを隙間なく並べる配置。スクロール連動でZ軸に重なり合う構造ではない。',
      },
      {
        id: 'b',
        ja: 'マソンリーグリッド',
        en: 'Masonry Grid',
        diffNote: '高さの異なるカードを複数列に詰め込む平面配置で、手前に次カードが重なっていく積層表現ではない。',
      },
      { id: 'c', ja: 'スタッキングカード（重なりスクロール）', en: 'Stacking Cards' },
      {
        id: 'd',
        ja: 'スクロールリビール',
        en: 'Scroll Reveal',
        diffNote: 'スクロール到達時に要素がフェードやスライドで出現するアニメーション技法全般を指し、カード積層構造ではない。',
      },
    ],
    explanation:
      'スクロールに合わせて下から上がってきたカードが、前のカードを覆うように少しずつ位置をずらしながら重なり合って（stack）いくレイアウト。各カードのsticky指定とtopオフセットの階段状設定などで実現されます。',
    phrases: [
      {
        ja: '導入ステップの説明は、スクロールで順番に重なるスタッキングカードにして。',
        en: 'Present the onboarding steps as stacking cards that overlap as the user scrolls.',
      },
      {
        ja: 'スタッキングカードの背後に回ったカードの上端が少しだけ見えるよう、top位置を階段状にずらして。',
        en: 'Stagger the sticky top offsets so the edges of underlying stacking cards remain visible.',
      },
    ],
  },
];
