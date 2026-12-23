import type { QuizQuestion } from '../../types/quiz';

export const GENERATED200_NAV_QUESTIONS: QuizQuestion[] = [
  {
    "id": "n-waffle-menu",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "3×3の小さなドットや正方形の格子アイコンを押すと、同一スイート内の別アプリ一覧がグリッドで開くこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "ワッフルメニュー（アプリランチャー）",
        "en": "Waffle Menu (App Launcher)"
      },
      {
        "id": "b",
        "ja": "ハンバーガーメニュー",
        "en": "Hamburger Menu",
        "diffNote": "3本線のアイコンでサイト内ナビゲーションやドロワーを開くUIで、アプリスイート間の切り替え格子とは異なります。"
      },
      {
        "id": "c",
        "ja": "ミートボールメニュー（横3点）",
        "en": "Meatball Menu",
        "diffNote": "横並びの3点リーダーで、特定アイテムに対する補助操作（編集・削除など）を開くオーバーフローメニューです。"
      },
      {
        "id": "d",
        "ja": "アカウントメニュー（ユーザーメニュー）",
        "en": "Account Menu (User Menu)",
        "diffNote": "アバターからプロフィール設定やログアウトなど、ユーザー自身の操作を開くメニューです。"
      }
    ],
    "explanation": "Google WorkspaceやMicrosoft 365のように、複数の関連アプリを行き来するためのアプリ切り替えメニューです。3×3の格子アイコンが焼き菓子に見えることから名付けられました。",
    "phrases": [
      {
        "ja": "ヘッダー左上のワッフルメニューから各ツールへ切り替えられるようにしてください。",
        "en": "Let users switch between tools via the waffle menu in the top-left header."
      },
      {
        "ja": "アプリランチャーの中は3列グリッドで並べてください。",
        "en": "Lay out the app launcher items in a 3-column grid."
      }
    ]
  },
  {
    "id": "n-scrollspy",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "本文のスクロール位置に連動して、ナビゲーション側の該当セクションのアクティブ表示が自動で切り替わる仕組みは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "アンカーリンク（ページ内リンク）",
        "en": "Anchor Link",
        "diffNote": "クリックしたときに特定の見出しへジャンプする仕組みそのもので、スクロール位置に応じた自動ハイライトは含みません。"
      },
      {
        "id": "b",
        "ja": "スクロールスパイ",
        "en": "Scrollspy"
      },
      {
        "id": "c",
        "ja": "スクロールエッジフェード",
        "en": "Scroll Edge Fade",
        "diffNote": "横や縦に続きがあることを端のグラデーションで示唆する視覚表現で、現在セクションの追跡表示ではありません。"
      },
      {
        "id": "d",
        "ja": "オンページ目次（TOC）",
        "en": "Table of Contents (On this page)",
        "diffNote": "見出し一覧というコンポーネント全体を指し、スクロール位置を追跡してハイライトする「連動挙動」そのものとは区別されます。"
      }
    ],
    "explanation": "画面内に入っているセクションを検知し、目次やナビゲーション上の対応リンクを自動的にアクティブ化するインタラクションです。長いドキュメントでの現在地把握に役立ちます。",
    "phrases": [
      {
        "ja": "右カラムの目次にスクロールスパイを入れて、読んでいる章を強調してください。",
        "en": "Add scrollspy to the right-hand TOC to highlight the section in view."
      },
      {
        "ja": "見出しが画面上部から100px以内に入ったらアクティブを切り替えてください。",
        "en": "Switch the active scrollspy item when a heading crosses 100px from the top."
      }
    ]
  },
  {
    "id": "n-floating-navbar",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "画面の上下端から余白を取って配置され、角丸と影によってコンテンツの上に浮かんで見えるナビゲーションバーは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "スティッキーヘッダー",
        "en": "Sticky Header",
        "diffNote": "画面上端いっぱいに張り付いてスクロールに追従するバーで、周囲の余白や宙に浮いたピル型造形は前提としません。"
      },
      {
        "id": "b",
        "ja": "フローティングツールバー",
        "en": "Floating Toolbar",
        "diffNote": "選択中の要素の編集（太字・色変更など）を行う操作バーで、ページ遷移やサイト全体のナビゲーション用ではありません。"
      },
      {
        "id": "c",
        "ja": "フローティングナビバー",
        "en": "Floating Navbar"
      },
      {
        "id": "d",
        "ja": "ボトムナビゲーション（タブバー）",
        "en": "Bottom Navigation Bar",
        "diffNote": "主にモバイルの下端に隙間なく固定するタブバーで、余白を取って浮かせるピル型デザインとは異なります。"
      }
    ],
    "explanation": "画面幅いっぱいに敷かず、左右や上下に余白を残して角丸・シャドウ・背景ぼかし等で浮かせるナビゲーションバーです。LPやポートフォリオ、モダンなWebアプリでよく使われます。",
    "phrases": [
      {
        "ja": "ヘッダーは全幅ではなく、角丸のフローティングナビバーにしてください。",
        "en": "Make the header a rounded floating navbar instead of full-width."
      },
      {
        "ja": "背後のコンテンツが透けるように軽くブラーをかけてください。",
        "en": "Apply a subtle backdrop blur so underlying content shows through."
      }
    ]
  },
  {
    "id": "n-top-tab-bar",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "画面やセクションの上部に横並びで配置され、選択中の項目を下線インジケーターで示しながら表示領域を切り替えるUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "セグメンテッドコントロール",
        "en": "Segmented Control",
        "diffNote": "枠で囲まれたボタン群の背景塗りで切り替えるUIで、下線付きの横長タブ列とは視覚構造が異なります。"
      },
      {
        "id": "b",
        "ja": "ボトムナビゲーション（タブバー）",
        "en": "Bottom Navigation Bar",
        "diffNote": "モバイル画面の最下部に固定され、アプリ全体の主要セクションを行き来するナビゲーションです。"
      },
      {
        "id": "c",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "上位から下位への階層経路を示すUIで、同列のビューを切り替えるタブではありません。"
      },
      {
        "id": "d",
        "ja": "トップタブバー",
        "en": "Top Tab Bar"
      }
    ],
    "explanation": "同一ページや同一カテゴリ内の関連ビュー（例：概要／メンバー／設定）を切り替える上部タブです。下線インジケーターが現在選択中のタブを明快に示します。",
    "phrases": [
      {
        "ja": "プロジェクト画面の上部に「概要・タスク・設定」のトップタブバーを置いてください。",
        "en": "Add a top tab bar for Overview, Tasks, and Settings on the project page."
      },
      {
        "ja": "選択中のタブは太字と下線インジケーターで示してください。",
        "en": "Indicate the active tab with bold text and a bottom underline."
      }
    ]
  },
  {
    "id": "n-rail-navigation",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "画面の左端に細長い縦帯として配置され、主にアイコンと短いラベルで主要画面を切り替えるこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "ナビゲーションレール",
        "en": "Navigation Rail"
      },
      {
        "id": "b",
        "ja": "サイドバー",
        "en": "Sidebar Navigation",
        "diffNote": "幅が広く、階層ツリーや長いメニューラベルを常時展開できる左カラムで、細幅のアイコン中心バーとは異なります。"
      },
      {
        "id": "c",
        "ja": "ボトムナビゲーション（タブバー）",
        "en": "Bottom Navigation Bar",
        "diffNote": "モバイルの下端に横並びで配置するバーで、中〜大画面の左端に縦置きするものではありません。"
      },
      {
        "id": "d",
        "ja": "ドロワー",
        "en": "Drawer",
        "diffNote": "通常は隠れており、ボタンを押したときに画面端からスライドインするパネルです。"
      }
    ],
    "explanation": "タブレットやデスクトップの画面左端に常設される省スペースな縦型ナビゲーションです。コンテンツ領域を広く保ちつつ主要セクションへ素早く移動できます。",
    "phrases": [
      {
        "ja": "タブレット幅ではボトムナビを左端のナビゲーションレールに切り替えてください。",
        "en": "Switch the bottom bar to a left-side navigation rail on tablet widths."
      },
      {
        "ja": "レールの幅は64〜80px程度に収めて、アイコン下に短いラベルを置いてください。",
        "en": "Keep the rail 64–80px wide with short labels beneath each icon."
      }
    ]
  },
  {
    "id": "n-page-control-dots",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "スワイプ可能なカードやスライドの下部に小さな丸を横並びで置き、全枚数と現在のスライド位置を示すUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "ページコントロール（インジケータードット）",
        "en": "Page Control (Dots)"
      },
      {
        "id": "b",
        "ja": "ページネーション",
        "en": "Pagination",
        "diffNote": "番号と前後ボタンで大量の一覧ページを移動するUIで、少数スライドの簡易インジケーターではありません。"
      },
      {
        "id": "c",
        "ja": "カルーセル",
        "en": "Carousel",
        "diffNote": "スライドして中身を切り替えるコンテンツ領域全体の名称で、下部のドット部品そのものを指しません。"
      },
      {
        "id": "d",
        "ja": "ステッパー",
        "en": "Stepper",
        "diffNote": "完了・現在・未完了という手順の進行状態を示すUIで、対等なスライドの閲覧位置表示とは用途が異なります。"
      }
    ],
    "explanation": "カルーセルやオンボーディング画面で「全部で何枚あり、今何枚目か」を控えめに伝えるドット状のインジケーターです。現在のドットを濃くしたり横長（ピル）にしたりして強調します。",
    "phrases": [
      {
        "ja": "オンボーディングの下部にページコントロールのドットを置いてください。",
        "en": "Place page control dots at the bottom of the onboarding slides."
      },
      {
        "ja": "現在のスライドのドットだけ少し横長のピル形にしてください。",
        "en": "Stretch the active page control dot into a short pill shape."
      }
    ]
  },
  {
    "id": "n-anchor-link",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "クリックすると別ページへ遷移せず、同一ページ内の特定の見出しやセクション（`#id`）へ直接ジャンプするリンクは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "スクロールスパイ",
        "en": "Scrollspy",
        "diffNote": "スクロール位置に応じてナビゲーション側のアクティブ表示を自動更新する連動機能そのものを指します。"
      },
      {
        "id": "b",
        "ja": "アンカーリンク（ページ内リンク）",
        "en": "Anchor Link"
      },
      {
        "id": "c",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "別ページをまたぐサイト階層の上下関係を示すUIで、同一ページ内の移動リンクではありません。"
      },
      {
        "id": "d",
        "ja": "バックトゥトップボタン",
        "en": "Back-to-Top Button",
        "diffNote": "画面隅に浮かべて最上部へ戻す専用ボタンで、各見出しへ個別に飛ぶリンクとは異なります。"
      }
    ],
    "explanation": "URLフラグメント（`#section`）を使って同じドキュメント内の任意の位置へ移動するリンクです。見出し横のリンクアイコンからURLをコピーできるパターンも一般的です。",
    "phrases": [
      {
        "ja": "各見出しにアンカーリンクを付けて、該当箇所のURLを共有できるようにしてください。",
        "en": "Add anchor links to each heading so users can share direct URLs."
      },
      {
        "ja": "固定ヘッダーに隠れないよう、`scroll-margin-top` を設定してください。",
        "en": "Set `scroll-margin-top` so anchor link targets aren’t hidden behind the sticky header."
      }
    ]
  },
  {
    "id": "n-account-menu",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "ヘッダー右上のアバターや名前を押すと開き、プロフィール・設定・ログアウトなどが並ぶメニューは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "ワッフルメニュー（アプリランチャー）",
        "en": "Waffle Menu (App Launcher)",
        "diffNote": "3×3アイコンから関連アプリの一覧を開くランチャーで、ユーザー個人の設定やログアウトとは異なります。"
      },
      {
        "id": "b",
        "ja": "ポップオーバー",
        "en": "Popover",
        "diffNote": "要素の近くに浮かせる汎用パネルの器を指し、アカウント操作専用という意味合いは持ちません。"
      },
      {
        "id": "c",
        "ja": "ドロップダウンメニュー",
        "en": "Dropdown Menu",
        "diffNote": "下に展開するメニュー全般の総称で、ユーザー情報ヘッダーやサインアウトを含む定型パターンを特定しません。"
      },
      {
        "id": "d",
        "ja": "アカウントメニュー（ユーザーメニュー）",
        "en": "Account Menu (User Menu)"
      }
    ],
    "explanation": "ログイン中のユーザー自身の情報（名前・メールアドレス）や、プロフィール・請求・設定・ログアウトといった個人向けアクションをまとめるメニューです。",
    "phrases": [
      {
        "ja": "右上のアバターを押したらアカウントメニューが開くようにしてください。",
        "en": "Open the account menu when clicking the avatar in the top-right."
      },
      {
        "ja": "ログアウト項目は区切り線で分けて最下部に配置してください。",
        "en": "Place Sign out at the bottom below a divider."
      }
    ]
  },
  {
    "id": "n-path-bar",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "ファイル管理ツールやエディタの上部にあり、現在のディレクトリ経路をセグメント表示して階層移動できるバーは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "パスバー",
        "en": "Path Bar"
      },
      {
        "id": "b",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "Webサイトの記事・カテゴリ階層を示す本文側の案内で、アプリやファイラーのアドレス欄的な経路バーとは文脈が異なります。"
      },
      {
        "id": "c",
        "ja": "ステータスバー",
        "en": "Status Bar",
        "diffNote": "ウィンドウ最下部に文字数・接続状態・行数などの補助情報を表示するバーで、移動操作は主目的ではありません。"
      },
      {
        "id": "d",
        "ja": "コマンドパレット",
        "en": "Command Palette",
        "diffNote": "ショートカット等で中央に呼び出し、キーワード検索から操作やファイルを実行するオーバーレイUIです。"
      }
    ],
    "explanation": "IDEやクラウドストレージ、ファイラーなどで現在のフォルダ／ファイル経路を示すバーです。各フォルダ名をクリックして移動したり、パスをコピーしたりできます。",
    "phrases": [
      {
        "ja": "ファイル一覧の上部に、親フォルダへ戻れるパスバーを置いてください。",
        "en": "Add a path bar above the file list so users can jump to parent folders."
      },
      {
        "ja": "パスバーの右端に「パスをコピー」アイコンを入れてください。",
        "en": "Include a copy-path icon at the right end of the path bar."
      }
    ]
  },
  {
    "id": "n-fat-footer",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "ページの最下部に複数カラムのリンク群やサイトマップ、サービス概要などを大きくまとめた領域は何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "メガメニュー",
        "en": "Mega Menu",
        "diffNote": "ヘッダーから一時的に開く大型ドロップダウンパネルで、ページ末尾に常時表示されるフッターではありません。"
      },
      {
        "id": "b",
        "ja": "ファットフッター（大型サイトマップフッター）",
        "en": "Fat Footer"
      },
      {
        "id": "c",
        "ja": "スティッキーフッター",
        "en": "Sticky Footer",
        "diffNote": "画面下端に常に固定表示する細いバーで、大量のサイトマップリンクを並べる大型領域ではありません。"
      },
      {
        "id": "d",
        "ja": "オンページ目次（TOC）",
        "en": "Table of Contents (On this page)",
        "diffNote": "1つの記事内の見出し一覧をサイドに表示するUIで、サイト全体のリンク集をページ末尾に置くものではありません。"
      }
    ],
    "explanation": "コーポレートサイトやSaaSなどで、ページ末尾に「製品／サポート／会社情報／法的情報」といったカテゴリ別リンクを複数列で整理した大型フッターです。",
    "phrases": [
      {
        "ja": "LPの最後は4カラム構成のファットフッターで主要リンクを整理してください。",
        "en": "Organize primary links in a 4-column fat footer at the bottom of the page."
      },
      {
        "ja": "著作権表示とプライバシーポリシーはフッター最下段にまとめてください。",
        "en": "Put the copyright notice and privacy policy in the bottom strip of the footer."
      }
    ]
  },
  {
    "id": "n-toc-sidebar",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "記事やドキュメントの横に配置され、そのページ内の見出し構造をインデント付きリストで一覧表示するUIは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "スクロールスパイ",
        "en": "Scrollspy",
        "diffNote": "スクロール位置に合わせて現在地を自動ハイライトする「挙動」を指し、見出し一覧パネルそのものではありません。"
      },
      {
        "id": "b",
        "ja": "サイドバー",
        "en": "Sidebar Navigation",
        "diffNote": "サイトやアプリ内の別ページへ移動するための左ナビゲーションで、単一ページ内の見出し一覧ではありません。"
      },
      {
        "id": "c",
        "ja": "オンページ目次（TOC）",
        "en": "Table of Contents (On this page)"
      },
      {
        "id": "d",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "上位から現在ページまでの階層経路を1行で示すUIで、ページ内の見出し構成は表示しません。"
      }
    ],
    "explanation": "技術ドキュメントや長文記事の右カラムなどに置かれ、H2／H3などの見出しを階層的に並べる目次です。全体の構成を一目で把握し、読みたい節へすぐ飛べます。",
    "phrases": [
      {
        "ja": "ドキュメント詳細ページの右側にオンページ目次を固定表示してください。",
        "en": "Pin an on-page table of contents to the right side of the doc page."
      },
      {
        "ja": "H2とH3だけ拾って、H3は少しインデントして表示してください。",
        "en": "Include only H2 and H3 headings, with H3 slightly indented."
      }
    ]
  },
  {
    "id": "n-skip-link",
    "kind": "naming",
    "category": "ナビゲーション",
    "prompt": "通常は見えないがキーボードのTabフォーカス時だけページ最上部に現れ、ヘッダーを飛ばして本文へ直接移動できるリンクは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "アンカーリンク（ページ内リンク）",
        "en": "Anchor Link",
        "diffNote": "一般のページ内ジャンプ全般を指し、フォーカス時のみ現れて繰り返しナビを回避する専用機能は特定しません。"
      },
      {
        "id": "b",
        "ja": "バックトゥトップボタン",
        "en": "Back-to-Top Button",
        "diffNote": "ページ末尾付近から先頭へ戻るためのボタンで、先頭から本文へ飛ばすアクセシビリティ機能ではありません。"
      },
      {
        "id": "c",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "現在の階層位置を示す可視ナビゲーションで、ヘッダーをスキップするための隠しリンクではありません。"
      },
      {
        "id": "d",
        "ja": "スキップリンク",
        "en": "Skip Link"
      }
    ],
    "explanation": "キーボード操作やスクリーンリーダーの利用者が、毎ページ共通のヘッダーや長いナビゲーションをスキップしてメインコンテンツ（`#main`）へ素早く移動するためのアクセシビリティ用リンクです。",
    "phrases": [
      {
        "ja": "アクセシビリティ対応として、`body` 直下に「本文へスキップ」のスキップリンクを入れてください。",
        "en": "Add a skip link directly inside `body` for keyboard accessibility."
      },
      {
        "ja": "普段は視覚的に隠し、`:focus` 時だけ左上に表示してください。",
        "en": "Keep the skip link visually hidden and reveal it in the top-left on `:focus`."
      }
    ]
  }
];
