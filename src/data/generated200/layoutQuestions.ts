import type { QuizQuestion } from '../../types/quiz';

export const GENERATED200_LAYOUT_QUESTIONS: QuizQuestion[] = [
  {
    "id": "n-single-column-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "ホーリーグレイルレイアウト",
        "en": "Holy Grail Layout",
        "diffNote": "左右にサイドバーを持つ3列＋上下2領域の複合構成で、読む流れを1列に絞る設計とは正反対。"
      },
      {
        "id": "b",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "ビューポートを2領域に分割して並列表示する構成。単一の縦フローではない。"
      },
      {
        "id": "c",
        "ja": "ワンカラムレイアウト",
        "en": "Single Column Layout"
      },
      {
        "id": "d",
        "ja": "3カラムレイアウト",
        "en": "Three-Column Layout",
        "diffNote": "複数の縦列を並べて情報を同時提示する構造で、本文への集中を促す1列設計とは異なる。"
      }
    ],
    "explanation": "サイドバーや複数列の並列配置を排し、すべての要素を中央の1本の縦フローに積み上げるレイアウト。記事・ブログ・入力フォーム・LPなど、ユーザーの視線と行動を一方向に集中させたい場面に最適です。",
    "phrases": [
      {
        "ja": "離脱を減らすため、申込フォームは気が散らないワンカラムレイアウトにして。",
        "en": "Use a single column layout for the signup form to reduce distractions and drop-off."
      },
      {
        "ja": "記事本文は1行60〜70文字程度に収まるワンカラムレイアウトで中央寄せにして。",
        "en": "Center the article in a single column layout with a comfortable 60–70 character line length."
      }
    ]
  },
  {
    "id": "n-three-column-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "3カラムレイアウト",
        "en": "Three-Column Layout"
      },
      {
        "id": "b",
        "ja": "ホーリーグレイルレイアウト",
        "en": "Holy Grail Layout",
        "diffNote": "上下に全幅ヘッダー・全幅フッターを伴う5領域の定型パターンを特に指す名称。"
      },
      {
        "id": "c",
        "ja": "マスターディテール",
        "en": "Master-Detail View",
        "diffNote": "一覧と詳細の2ペイン連動が基本。独立した3つの縦列を並べる構造ではない。"
      },
      {
        "id": "d",
        "ja": "サイドバーナビゲーション（アプリシェル）",
        "en": "Sidebar Shell",
        "diffNote": "左ナビ＋右メインの2領域が基本形で、右側に第3の補足・関連カラムを持つ前提ではない。"
      }
    ],
    "explanation": "画面を左・中央・右の3つの縦カラムに分割し、ナビゲーション・メインストリーム・補足情報（トレンドや目次、インスペクタ）を同時に提示するレイアウト。SNSや高機能なWebアプリでよく使われます。",
    "phrases": [
      {
        "ja": "SNSのタイムライン画面は左メニュー・中央投稿・右トレンドの3カラムレイアウトにして。",
        "en": "Structure the social feed as a three-column layout: nav, timeline, and trends."
      },
      {
        "ja": "タブレット幅では右カラムを非表示にして2カラムへ段階的に落として。",
        "en": "Hide the right column on tablet widths to step down cleanly to two columns."
      }
    ]
  },
  {
    "id": "n-card-grid",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "ベントーグリッド",
        "en": "Bento Grid",
        "diffNote": "大小異なるスパンのタイルで強弱をつける構造。全カードを同じ比率・大きさで揃える配置ではない。"
      },
      {
        "id": "b",
        "ja": "均等カードグリッド",
        "en": "Card Grid"
      },
      {
        "id": "c",
        "ja": "マソンリーグリッド",
        "en": "Masonry Grid",
        "diffNote": "各カードの高さが不揃いのまま縦に詰め込まれる配置。行・列の基準線を揃える均等配列と異なる。"
      },
      {
        "id": "d",
        "ja": "メディアオブジェクト",
        "en": "Media Object",
        "diffNote": "サムネイルと本文を横並びに組む単一アイテムの部品構造で、複数枚を格子状に並べるレイアウトではない。"
      }
    ],
    "explanation": "同じ幅・同じ高さ（あるいは統一された比率）のカードを一定のガター（余白）で格子状に並べる最も基本的なコレクション表示。EC商品一覧や記事一覧など、対等な要素をスキャン・比較させる場面に適しています。",
    "phrases": [
      {
        "ja": "商品一覧は画像比率を4:3で統一した3列の均等カードグリッドにして。",
        "en": "Display products in a 3-column card grid with uniform 4:3 image ratios."
      },
      {
        "ja": "本文の長さが違ってもボタン位置が揃うよう、均等カードグリッドの行高さを揃えて。",
        "en": "Keep row heights equal in the card grid so action buttons stay aligned across each row."
      }
    ]
  },
  {
    "id": "n-hero-overlay",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "ビジュアルとテキストを左右の別領域に並べて配置するため、画像の上に文字を重ねる構造ではない。"
      },
      {
        "id": "b",
        "ja": "フルブリード（全幅背景）",
        "en": "Full-Bleed Layout",
        "diffNote": "要素がビューポートの端から端まで伸びる幅の概念。上にキャッチコピーやCTAを重ねる積層表現に限らない。"
      },
      {
        "id": "c",
        "ja": "ヒーローオーバーレイ",
        "en": "Hero Overlay"
      },
      {
        "id": "d",
        "ja": "非対称レイアウト",
        "en": "Asymmetric Layout",
        "diffNote": "左右の重量や余白バランスを意図的に崩す構成で、背景全面へのテキスト重層が本質ではない。"
      }
    ],
    "explanation": "ファーストビューの全面ビジュアル（写真・グラデーション・動画）の上に、暗めのスクリム（半透明オーバーレイ）を敷いてキャッチコピーとCTAボタンを直接重ねる構成。第一印象のインパクトを最大化できます。",
    "phrases": [
      {
        "ja": "トップのファーストビューはヒーローオーバーレイにして、文字が読みやすいよう暗めのグラデーションを敷いて。",
        "en": "Use a hero overlay above the fold with a dark gradient scrim so the headline stays legible."
      },
      {
        "ja": "ヒーローオーバーレイの上に置くCTAボタンは背景に埋もれない高コントラスト色にして。",
        "en": "Give the CTA over the hero overlay a high-contrast color so it stands out clearly."
      }
    ]
  },
  {
    "id": "n-container-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "センタリングコンテナ",
        "en": "Centered Container"
      },
      {
        "id": "b",
        "ja": "フルブリード（全幅背景）",
        "en": "Full-Bleed Layout",
        "diffNote": "ビューポートの左右端まで要素を広げる方式。最大幅で止めて左右に余白を残す設計とは逆。"
      },
      {
        "id": "c",
        "ja": "ワンカラムレイアウト",
        "en": "Single Column Layout",
        "diffNote": "コンテンツを1列の縦フローに並べる構成原則を指す。内部に複数列を持てる「最大幅＋中央寄せの枠」とは別概念。"
      },
      {
        "id": "d",
        "ja": "均等カードグリッド",
        "en": "Card Grid",
        "diffNote": "同サイズのカードを格子状に並べる中身側の配置パターンで、外枠の幅制御そのものではない。"
      }
    ],
    "explanation": "コンテンツに最大幅（例：max-w-5xl / 1200px）を設定し、左右マージンを自動（mx-auto）にして画面中央に配置する外枠レイアウト。大画面モニターで1行が長くなりすぎて可読性が落ちるのを防ぎます。",
    "phrases": [
      {
        "ja": "大画面で横に間延びしないよう、各セクションの中身はセンタリングコンテナで囲んで。",
        "en": "Wrap section contents in a centered container so layouts do not stretch on wide monitors."
      },
      {
        "ja": "センタリングコンテナはmax-width 1140px・左右padding 24pxで共通化して。",
        "en": "Standardize the centered container at max-width 1140px with 24px horizontal padding."
      }
    ]
  },
  {
    "id": "n-sticky-footer",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "スティッキーヘッダー",
        "en": "Sticky Header",
        "diffNote": "上端に固定されるナビゲーション帯であり、下端のフッター・操作帯ではない。"
      },
      {
        "id": "b",
        "ja": "ボトムナビゲーション",
        "en": "Bottom Navigation",
        "diffNote": "主にモバイル向けの画面切り替えタブバー。著作権情報や補助操作を置くフッター構造とは用途が異なる。"
      },
      {
        "id": "c",
        "ja": "スティッキーフッター",
        "en": "Sticky Footer"
      },
      {
        "id": "d",
        "ja": "一括操作バー",
        "en": "Bulk Action Bar",
        "diffNote": "一覧で複数項目を選択したときだけ出現する条件付きツールバー。常設の下端フッターではない。"
      }
    ],
    "explanation": "コンテンツが少ないページでもフッターが画面の途中に浮き上がらず、常にビューポートの最下部（またはスクロール下端）に張り付いて表示されるレイアウト。Flexboxの縦方向min-h-screen構成などで実装されます。",
    "phrases": [
      {
        "ja": "検索結果が0件のときも下に間が空かないよう、スティッキーフッターで最下部に留めて。",
        "en": "Use a sticky footer so it stays pinned to the bottom even when search results are empty."
      },
      {
        "ja": "長い設定フォームの保存ボタンは、常に押せるようスティッキーフッターに入れて。",
        "en": "Place the save button in a sticky footer so it stays accessible on long forms."
      }
    ]
  },
  {
    "id": "n-window-splitter",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "マスターディテール",
        "en": "Master-Detail View",
        "diffNote": "一覧選択と詳細表示の連動パターン自体を指し、境界線をドラッグして幅変更する構造を主眼としない。"
      },
      {
        "id": "b",
        "ja": "ウィンドウスプリッター（リサイズ境界）",
        "en": "Window Splitter"
      },
      {
        "id": "c",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "静的・対比的な2画面分割レイアウトであり、可変比率を調整する境界ハンドルを持つとは限らない。"
      },
      {
        "id": "d",
        "ja": "リサイズハンドル",
        "en": "Resize Handle",
        "diffNote": "角や辺に付く小さな掴み部品単体の名称。画面を複数ペインに割って比率調整する構成全体ではない。"
      }
    ],
    "explanation": "隣接する2つのペインの間にドラッグ可能な境界線（セパレータ）を設け、ユーザーが左右や上下の幅比率を自在に調整できるレイアウト。コードエディタやIDE、分析ツールで多用されます。",
    "phrases": [
      {
        "ja": "エディタとプレビューの間はウィンドウスプリッターにして、幅をドラッグで変えられるようにして。",
        "en": "Add a window splitter between the editor and preview so users can drag to resize them."
      },
      {
        "ja": "ウィンドウスプリッターには最小幅の制約を入れて、片側のペインが完全に潰れないようにして。",
        "en": "Enforce a min-width on the window splitter so neither pane can collapse completely."
      }
    ]
  },
  {
    "id": "n-media-object",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "均等カードグリッド",
        "en": "Card Grid",
        "diffNote": "複数の縦積みカードを格子状に並べるレイアウト全体。画像とテキストを横並びにする単一構造ではない。"
      },
      {
        "id": "b",
        "ja": "リスト行",
        "en": "List Row",
        "diffNote": "データ項目を縦に列挙する1行単位の汎用呼称。左メディア＋右本文という明確な2スロット構造を限定しない。"
      },
      {
        "id": "c",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "ビューポート全体を大きく2分割するマクロな構造。コメントや通知に使う小型の横並びパターンではない。"
      },
      {
        "id": "d",
        "ja": "メディアオブジェクト",
        "en": "Media Object"
      }
    ],
    "explanation": "固定サイズの画像・アバター・サムネイル（メディア）を片側に置き、隣にタイトルと説明文を縦に積んだテキスト領域を回り込ませず配置する基本パターン。コメント欄・通知・検索結果などで反復利用されます。",
    "phrases": [
      {
        "ja": "コメント一覧の各項目は、左アバター・右本文のメディアオブジェクトで統一して。",
        "en": "Build each comment item as a media object with the avatar on the left and copy on the right."
      },
      {
        "ja": "テキストが長くなっても画像の下に回り込まないメディアオブジェクト構造にして。",
        "en": "Ensure text never wraps beneath the thumbnail in the media object layout."
      }
    ]
  },
  {
    "id": "n-asymmetric-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "均等（50/50）な2分割を基本とし、意図的な重心の偏りや余白のズラしを主目的としない。"
      },
      {
        "id": "b",
        "ja": "非対称レイアウト",
        "en": "Asymmetric Layout"
      },
      {
        "id": "c",
        "ja": "ベントーグリッド",
        "en": "Bento Grid",
        "diffNote": "大小のタイルを矩形のグリッド枠に隙間なく敷き詰める手法。大胆な余白と不均等比率で動きを出す構成と異なる。"
      },
      {
        "id": "d",
        "ja": "ヒーローオーバーレイ",
        "en": "Hero Overlay",
        "diffNote": "背景全面ビジュアルの上に文字を重ねる積層構造で、左右のサイズや余白の不均等さが本質ではない。"
      }
    ],
    "explanation": "左右の比率（例：7:3や2:1）・高さ・余白をあえて不均等に配分し、画面にリズムと緊張感を生むレイアウト。均整の取れた対称構成よりも視線を特定の主役へ強く誘導できるため、ポートフォリオやブランドサイトで好まれます。",
    "phrases": [
      {
        "ja": "ブランドの世界観を出したいので、左右7:3の非対称レイアウトで余白を効かせて。",
        "en": "Give the page an editorial feel using a 7:3 asymmetric layout with generous whitespace."
      },
      {
        "ja": "見出しを左に大きく寄せ、右側に縦長の写真をズラした非対称レイアウトにして。",
        "en": "Anchor a large headline on the left and offset a tall photo on the right for an asymmetric layout."
      }
    ]
  },
  {
    "id": "n-z-pattern-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "Zパターンレイアウト",
        "en": "Z-Pattern Layout"
      },
      {
        "id": "b",
        "ja": "Fパターンレイアウト",
        "en": "F-Pattern Layout",
        "diffNote": "文字量の多い一覧・記事を左端起点で水平に何度もなぞる視線誘導で、対角線にCTAへ落とす構成ではない。"
      },
      {
        "id": "c",
        "ja": "ヒーローオーバーレイ",
        "en": "Hero Overlay",
        "diffNote": "画像の上に文字を重ねるビジュアル手法の名称であり、視線動線の幾何パターンではない。"
      },
      {
        "id": "d",
        "ja": "スプリットスクリーン",
        "en": "Split Screen",
        "diffNote": "画面を左右2つに分ける領域分割の手法。左上→右上→左下→右下という4点の動線設計とは別概念。"
      }
    ],
    "explanation": "人間の視線が「左上（ロゴ）→右上（ナビ/ログイン）→左下（ビジュアル/補足）→右下（主要CTA）」とアルファベットのZ字を描く特性に沿った配置。テキストが少ないLPや登録画面でコンバージョンを誘導するのに有効です。",
    "phrases": [
      {
        "ja": "LPのファーストビューは視線が迷わないZパターンレイアウトで、右下にCTAを置いて。",
        "en": "Follow a Z-pattern layout above the fold, finishing with the primary CTA at the bottom right."
      },
      {
        "ja": "対角線の途中に装飾を置きすぎず、Zパターンレイアウトの視線導線をクリアに保って。",
        "en": "Keep the diagonal path uncluttered so the Z-pattern layout guides the eye straight to the action."
      }
    ]
  },
  {
    "id": "n-f-pattern-layout",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "Zパターンレイアウト",
        "en": "Z-Pattern Layout",
        "diffNote": "要素の少ないLPで右上から左下へ斜めに視線を流す動線。文字量の多い縦一覧を流し読みする構造ではない。"
      },
      {
        "id": "b",
        "ja": "ワンカラムレイアウト",
        "en": "Single Column Layout",
        "diffNote": "列数を1つに絞る物理的な構造名。見出しの左揃え起点で流し読みを促す視線パターンとは別軸。"
      },
      {
        "id": "c",
        "ja": "3カラムレイアウト",
        "en": "Three-Column Layout",
        "diffNote": "画面を縦3列に分ける構造であり、左端の垂直スキャン＋上部の水平スキャンという読解特性を指さない。"
      },
      {
        "id": "d",
        "ja": "Fパターンレイアウト",
        "en": "F-Pattern Layout"
      }
    ],
    "explanation": "情報量・テキスト量の多いページで、ユーザーが「上端を横に読み→少し下がって少し短く横に読み→あとは左端を縦に流し読みする」F字型の視線行動に合わせた配置。重要なキーワードや見出しを左側に置くことで発見性が高まります。",
    "phrases": [
      {
        "ja": "検索結果や記事一覧は、流し読みしやすいFパターンレイアウトで重要語を左揃えにして。",
        "en": "Use an F-pattern layout for text-heavy results, front-loading key terms on the left."
      },
      {
        "ja": "見出しの先頭に結論を置くことで、Fパターンレイアウトの垂直スキャンで内容を拾えるようにして。",
        "en": "Start each heading with the takeaway so readers scanning the F-pattern catch the point quickly."
      }
    ]
  },
  {
    "id": "n-stacking-cards",
    "kind": "naming",
    "category": "レイアウト構造",
    "prompt": "このUIレイアウト構造の名称はどれ？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "ベントーグリッド",
        "en": "Bento Grid",
        "diffNote": "同一平面上に大小タイルを隙間なく並べる配置。スクロール連動でZ軸に重なり合う構造ではない。"
      },
      {
        "id": "b",
        "ja": "マソンリーグリッド",
        "en": "Masonry Grid",
        "diffNote": "高さの異なるカードを複数列に詰め込む平面配置で、手前に次カードが重なっていく積層表現ではない。"
      },
      {
        "id": "c",
        "ja": "スタッキングカード（重なりスクロール）",
        "en": "Stacking Cards"
      },
      {
        "id": "d",
        "ja": "スクロールリビール",
        "en": "Scroll Reveal",
        "diffNote": "スクロール到達時に要素がフェードやスライドで出現するアニメーション技法全般を指し、カード積層構造ではない。"
      }
    ],
    "explanation": "スクロールに合わせて下から上がってきたカードが、前のカードを覆うように少しずつ位置をずらしながら重なり合って（stack）いくレイアウト。各カードのsticky指定とtopオフセットの階段状設定などで実現されます。",
    "phrases": [
      {
        "ja": "導入ステップの説明は、スクロールで順番に重なるスタッキングカードにして。",
        "en": "Present the onboarding steps as stacking cards that overlap as the user scrolls."
      },
      {
        "ja": "スタッキングカードの背後に回ったカードの上端が少しだけ見えるよう、top位置を階段状にずらして。",
        "en": "Stagger the sticky top offsets so the edges of underlying stacking cards remain visible."
      }
    ]
  }
];
