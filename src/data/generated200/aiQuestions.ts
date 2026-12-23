import type { QuizQuestion } from '../../types/quiz';

export const GENERATED200_AI_QUESTIONS: QuizQuestion[] = [
  {
    "id": "n-coach-marks",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "初回利用時に背景を暗くして特定のUI要素を囲み、ステップ番号と「次へ」ボタンで順番に操作を案内するこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "コーチマーク（プロダクトツアー）",
        "en": "Coach Marks (Product Tour)"
      },
      {
        "id": "b",
        "ja": "ホットスポット（脈打ちドット）",
        "en": "Hotspot",
        "diffNote": "背景を暗くして順番に誘導するのではなく、画面上に小さな点滅ドットを常設して任意のタイミングで気づかせるUIです。"
      },
      {
        "id": "c",
        "ja": "フィーチャースポットライト（新機能強調）",
        "en": "Feature Spotlight",
        "diffNote": "複数ステップのツアー形式ではなく、単一の新機能やアップデート箇所を1回だけ強調紹介するUIです。"
      },
      {
        "id": "d",
        "ja": "ツールチップ",
        "en": "Tooltip",
        "diffNote": "ホバーやフォーカス時に短い補足を表示するUIで、画面を覆って手順を案内するツアー機能は持ちません。"
      }
    ],
    "explanation": "オーバーレイとハイライト枠、順番付きの吹き出し（「1 / 3」「次へ」「スキップ」）を組み合わせて主要機能をガイドするオンボーディング手法です。長すぎるとスキップされやすいため3〜5ステップに絞るのが定石です。",
    "phrases": [
      {
        "ja": "初回ログイン時に、3ステップのコーチマークで主要ボタンを案内してください。",
        "en": "Add a 3-step coach mark tour on first login to highlight the main actions."
      },
      {
        "ja": "プロダクトツアーはいつでも閉じられるよう、スキップ導線を必ず入れてください。",
        "en": "Always include a skip button so users can dismiss the product tour anytime."
      }
    ]
  },
  {
    "id": "n-suggested-prompts",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AIチャットや検索の初期画面で、入力欄の近くにタップ可能な例文チップとして並び、押すだけで質問や指示を送信・入力できるこのUIは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "リファインメントコントロール（再調整操作）",
        "en": "Refinement Controls",
        "diffNote": "生成された回答を「短くする」「丁寧に」など後から加工する操作で、初回入力前の例文提示ではありません。"
      },
      {
        "id": "b",
        "ja": "サジェストプロンプト（例文チップ）",
        "en": "Suggested Prompts"
      },
      {
        "id": "c",
        "ja": "エンプティステート",
        "en": "Empty State",
        "diffNote": "データがない状態全体を示す画面設計であり、入力例をワンタップで投入できるチップ群そのものを指す名称ではありません。"
      },
      {
        "id": "d",
        "ja": "オートコンプリート検索",
        "en": "Autocomplete Search",
        "diffNote": "ユーザーが文字を入力している途中に補完候補を出すUIで、空欄時に使い方の例を示すチップとは役割が異なります。"
      }
    ],
    "explanation": "「何と聞けばよいか分からない」という初回利用のハードルを下げるため、代表的なユースケースを短いチップやカードとして提示するAI UIの定番パターンです。",
    "phrases": [
      {
        "ja": "入力欄の上に、すぐ試せるサジェストプロンプトを3〜4個置いてください。",
        "en": "Place 3–4 clickable suggested prompts above the composer to help users get started."
      },
      {
        "ja": "例文チップをクリックしたらそのまま送信せず、入力欄に反映して編集できるようにしてください。",
        "en": "Populate the input field with the suggested prompt on click so users can tweak it before sending."
      }
    ]
  },
  {
    "id": "n-source-citations",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AIの回答文の中に番号バッジを埋め込み、下部の参照カードや元ドキュメントのリンクと対応づけて根拠を確認できるこのUIは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "ブレッドクラム（パンくずリスト）",
        "en": "Breadcrumb",
        "diffNote": "現在のページの階層構造を示すナビゲーションであり、回答の根拠資料や出典リンクを示すものではありません。"
      },
      {
        "id": "b",
        "ja": "ケイパビリティノーティス（AI能力・制限案内）",
        "en": "Capability Notice",
        "diffNote": "AIが得意なこと・不得意なことや誤答可能性を事前に伝える注意書きで、個別の文単位の出典紐づけとは別物です。"
      },
      {
        "id": "c",
        "ja": "ソースサイテーション（引用リンク）",
        "en": "Source Citations"
      },
      {
        "id": "d",
        "ja": "スクロールスパイ",
        "en": "Scrollspy",
        "diffNote": "ページのスクロール位置に合わせて目次の現在地をハイライトする仕組みで、出典の参照機能ではありません。"
      }
    ],
    "explanation": "生成AIのハルシネーション懸念を和らげ、ユーザーが一次情報を検証できるようにするための引用表示UIです。インラインの番号バッジ（[1], [2]）と出典一覧カードを組み合わせる形が一般的です。",
    "phrases": [
      {
        "ja": "回答の各主張に番号付きのソースサイテーションを付けて、元記事を開けるようにしてください。",
        "en": "Attach numbered inline source citations to each claim so users can open the original source."
      },
      {
        "ja": "引用バッジにホバーしたら、参照元のタイトルとスニペットを表示してください。",
        "en": "Show the source title and snippet when hovering over a citation badge."
      }
    ]
  },
  {
    "id": "n-capability-notice",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AI機能を使う前や入力欄の下部に、対応範囲・制限事項・誤りの可能性を簡潔にまとめて伝えるこのUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "インラインアラート",
        "en": "Inline Alert",
        "diffNote": "エラーや警告など動的な状態変化を伝える汎用的な通知バーで、AIの能力・制限を説明する文脈特化パターンではありません。"
      },
      {
        "id": "b",
        "ja": "ソースサイテーション（引用リンク）",
        "en": "Source Citations",
        "diffNote": "個別の回答内容の出典を示すUIで、機能全体の得意・不得意や注意点を事前に案内するものではありません。"
      },
      {
        "id": "c",
        "ja": "パーミッションプライミング（権限の事前説明）",
        "en": "Permission Priming",
        "diffNote": "通知やカメラなどOS権限を許可する理由を事前に説明するUIで、AIモデルの限界や精度の開示とは異なります。"
      },
      {
        "id": "d",
        "ja": "ケイパビリティノーティス（AI能力・制限案内）",
        "en": "Capability Notice"
      }
    ],
    "explanation": "AIに過度な期待を抱かせない（適切な信頼較正を行う）ため、何ができるか・何が苦手か・最新情報を含まない可能性などを透明性高く伝える表示です。",
    "phrases": [
      {
        "ja": "初回利用パネルに、対応言語と制限事項をまとめたケイパビリティノーティスを入れてください。",
        "en": "Include a capability notice in the intro panel outlining supported languages and limitations."
      },
      {
        "ja": "入力欄の下に「AIは誤った情報を生成する可能性があります」という控えめな制限案内を添えてください。",
        "en": "Add a subtle capability notice below the input reminding users to double-check AI outputs."
      }
    ]
  },
  {
    "id": "n-refinement-controls",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "生成済みの文章や回答の下に並び、「短くする」「丁寧に」「箇条書き」「再生成」などワンクリックで出力を再調整できるこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "リファインメントコントロール（再調整操作）",
        "en": "Refinement Controls"
      },
      {
        "id": "b",
        "ja": "サジェストプロンプト（例文チップ）",
        "en": "Suggested Prompts",
        "diffNote": "入力前に最初の質問を提案するチップであり、すでに生成された結果を加工・調整する操作群ではありません。"
      },
      {
        "id": "c",
        "ja": "コンテキストセットアップ（前提・参照設定）",
        "en": "Context Setup",
        "diffNote": "生成前に参照ファイルや対象読者などの前提条件を指定するUIで、出力後のワンクリック調整とはタイミングが逆です。"
      },
      {
        "id": "d",
        "ja": "バルクアクションバー",
        "en": "Bulk Action Bar",
        "diffNote": "一覧で複数項目をチェック選択した際に出る一括操作バーで、AI生成物のトーンや長さの調整には使いません。"
      }
    ],
    "explanation": "ゼロからプロンプトを打ち直す手間を省き、生成結果を素早く好みの長さ・トーン・形式に磨き上げるためのコントロール群です。",
    "phrases": [
      {
        "ja": "回答カードの下に「短く」「丁寧に」「箇条書き」のリファインメントコントロールを配置してください。",
        "en": "Place refinement controls like Shorter, More formal, and Bullet points below the generated output."
      },
      {
        "ja": "再生成とトーン調整ボタンは、出力が完了したタイミングで表示してください。",
        "en": "Reveal the regenerate and tone refinement controls once streaming finishes."
      }
    ]
  },
  {
    "id": "n-hotspot",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "画面上の注目してほしいUI要素の角に控えめな脈打ち（パルス）ドットを置き、クリックやホバーで説明ポップオーバーを開くこのUIは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "コーチマーク（プロダクトツアー）",
        "en": "Coach Marks (Product Tour)",
        "diffNote": "画面を暗転させて順番に強制的・連続的に案内するツアー形式で、常設の小さなドットによる任意発見とは異なります。"
      },
      {
        "id": "b",
        "ja": "ホットスポット（脈打ちドット）",
        "en": "Hotspot"
      },
      {
        "id": "c",
        "ja": "バッジ",
        "en": "Badge",
        "diffNote": "未読件数やステータス（例：NEW）を静的に示すラベルであり、クリックして解説を開くための脈打ちマーカーではありません。"
      },
      {
        "id": "d",
        "ja": "フィーチャースポットライト（新機能強調）",
        "en": "Feature Spotlight",
        "diffNote": "新機能を大きく切り抜いて強調するオーバーレイUIで、画面の邪魔をしない小さな点滅ドットとは存在感が異なります。"
      }
    ],
    "explanation": "ユーザーの作業を遮らずに「ここに新しい機能やヒントがある」と気づかせるための非侵襲的なオンボーディングマーカーです。1画面に多用すると視覚的なノイズになります。",
    "phrases": [
      {
        "ja": "新設したフィルターボタンの右上に、控えめなホットスポットを置いてください。",
        "en": "Place a subtle pulsing hotspot on the top-right corner of the new filter button."
      },
      {
        "ja": "一度ホットスポットをクリックして説明を見たら、そのドットは非表示にしてください。",
        "en": "Dismiss the hotspot permanently once the user clicks it and reads the hint."
      }
    ]
  },
  {
    "id": "n-feature-spotlight",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "追加された新機能1つだけを明るいハイライトやカードで大きく強調し、「使ってみる」ボタンで紹介するこのUIは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "コーチマーク（プロダクトツアー）",
        "en": "Coach Marks (Product Tour)",
        "diffNote": "複数ステップで画面全体を順番に巡るガイドで、単一の新機能に絞ったスポット紹介とは構成が異なります。"
      },
      {
        "id": "b",
        "ja": "ホットスポット（脈打ちドット）",
        "en": "Hotspot",
        "diffNote": "小さなパルスドットで控えめに誘導するUIで、背景を落として1つの機能を主役にする強い強調はありません。"
      },
      {
        "id": "c",
        "ja": "フィーチャースポットライト（新機能強調）",
        "en": "Feature Spotlight"
      },
      {
        "id": "d",
        "ja": "コールアウト",
        "en": "Callout",
        "diffNote": "本文中に埋め込む補足メモ枠であり、既存UIの特定ボタンをオーバーレイで照らし出す演出ではありません。"
      }
    ],
    "explanation": "リリース直後の新機能や、使われていない重要機能を1つだけ取り上げて認知と試用を促す強調表示です。「NEW」ラベルと短い価値訴求、CTAを組み合わせるのが定番です。",
    "phrases": [
      {
        "ja": "アップデート後、初回起動時だけ新機能のフィーチャースポットライトを表示してください。",
        "en": "Show a feature spotlight on the first launch after the update to announce the new tool."
      },
      {
        "ja": "スポットライトは1回に1機能までに絞り、背景クリックでも閉じられるようにしてください。",
        "en": "Limit the feature spotlight to one feature at a time and allow dismissing on backdrop click."
      }
    ]
  },
  {
    "id": "n-onboarding-checklist",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "初回セットアップで完了すべき項目を一覧にし、達成率プログレスバーとチェック状態で進捗を見せるこのUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "ステッパー",
        "en": "Stepper",
        "diffNote": "1つの連続した入力フォームを順に進めるUIで、任意の順番で消化できるタスク一覧型セットアップとは異なります。"
      },
      {
        "id": "b",
        "ja": "プログレスバー",
        "en": "Progress Bar",
        "diffNote": "進捗の割合だけを帯で示す要素であり、個別のタスク項目やチェックリスト、各項目への遷移導線を含みません。"
      },
      {
        "id": "c",
        "ja": "コーチマーク（プロダクトツアー）",
        "en": "Coach Marks (Product Tour)",
        "diffNote": "画面上の要素を順に指し示すオーバーレイ案内で、後から見返せる常設タスク一覧ではありません。"
      },
      {
        "id": "d",
        "ja": "オンボーディングチェックリスト",
        "en": "Onboarding Checklist"
      }
    ],
    "explanation": "ユーザーが「次に何をすればよいか」を自分のペースで進められるチェックリストです。最初の1項目を最初から完了済みにしておく（エンダウドプログレス効果）手法もよく使われます。",
    "phrases": [
      {
        "ja": "ダッシュボード右下に、進捗バー付きのオンボーディングチェックリストを配置してください。",
        "en": "Add an onboarding checklist with a progress bar in the corner of the dashboard."
      },
      {
        "ja": "全項目が完了したらお祝いメッセージを出して、チェックリストを折りたためるようにしてください。",
        "en": "Show a completion state and let users collapse the onboarding checklist once all steps are done."
      }
    ]
  },
  {
    "id": "n-permission-priming",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "OS標準の権限ダイアログを出す前に、なぜ通知やカメラなどの許可が必要なのかをメリット付きで説明する事前画面は何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "パーミッションプライミング（権限の事前説明）",
        "en": "Permission Priming"
      },
      {
        "id": "b",
        "ja": "ケイパビリティノーティス（AI能力・制限案内）",
        "en": "Capability Notice",
        "diffNote": "AIの機能範囲や誤答リスクを説明する注意書きで、OSのアクセス権限を許可してもらう前置きUIではありません。"
      },
      {
        "id": "c",
        "ja": "アラートダイアログ",
        "en": "Alert Dialog",
        "diffNote": "削除確認や重大警告など即断を求める汎用ダイアログで、権限許可の価値を丁寧に伝える前段階フローを指す用語ではありません。"
      },
      {
        "id": "d",
        "ja": "オンボーディングチェックリスト",
        "en": "Onboarding Checklist",
        "diffNote": "複数ステップの初期設定タスクを一覧管理するUIで、単一の権限要求の直前に挟む説明画面ではありません。"
      }
    ],
    "explanation": "OSの権限ダイアログは一度拒否されると再表示できないことが多いため、あらかじめアプリ独自の画面で理由とメリットを伝え、納得したユーザーにだけ標準ダイアログを出す設計パターンです。",
    "phrases": [
      {
        "ja": "通知のOSダイアログを出す前に、パーミッションプライミング画面を1枚挟んでください。",
        "en": "Show a permission priming screen before triggering the native OS notification prompt."
      },
      {
        "ja": "プライミング画面の「あとで」を押された場合は、システム権限ダイアログを呼ばないでください。",
        "en": "Do not fire the system permission dialog if the user taps \"Not now\" on the priming card."
      }
    ]
  },
  {
    "id": "n-context-setup",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AIに作業を依頼する前に、参照するファイル・対象読者・出力形式などの前提条件をまとめて指定するこのUIは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "リファインメントコントロール（再調整操作）",
        "en": "Refinement Controls",
        "diffNote": "生成が終わった後の出力を「短く」「丁寧に」と微調整する操作で、事前の前提条件設定ではありません。"
      },
      {
        "id": "b",
        "ja": "コンテキストセットアップ（前提・参照設定）",
        "en": "Context Setup"
      },
      {
        "id": "c",
        "ja": "ルールエディタ",
        "en": "Rule Editor",
        "diffNote": "「IF 条件 THEN 処理」のような自動化ロジックを組むUIで、AIへの背景情報や参照資料の指定とは目的が異なります。"
      },
      {
        "id": "d",
        "ja": "サジェストプロンプト（例文チップ）",
        "en": "Suggested Prompts",
        "diffNote": "質問の例をそのまま提示するチップ群で、参照ドキュメントやトーン等のパラメータを構造化して渡すUIではありません。"
      }
    ],
    "explanation": "長いプロンプトを毎回手書きさせず、参照資料の添付・ロール指定・出力フォーマット・対象読者などを構造化してAIに前提共有するための設定パネルです。",
    "phrases": [
      {
        "ja": "生成前に参照ドキュメントと対象読者を選べるコンテキストセットアップを用意してください。",
        "en": "Add a context setup panel where users can attach reference files and pick the target audience."
      },
      {
        "ja": "設定した前提条件はチャット欄の上に小さなチップで常時確認できるようにしてください。",
        "en": "Display the active context setup items as compact chips above the composer."
      }
    ]
  },
  {
    "id": "n-streaming-response",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AIが生成した回答を完了まで待たず、トークン（文字や単語）が届いた順にリアルタイムで画面に流し出すこの表示は何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "タイプライター演出",
        "en": "Typewriter Effect",
        "diffNote": "すでに確定している全文を1文字ずつ遅らせて見せる装飾アニメーションで、逐次受信・表示する通信挙動ではありません。"
      },
      {
        "id": "b",
        "ja": "テキストシマー",
        "en": "Text Shimmer",
        "diffNote": "待機中の短いラベル（「生成中…」など）に光を走らせる演出で、本文がリアルタイムに伸びていく表示とは異なります。"
      },
      {
        "id": "c",
        "ja": "ストリーミングレスポンス（逐次生成）",
        "en": "Streaming Response"
      },
      {
        "id": "d",
        "ja": "スケルトンスクリーン",
        "en": "Skeleton Screen",
        "diffNote": "データ到着前にグレーの枠でレイアウトの仮置きを示すUIで、実際の文章が順次出力される方式ではありません。"
      }
    ],
    "explanation": "体感の待ち時間（TTFT: Time to First Token）を大幅に短くするため、SSEなどで届く生成トークンを順次描画し、末尾にキャレットや「生成を停止」ボタンを添えるAI UIの基本パターンです。",
    "phrases": [
      {
        "ja": "長文の回答は完了を待たず、ストリーミングレスポンスで逐次表示してください。",
        "en": "Render long AI answers as a streaming response instead of blocking until completion."
      },
      {
        "ja": "ストリーミング中は末尾にキャレットを出し、いつでも止められる停止ボタンを表示してください。",
        "en": "Show a trailing cursor and a stop button while the streaming response is active."
      }
    ]
  },
  {
    "id": "n-thinking-indicator",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "AIが回答を返す前に「検索中」「比較中」「構成を作成中」などの推論ステップや経過時間を折りたたみ付きで見せるこのUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "テキストシマー",
        "en": "Text Shimmer",
        "diffNote": "1行の待機テキストを光らせる視覚効果そのもので、推論の段階や経過時間・ログを開閉するUI構造を指しません。"
      },
      {
        "id": "b",
        "ja": "スピナー",
        "en": "Spinner",
        "diffNote": "単なる回転アイコンで「読み込み中」を示すだけで、裏側で何をしているかの推論ステップは伝えられません。"
      },
      {
        "id": "c",
        "ja": "アコーディオン",
        "en": "Accordion",
        "diffNote": "見出しをクリックして本文を開閉する汎用レイアウト部品で、AIの推論状態や経過時間表示に特化した概念ではありません。"
      },
      {
        "id": "d",
        "ja": "シンキングインジケーター（推論過程表示）",
        "en": "Thinking Indicator"
      }
    ],
    "explanation": "推論に数秒〜数十秒かかるエージェントや思考モデルで、処理が進んでいる安心感と透明性を与えるために「思考中（4秒）」や内部ステップを表示・展開できるUIです。",
    "phrases": [
      {
        "ja": "推論が長引く場合は、経過時間とステップ一覧を開閉できるシンキングインジケーターを出してください。",
        "en": "Display a collapsible thinking indicator showing elapsed time and intermediate steps."
      },
      {
        "ja": "回答の生成が始まったら、推論ログは自動で折りたたんで本文を主役にしてください。",
        "en": "Auto-collapse the thinking indicator once the final answer starts streaming."
      }
    ]
  },
  {
    "id": "n-chat-bubble",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "送信者と受信者の発言を左右に寄せ分け、角丸の吹き出しとタイムスタンプで時系列に会話を見せるこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "チャットバブル（メッセージ吹き出し）",
        "en": "Chat Bubble (Message Bubble)"
      },
      {
        "id": "b",
        "ja": "アクティビティストリーム",
        "en": "Activity Stream",
        "diffNote": "「〇〇がファイルを更新しました」などの操作履歴を時系列に並べるログ一覧で、双方向の会話吹き出しとは異なります。"
      },
      {
        "id": "c",
        "ja": "コールアウト",
        "en": "Callout",
        "diffNote": "ドキュメント内で注意書きや補足を目立たせる囲み枠で、発言者の区別や会話のやり取りを表すUIではありません。"
      },
      {
        "id": "d",
        "ja": "ツールチップ",
        "en": "Tooltip",
        "diffNote": "ホバー時に一時的に浮かぶ小さな補足ラベルで、画面に並んで残るメッセージ履歴ではありません。"
      }
    ],
    "explanation": "自分と相手（またはユーザーとAI）の発言を配置・背景色・角丸のしっぽ等で瞬時に見分けられるようにした会話UIの基本部品です。",
    "phrases": [
      {
        "ja": "自分の発言は右寄せの濃いチャットバブル、相手の返信は左寄せの薄いバブルにしてください。",
        "en": "Align the user’s chat bubbles to the right in a dark tint and replies to the left in a light tint."
      },
      {
        "ja": "連続する同じ送信者のメッセージは、上部のバブルの角丸と間隔を詰めてグルーピングしてください。",
        "en": "Group consecutive chat bubbles from the same sender with tighter spacing and flattened inner corners."
      }
    ]
  },
  {
    "id": "n-autocomplete-search",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "検索バーに文字を入力するたびに、一致する候補やキーワードがドロップダウンで即座に提示され、一致部分が強調表示されるこのUIは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "コンボボックス",
        "en": "Combobox",
        "diffNote": "フォームの入力欄と固定選択肢リストを合体させた入力部品で、検索クエリ予測や一致箇所ハイライトを伴う検索体験とは少し用途が異なります。"
      },
      {
        "id": "b",
        "ja": "オートコンプリート検索",
        "en": "Autocomplete Search"
      },
      {
        "id": "c",
        "ja": "コマンドパレット",
        "en": "Command Palette",
        "diffNote": "ショートカットで開くモーダル型のコマンド実行ランチャーで、通常の検索バー直下の候補補完ではありません。"
      },
      {
        "id": "d",
        "ja": "スポットライト検索",
        "en": "Spotlight Search",
        "diffNote": "画面中央に浮かび上がってアプリ横断でファイルや機能を検索するオーバーレイ検索で、インラインの検索欄補完とは形態が異なります。"
      }
    ],
    "explanation": "タイピングの手間を減らし、表記揺れや誤入力を防ぎながら目的の語句・アイテムへ素早くたどり着けるようにする検索UIです。上下キーとEnterでの選択対応が必須です。",
    "phrases": [
      {
        "ja": "検索バーにオートコンプリート検索を実装し、入力文字に一致する部分を太字で強調してください。",
        "en": "Implement autocomplete search that bolds the matching substring in each suggestion."
      },
      {
        "ja": "キーボードの上下矢印で候補を移動し、Enterで確定できるようにしてください。",
        "en": "Support arrow-key navigation and Enter to select an autocomplete suggestion."
      }
    ]
  },
  {
    "id": "n-spotlight-search",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "ショートカット（⌘Kなど）で画面中央に浮かび上がり、背景をぼかしてアプリ全体やファイルを横断検索・即移動できるこのUIは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "コマンドパレット",
        "en": "Command Palette",
        "diffNote": "「テーマ切替」「新規作成」など操作アクションの実行が主目的で、ドキュメント・設定・連絡先などの横断検索が主役のUIとは軸が少し異なります。"
      },
      {
        "id": "b",
        "ja": "オートコンプリート検索",
        "en": "Autocomplete Search",
        "diffNote": "ページ内に常設された検索ボックスに文字を入れた際に候補を補完するUIで、画面全体を覆って開くランチャー型ではありません。"
      },
      {
        "id": "c",
        "ja": "スポットライト検索",
        "en": "Spotlight Search"
      },
      {
        "id": "d",
        "ja": "モーダルダイアログ",
        "en": "Modal Dialog",
        "diffNote": "確認や設定フォームを表示する汎用的なポップアップ全般を指し、キーボード主導の横断検索ランチャーに特化した名称ではありません。"
      }
    ],
    "explanation": "macOSのSpotlightに由来し、ページ遷移せずにどこからでも呼び出せる横断検索オーバーレイです。カテゴリ別の結果グループとショートカットキーの案内が定番です。",
    "phrases": [
      {
        "ja": "⌘Kで画面中央に開くスポットライト検索を追加し、ページ・メンバー・ファイルを横断検索できるようにしてください。",
        "en": "Add a ⌘K spotlight search overlay that searches across pages, people, and files."
      },
      {
        "ja": "Escキーまたは背景クリックで即座にスポットライト検索を閉じられるようにしてください。",
        "en": "Allow closing the spotlight search immediately with Escape or a backdrop click."
      }
    ]
  },
  {
    "id": "n-infinite-scroll",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "リストの最下部までスクロールすると、ボタンを押さずに次のコンテンツが自動で追加読み込みされ続けるこのUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "もっと見るボタン（段階読込）",
        "en": "Load More Button",
        "diffNote": "ユーザーの明示的なクリックで次ページを追加する方式で、スクロール到達をトリガーに自動読込する仕組みではありません。"
      },
      {
        "id": "b",
        "ja": "ページネーション",
        "en": "Pagination",
        "diffNote": "「1 2 3 … 次へ」とページ単位で画面を切り替える方式で、1本の長いリストに継ぎ足し続けるものではありません。"
      },
      {
        "id": "c",
        "ja": "アクティビティストリーム",
        "en": "Activity Stream",
        "diffNote": "履歴や更新イベントというコンテンツの種類を指す用語で、読み込みのページング方式そのものではありません。"
      },
      {
        "id": "d",
        "ja": "無限スクロール",
        "en": "Infinite Scroll"
      }
    ],
    "explanation": "SNSやフィードなど、発見・閲覧が中心で途切れなく眺めたい一覧に向いた読込パターンです。一方でフッターに到達しにくい・特定位置へ戻りにくいといったトレードオフがあります。",
    "phrases": [
      {
        "ja": "ニュースフィードは無限スクロールにして、末尾で読み込み中のスケルトンを出してください。",
        "en": "Use infinite scroll for the feed and show a loading skeleton at the bottom while fetching."
      },
      {
        "ja": "フッターのリンクを確実に踏めるようにしたい画面では、無限スクロールではなく段階読込を検討してください。",
        "en": "Avoid infinite scroll on pages where users need to reach footer links reliably."
      }
    ]
  },
  {
    "id": "n-load-more-button",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "一覧の下部に残り件数や進捗バーとともに置かれ、ユーザーがクリックしたときだけ次の数件を追加表示するこのUIは何と呼びますか？",
    "correctOptionId": "a",
    "options": [
      {
        "id": "a",
        "ja": "もっと見るボタン（段階読込）",
        "en": "Load More Button"
      },
      {
        "id": "b",
        "ja": "無限スクロール",
        "en": "Infinite Scroll",
        "diffNote": "末尾到達で自動的に次を読み込む方式で、ユーザーのクリック操作を挟んでフッター到達性を保つものとは異なります。"
      },
      {
        "id": "c",
        "ja": "ページネーション",
        "en": "Pagination",
        "diffNote": "表示内容を次ページへ丸ごと入れ替える番号付きナビで、既存の一覧の下に追記していく方式ではありません。"
      },
      {
        "id": "d",
        "ja": "ディスクロージャー",
        "en": "Disclosure",
        "diffNote": "すでに読み込まれた1つの補足ブロックを開閉するトグルで、サーバー等から次の一覧データを段階取得する操作ではありません。"
      }
    ],
    "explanation": "無限スクロールの「フッターにたどり着けない問題」を避けつつ、ページネーションのように前の結果を消さずに閲覧できる折衷パターンです。「6 / 24件を表示」などの進捗を添えると親切です。",
    "phrases": [
      {
        "ja": "検索結果は20件ずつ表示し、下部に「もっと見る」ボタンと現在の表示件数を置いてください。",
        "en": "Show 20 results at a time with a Load More button and a progress count below."
      },
      {
        "ja": "全件を読み込み終えたら、もっと見るボタンは非表示にして完了ラベルに切り替えてください。",
        "en": "Hide the Load More button once all items have been loaded."
      }
    ]
  },
  {
    "id": "n-resize-handle",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "テキストエリアやパネルの右下に配置された斜め3本線のグリップをドラッグして、要素の幅や高さを自在に変更するこのUIは何と呼びますか？",
    "correctOptionId": "b",
    "options": [
      {
        "id": "a",
        "ja": "ウィンドウスプリッター",
        "en": "Window Splitter",
        "diffNote": "隣り合う2つのペインの境界線全体を動かして配分比率を変える仕切りバーで、角にある斜め線のサイズグリップではありません。"
      },
      {
        "id": "b",
        "ja": "リサイズハンドル（角の3本線）",
        "en": "Resize Handle (Size Grip)"
      },
      {
        "id": "c",
        "ja": "ドラッグハンドル（並び替え用6点ドット）",
        "en": "Drag Handle",
        "diffNote": "リスト項目やカードの順番を入れ替えるための取っ手で、要素自体の縦横サイズを変えるものではありません。"
      },
      {
        "id": "d",
        "ja": "ボトムシート",
        "en": "Bottom Sheet",
        "diffNote": "モバイル等で画面下から引き上げるパネル本体であり、角のサイズ変更グリップを指す用語ではありません。"
      }
    ],
    "explanation": "ブラウザ標準の`<textarea>`や編集ウィンドウの右下でおなじみの斜め線グリップです。カーソルを`nwse-resize`に変え、最小・最大サイズを設けて崩れを防ぎます。",
    "phrases": [
      {
        "ja": "自由記述欄の右下にリサイズハンドルを付けて、縦横のサイズを調整できるようにしてください。",
        "en": "Keep a resize handle at the bottom-right corner so users can adjust the box size."
      },
      {
        "ja": "リサイズでレイアウトが崩れないよう、最小幅と最小高さを指定してください。",
        "en": "Set minimum width and height constraints for the resize handle to prevent layout breakage."
      }
    ]
  },
  {
    "id": "n-drag-handle",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "リスト項目やカードの左端に付いた縦2列×3行のドット（⋮⋮）をつかんで、順番をドラッグ＆ドロップで並び替えるこのUIは何と呼びますか？",
    "correctOptionId": "c",
    "options": [
      {
        "id": "a",
        "ja": "リサイズハンドル（角の3本線）",
        "en": "Resize Handle (Size Grip)",
        "diffNote": "要素の右下角に付いて幅や高さを伸縮させる斜め線グリップで、項目の順序を入れ替える取っ手ではありません。"
      },
      {
        "id": "b",
        "ja": "ミートボールメニュー（横3点）",
        "en": "Meatball Menu",
        "diffNote": "横並びの3点（⋯）をクリックして補助アクションのメニューを開くボタンで、つかんで動かすUIではありません。"
      },
      {
        "id": "c",
        "ja": "ドラッグハンドル（並び替え用6点ドット）",
        "en": "Drag Handle"
      },
      {
        "id": "d",
        "ja": "ワッフルメニュー（9点グリッド）",
        "en": "Waffle Menu",
        "diffNote": "3×3のドットをクリックして別アプリやサービスを切り替えるランチャーアイコンで、並び替え操作とは無関係です。"
      }
    ],
    "explanation": "テキスト選択やリンククリックと誤操作しないよう、「ここをつかめば並び替えられる」というアフォーダンスを明確に示す6点ドットのグリップです。キーボード操作による順序変更も併設するとアクセシブルです。",
    "phrases": [
      {
        "ja": "各行の左端に6点ドットのドラッグハンドルを置いて、ドラッグで並び替えられるようにしてください。",
        "en": "Add a 6-dot drag handle on the left of each row so items can be reordered by dragging."
      },
      {
        "ja": "ドラッグ中はカーソルをgrabbingに変え、移動先のプレースホルダー線を表示してください。",
        "en": "Switch the cursor to grabbing while dragging and show a drop indicator line."
      }
    ]
  },
  {
    "id": "n-calendar-view",
    "kind": "naming",
    "category": "オンボーディング・AI UI",
    "prompt": "曜日ヘッダーと日付グリッドの中に予定バーやドットを並べ、月単位でスケジュール全体を俯瞰・管理するこのUIは何と呼びますか？",
    "correctOptionId": "d",
    "options": [
      {
        "id": "a",
        "ja": "デートピッカー",
        "en": "Date Picker",
        "diffNote": "フォームで特定の日付や期間を入力・選択するためのポップアップで、予定自体を一覧・管理するメイン画面ではありません。"
      },
      {
        "id": "b",
        "ja": "ヒートマップ",
        "en": "Heatmap",
        "diffNote": "数値の大小や頻度を色の濃淡で可視化するグラフで、具体的な予定タイトルや日時を表示するスケジュール表ではありません。"
      },
      {
        "id": "c",
        "ja": "タイムライン",
        "en": "Timeline",
        "diffNote": "出来事や履歴を1本の時間軸に沿って縦または横に並べるUIで、曜日×週の月間グリッド構造とは異なります。"
      },
      {
        "id": "d",
        "ja": "カレンダービュー",
        "en": "Calendar View"
      }
    ],
    "explanation": "プロジェクト管理ツールや予約アプリで、リストビュー・ボードビュー等と切り替えて「いつ何があるか」を曜日と週のグリッド上で把握するための表示モードです。",
    "phrases": [
      {
        "ja": "タスク一覧をリストとカレンダービューで切り替えられるようにしてください。",
        "en": "Let users toggle between the list and calendar view for tasks."
      },
      {
        "ja": "カレンダービューの今日の日付は丸バッジで強調し、予定が多い日は「+2件」と省略してください。",
        "en": "Highlight today with a circular badge in the calendar view and collapse overflow events as \"+2 more\"."
      }
    ]
  }
];
