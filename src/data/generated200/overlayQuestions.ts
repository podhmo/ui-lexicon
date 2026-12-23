import type { QuizQuestion } from '../../types/quiz';

export const GENERATED200_OVERLAY_QUESTIONS: QuizQuestion[] = [
  {
    "id": "n-lightbox",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "暗転した背景の中央に写真や画像を大きく表示し、閉じるボタンや前後送りで鑑賞に集中させるUIパーツは何ですか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "モーダルダイアログ",
        "en": "Modal Dialog",
        "diffNote": "フォームや設定など汎用コンテンツ用の白い枠。画像鑑賞に特化した暗転拡大表示ではない。"
      },
      {
        "id": "b",
        "ja": "ライトボックス",
        "en": "Lightbox"
      },
      {
        "id": "c",
        "ja": "カルーセル",
        "en": "Carousel",
        "diffNote": "ページ内に埋め込まれた横スライドUI。画面全体を暗転して拡大オーバーレイする仕組みではない。"
      },
      {
        "id": "d",
        "ja": "比較スライダー",
        "en": "Comparison Slider",
        "diffNote": "2枚の画像を縦線で左右に仕切って見比べる部品。単一画像の暗転ズームとは用途が異なる。"
      }
    ],
    "explanation": "ライトボックスはサムネイルをクリックした際に周囲を暗く落とし、画像や動画を画面いっぱいに拡大表示するオーバーレイです。ギャラリーでは前後切り替えやキャプション表示、拡大縮小と組み合わせて使われます。",
    "phrases": [
      {
        "ja": "記事内の画像をクリックしたらライトボックスで拡大したい",
        "en": "Clicking an inline image should open it in a lightbox"
      },
      {
        "ja": "ライトボックスの右上に閉じるボタン、左右に送り矢印を置いて",
        "en": "Put a close button in the top-right and prev/next arrows in the lightbox"
      }
    ]
  },
  {
    "id": "n-alert-dialog",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "背景操作を完全にブロックし、破壊的操作や重要な警告に対して明確な二択の判断を求める中央のUIパーツは何ですか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "モーダルダイアログ",
        "en": "Modal Dialog",
        "diffNote": "編集フォームや詳細閲覧など幅広い用途に使う汎用枠。背景クリックで閉じない強制確認に特化したものがアラートダイアログ。"
      },
      {
        "id": "b",
        "ja": "インラインアラート",
        "en": "Inline Alert",
        "diffNote": "ページ本文の流れの中に埋め込む通知帯。作業を強制中断してモーダルで二択を迫るものではない。"
      },
      {
        "id": "c",
        "ja": "アラートダイアログ",
        "en": "Alert Dialog"
      },
      {
        "id": "d",
        "ja": "トースト",
        "en": "Toast",
        "diffNote": "画面隅に数秒だけ出て自動で消える完了通知。ユーザーの選択を強制して作業を止めることはしない。"
      }
    ],
    "explanation": "アラートダイアログはデータ削除や未保存の破棄など、取り返しのつかない操作の直前に割り込む確認用モーダルです。原則として背景クリックやEscだけで安易に消さず、キャンセルと実行ボタンの明示選択を促します。",
    "phrases": [
      {
        "ja": "削除前にアラートダイアログを挟んで誤操作を防ごう",
        "en": "Add an alert dialog before deletion to prevent accidental clicks"
      },
      {
        "ja": "アラートダイアログの実行ボタンは赤の破壊的スタイルにして",
        "en": "Style the confirm button in the alert dialog as destructive red"
      }
    ]
  },
  {
    "id": "n-bubble-menu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "テキストを選択した瞬間に選択範囲の真上へ浮かび上がり、太字やリンクなどの書式操作を提供するUIパーツは何ですか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "バブルメニュー",
        "en": "Bubble Menu"
      },
      {
        "id": "b",
        "ja": "バルクアクションバー（一括操作バー）",
        "en": "Bulk Action Bar",
        "diffNote": "テーブルや一覧で複数行をチェックした際に画面下部などに固定出現するバー。選択テキスト直上には出ない。"
      },
      {
        "id": "c",
        "ja": "コンテキストメニュー（右クリックメニュー）",
        "en": "Contextual Menu",
        "diffNote": "右クリックで開く縦長リスト。文字選択だけで真上に横並びアイコンが出る書式ツールとは異なる。"
      },
      {
        "id": "d",
        "ja": "フローティングツールバー",
        "en": "Floating Toolbar",
        "diffNote": "画面の決まった隅や下部中央に常駐してキャンバス全体を操作する帯。選択範囲に追従して浮かぶものではない。"
      }
    ],
    "explanation": "バブルメニュー（フローティング書式メニュー）は、エディタ上で文字列をドラッグ選択したときに選択箇所の直上に現れるコンパクトな横並びバーです。視線を動かさず太字・斜体・リンク挿入などを素早く適用できます。",
    "phrases": [
      {
        "ja": "文字を選択したら真上にバブルメニューが出るエディタにしたい",
        "en": "Show a bubble menu directly above selected text in the editor"
      },
      {
        "ja": "バブルメニューには太字・斜体・下線・リンクの4つだけ入れて",
        "en": "Keep only bold, italic, underline, and link in the bubble menu"
      }
    ]
  },
  {
    "id": "n-dropdown-menu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "画面上のボタンや項目をクリックすると直下に縦長リストとして展開され、選択肢や操作を選ぶ定番UIパーツは何ですか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "メニューボタン",
        "en": "Menu Button",
        "diffNote": "リストを開く「ボタン側」の呼び方。直下に垂れ下がる縦長リスト全体を指すのがドロップダウンメニュー。"
      },
      {
        "id": "b",
        "ja": "メガメニュー",
        "en": "Mega Menu",
        "diffNote": "画面幅いっぱいに複数カラムでカテゴリやバナーを並べる巨大なナビゲーションパネル。単列の小さなリストではない。"
      },
      {
        "id": "c",
        "ja": "ドロップダウンメニュー（プルダウン）",
        "en": "Dropdown Menu"
      },
      {
        "id": "d",
        "ja": "コンテキストメニュー（右クリックメニュー）",
        "en": "Contextual Menu",
        "diffNote": "右クリックや長押しでカーソル位置に出現するメニュー。トリガーボタンの直下に開くものではない。"
      }
    ],
    "explanation": "ドロップダウンメニュー（プルダウン）は、トリガー要素の真下（スペース不足時は上）に縦一列で展開するメニューパネルです。項目グループを区切り線で整理し、チェックマークやショートカット表示を添えることもあります。",
    "phrases": [
      {
        "ja": "並び替えはボタン直下のドロップダウンメニューで選べるようにして",
        "en": "Let users pick the sort order from a dropdown menu under the button"
      },
      {
        "ja": "画面下端に近いときはドロップダウンメニューが上向きに開くようにして",
        "en": "Flip the dropdown menu upward when it is near the bottom edge"
      }
    ]
  },
  {
    "id": "n-menu-button",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "ラベルと下向きシェブロンが一体化し、ボタン全体を押すと必ず関連アクションの一覧が開くUIパーツは何ですか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "スプリットボタン",
        "en": "Split Button",
        "diffNote": "左側の主操作と右側の矢印ボタンが縦線で分離されている。全体が1つのトリガーなのはメニューボタン。"
      },
      {
        "id": "b",
        "ja": "ドロップダウンメニュー（プルダウン）",
        "en": "Dropdown Menu",
        "diffNote": "開いた後に表示される縦長のリストパネル自体を指す。その引き金となるボタン本体がメニューボタン。"
      },
      {
        "id": "c",
        "ja": "ミートボールメニュー（横3点）",
        "en": "Meatball Menu",
        "diffNote": "テキストを持たず横並びの3点リーダー（…）だけで省スペースに収めるアイコン型ボタン。"
      },
      {
        "id": "d",
        "ja": "メニューボタン",
        "en": "Menu Button"
      }
    ],
    "explanation": "メニューボタンは明確なラベルと下向き矢印（シェブロン）を備え、クリックすると必ず操作リストを開く単一トリガーのボタンです。スプリットボタンと違って誤クリックの心配がなく、アクション群をまとめて提示できます。",
    "phrases": [
      {
        "ja": "エクスポート形式が3つあるからメニューボタンにまとめよう",
        "en": "Group the three export formats under a single menu button"
      },
      {
        "ja": "ここは即実行させずに必ず選ばせたいのでメニューボタンにして",
        "en": "Use a menu button here so users always choose an option explicitly"
      }
    ]
  },
  {
    "id": "n-submenu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "メニュー内の「›」付き項目にホバーまたはフォーカスすると、その真横へ第2階層のリストが展開されるUIは何ですか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "サブメニュー（横展開メニュー）",
        "en": "Submenu"
      },
      {
        "id": "b",
        "ja": "カスケーダー",
        "en": "Cascader",
        "diffNote": "都道府県＞市区町村のような階層データを「入力値」として選ぶフォーム部品。操作メニューの横展開ではない。"
      },
      {
        "id": "c",
        "ja": "ドリルダウンメニュー（同枠切替）",
        "en": "Drill-Down Menu",
        "diffNote": "同じパネル枠の中身を差し替えて下層へ潜る方式。真横に別パネルを重ねて開くものではない。"
      },
      {
        "id": "d",
        "ja": "メガメニュー",
        "en": "Mega Menu",
        "diffNote": "グローバルナビ下部に全幅の複数カラムを一度に開く大型パネル。階層項目から横に連鎖展開するものではない。"
      }
    ],
    "explanation": "サブメニュー（横展開メニュー）は、親メニュー項目を起点に隣接する別パネルとして第2・第3階層の選択肢を開きます。デスクトップで階層を保ったまま操作を整理できますが、階層が深くなりすぎると操作しづらくなるため通常は2階層までに抑えます。",
    "phrases": [
      {
        "ja": "「エクスポート」の横にサブメニューを出してPDFとCSVを並べて",
        "en": "Open a submenu beside Export listing PDF and CSV"
      },
      {
        "ja": "サブメニューの階層は深くしすぎず最大2段までにしよう",
        "en": "Cap submenu nesting at two levels so it stays easy to navigate"
      }
    ]
  },
  {
    "id": "n-drill-down-menu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "「›」を押すと新しい横パネルは開かず、同じメニュー枠の中で下層一覧へ切り替わり、戻るリンクで階層を往復するUIは何ですか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "サブメニュー（横展開メニュー）",
        "en": "Submenu",
        "diffNote": "親パネルを残したまま真横に子パネルを追加表示する。同じ枠内を丸ごと差し替えるのがドリルダウンメニュー。"
      },
      {
        "id": "b",
        "ja": "ドリルダウンメニュー（同枠切替）",
        "en": "Drill-Down Menu"
      },
      {
        "id": "c",
        "ja": "カスケーダー",
        "en": "Cascader",
        "diffNote": "複数列を横に並べて階層値を選択する入力コントロール。単一枠のスライド切替ではない。"
      },
      {
        "id": "d",
        "ja": "アコーディオン",
        "en": "Accordion",
        "diffNote": "見出しの下へ縦方向に開閉して同一ページに展開する部品。パネル全体を下層画面に切り替える方式ではない。"
      }
    ],
    "explanation": "ドリルダウンメニューは、狭いパネル幅やモバイル画面でも階層構造を破綻させずに移動できるよう、単一枠の内容を下層メニューへ丸ごと差し替えるUIです。上部の「← 戻る」ヘッダーで親階層へ簡単に戻れます。",
    "phrases": [
      {
        "ja": "幅が狭いので横展開ではなくドリルダウンメニューで下層を切り替えたい",
        "en": "Use a drill-down menu instead of a flyout submenu since width is tight"
      },
      {
        "ja": "ドリルダウンメニューの上部には戻る矢印と現在の階層タイトルを出して",
        "en": "Show a back arrow and the current level title at the top of the drill-down menu"
      }
    ]
  },
  {
    "id": "n-meatball-menu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "横並びの3つの点（⋯）をボタンとして表示し、カードやヘッダーの補助的な「その他」操作をまとめるUIは何ですか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "ケバブメニュー（縦3点）",
        "en": "Kebab Menu",
        "diffNote": "3つの点が縦方向に並ぶアイコン（⋮）。横並び（⋯）がミートボールメニュー。"
      },
      {
        "id": "b",
        "ja": "ワッフルメニュー",
        "en": "Waffle Menu",
        "diffNote": "3×3の9点グリッドで、関連アプリやサービスの切り替えランチャーを開くアイコン。"
      },
      {
        "id": "c",
        "ja": "ミートボールメニュー（横3点）",
        "en": "Meatball Menu"
      },
      {
        "id": "d",
        "ja": "ハンバーガーメニュー",
        "en": "Hamburger Menu",
        "diffNote": "横3本線のアイコンで、サイト全体のナビゲーション引き出しを開く。個別項目の補助操作用ではない。"
      }
    ],
    "explanation": "ミートボールメニュー（横3点リーダー）は、水平に並んだ3つのドットで「その他・追加オプション」を示す省スペースなトリガーです。投稿カード上部やモーダルヘッダーなど、横方向の余白に合わせて配置されることが多くあります。",
    "phrases": [
      {
        "ja": "カード右上のミートボールメニューに編集・複製・削除を格納して",
        "en": "Put edit, duplicate, and delete inside the card’s meatball menu"
      },
      {
        "ja": "ここは横並びに統一したいので縦3点ではなくミートボールメニューにして",
        "en": "Use a horizontal meatball menu here instead of the vertical three dots"
      }
    ]
  },
  {
    "id": "n-kebab-menu",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "縦並びの3つの点（⋮）をボタンとして表示し、テーブル行や一覧アイテム右端で補助操作メニューを開くUIは何ですか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "ミートボールメニュー（横3点）",
        "en": "Meatball Menu",
        "diffNote": "3つの点が横方向に並ぶアイコン（⋯）。縦方向（⋮）がケバブメニュー。"
      },
      {
        "id": "b",
        "ja": "ワッフルメニュー",
        "en": "Waffle Menu",
        "diffNote": "3×3の9点グリッドで、スイート内の別アプリへ切り替えるためのアイコン。"
      },
      {
        "id": "c",
        "ja": "メニューボタン",
        "en": "Menu Button",
        "diffNote": "テキストのラベルと下向き矢印を持つ通常のボタン。縦3点だけのアイコン型トリガーではない。"
      },
      {
        "id": "d",
        "ja": "ケバブメニュー（縦3点）",
        "en": "Kebab Menu"
      }
    ],
    "explanation": "ケバブメニュー（縦3点リーダー）は串に刺さった具材のように縦に並んだ3つのドットで構成され、モバイルのアプリバーやテーブル各行の右端など、横幅を節約したい場所のアクションメニュー起動ボタンとして定番です。",
    "phrases": [
      {
        "ja": "テーブルの各行の右端にケバブメニューを置いて詳細操作をまとめて",
        "en": "Place a kebab menu at the end of each table row for secondary actions"
      },
      {
        "ja": "ケバブメニューのタップ領域は見た目より広めの44pxにしておいて",
        "en": "Give the kebab menu button a 44px tap target even though the icon is small"
      }
    ]
  },
  {
    "id": "n-bulk-action-bar",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "一覧やテーブルで複数行をチェック選択すると画面下部などに浮かび上がり、件数表示と一括削除・移動などの操作を提供するUIは何ですか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "バルクアクションバー（一括操作バー）",
        "en": "Bulk Action Bar"
      },
      {
        "id": "b",
        "ja": "バブルメニュー",
        "en": "Bubble Menu",
        "diffNote": "テキスト選択範囲の直上に浮かぶ書式ツール。複数行チェック時に画面下部に現れる一括操作帯とは異なる。"
      },
      {
        "id": "c",
        "ja": "フローティングツールバー",
        "en": "Floating Toolbar",
        "diffNote": "キャンバスやエディタ上で常に使える描画・編集ツール群。チェック選択に連動して件数と一括操作を出すものではない。"
      },
      {
        "id": "d",
        "ja": "スティッキーフッター",
        "en": "Sticky Footer",
        "diffNote": "フォームの保存ボタン等を常時画面下端に貼り付ける固定帯。選択状態に応じて一時出現する一括操作バーではない。"
      }
    ],
    "explanation": "バルクアクションバーは複数選択モードと連動して出現し、「3件選択中」といった件数カウンター・全解除ボタン・一括ステータス変更・一括削除などを提供します。非選択時は隠れて画面を広く保てます。",
    "phrases": [
      {
        "ja": "行を1件以上チェックしたら画面下部にバルクアクションバーを出して",
        "en": "Show a bulk action bar at the bottom once at least one row is checked"
      },
      {
        "ja": "バルクアクションバーに選択件数と「選択解除」ボタンを必ず入れよう",
        "en": "Include the selected count and a Clear selection button in the bulk action bar"
      }
    ]
  },
  {
    "id": "n-floating-toolbar",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "画面の上に独立したカプセル状の帯として浮かび、図形追加・拡大縮小・ペン切替などの作業ツールをいつでも呼び出せるUIは何ですか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "フローティングナビバー",
        "en": "Floating Navbar",
        "diffNote": "ホームや料金などサイト内のページ移動リンクを並べる帯。キャンバス上で作業ツールを切り替える帯とは異なる。"
      },
      {
        "id": "b",
        "ja": "フローティングツールバー",
        "en": "Floating Toolbar"
      },
      {
        "id": "c",
        "ja": "バブルメニュー",
        "en": "Bubble Menu",
        "diffNote": "文字選択の直上だけに一時出現する書式バー。画面内に常駐して全体ツールを切り替えるものではない。"
      },
      {
        "id": "d",
        "ja": "バルクアクションバー（一括操作バー）",
        "en": "Bulk Action Bar",
        "diffNote": "複数アイテム選択時にだけ現れ、件数と一括処理を出すバー。常駐の編集ツール群とは目的が異なる。"
      }
    ],
    "explanation": "フローティングツールバーはホワイトボードやデザインツールなどで、画面端や下部中央に影付きの角丸バーとして浮かせておくツール群です。キャンバスを最大限に広げたまま、選択・描画・コメント・ズームなどを切り替えられます。",
    "phrases": [
      {
        "ja": "キャンバスを広く使いたいからツール群はフローティングツールバーにしよう",
        "en": "Use a floating toolbar so the canvas stays as wide as possible"
      },
      {
        "ja": "フローティングツールバーで現在アクティブなツールを強調表示して",
        "en": "Highlight the active tool state inside the floating toolbar"
      }
    ]
  },
  {
    "id": "n-chat-launcher",
    "kind": "naming",
    "category": "モーダル・メニュー",
    "prompt": "画面右下に常駐する吹き出し型の浮遊ボタンで、押すと問い合わせやヘルプチャットの小窓を開くUIは何ですか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "フローティングアクションボタン（FAB）",
        "en": "Floating Action Button (FAB)",
        "diffNote": "新規作成などアプリ本体の主アクションを担うボタン。サポート窓口や問い合わせ専用はチャットランチャー。"
      },
      {
        "id": "b",
        "ja": "トップへ戻るボタン",
        "en": "Back to Top",
        "diffNote": "スクロール位置を最上部へ戻すだけの単機能ボタン。会話小窓を開くトリガーではない。"
      },
      {
        "id": "c",
        "ja": "ポップオーバー",
        "en": "Popover",
        "diffNote": "ページ内要素に紐づく汎用的な吹き出しパネル。右下に常時固定されるサポート起動ボタンとは別物。"
      },
      {
        "id": "d",
        "ja": "チャットランチャー（右下サポートボタン）",
        "en": "Chat Launcher"
      }
    ],
    "explanation": "チャットランチャーはWebサイトやSaaS画面の右下に常駐し、未読バッジや吹き出しマークでサポート窓口・AIアシスタントの存在を示すボタンです。クリックすると同じ位置からミニチャットウィンドウが展開します。",
    "phrases": [
      {
        "ja": "右下のチャットランチャーに未読件数の赤いバッジを付けて",
        "en": "Add a red unread badge to the chat launcher in the bottom-right"
      },
      {
        "ja": "スマホの決済画面では誤タップ防止でチャットランチャーを非表示にして",
        "en": "Hide the chat launcher on mobile checkout to prevent accidental taps"
      }
    ]
  }
];
