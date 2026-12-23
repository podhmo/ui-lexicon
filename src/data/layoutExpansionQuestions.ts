import type { QuizQuestion } from "../types/quiz";
export type LayoutExpansionSpec = {
  slug: string;
  correctJa: string;
  correctEn: string;
  contextJa: string;
  contextEn: string;
  layout:
    | "auth"
    | "calendar"
    | "carousel"
    | "chart"
    | "chat"
    | "checkout"
    | "comparison"
    | "dashboard"
    | "form"
    | "grid"
    | "hero"
    | "kanban"
    | "media"
    | "mobile"
    | "overlay"
    | "profile"
    | "prose"
    | "rows"
    | "shell"
    | "split"
    | "table"
    | "timeline";
};
export const LAYOUT_EXPANSION_SPECS: LayoutExpansionSpec[] = [
  {
    slug: "changelog-date-rail",
    correctJa: "日付レール付き変更履歴",
    correctEn: "Date-Rail Changelog",
    contextJa: "リリース履歴",
    contextEn: "release history",
    layout: "timeline",
  },
  {
    slug: "error-page-500-oversized",
    correctJa: "巨大数字の500エラーページ",
    correctEn: "Oversized 500 Error Page",
    contextJa: "サーバーエラー画面",
    contextEn: "server error screen",
    layout: "hero",
  },
  {
    slug: "resource-page-edit",
    correctJa: "レコード編集ページ",
    correctEn: "Record Edit Page",
    contextJa: "管理画面のレコード編集",
    contextEn: "admin record editing",
    layout: "form",
  },
  {
    slug: "sports-widget-commentary",
    correctJa: "ライブ実況スポーツウィジェット",
    correctEn: "Live Commentary Sports Widget",
    contextJa: "ライブスコア表示",
    contextEn: "live score display",
    layout: "dashboard",
  },
  {
    slug: "admin-worklist",
    correctJa: "オペレーション待ちワークリスト",
    correctEn: "Operational Worklist",
    contextJa: "運用キュー",
    contextEn: "operations queue",
    layout: "table",
  },
  {
    slug: "logo-cloud-marquee",
    correctJa: "ロゴクラウドマルキー",
    correctEn: "Logo Cloud Marquee",
    contextJa: "導入企業の信頼表示",
    contextEn: "customer trust display",
    layout: "carousel",
  },
  {
    slug: "music-player-vinyl",
    correctJa: "レコード型音楽プレイヤー",
    correctEn: "Vinyl Music Player",
    contextJa: "アルバム再生画面",
    contextEn: "album playback screen",
    layout: "media",
  },
  {
    slug: "banner-cookie",
    correctJa: "Cookie同意バナー",
    correctEn: "Cookie Consent Banner",
    contextJa: "サイト訪問時の同意取得",
    contextEn: "site consent capture",
    layout: "overlay",
  },
  {
    slug: "maps-analytics",
    correctJa: "地図付きアクセス解析",
    correctEn: "Analytics Map Overview",
    contextJa: "アクセス解析ダッシュボード",
    contextEn: "analytics dashboard",
    layout: "chart",
  },
  {
    slug: "productivity-widget-planner",
    correctJa: "タイムライン付きデイプランナー",
    correctEn: "Timed Day Planner Widget",
    contextJa: "一日の予定確認",
    contextEn: "daily schedule review",
    layout: "dashboard",
  },
  {
    slug: "shop-the-look-hotspots",
    correctJa: "ショッピング可能なルック画像",
    correctEn: "Shoppable Look Image",
    contextJa: "コーディネート販売",
    contextEn: "outfit selling",
    layout: "media",
  },
  {
    slug: "shopping-cart-editorial",
    correctJa: "エディトリアルカートページ",
    correctEn: "Editorial Shopping Cart",
    contextJa: "高級ECのカート",
    contextEn: "premium commerce cart",
    layout: "checkout",
  },
  {
    slug: "calendar-widget-pricing",
    correctJa: "料金カレンダーウィジェット",
    correctEn: "Pricing Calendar Widget",
    contextJa: "宿泊料金の比較",
    contextEn: "lodging price comparison",
    layout: "calendar",
  },
  {
    slug: "chart-metric",
    correctJa: "プリセット切替チャートカード",
    correctEn: "Preset Chart Card",
    contextJa: "指標別の可視化",
    contextEn: "metric visualization",
    layout: "chart",
  },
  {
    slug: "chat-demo",
    correctJa: "コンパクトチャットパネル",
    correctEn: "Compact Chat Panel",
    contextJa: "サポート会話",
    contextEn: "support conversation",
    layout: "chat",
  },
  {
    slug: "data-tables-course-progress",
    correctJa: "コース進捗テーブル",
    correctEn: "Course Progress Table",
    contextJa: "受講進捗の管理",
    contextEn: "course progress management",
    layout: "table",
  },
  {
    slug: "editor-minimal",
    correctJa: "ミニマルコメントエディター",
    correctEn: "Minimal Comment Editor",
    contextJa: "コメント投稿",
    contextEn: "comment posting",
    layout: "form",
  },
  {
    slug: "image-text-row",
    correctJa: "画像テキスト交互行",
    correctEn: "Image-Text Content Row",
    contextJa: "機能紹介セクション",
    contextEn: "feature introduction section",
    layout: "split",
  },
  {
    slug: "media-widget-radial",
    correctJa: "円形メディアコントロール",
    correctEn: "Radial Media Control",
    contextJa: "音楽再生の操作",
    contextEn: "music playback controls",
    layout: "media",
  },
  {
    slug: "not-found-bold",
    correctJa: "センタード404ページ",
    correctEn: "Centered 404 Page",
    contextJa: "存在しないページ",
    contextEn: "missing page",
    layout: "hero",
  },
  {
    slug: "paywall-pricing",
    correctJa: "集中型サブスク料金カード",
    correctEn: "Focused Subscription Pricing Card",
    contextJa: "購読プランの申し込み",
    contextEn: "subscription signup",
    layout: "split",
  },
  {
    slug: "portfolio-grid",
    correctJa: "フィルター付きポートフォリオグリッド",
    correctEn: "Filtered Portfolio Grid",
    contextJa: "制作実績一覧",
    contextEn: "portfolio listing",
    layout: "grid",
  },
  {
    slug: "rich-text-article",
    correctJa: "構造化長文記事",
    correctEn: "Structured Long-Form Article",
    contextJa: "ポリシー文書",
    contextEn: "policy document",
    layout: "prose",
  },
  {
    slug: "sale-banner",
    correctJa: "カウントダウン付きセール帯",
    correctEn: "Sale Banner with Countdown",
    contextJa: "期間限定セール",
    contextEn: "limited-time sale",
    layout: "hero",
  },
  {
    slug: "scheduling-weekly",
    correctJa: "週間空き時間デザイナー",
    correctEn: "Weekly Availability Designer",
    contextJa: "面談受付時間の設定",
    contextEn: "meeting availability setup",
    layout: "calendar",
  },
  {
    slug: "stock-widget-watchlist",
    correctJa: "株価ウォッチリスト",
    correctEn: "Stock Watchlist Widget",
    contextJa: "保有候補銘柄の監視",
    contextEn: "watchlist monitoring",
    layout: "dashboard",
  },
  {
    slug: "tracker-calendar",
    correctJa: "課題カレンダートラッカー",
    correctEn: "Issue Tracker Calendar",
    contextJa: "課題期限の確認",
    contextEn: "issue deadline review",
    layout: "calendar",
  },
  {
    slug: "clock-widget-analog",
    correctJa: "アナログ時計ウィジェット",
    correctEn: "Analog Clock Widget",
    contextJa: "現在時刻の表示",
    contextEn: "current time display",
    layout: "dashboard",
  },
  {
    slug: "countdown-banner-promo",
    correctJa: "大型カウントダウンプロモ帯",
    correctEn: "Large Promo Countdown Band",
    contextJa: "季節キャンペーン",
    contextEn: "seasonal campaign",
    layout: "hero",
  },
  {
    slug: "description-list-sections",
    correctJa: "セクションカード型プロパティ一覧",
    correctEn: "Sectioned Description List Cards",
    contextJa: "アカウント詳細",
    contextEn: "account details",
    layout: "form",
  },
  {
    slug: "empty-state-create",
    correctJa: "初回作成エンプティステート",
    correctEn: "First-Run Create Empty State",
    contextJa: "初めてのプロジェクト作成",
    contextEn: "first project creation",
    layout: "hero",
  },
  {
    slug: "gift-card-balance",
    correctJa: "ギフトカード残高照会",
    correctEn: "Gift Card Balance Checker",
    contextJa: "残高確認",
    contextEn: "balance checking",
    layout: "form",
  },
  {
    slug: "onboarding-workspace-setup",
    correctJa: "ワークスペース作成フォーム",
    correctEn: "Workspace Setup Form",
    contextJa: "ワークスペース初期設定",
    contextEn: "workspace initialization",
    layout: "form",
  },
  {
    slug: "page-state-application",
    correctJa: "全画面ページ状態レイアウト",
    correctEn: "Application Page State Layout",
    contextJa: "アプリの状態表示",
    contextEn: "application state display",
    layout: "shell",
  },
  {
    slug: "process-vertical",
    correctJa: "縦型プロセスステップ",
    correctEn: "Vertical Process Steps",
    contextJa: "導入手順の説明",
    contextEn: "onboarding process explanation",
    layout: "timeline",
  },
  {
    slug: "project-overview",
    correctJa: "プロジェクト概要ダッシュボード",
    correctEn: "Project Overview Dashboard",
    contextJa: "プロジェクト状況の把握",
    contextEn: "project status review",
    layout: "dashboard",
  },
  {
    slug: "roadmap-timeline",
    correctJa: "四半期ロードマップタイムライン",
    correctEn: "Quarterly Roadmap Timeline",
    contextJa: "製品計画の共有",
    contextEn: "product plan sharing",
    layout: "timeline",
  },
  {
    slug: "social-proof-trust-bar",
    correctJa: "社会的証明トラストバー",
    correctEn: "Social Proof Trust Bar",
    contextJa: "登録前の信頼提示",
    contextEn: "pre-signup trust display",
    layout: "hero",
  },
  {
    slug: "stats-grid",
    correctJa: "統計カードグリッド",
    correctEn: "Stats Card Grid",
    contextJa: "会社実績の紹介",
    contextEn: "company performance showcase",
    layout: "grid",
  },
  {
    slug: "wishlist-table",
    correctJa: "ウィッシュリスト表",
    correctEn: "Wishlist Table",
    contextJa: "保存商品の比較",
    contextEn: "saved product comparison",
    layout: "table",
  },
  {
    slug: "accept-invite",
    correctJa: "組織招待承諾カード",
    correctEn: "Organization Invite Card",
    contextJa: "チーム招待への応答",
    contextEn: "team invitation response",
    layout: "auth",
  },
  {
    slug: "address-book",
    correctJa: "保存住所カードグリッド",
    correctEn: "Saved Address Card Grid",
    contextJa: "配送先管理",
    contextEn: "shipping address management",
    layout: "grid",
  },
  {
    slug: "age-gate-dialog",
    correctJa: "年齢確認ゲート",
    correctEn: "Age Verification Gate",
    contextJa: "年齢制限ページの入室確認",
    contextEn: "age-restricted entry confirmation",
    layout: "overlay",
  },
  {
    slug: "atomist",
    correctJa: "フルSaaSランディングページ",
    correctEn: "Full SaaS Landing Page",
    contextJa: "SaaS製品の紹介",
    contextEn: "SaaS product introduction",
    layout: "hero",
  },
  {
    slug: "availability-slot-picker",
    correctJa: "予約時間スロットピッカー",
    correctEn: "Availability Slot Picker",
    contextJa: "オンライン面談の予約",
    contextEn: "online meeting booking",
    layout: "calendar",
  },
  {
    slug: "awards",
    correctJa: "受賞歴カードグリッド",
    correctEn: "Awards Card Grid",
    contextJa: "会社の受賞実績",
    contextEn: "company awards showcase",
    layout: "grid",
  },
  {
    slug: "booking-flow",
    correctJa: "単一ページ予約フロー",
    correctEn: "Single-Page Booking Flow",
    contextJa: "店舗予約",
    contextEn: "store appointment booking",
    layout: "checkout",
  },
  {
    slug: "bundle-builder-box",
    correctJa: "ボックス詰め合わせビルダー",
    correctEn: "Bundle Box Builder",
    contextJa: "詰め合わせ商品の作成",
    contextEn: "bundle creation",
    layout: "checkout",
  },
  {
    slug: "cancel-subscription",
    correctJa: "解約引き留めフロー",
    correctEn: "Subscription Cancellation Flow",
    contextJa: "サブスク解約手続き",
    contextEn: "subscription cancellation",
    layout: "form",
  },
  {
    slug: "careers",
    correctJa: "部門別採用リスト",
    correctEn: "Department-Grouped Careers List",
    contextJa: "採用ページ",
    contextEn: "careers page",
    layout: "rows",
  },
  {
    slug: "case-studies",
    correctJa: "成果指標つき導入事例グリッド",
    correctEn: "Metric-Led Case Study Grid",
    contextJa: "導入事例の一覧",
    contextEn: "customer story listing",
    layout: "grid",
  },
  {
    slug: "collapsible-content-about",
    correctJa: "アコーディオン付きブランド紹介",
    correctEn: "About Section with Accordions",
    contextJa: "ブランドストーリー",
    contextEn: "brand story",
    layout: "split",
  },
  {
    slug: "color-palette-generator",
    correctJa: "ブランドカラーパレット生成器",
    correctEn: "Brand Color Palette Generator",
    contextJa: "ブランド配色の作成",
    contextEn: "brand palette creation",
    layout: "dashboard",
  },
  {
    slug: "community",
    correctJa: "コミュニティチャネルグリッド",
    correctEn: "Community Channel Grid",
    contextJa: "コミュニティ参加",
    contextEn: "community joining",
    layout: "grid",
  },
  {
    slug: "compare-products",
    correctJa: "3列プラン比較表",
    correctEn: "Three-Column Product Comparison",
    contextJa: "プラン選択",
    contextEn: "plan selection",
    layout: "comparison",
  },
  {
    slug: "compliance",
    correctJa: "セキュリティ認証グリッド",
    correctEn: "Security Certification Grid",
    contextJa: "セキュリティ信頼の提示",
    contextEn: "security trust presentation",
    layout: "split",
  },
  {
    slug: "credentials-strip",
    correctJa: "資格認定ストリップ",
    correctEn: "Credentials Strip",
    contextJa: "専門資格の提示",
    contextEn: "professional credential display",
    layout: "grid",
  },
  {
    slug: "docs-layout",
    correctJa: "3ペイン技術ドキュメント",
    correctEn: "Three-Pane Docs Layout",
    contextJa: "技術文書の閲覧",
    contextEn: "technical documentation reading",
    layout: "shell",
  },
  {
    slug: "dot-matrix-board",
    correctJa: "ドットマトリクス掲示板ヒーロー",
    correctEn: "Dot-Matrix Board Hero",
    contextJa: "開発者製品の紹介",
    contextEn: "developer product introduction",
    layout: "hero",
  },
  {
    slug: "downloads-list",
    correctJa: "ファイルダウンロードリスト",
    correctEn: "Downloads List",
    contextJa: "配布資料の一覧",
    contextEn: "downloadable resource listing",
    layout: "rows",
  },
  {
    slug: "featured-product-spotlight",
    correctJa: "単品スポットライト",
    correctEn: "Featured Product Spotlight",
    contextJa: "主力商品の紹介",
    contextEn: "featured product introduction",
    layout: "split",
  },
  {
    slug: "file-upload-flow-multipart",
    correctJa: "マルチパートアップロードフロー",
    correctEn: "Multipart Upload Flow",
    contextJa: "資料ファイルの送信",
    contextEn: "document file submission",
    layout: "form",
  },
  {
    slug: "flight-status-card",
    correctJa: "搭乗券風フライトカード",
    correctEn: "Boarding-Pass Flight Card",
    contextJa: "搭乗便の確認",
    contextEn: "flight status checking",
    layout: "dashboard",
  },
  {
    slug: "flip-cards-grid",
    correctJa: "3Dフリップカードグリッド",
    correctEn: "3D Flip Card Grid",
    contextJa: "機能の概要紹介",
    contextEn: "feature overview introduction",
    layout: "grid",
  },
  {
    slug: "form-wizard",
    correctJa: "サーバー連携フォームウィザード",
    correctEn: "Server-Ready Form Wizard",
    contextJa: "多段の申請入力",
    contextEn: "multi-step application input",
    layout: "form",
  },
  {
    slug: "frequently-bought-together",
    correctJa: "まとめ買いクロスセルパネル",
    correctEn: "Frequently Bought Together Panel",
    contextJa: "関連商品の追加購入",
    contextEn: "related product upsell",
    layout: "checkout",
  },
  {
    slug: "guarantee-band",
    correctJa: "サービス保証バンド",
    correctEn: "Service Guarantee Band",
    contextJa: "サービス保証の提示",
    contextEn: "service guarantee presentation",
    layout: "grid",
  },
  {
    slug: "help-center-home",
    correctJa: "検索主導ヘルプセンター",
    correctEn: "Search-Led Help Center Home",
    contextJa: "使い方の自己解決",
    contextEn: "self-service troubleshooting",
    layout: "hero",
  },
  {
    slug: "hover-reveal-list-index",
    correctJa: "ホバー連動インデックスリスト",
    correctEn: "Hover-Reveal Index List",
    contextJa: "作品カテゴリの探索",
    contextEn: "portfolio category exploration",
    layout: "split",
  },
  {
    slug: "industries",
    correctJa: "業種カードグリッド",
    correctEn: "Industry Card Grid",
    contextJa: "業種別導入先の確認",
    contextEn: "industry fit checking",
    layout: "grid",
  },
  {
    slug: "invite-teammates",
    correctJa: "チームメイト招待フォーム",
    correctEn: "Teammate Invite Form",
    contextJa: "チームメンバーの招待",
    contextEn: "team member invitation",
    layout: "form",
  },
  {
    slug: "landing-mobile-saas",
    correctJa: "モバイルアプリSaaSランディング",
    correctEn: "Mobile SaaS Landing Page",
    contextJa: "モバイルSaaSの紹介",
    contextEn: "mobile SaaS introduction",
    layout: "mobile",
  },
  {
    slug: "leaderboard",
    correctJa: "表彰台つきランキングカード",
    correctEn: "Podium Leaderboard Card",
    contextJa: "販売成績の競争",
    contextEn: "sales performance competition",
    layout: "dashboard",
  },
  {
    slug: "maintenance-page",
    correctJa: "メンテナンス全画面通知",
    correctEn: "Maintenance Notice Page",
    contextJa: "サービス停止中の案内",
    contextEn: "service outage notice",
    layout: "hero",
  },
  {
    slug: "offer-modal-discount",
    correctJa: "割引オファーモーダル",
    correctEn: "Discount Offer Modal",
    contextJa: "初回購入割引の提示",
    contextEn: "first-purchase discount offer",
    layout: "overlay",
  },
  {
    slug: "payment-methods",
    correctJa: "保存済み支払い方法リスト",
    correctEn: "Saved Payment Methods List",
    contextJa: "支払い方法の管理",
    contextEn: "payment method management",
    layout: "form",
  },
  {
    slug: "permission-matrix-roles",
    correctJa: "役割権限マトリクス",
    correctEn: "Role Permission Matrix",
    contextJa: "権限設定の調整",
    contextEn: "permission configuration",
    layout: "table",
  },
  {
    slug: "plan-switch",
    correctJa: "プラン変更サマリー画面",
    correctEn: "Plan Switching Screen",
    contextJa: "契約プランの変更",
    contextEn: "subscription plan change",
    layout: "checkout",
  },
  {
    slug: "projects-board",
    correctJa: "状態別プロジェクトカンバン",
    correctEn: "Status-Grouped Projects Board",
    contextJa: "案件進行の確認",
    contextEn: "project pipeline review",
    layout: "kanban",
  },
  {
    slug: "promo-banner",
    correctJa: "プロモコード付き告知バナー",
    correctEn: "Promo Code Banner",
    contextJa: "キャンペーン告知",
    contextEn: "campaign announcement",
    layout: "hero",
  },
  {
    slug: "resume",
    correctJa: "単一カラム履歴書",
    correctEn: "Single-Column Resume",
    contextJa: "職務経歴の提示",
    contextEn: "professional history presentation",
    layout: "prose",
  },
  {
    slug: "review-score-badges",
    correctJa: "レビュースコアバッジ群",
    correctEn: "Review Score Badges",
    contextJa: "外部評価の提示",
    contextEn: "external review presentation",
    layout: "grid",
  },
  {
    slug: "scroll-reveal",
    correctJa: "スクロール連動メディア解説",
    correctEn: "Scroll-Linked Media Explainer",
    contextJa: "製品仕組みの説明",
    contextEn: "product mechanism explanation",
    layout: "split",
  },
  {
    slug: "search-results",
    correctJa: "ファセット付き検索結果ページ",
    correctEn: "Faceted Search Results Page",
    contextJa: "社内情報の検索",
    contextEn: "internal information search",
    layout: "table",
  },
  {
    slug: "select-card",
    correctJa: "選択カードラジオグループ",
    correctEn: "Selectable Card Radio Group",
    contextJa: "利用ワークスペースの選択",
    contextEn: "workspace selection",
    layout: "form",
  },
  {
    slug: "session-expired",
    correctJa: "セッション期限切れ再認証",
    correctEn: "Session Expired Reauthentication",
    contextJa: "作業再開前の認証",
    contextEn: "authentication before resuming work",
    layout: "auth",
  },
  {
    slug: "shoppable-reels-carousel",
    correctJa: "ショッピング可能リールカルーセル",
    correctEn: "Shoppable Reels Carousel",
    contextJa: "動画からの商品購入",
    contextEn: "video-led product purchase",
    layout: "media",
  },
  {
    slug: "size-chart-table",
    correctJa: "単位切替サイズ表",
    correctEn: "Unit-Toggle Size Chart",
    contextJa: "衣類サイズの確認",
    contextEn: "clothing size checking",
    layout: "comparison",
  },
  {
    slug: "spin-to-win-wheel",
    correctJa: "抽選ホイール付き販促カード",
    correctEn: "Spin-to-Win Promo Card",
    contextJa: "割引抽選キャンペーン",
    contextEn: "discount lottery campaign",
    layout: "split",
  },
  {
    slug: "status-page",
    correctJa: "サービスステータスページ",
    correctEn: "Service Status Page",
    contextJa: "稼働状況の確認",
    contextEn: "service uptime checking",
    layout: "dashboard",
  },
  {
    slug: "sticky-content-gallery-split",
    correctJa: "固定文書とスクロールギャラリー",
    correctEn: "Sticky Copy Scrolling Gallery",
    contextJa: "製品使用場面の紹介",
    contextEn: "product use-case showcase",
    layout: "split",
  },
  {
    slug: "style-guide",
    correctJa: "デザイントークンスタイルガイド",
    correctEn: "Design Token Style Guide",
    contextJa: "デザイン仕様の確認",
    contextEn: "design specification review",
    layout: "dashboard",
  },
  {
    slug: "text-banner-statement",
    correctJa: "大型テキストステートメント",
    correctEn: "Oversized Text Statement",
    contextJa: "ブランドメッセージの提示",
    contextEn: "brand message presentation",
    layout: "hero",
  },
  {
    slug: "themes-gallery",
    correctJa: "テーマカタログギャラリー",
    correctEn: "Theme Catalog Gallery",
    contextJa: "UIテーマの比較",
    contextEn: "UI theme comparison",
    layout: "grid",
  },
  {
    slug: "todo-list",
    correctJa: "進捗つきタスクリスト",
    correctEn: "Progress Summary Todo List",
    contextJa: "今日のタスク管理",
    contextEn: "daily task management",
    layout: "dashboard",
  },
  {
    slug: "transactions-list",
    correctJa: "コンパクト取引リスト",
    correctEn: "Compact Transactions List",
    contextJa: "最近の入出金確認",
    contextEn: "recent transaction review",
    layout: "rows",
  },
  {
    slug: "trust-strip",
    correctJa: "安心特典ストリップ",
    correctEn: "Trust Incentive Strip",
    contextJa: "購入前の安心提示",
    contextEn: "pre-purchase reassurance",
    layout: "grid",
  },
  {
    slug: "user-profile",
    correctJa: "カバー付きアカウントプロフィール",
    correctEn: "Cover Account Profile",
    contextJa: "公開プロフィール",
    contextEn: "public profile",
    layout: "profile",
  },
  {
    slug: "waitlist",
    correctJa: "ウェイトリスト登録セクション",
    correctEn: "Waitlist Capture Section",
    contextJa: "事前登録の募集",
    contextEn: "waitlist signup collection",
    layout: "hero",
  },
  {
    slug: "work-experience",
    correctJa: "会社マークつき職歴リスト",
    correctEn: "Company-Marked Work History",
    contextJa: "職務経歴の閲覧",
    contextEn: "employment history review",
    layout: "rows",
  },
  {
    slug: "product-reviews-list",
    correctJa: "写真つき商品レビューリスト",
    correctEn: "Photo Product Review List",
    contextJa: "商品レビューの確認",
    contextEn: "product review reading",
    layout: "rows",
  },
  {
    slug: "features-bento-tiles",
    correctJa: "機能ベントーグリッド",
    correctEn: "Feature Bento Tiles",
    contextJa: "製品機能の俯瞰",
    contextEn: "product feature overview",
    layout: "grid",
  },
  {
    slug: "hero-mockup",
    correctJa: "ブラウザモックアップヒーロー",
    correctEn: "Browser Mockup Hero",
    contextJa: "プロダクト画面の紹介",
    contextEn: "product screen introduction",
    layout: "hero",
  },
  {
    slug: "app-shell-workspace",
    correctJa: "コマンド検索付きワークスペースシェル",
    correctEn: "Command-Search Workspace Shell",
    contextJa: "業務アプリの骨格",
    contextEn: "business application shell",
    layout: "shell",
  },
  {
    slug: "auth-reset-password",
    correctJa: "強度メーター付きパスワード再設定",
    correctEn: "Password Reset with Strength Meter",
    contextJa: "パスワード再設定",
    contextEn: "password reset",
    layout: "form",
  },
  {
    slug: "blog-post-header",
    correctJa: "複数著者つき記事ヘッダー",
    correctEn: "Multi-Author Article Header",
    contextJa: "記事冒頭の提示",
    contextEn: "article header presentation",
    layout: "prose",
  },
  {
    slug: "faq-search",
    correctJa: "検索付きFAQアコーディオン",
    correctEn: "Searchable FAQ Accordion",
    contextJa: "FAQの検索",
    contextEn: "FAQ searching",
    layout: "split",
  },
  {
    slug: "pricing-tabbed",
    correctJa: "対象切替料金タブ",
    correctEn: "Audience-Tabbed Pricing",
    contextJa: "料金プランの比較",
    contextEn: "pricing plan comparison",
    layout: "comparison",
  },
  {
    slug: "settings-api-keys",
    correctJa: "APIキー管理設定",
    correctEn: "API Key Settings",
    contextJa: "APIキーの運用",
    contextEn: "API key management",
    layout: "form",
  },
  {
    slug: "contact-split",
    correctJa: "連絡先分割コンタクト",
    correctEn: "Split Contact Section",
    contextJa: "問い合わせ送信",
    contextEn: "contact inquiry submission",
    layout: "split",
  },
  {
    slug: "dashboard-support",
    correctJa: "サポート運用ダッシュボード",
    correctEn: "Support Operations Dashboard",
    contextJa: "サポート体制の監視",
    contextEn: "support operation monitoring",
    layout: "dashboard",
  },
  {
    slug: "store-hero-editorial",
    correctJa: "全幅エディトリアルストアヒーロー",
    correctEn: "Full-Bleed Editorial Store Hero",
    contextJa: "新作コレクションの紹介",
    contextEn: "new collection introduction",
    layout: "media",
  },
  {
    slug: "auth-two-factor",
    correctJa: "二要素認証カード",
    correctEn: "Two-Factor Authentication Card",
    contextJa: "ログイン後の本人確認",
    contextEn: "post-login identity verification",
    layout: "auth",
  },
  {
    slug: "blog-post-related",
    correctJa: "関連記事つきブログ記事",
    correctEn: "Blog Article with Related Posts",
    contextJa: "ブログ記事の閲覧",
    contextEn: "blog article reading",
    layout: "prose",
  },
  {
    slug: "dashboard-widget-system",
    correctJa: "システム状態ゲージウィジェット",
    correctEn: "System Status Gauge Widget",
    contextJa: "システム容量の監視",
    contextEn: "system capacity monitoring",
    layout: "dashboard",
  },
  {
    slug: "testimonials-masonry",
    correctJa: "マソンリー声カード壁",
    correctEn: "Masonry Testimonial Wall",
    contextJa: "顧客の声の提示",
    contextEn: "customer testimonial display",
    layout: "grid",
  },
  {
    slug: "ai-tools-code",
    correctJa: "AIコード生成パネル",
    correctEn: "AI Code Generator Panel",
    contextJa: "コード生成結果の利用",
    contextEn: "generated code use",
    layout: "dashboard",
  },
  {
    slug: "header-drawer",
    correctJa: "サイドドロワーヘッダー",
    correctEn: "Header with Side Drawer",
    contextJa: "モバイルサイトの遷移",
    contextEn: "mobile site navigation",
    layout: "shell",
  },
  {
    slug: "weather-widget-daily",
    correctJa: "週間天気予報ウィジェット",
    correctEn: "Daily Weather Forecast Widget",
    contextJa: "週間天気の確認",
    contextEn: "weekly weather checking",
    layout: "dashboard",
  },
  {
    slug: "about-page-story",
    correctJa: "会社紹介フルページ",
    correctEn: "Company About Page",
    contextJa: "会社概要の紹介",
    contextEn: "company overview presentation",
    layout: "hero",
  },
  {
    slug: "team-split-lead",
    correctJa: "代表強調チームグリッド",
    correctEn: "Lead-Featured Team Grid",
    contextJa: "チームメンバーの紹介",
    contextEn: "team member introduction",
    layout: "split",
  },
  {
    slug: "testimonials-tweets",
    correctJa: "SNS投稿風テスティモニアル壁",
    correctEn: "Tweet-Style Testimonial Wall",
    contextJa: "顧客投稿の紹介",
    contextEn: "customer post showcase",
    layout: "grid",
  },
  {
    slug: "footer-newsletter",
    correctJa: "購読フォーム主導フッター",
    correctEn: "Newsletter-Led Footer",
    contextJa: "サイト末端での購読獲得",
    contextEn: "footer newsletter capture",
    layout: "shell",
  },
  {
    slug: "integrations-page-mega-menu",
    correctJa: "連携ハブ型メガメニューページ",
    correctEn: "Integrations Hub Mega-Menu Page",
    contextJa: "連携サービスの探索",
    contextEn: "integration service exploration",
    layout: "shell",
  },
  {
    slug: "ai-tools-inbox",
    correctJa: "アシスタント受信箱レール",
    correctEn: "AI Assistant Inbox Rail",
    contextJa: "アプリ内AI相談",
    contextEn: "in-app AI assistance",
    layout: "chat",
  },
  {
    slug: "header-search",
    correctJa: "検索中心マーケティングヘッダー",
    correctEn: "Search-Centered Marketing Header",
    contextJa: "サイト内コンテンツの検索",
    contextEn: "site content search",
    layout: "shell",
  },
  {
    slug: "weather-widget-metrics",
    correctJa: "現在気象メトリクスカード",
    correctEn: "Current Weather Metrics Card",
    contextJa: "現在の気象確認",
    contextEn: "current weather checking",
    layout: "dashboard",
  },
  {
    slug: "about-timeline",
    correctJa: "会社年表タイムライン",
    correctEn: "Company Milestone Timeline",
    contextJa: "会社沿革の紹介",
    contextEn: "company history presentation",
    layout: "timeline",
  },
  {
    slug: "changelog-cards",
    correctJa: "リリースカードグリッド",
    correctEn: "Release Card Grid",
    contextJa: "リリース内容の確認",
    contextEn: "release content review",
    layout: "grid",
  },
  {
    slug: "closing-cta-split",
    correctJa: "フォーム付き分割クロージングCTA",
    correctEn: "Split Closing CTA with Form",
    contextJa: "末尾でのメール登録",
    contextEn: "page-end email signup",
    layout: "split",
  },
  {
    slug: "comparison-toggle",
    correctJa: "競合切替比較表",
    correctEn: "Competitor-Toggle Comparison",
    contextJa: "競合との違いの確認",
    contextEn: "competitive difference checking",
    layout: "comparison",
  },
  {
    slug: "error-page-404-masked",
    correctJa: "マスク数字404全画面ページ",
    correctEn: "Masked Numeral 404 Page",
    contextJa: "不明ページの案内",
    contextEn: "unknown page notice",
    layout: "hero",
  },
  {
    slug: "gallery-split",
    correctJa: "サムネイル連動分割ギャラリー",
    correctEn: "Split Gallery with Thumbnails",
    contextJa: "作品画像の拡大確認",
    contextEn: "artwork close inspection",
    layout: "media",
  },
  {
    slug: "resource-table",
    correctJa: "サーバー駆動レソース一覧表",
    correctEn: "Server-Driven Resource Table",
    contextJa: "管理データの一覧操作",
    contextEn: "admin record list operation",
    layout: "table",
  },
  {
    slug: "sports-widget-breakdown",
    correctJa: "ピリオド別得点ウィジェット",
    correctEn: "Period Scoring Breakdown Widget",
    contextJa: "試合経過の確認",
    contextEn: "game progression review",
    layout: "dashboard",
  },
  {
    slug: "admin-record",
    correctJa: "連続処理向けレコード詳細",
    correctEn: "Sequential Admin Record Detail",
    contextJa: "申請レコードの審査",
    contextEn: "application record review",
    layout: "shell",
  },
  {
    slug: "logo-cloud-cards",
    correctJa: "カード型ロゴクラウド",
    correctEn: "Carded Logo Cloud",
    contextJa: "導入企業の一覧",
    contextEn: "customer company listing",
    layout: "grid",
  },
  {
    slug: "metrics-traffic",
    correctJa: "範囲切替トラフィックチャート",
    correctEn: "Range-Selectable Traffic Chart",
    contextJa: "API利用量の監視",
    contextEn: "API usage monitoring",
    layout: "chart",
  },
  {
    slug: "music-player-spotify-vertical",
    correctJa: "縦型ダーク音楽カード",
    correctEn: "Vertical Dark Music Card",
    contextJa: "楽曲再生の操作",
    contextEn: "song playback control",
    layout: "media",
  },
  {
    slug: "banner-announcement",
    correctJa: "細帯お知らせバー",
    correctEn: "Slim Announcement Bar",
    contextJa: "サイト全体の告知",
    contextEn: "site-wide announcement",
    layout: "hero",
  },
  {
    slug: "checkout-subscription",
    correctJa: "サブスク決済チェックアウト",
    correctEn: "Subscription Checkout Layout",
    contextJa: "サブスク契約の支払い",
    contextEn: "subscription payment",
    layout: "checkout",
  },
  {
    slug: "maps-heatmap",
    correctJa: "地理ヒートマップ",
    correctEn: "Geographic Density Heatmap",
    contextJa: "地域分布の分析",
    contextEn: "geographic distribution analysis",
    layout: "chart",
  },
  {
    slug: "order-history",
    correctJa: "注文履歴カード",
    correctEn: "Order History Card",
    contextJa: "過去注文の確認",
    contextEn: "past order review",
    layout: "rows",
  },
  {
    slug: "productivity-widget-focus",
    correctJa: "円環フォーカス配分ウィジェット",
    correctEn: "Circular Focus Allocation Widget",
    contextJa: "集中時間の内訳確認",
    contextEn: "focus time breakdown review",
    layout: "dashboard",
  },
  {
    slug: "shop-listing",
    correctJa: "フィルター付きストア商品一覧",
    correctEn: "Filtered Storefront Listing",
    contextJa: "オンラインストアの商品探索",
    contextEn: "online store product browsing",
    layout: "shell",
  },
  {
    slug: "shopping-cart-table",
    correctJa: "表形式ショッピングカート",
    correctEn: "Tabular Shopping Cart",
    contextJa: "購入内容の最終確認",
    contextEn: "purchase content final review",
    layout: "table",
  },
  {
    slug: "activity-feed-timeline",
    correctJa: "カード型活動タイムライン",
    correctEn: "Carded Activity Timeline",
    contextJa: "アプリ内活動の確認",
    contextEn: "in-app activity review",
    layout: "timeline",
  },
  {
    slug: "biolink-card",
    correctJa: "タイル型リンクインバイオカード",
    correctEn: "Tile Link-in-Bio Card",
    contextJa: "SNSからの誘導",
    contextEn: "social profile redirection",
    layout: "profile",
  },
  {
    slug: "calendar-widget-week",
    correctJa: "週間予定カレンダーウィジェット",
    correctEn: "Weekly Calendar Widget",
    contextJa: "今週の予定確認",
    contextEn: "weekly schedule review",
    layout: "calendar",
  },
  {
    slug: "chart-comparison",
    correctJa: "二系列比較棒グラフ",
    correctEn: "Two-Series Comparison Bar Chart",
    contextJa: "収支の比較",
    contextEn: "revenue and expense comparison",
    layout: "chart",
  },
  {
    slug: "chat-showcase-iphone",
    correctJa: "スマホ枠チャットショーケース",
    correctEn: "iPhone Chat Showcase",
    contextJa: "チャットアプリの紹介",
    contextEn: "chat app introduction",
    layout: "mobile",
  },
  {
    slug: "data-tables-transactions",
    correctJa: "金融取引テーブル",
    correctEn: "Financial Transactions Table",
    contextJa: "取引履歴の確認",
    contextEn: "transaction history review",
    layout: "table",
  },
  {
    slug: "editor-document",
    correctJa: "フルページ文書エディター",
    correctEn: "Full-Page Document Editor",
    contextJa: "文書作成",
    contextEn: "document authoring",
    layout: "form",
  },
  {
    slug: "image-text-band",
    correctJa: "画像上テキストバンド",
    correctEn: "Image Text Overlay Band",
    contextJa: "キャンペーン途中の案内",
    contextEn: "mid-page campaign guidance",
    layout: "media",
  },
  {
    slug: "media-content-slider-alternating",
    correctJa: "メディア本文交互スライダー",
    correctEn: "Alternating Media Content Slider",
    contextJa: "複数事例の紹介",
    contextEn: "multiple story presentation",
    layout: "media",
  },
  {
    slug: "not-found-links",
    correctJa: "検索と誘導つき404",
    correctEn: "Search-and-Links 404 Page",
    contextJa: "迷子利用者の誘導",
    contextEn: "lost visitor redirection",
    layout: "hero",
  },
  {
    slug: "paywall-content",
    correctJa: "本文ぼかしペイウォール",
    correctEn: "Blurred Content Paywall",
    contextJa: "有料記事の購読誘導",
    contextEn: "paid article subscription conversion",
    layout: "overlay",
  },
  {
    slug: "portfolio-case-studies-rows",
    correctJa: "成果指標つき案件行",
    correctEn: "Metric Portfolio Case Rows",
    contextJa: "案件実績の比較",
    contextEn: "case study comparison",
    layout: "rows",
  },
  {
    slug: "rich-text-with-toc",
    correctJa: "目次付き長文記事",
    correctEn: "Long-Form Article with TOC",
    contextJa: "長文ガイドの閲覧",
    contextEn: "long guide reading",
    layout: "prose",
  },
  {
    slug: "sale-promo",
    correctJa: "カウントダウン大型セールセクション",
    correctEn: "Countdown Sale Section",
    contextJa: "大型セールの訴求",
    contextEn: "major sale promotion",
    layout: "hero",
  },
  {
    slug: "scheduling-gantt",
    correctJa: "ガント型リソーススケジュール",
    correctEn: "Gantt Resource Schedule",
    contextJa: "会議室割り当ての確認",
    contextEn: "meeting room allocation review",
    layout: "calendar",
  },
  {
    slug: "stock-widget-grid",
    correctJa: "モノグラム株式グリッド",
    correctEn: "Stock Monogram Grid",
    contextJa: "複数銘柄の価格確認",
    contextEn: "multi-stock price checking",
    layout: "grid",
  },
  {
    slug: "tracker-board",
    correctJa: "サイドシート付きスプリントボード",
    correctEn: "Sprint Board with Side Sheet",
    contextJa: "スプリント課題の整理",
    contextEn: "sprint issue organization",
    layout: "kanban",
  },
  {
    slug: "clock-widget-world",
    correctJa: "世界時計ウィジェット",
    correctEn: "World Clock Widget",
    contextJa: "海外拠点の時刻確認",
    contextEn: "overseas office time checking",
    layout: "rows",
  },
  {
    slug: "countdown-banner-flip",
    correctJa: "フリップ時計カウントダウン帯",
    correctEn: "Flip-Clock Countdown Band",
    contextJa: "限定販売の開始告知",
    contextEn: "limited sale launch announcement",
    layout: "hero",
  },
  {
    slug: "description-list-detail",
    correctJa: "詳細プロパティ一覧",
    correctEn: "Record Detail Description List",
    contextJa: "レコード詳細の確認",
    contextEn: "record detail review",
    layout: "form",
  },
  {
    slug: "empty-state-no-results",
    correctJa: "検索結果なしエンプティステート",
    correctEn: "No-Results Empty State",
    contextJa: "検索条件の見直し",
    contextEn: "search criteria revision",
    layout: "hero",
  },
  {
    slug: "gift-card-purchase",
    correctJa: "ライブプレビュー付きギフト購入",
    correctEn: "Gift Card Purchase with Live Preview",
    contextJa: "ギフトカードの購入",
    contextEn: "gift card purchase",
    layout: "checkout",
  },
  {
    slug: "onboarding-checklist",
    correctJa: "アプリホームセットアップチェックリスト",
    correctEn: "App Home Setup Checklist",
    contextJa: "初回セットアップの進行",
    contextEn: "initial setup progression",
    layout: "dashboard",
  },
  {
    slug: "page-state-centered",
    correctJa: "中央配置ページ状態通知",
    correctEn: "Centered Page State Notice",
    contextJa: "接続失敗時の復帰",
    contextEn: "connection failure recovery",
    layout: "hero",
  },
  {
    slug: "process-horizontal",
    correctJa: "横並びプロセスステップ",
    correctEn: "Horizontal Process Steps",
    contextJa: "利用開始手順の説明",
    contextEn: "getting-started process explanation",
    layout: "timeline",
  },
  {
    slug: "project-kickoff",
    correctJa: "プロジェクトキックオフ文書",
    correctEn: "Project Kickoff Document",
    contextJa: "プロジェクト開始の共有",
    contextEn: "project kickoff sharing",
    layout: "prose",
  },
  {
    slug: "roadmap-columns",
    correctJa: "Now Next Laterロードマップ",
    correctEn: "Now Next Later Roadmap",
    contextJa: "機能要望の優先度共有",
    contextEn: "feature priority sharing",
    layout: "kanban",
  },
  {
    slug: "social-feed-grid",
    correctJa: "ショッピング可能ソーシャルフィード",
    correctEn: "Shoppable Social Feed Grid",
    contextJa: "投稿からの商品発見",
    contextEn: "product discovery from posts",
    layout: "grid",
  },
  {
    slug: "stats-split",
    correctJa: "2列統計スプリット",
    correctEn: "Two-Column Stats Split",
    contextJa: "事業成果の紹介",
    contextEn: "business outcome presentation",
    layout: "split",
  },
  {
    slug: "wishlist-grid",
    correctJa: "保存商品グリッド",
    correctEn: "Saved Items Wishlist Grid",
    contextJa: "保存商品の見直し",
    contextEn: "saved item review",
    layout: "grid",
  },
  {
    slug: "product-category-editorial",
    correctJa: "エディトリアル商品カテゴリグリッド",
    correctEn: "Editorial Product Category Grid",
    contextJa: "商品カテゴリの回遊",
    contextEn: "product category browsing",
    layout: "grid",
  },
  {
    slug: "features-alternating",
    correctJa: "交互配置フィーチャー行",
    correctEn: "Alternating Feature Rows",
    contextJa: "複数機能の順次紹介",
    contextEn: "sequential feature introduction",
    layout: "split",
  },
  {
    slug: "hero-reviews",
    correctJa: "レビュー信頼つきヒーロー",
    correctEn: "Review-Anchored Hero",
    contextJa: "製品登録の最初の訴求",
    contextEn: "initial product conversion pitch",
    layout: "hero",
  },
  {
    slug: "app-navbar-default",
    correctJa: "標準アプリケーションナビバー",
    correctEn: "Application Navbar",
    contextJa: "業務アプリの移動",
    contextEn: "business app navigation",
    layout: "shell",
  },
];
export const LAYOUT_EXPANSION_QUESTIONS: QuizQuestion[] = [
  {
    id: "nl2-changelog-date-rail",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/changelog-date-rail",
    prompt:
      "左側にstickyな日付マーカー、右側にバージョンタグ付きのリリース内容を時系列で並べる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "日付レール付き変更履歴",
        en: "Date-Rail Changelog",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "日付を左のレールに固定すると、長い履歴でもいつの変更かを見失いにくくなります。単なるカード列より時系列の参照性が高い構造です。",
    phrases: [
      {
        ja: "リリース履歴には日付レール付き変更履歴を使って",
        en: "Use a Date-Rail Changelog for the release history",
      },
      {
        ja: "設計メモではこの構造を「日付レール付き変更履歴」と呼んで",
        en: "Refer to this structure as a Date-Rail Changelog in the design notes",
      },
    ],
  },
  {
    id: "nl2-error-page-500-oversized",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/error-page-500-oversized",
    prompt:
      "ナビゲーションと最小フッターを持ち、中央に装飾的な巨大な500数字を据えたサーバーエラーページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "巨大数字の500エラーページ",
        en: "Oversized 500 Error Page",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "巨大数字を主役にすると障害種別が一瞬で伝わります。通常の通知バナーよりページ全体で状態を表す構造です。",
    phrases: [
      {
        ja: "このサーバーエラー画面を巨大数字の500エラーページにして",
        en: "Turn this server error screen into an Oversized 500 Error Page",
      },
      {
        ja: "実装メモには「巨大数字の500エラーページ」という名前を残して",
        en: "Keep the name Oversized 500 Error Page in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-resource-page-edit",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/resource-page-edit",
    prompt:
      "現在値の表示、更新フォーム、未保存変更の警告、結果通知、破壊操作の確認まで備えた管理画面の編集ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "レコード編集ページ",
        en: "Record Edit Page",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "編集フォームだけでなく状態遷移と確認を一画面に収め、運用中のレコードを安全に更新するための画面構造です。",
    phrases: [
      {
        ja: "レコード編集ページで管理画面のレコード編集を組み立てて",
        en: "Build the admin record editing with a Record Edit Page",
      },
      {
        ja: "レビューではこの構造を「レコード編集ページ」として扱って",
        en: "Treat this structure as a Record Edit Page in the review",
      },
    ],
  },
  {
    id: "nl2-sports-widget-commentary",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/sports-widget-commentary",
    prompt:
      "打者と投手の成績行を区切り線で並べ、下部に追うべき目標を示すクリケットのライブ実況ウィジェットは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ライブ実況スポーツウィジェット",
        en: "Live Commentary Sports Widget",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "d",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
    ],
    explanation:
      "得点状況だけでなく誰がプレーしているかを同じ小面積に収める、試合中継向けの情報圧縮レイアウトです。",
    phrases: [
      {
        ja: "ライブスコア表示にはライブ実況スポーツウィジェットを使って",
        en: "Use a Live Commentary Sports Widget for the live score display",
      },
      {
        ja: "設計メモではこの構造を「ライブ実況スポーツウィジェット」と呼んで",
        en: "Refer to this structure as a Live Commentary Sports Widget in the design notes",
      },
    ],
  },
  {
    id: "nl2-admin-worklist",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/admin-worklist",
    prompt:
      "待機理由ごとのKPI、上流データの鮮度、行操作と一括操作付きの業務キューを示す管理画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "オペレーション待ちワークリスト",
        en: "Operational Worklist",
      },
      {
        id: "b",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "c",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "作る画面ではなく到着した仕事をさばく画面なので、待ち時間と滞留理由を先頭に置く点が重要です。",
    phrases: [
      {
        ja: "この運用キューをオペレーション待ちワークリストにして",
        en: "Turn this operations queue into an Operational Worklist",
      },
      {
        ja: "実装メモには「オペレーション待ちワークリスト」という名前を残して",
        en: "Keep the name Operational Worklist in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-logo-cloud-marquee",
    kind: "naming",
    category: "横スクロール",
    sourceId: "brok:blocks/logo-cloud-marquee",
    prompt:
      "中央の控えめな見出しの下で、モノクロ企業ロゴが1列に無限スクロールする帯は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ロゴクラウドマルキー",
        en: "Logo Cloud Marquee",
      },
      {
        id: "b",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
      {
        id: "c",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "d",
        ja: "静止ロゴグリッド",
        en: "Static Logo Grid",
        diffNote:
          "ロゴを固定したカードまたはグリッドに並べる構造で、帯状に循環させる動きはありません。",
      },
    ],
    explanation:
      "多数の導入実績を静止ロゴグリッドよりコンパクトに見せるための演出付き信頼表示です。ページ下部の余白でも成立します。",
    phrases: [
      {
        ja: "ロゴクラウドマルキーで導入企業の信頼表示を組み立てて",
        en: "Build the customer trust display with a Logo Cloud Marquee",
      },
      {
        ja: "レビューではこの構造を「ロゴクラウドマルキー」として扱って",
        en: "Treat this structure as a Logo Cloud Marquee in the review",
      },
    ],
  },
  {
    id: "nl2-music-player-vinyl",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/music-player-vinyl",
    prompt:
      "アルバム画像を中央ラベルにした回転するレコード、トーンアーム、再生停止操作を持つ音楽プレイヤーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "レコード型音楽プレイヤー",
        en: "Vinyl Music Player",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "プロダクトギャラリー",
        en: "Product Gallery",
        diffNote:
          "商品画像の切替と購入情報を並べる商品詳細構造で、一覧や決済履歴ではありません。",
      },
      {
        id: "d",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
    ],
    explanation:
      "実在のレコード盤の比喩をUIに使い、再生状態を回転と腕の角度で直感的に表す音楽向け表現です。",
    phrases: [
      {
        ja: "アルバム再生画面にはレコード型音楽プレイヤーを使って",
        en: "Use a Vinyl Music Player for the album playback screen",
      },
      {
        ja: "設計メモではこの構造を「レコード型音楽プレイヤー」と呼んで",
        en: "Refer to this structure as a Vinyl Music Player in the design notes",
      },
    ],
  },
  {
    id: "nl2-banner-cookie",
    kind: "naming",
    category: "オーバーレイ",
    sourceId: "brok:blocks/banner-cookie",
    prompt:
      "画面下に固定され、全許可・拒否・カテゴリ別設定を選べるCookie同意バナーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "Cookie同意バナー",
        en: "Cookie Consent Banner",
      },
      {
        id: "b",
        ja: "ボトムシート",
        en: "Bottom Sheet",
        diffNote:
          "画面下から重なる操作面で、中央カードやページ全体の構造ではありません。",
      },
      {
        id: "c",
        ja: "アラートバナー",
        en: "Alert Banner",
        diffNote:
          "警告や通知を帯で示す構造で、個別レコードや購入手続きを扱う画面ではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "同意取得をページ利用の前に行いつつ、設定の粒度も残す必要があるため、下部固定の永続帯として配置されます。",
    phrases: [
      {
        ja: "このサイト訪問時の同意取得をCookie同意バナーにして",
        en: "Turn this site consent capture into a Cookie Consent Banner",
      },
      {
        ja: "実装メモには「Cookie同意バナー」という名前を残して",
        en: "Keep the name Cookie Consent Banner in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-maps-analytics",
    kind: "naming",
    category: "データ可視化",
    sourceId: "brok:blocks/maps-analytics",
    prompt:
      "リアルタイム訪問数、国へのトラフィック弧线、国別・端末別内訳を1つの解析画面に並べた構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "地図付きアクセス解析",
        en: "Analytics Map Overview",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "数値の概要と地理的な広がりを同時に把握できるように、KPI・地図・内訳表を1画面へまとめています。",
    phrases: [
      {
        ja: "地図付きアクセス解析でアクセス解析ダッシュボードを組み立てて",
        en: "Build the analytics dashboard with an Analytics Map Overview",
      },
      {
        ja: "レビューではこの構造を「地図付きアクセス解析」として扱って",
        en: "Treat this structure as an Analytics Map Overview in the review",
      },
    ],
  },
  {
    id: "nl2-productivity-widget-planner",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/productivity-widget-planner",
    prompt:
      "完了数の概要と、時刻付きタスクをスクロールできるチェックリストを持つ一日の計画ウィジェットは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "タイムライン付きデイプランナー",
        en: "Timed Day Planner Widget",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "d",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
    ],
    explanation:
      "今日やることを時系列で確認しながら完了操作できるため、単なるTODO一覧より実行に向いています。",
    phrases: [
      {
        ja: "一日の予定確認にはタイムライン付きデイプランナーを使って",
        en: "Use a Timed Day Planner Widget for the daily schedule review",
      },
      {
        ja: "設計メモではこの構造を「タイムライン付きデイプランナー」と呼んで",
        en: "Refer to this structure as a Timed Day Planner Widget in the design notes",
      },
    ],
  },
  {
    id: "nl2-shop-the-look-hotspots",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/shop-the-look-hotspots",
    prompt:
      "大きなコーディネート写真の上に商品ホットスポットを置き、ポップオーバーで商品と購入操作を出すEC構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ショッピング可能なルック画像",
        en: "Shoppable Look Image",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
      {
        id: "d",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
    ],
    explanation:
      "写真の世界観を保ちながら、写っている商品へ直接誘導できます。通常の商品グリッドより文脈が強い販売導線です。",
    phrases: [
      {
        ja: "このコーディネート販売をショッピング可能なルック画像にして",
        en: "Turn this outfit selling into a Shoppable Look Image",
      },
      {
        ja: "実装メモには「ショッピング可能なルック画像」という名前を残して",
        en: "Keep the name Shoppable Look Image in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-shopping-cart-editorial",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/shopping-cart-editorial",
    prompt:
      "余白の広い商品行、数量ステッパー、ライブ合計、注文メモ、大きな精計ボタンを持つカートページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "エディトリアルカートページ",
        en: "Editorial Shopping Cart",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "カートドロワー",
        en: "Cart Drawer",
        diffNote:
          "画面端から小さく重ねて出す簡易カートで、余白の広い専用カートページではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "ブランド感のある余白と明確な合計確認を両立させる、高単価EC向けのカート構成です。表形式より購入体験を重視します。",
    phrases: [
      {
        ja: "エディトリアルカートページで高級ECのカートを組み立てて",
        en: "Build the premium commerce cart with an Editorial Shopping Cart",
      },
      {
        ja: "レビューではこの構造を「エディトリアルカートページ」として扱って",
        en: "Treat this structure as an Editorial Shopping Cart in the review",
      },
    ],
  },
  {
    id: "nl2-calendar-widget-pricing",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/calendar-widget-pricing",
    prompt:
      "月カレンダーの各日付セルに料金を表示し、特価日だけ色を変えて示す予約向けウィジェットは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "料金カレンダーウィジェット",
        en: "Pricing Calendar Widget",
      },
      {
        id: "b",
        ja: "料金一覧テーブル",
        en: "Pricing Table",
        diffNote:
          "日付ではなくプランや条件を行に並べて比較する構造で、日ごとの価格を月面に置きません。",
      },
      {
        id: "c",
        ja: "デートピッカー",
        en: "Date Picker",
        diffNote:
          "1つの日付を選ぶ入力部品で、週間計画や複数資源の全体管理ではありません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "空き状況より価格差を先に比較したい宿泊や航空券で使われる、日付と金額を一体化した表示です。",
    phrases: [
      {
        ja: "宿泊料金の比較には料金カレンダーウィジェットを使って",
        en: "Use a Pricing Calendar Widget for the lodging price comparison",
      },
      {
        ja: "設計メモではこの構造を「料金カレンダーウィジェット」と呼んで",
        en: "Refer to this structure as a Pricing Calendar Widget in the design notes",
      },
    ],
  },
  {
    id: "nl2-chart-metric",
    kind: "naming",
    category: "データ可視化",
    sourceId: "brok:blocks/chart-metric",
    prompt:
      "1つのチャート枠でKPIの面グラフ、二軸の柱と線、増減の滝グラフへ切り替わる分析カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "プリセット切替チャートカード",
        en: "Preset Chart Card",
      },
      {
        id: "b",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "同じカード構造を保ちながら指標に合うチャートだけを差し替える、ダッシュボード部品として現実的な構成です。",
    phrases: [
      {
        ja: "この指標別の可視化をプリセット切替チャートカードにして",
        en: "Turn this metric visualization into a Preset Chart Card",
      },
      {
        ja: "実装メモには「プリセット切替チャートカード」という名前を残して",
        en: "Keep the name Preset Chart Card in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-chat-demo",
    kind: "naming",
    category: "チャット・AI",
    sourceId: "brok:blocks/chat-demo",
    prompt:
      "アバターと状態付きヘッダー、左右に分かれた吹き出し、固定入力欄を持つ小さなチャットカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "コンパクトチャットパネル",
        en: "Compact Chat Panel",
      },
      {
        id: "b",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
    ],
    explanation:
      "短い会話をページ内に埋め込めるよう、ヘッダー・履歴・入力欄を1カードへ凝縮した構造です。",
    phrases: [
      {
        ja: "コンパクトチャットパネルでサポート会話を組み立てて",
        en: "Build the support conversation with a Compact Chat Panel",
      },
      {
        ja: "レビューではこの構造を「コンパクトチャットパネル」として扱って",
        en: "Treat this structure as a Compact Chat Panel in the review",
      },
    ],
  },
  {
    id: "nl2-data-tables-course-progress",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/data-tables-course-progress",
    prompt:
      "サムネイル、レッスン数、進捗バー、登録日、証明書状態を列に持つ学習管理の表は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "コース進捗テーブル",
        en: "Course Progress Table",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "受講単位で進捗と成果状態を横に比較できるため、研修管理やLMSで使われる実務的な表構造です。",
    phrases: [
      {
        ja: "受講進捗の管理にはコース進捗テーブルを使って",
        en: "Use a Course Progress Table for the course progress management",
      },
      {
        ja: "設計メモではこの構造を「コース進捗テーブル」と呼んで",
        en: "Refer to this structure as a Course Progress Table in the design notes",
      },
    ],
  },
  {
    id: "nl2-editor-minimal",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/editor-minimal",
    prompt:
      "細い書式ツールバー、短い入力領域、Markdown案内、送信ボタンだけを持つインラインコメント入力欄は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ミニマルコメントエディター",
        en: "Minimal Comment Editor",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "文書編集ではなく短いコメント投稿に必要な要素だけへ絞り込み、画面占有を小さくした入力UIです。",
    phrases: [
      {
        ja: "このコメント投稿をミニマルコメントエディターにして",
        en: "Turn this comment posting into a Minimal Comment Editor",
      },
      {
        ja: "実装メモには「ミニマルコメントエディター」という名前を残して",
        en: "Keep the name Minimal Comment Editor in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-image-text-row",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/image-text-row",
    prompt:
      "画像パネルと見出し・本文・チェックリスト・CTAを50対50で並べ、左右を反転できる販促セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "画像テキスト交互行",
        en: "Image-Text Content Row",
      },
      {
        id: "b",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "c",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "d",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
    ],
    explanation:
      "商品や機能の説明で最もよく使われる基本構成で、視線を媒体と文章へ交互に移しやすくします。",
    phrases: [
      {
        ja: "画像テキスト交互行で機能紹介セクションを組み立てて",
        en: "Build the feature introduction section with an Image-Text Content Row",
      },
      {
        ja: "レビューではこの構造を「画像テキスト交互行」として扱って",
        en: "Treat this structure as an Image-Text Content Row in the review",
      },
    ],
  },
  {
    id: "nl2-media-widget-radial",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/media-widget-radial",
    prompt:
      "音量やスキップを4つの弧に分け、中央に再生停止を置くドーナツ型のメディア操作盤は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "円形メディアコントロール",
        en: "Radial Media Control",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "プロダクトギャラリー",
        en: "Product Gallery",
        diffNote:
          "商品画像の切替と購入情報を並べる商品詳細構造で、一覧や決済履歴ではありません。",
      },
      {
        id: "d",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
    ],
    explanation:
      "円形に操作を配置することで、再生以外の4操作を小面積に収める特殊なメディアコントロールです。",
    phrases: [
      {
        ja: "音楽再生の操作には円形メディアコントロールを使って",
        en: "Use a Radial Media Control for the music playback controls",
      },
      {
        ja: "設計メモではこの構造を「円形メディアコントロール」と呼んで",
        en: "Refer to this structure as a Radial Media Control in the design notes",
      },
    ],
  },
  {
    id: "nl2-not-found-bold",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/not-found-bold",
    prompt:
      "バッジ、大見出し、説明文、ホームとサポートへの2ボタンを中央に置いた404ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "センタード404ページ",
        en: "Centered 404 Page",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "迷った利用者を次の行動へ戻すため、原因説明より回復導線を目立たせるシンプルな全画面状態です。",
    phrases: [
      {
        ja: "この存在しないページをセンタード404ページにして",
        en: "Turn this missing page into a Centered 404 Page",
      },
      {
        ja: "実装メモには「センタード404ページ」という名前を残して",
        en: "Keep the name Centered 404 Page in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-paywall-pricing",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/paywall-pricing",
    prompt:
      "月額年額トグル、価格表示、機能チェックリスト、信頼文言を1枚の購読カードへ集中させた構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "集中型サブスク料金カード",
        en: "Focused Subscription Pricing Card",
      },
      {
        id: "b",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
    ],
    explanation:
      "比較表ではなく1つのプランへ決断を促すため、価格と根拠を同じカード内に集約します。",
    phrases: [
      {
        ja: "集中型サブスク料金カードで購読プランの申し込みを組み立てて",
        en: "Build the subscription signup with a Focused Subscription Pricing Card",
      },
      {
        ja: "レビューではこの構造を「集中型サブスク料金カード」として扱って",
        en: "Treat this structure as a Focused Subscription Pricing Card in the review",
      },
    ],
  },
  {
    id: "nl2-portfolio-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/portfolio-grid",
    prompt:
      "カテゴリチップと、画像・クライアント名・ホバー操作付き案件カードを並べるポートフォリオ一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フィルター付きポートフォリオグリッド",
        en: "Filtered Portfolio Grid",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "制作実績を種類で絞りながら視覚的に比較する、制作会社や個人ポートフォリオの定番構成です。",
    phrases: [
      {
        ja: "制作実績一覧にはフィルター付きポートフォリオグリッドを使って",
        en: "Use a Filtered Portfolio Grid for the portfolio listing",
      },
      {
        ja: "設計メモではこの構造を「フィルター付きポートフォリオグリッド」と呼んで",
        en: "Refer to this structure as a Filtered Portfolio Grid in the design notes",
      },
    ],
  },
  {
    id: "nl2-rich-text-article",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/rich-text-article",
    prompt:
      "タグ、タイトル、リード文の下に段落・見出し・リスト・引用を型付きで並べる長文本文セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "構造化長文記事",
        en: "Structured Long-Form Article",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "ドキュメントレイアウト",
        en: "Documentation Layout",
        diffNote:
          "サイドバーと目次で参照資料を整理する構造で、記事本文の章立てや引用を主役にしません。",
      },
    ],
    explanation:
      "利用規約や記事本文を装飾しすぎず読ませるため、本文ブロックの階層と余白を主役にした構成です。",
    phrases: [
      {
        ja: "このポリシー文書を構造化長文記事にして",
        en: "Turn this policy document into a Structured Long-Form Article",
      },
      {
        ja: "実装メモには「構造化長文記事」という名前を残して",
        en: "Keep the name Structured Long-Form Article in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-sale-banner",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/sale-banner",
    prompt:
      "全面帯に見出し、残り時間チップ、割引コード、コントラストの強いCTAを並べたセール告知は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "カウントダウン付きセール帯",
        en: "Sale Banner with Countdown",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "限定感と行動先を同じ帯へ置き、サイト内どこからでもキャンペーンへ誘導する販促構造です。",
    phrases: [
      {
        ja: "カウントダウン付きセール帯で期間限定セールを組み立てて",
        en: "Build the limited-time sale with a Sale Banner with Countdown",
      },
      {
        ja: "レビューではこの構造を「カウントダウン付きセール帯」として扱って",
        en: "Treat this structure as a Sale Banner with Countdown in the review",
      },
    ],
  },
  {
    id: "nl2-scheduling-weekly",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/scheduling-weekly",
    prompt:
      "曜日列と時間行のグリッドへ、複数時間の空き枠と斜線の不可枠を重ねて編集する画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "週間空き時間デザイナー",
        en: "Weekly Availability Designer",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "デートピッカー",
        en: "Date Picker",
        diffNote:
          "1つの日付を選ぶ入力部品で、週間計画や複数資源の全体管理ではありません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "週単位の繰り返し空き時間を視覚的に設定するため、単なる時刻入力より密度の高い時間割構造が必要です。",
    phrases: [
      {
        ja: "面談受付時間の設定には週間空き時間デザイナーを使って",
        en: "Use a Weekly Availability Designer for the meeting availability setup",
      },
      {
        ja: "設計メモではこの構造を「週間空き時間デザイナー」と呼んで",
        en: "Refer to this structure as a Weekly Availability Designer in the design notes",
      },
    ],
  },
  {
    id: "nl2-stock-widget-watchlist",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/stock-widget-watchlist",
    prompt:
      "銘柄ごとにトレンド矢印、会社名、現在値、色付き騰落率を行で並べた小型金融カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "株価ウォッチリスト",
        en: "Stock Watchlist Widget",
      },
      {
        id: "b",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "複数銘柄を短時間で見比べるため、チャートよりも現在値と変化の符号を優先したリスト構造です。",
    phrases: [
      {
        ja: "この保有候補銘柄の監視を株価ウォッチリストにして",
        en: "Turn this watchlist monitoring into a Stock Watchlist Widget",
      },
      {
        ja: "実装メモには「株価ウォッチリスト」という名前を残して",
        en: "Keep the name Stock Watchlist Widget in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-tracker-calendar",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/tracker-calendar",
    prompt:
      "月カレンダー上に期限課題を置き、フィルター、今日の予定レール、サイドバーシェルを備えた画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "課題カレンダートラッカー",
        en: "Issue Tracker Calendar",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "期限の分布と今日やることを同時に把握できるように、カレンダーとアジェンダを併置しています。",
    phrases: [
      {
        ja: "課題カレンダートラッカーで課題期限の確認を組み立てて",
        en: "Build the issue deadline review with an Issue Tracker Calendar",
      },
      {
        ja: "レビューではこの構造を「課題カレンダートラッカー」として扱って",
        en: "Treat this structure as an Issue Tracker Calendar in the review",
      },
    ],
  },
  {
    id: "nl2-clock-widget-analog",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/clock-widget-analog",
    prompt:
      "数字盤、太い短針、長針、細い秒針、中央点を備えた正方形のライブ時計カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "アナログ時計ウィジェット",
        en: "Analog Clock Widget",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "d",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
    ],
    explanation:
      "デジタル時刻ではなく針の角度で時間を伝える装飾性の高いウィジェットで、ダッシュボードに個性を出せます。",
    phrases: [
      {
        ja: "現在時刻の表示にはアナログ時計ウィジェットを使って",
        en: "Use an Analog Clock Widget for the current time display",
      },
      {
        ja: "設計メモではこの構造を「アナログ時計ウィジェット」と呼んで",
        en: "Refer to this structure as an Analog Clock Widget in the design notes",
      },
    ],
  },
  {
    id: "nl2-countdown-banner-promo",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/countdown-banner-promo",
    prompt:
      "大見出し、説明文、日時分秒のカウントダウン、CTAを反転配色の全面帯に置いた季節キャンペーンは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "大型カウントダウンプロモ帯",
        en: "Large Promo Countdown Band",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "限定開始や終了までの時間を主役に据え、ブランドムードを保ったまま急ぎ感を出す構成です。",
    phrases: [
      {
        ja: "この季節キャンペーンを大型カウントダウンプロモ帯にして",
        en: "Turn this seasonal campaign into a Large Promo Countdown Band",
      },
      {
        ja: "実装メモには「大型カウントダウンプロモ帯」という名前を残して",
        en: "Keep the name Large Promo Countdown Band in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-description-list-sections",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/description-list-sections",
    prompt:
      "個人情報、連絡先、請求、設定などをカードで分け、各カード内にキーと値を並べる詳細画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "セクションカード型プロパティ一覧",
        en: "Sectioned Description List Cards",
      },
      {
        id: "b",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "c",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "d",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
    ],
    explanation:
      "属性が多いアカウント情報をカテゴリ単位で編集しやすくするため、単一の長い表よりカード分割が有効です。",
    phrases: [
      {
        ja: "セクションカード型プロパティ一覧でアカウント詳細を組み立てて",
        en: "Build the account details with Sectioned Description List Cards",
      },
      {
        ja: "レビューではこの構造を「セクションカード型プロパティ一覧」として扱って",
        en: "Treat this structure as Sectioned Description List Cards in the review",
      },
    ],
  },
  {
    id: "nl2-empty-state-create",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/empty-state-create",
    prompt:
      "アイコン、見出し、新規作成とインポート、開始テンプレートカードを中央に置く初回画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "初回作成エンプティステート",
        en: "First-Run Create Empty State",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "d",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
    ],
    explanation:
      "何もない状態を障害ではなく開始点として扱い、次に作れるものを具体例で示すオンボーディング構造です。",
    phrases: [
      {
        ja: "初めてのプロジェクト作成には初回作成エンプティステートを使って",
        en: "Use a First-Run Create Empty State for the first project creation",
      },
      {
        ja: "設計メモではこの構造を「初回作成エンプティステート」と呼んで",
        en: "Refer to this structure as a First-Run Create Empty State in the design notes",
      },
    ],
  },
  {
    id: "nl2-gift-card-balance",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/gift-card-balance",
    prompt:
      "カード番号とPINの入力フォームに、残高とカード詳細を示す結果パネルを組み合わせた画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ギフトカード残高照会",
        en: "Gift Card Balance Checker",
      },
      {
        id: "b",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "c",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "d",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
    ],
    explanation:
      "照会という単一目的に対し、入力と結果を連続して見せる必要があるため、フォームと読み取り領域を一体化します。",
    phrases: [
      {
        ja: "この残高確認をギフトカード残高照会にして",
        en: "Turn this balance checking into a Gift Card Balance Checker",
      },
      {
        ja: "実装メモには「ギフトカード残高照会」という名前を残して",
        en: "Keep the name Gift Card Balance Checker in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-onboarding-workspace-setup",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/onboarding-workspace-setup",
    prompt:
      "名前、自動追随するURLスラッグ、ロゴ、チーム規模、用途を1つの初回セットアップフォームへまとめた画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ワークスペース作成フォーム",
        en: "Workspace Setup Form",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "アカウント作成後の最初の価値へ進むため、必要最小限の属性だけを1フォームで収集するSaaSの定番です。",
    phrases: [
      {
        ja: "ワークスペース作成フォームでワークスペース初期設定を組み立てて",
        en: "Build the workspace initialization with a Workspace Setup Form",
      },
      {
        ja: "レビューではこの構造を「ワークスペース作成フォーム」として扱って",
        en: "Treat this structure as a Workspace Setup Form in the review",
      },
    ],
  },
  {
    id: "nl2-page-state-application",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/page-state-application",
    prompt:
      "読み込み、空、エラー、準備完了を同じ骨格で扱い、復帰操作も配置できるアプリ画面の状態契約は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "全画面ページ状態レイアウト",
        en: "Application Page State Layout",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "状態ごとにばらばらの画面を作らず、利用者が迷わない共通構造に揃えるための画面設計です。",
    phrases: [
      {
        ja: "アプリの状態表示には全画面ページ状態レイアウトを使って",
        en: "Use an Application Page State Layout for the application state display",
      },
      {
        ja: "設計メモではこの構造を「全画面ページ状態レイアウト」と呼んで",
        en: "Refer to this structure as an Application Page State Layout in the design notes",
      },
    ],
  },
  {
    id: "nl2-process-vertical",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/process-vertical",
    prompt:
      "番号付きカードを破線レールでつなぎ、アイコン・所要時間・説明を持つ縦の手順説明は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "縦型プロセスステップ",
        en: "Vertical Process Steps",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "長文プローズ",
        en: "Long-Form Prose",
        diffNote:
          "段落と見出しを読ませる本文構造で、編集ツールや複雑なナビゲーションは持ちません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "順序が重要な導入手続きや使い方を上から下へ追えるように、カードと時間軸を組み合わせた構造です。",
    phrases: [
      {
        ja: "この導入手順の説明を縦型プロセスステップにして",
        en: "Turn this onboarding process explanation into Vertical Process Steps",
      },
      {
        ja: "実装メモには「縦型プロセスステップ」という名前を残して",
        en: "Keep the name Vertical Process Steps in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-project-overview",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/project-overview",
    prompt:
      "ステータス、担当者、主操作、全体進捗、KPIカード、タスク一覧を1画面に集約したプロジェクト画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "プロジェクト概要ダッシュボード",
        en: "Project Overview Dashboard",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "d",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
    ],
    explanation:
      "プロジェクトの健康状態と次の作業を同じ場所で把握できるよう、概要指標と実行リストを組み合わせています。",
    phrases: [
      {
        ja: "プロジェクト概要ダッシュボードでプロジェクト状況の把握を組み立てて",
        en: "Build the project status review with a Project Overview Dashboard",
      },
      {
        ja: "レビューではこの構造を「プロジェクト概要ダッシュボード」として扱って",
        en: "Treat this structure as a Project Overview Dashboard in the review",
      },
    ],
  },
  {
    id: "nl2-roadmap-timeline",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/roadmap-timeline",
    prompt:
      "四半期を横軸に並べ、状態バッジ付きマイルストーンカードを沿わせたプロダクト計画画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "四半期ロードマップタイムライン",
        en: "Quarterly Roadmap Timeline",
      },
      {
        id: "b",
        ja: "ガント資源計画",
        en: "Gantt Resource Plan",
        diffNote:
          "担当資源や期間バーを重ねて割当を見る構造で、四半期マイルストーンの流れを示すものではありません。",
      },
      {
        id: "c",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "時期と優先順位を関係者へ伝えるため、単なる要望一覧より時間軸のある計画表示が必要です。",
    phrases: [
      {
        ja: "製品計画の共有には四半期ロードマップタイムラインを使って",
        en: "Use a Quarterly Roadmap Timeline for the product plan sharing",
      },
      {
        ja: "設計メモではこの構造を「四半期ロードマップタイムライン」と呼んで",
        en: "Refer to this structure as a Quarterly Roadmap Timeline in the design notes",
      },
    ],
  },
  {
    id: "nl2-social-proof-trust-bar",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/social-proof-trust-bar",
    prompt:
      "重なった顧客アバター、星評価、レビュー数、主要数値を横並びにした compact な信頼表示帯は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "社会的証明トラストバー",
        en: "Social Proof Trust Bar",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "購入や登録の直前に短い面積で信頼根拠を示すため、人の顔・評価・規模を1列へ圧縮します。",
    phrases: [
      {
        ja: "この登録前の信頼提示を社会的証明トラストバーにして",
        en: "Turn this pre-signup trust display into a Social Proof Trust Bar",
      },
      {
        ja: "実装メモには「社会的証明トラストバー」という名前を残して",
        en: "Keep the name Social Proof Trust Bar in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-stats-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/stats-grid",
    prompt:
      "中央の導入文の下に、大きな数値・ラベル・補足・トレンドを持つ統計カードを並べたセクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "統計カードグリッド",
        en: "Stats Card Grid",
      },
      {
        id: "b",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "企業の実績や製品規模を比較可能な数値として見せる、マーケティングページで頻出の実績表示です。",
    phrases: [
      {
        ja: "統計カードグリッドで会社実績の紹介を組み立てて",
        en: "Build the company performance showcase with a Stats Card Grid",
      },
      {
        ja: "レビューではこの構造を「統計カードグリッド」として扱って",
        en: "Treat this structure as a Stats Card Grid in the review",
      },
    ],
  },
  {
    id: "nl2-wishlist-table",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/wishlist-table",
    prompt:
      "サムネイル、価格比較、在庫バッジ、カート追加と削除を各行に持つ保存済み商品の高密度表は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ウィッシュリスト表",
        en: "Wishlist Table",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "欲しい商品を後で比較して購入判断するため、画像グリッドより価格と在庫を精読しやすい表構造が向いています。",
    phrases: [
      {
        ja: "保存商品の比較にはウィッシュリスト表を使って",
        en: "Use a Wishlist Table for the saved product comparison",
      },
      {
        ja: "設計メモではこの構造を「ウィッシュリスト表」と呼んで",
        en: "Refer to this structure as a Wishlist Table in the design notes",
      },
    ],
  },
  {
    id: "nl2-accept-invite",
    kind: "naming",
    category: "認証・アカウント",
    sourceId: "brok:blocks/accept-invite",
    prompt:
      "組織アバター、招待者、役割、アクセス範囲、承諾と辞退ボタンを中央カードへまとめた招待画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "組織招待承諾カード",
        en: "Organization Invite Card",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "d",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
    ],
    explanation:
      "招待の内容を確認してから参加を決める必要があるため、認証フォームより情報確認を重視したカード構造です。",
    phrases: [
      {
        ja: "このチーム招待への応答を組織招待承諾カードにして",
        en: "Turn this team invitation response into an Organization Invite Card",
      },
      {
        ja: "実装メモには「組織招待承諾カード」という名前を残して",
        en: "Keep the name Organization Invite Card in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-address-book",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/address-book",
    prompt:
      "既定住所やラベルバッジ、編集削除、新規追加プレースホルダーを持つ住所カードのグリッドは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "保存住所カードグリッド",
        en: "Saved Address Card Grid",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
    ],
    explanation:
      "複数の配送先を1つの一覧で識別し、既定値と操作を素早く確認できるようにしたアカウント管理UIです。",
    phrases: [
      {
        ja: "保存住所カードグリッドで配送先管理を組み立てて",
        en: "Build the shipping address management with a Saved Address Card Grid",
      },
      {
        ja: "レビューではこの構造を「保存住所カードグリッド」として扱って",
        en: "Treat this structure as a Saved Address Card Grid in the review",
      },
    ],
  },
  {
    id: "nl2-age-gate-dialog",
    kind: "naming",
    category: "オーバーレイ",
    sourceId: "brok:blocks/age-gate-dialog",
    prompt:
      "暗い背景の中央に年齢確認カードを置き、記憶チェックと可否ボタン、法的注意文を示す全画面ゲートは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "年齢確認ゲート",
        en: "Age Verification Gate",
      },
      {
        id: "b",
        ja: "ボトムシート確認",
        en: "Bottom Sheet Confirmation",
        diffNote:
          "画面下部から小さく確認を出す構造で、全画面に近い年齢ゲートとして注意を遮りません。",
      },
      {
        id: "c",
        ja: "ボトムシート",
        en: "Bottom Sheet",
        diffNote:
          "画面下から重なる操作面で、中央カードやページ全体の構造ではありません。",
      },
      {
        id: "d",
        ja: "アラートバナー",
        en: "Alert Banner",
        diffNote:
          "警告や通知を帯で示す構造で、個別レコードや購入手続きを扱う画面ではありません。",
      },
    ],
    explanation:
      "年齢制限コンテンツでは内容を見せる前に判断を求める必要があるため、ページ本体を遮る専用の確認面が必要です。",
    phrases: [
      {
        ja: "年齢制限ページの入室確認には年齢確認ゲートを使って",
        en: "Use an Age Verification Gate for the age-restricted entry confirmation",
      },
      {
        ja: "設計メモではこの構造を「年齢確認ゲート」と呼んで",
        en: "Refer to this structure as an Age Verification Gate in the design notes",
      },
    ],
  },
  {
    id: "nl2-atomist",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/atomist",
    prompt:
      "ナビ、ヒーロー、ロゴ、ベントー機能、料金、声、FAQ、CTA、フッターまでを1ページに連ねたSaaS紹介画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フルSaaSランディングページ",
        en: "Full SaaS Landing Page",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "製品理解から信頼形成、料金確認、行動までを一連のスクロールで完結させる、現実のSaaS LP構成です。",
    phrases: [
      {
        ja: "このSaaS製品の紹介をフルSaaSランディングページにして",
        en: "Turn this SaaS product introduction into a Full SaaS Landing Page",
      },
      {
        ja: "実装メモには「フルSaaSランディングページ」という名前を残して",
        en: "Keep the name Full SaaS Landing Page in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-availability-slot-picker",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/availability-slot-picker",
    prompt:
      "予約可能日だけ選べる月カレンダー、選択日の時間カード、タイムゾーン、会議概要を組み合わせた画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "予約時間スロットピッカー",
        en: "Availability Slot Picker",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "日付と時刻を段階的に選ぶ予約導線を1画面で完結させ、誤ったタイムゾーンも防ぐ実務的な構造です。",
    phrases: [
      {
        ja: "予約時間スロットピッカーでオンライン面談の予約を組み立てて",
        en: "Build the online meeting booking with an Availability Slot Picker",
      },
      {
        ja: "レビューではこの構造を「予約時間スロットピッカー」として扱って",
        en: "Treat this structure as an Availability Slot Picker in the review",
      },
    ],
  },
  {
    id: "nl2-awards",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/awards",
    prompt:
      "月桂樹やトロフィー装飾、賞名、授与団体、年バッジを持つ受賞カードを並べるセクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "受賞歴カードグリッド",
        en: "Awards Card Grid",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "信頼形成のために第三者評価を示すもので、顧客の声とは違い公式な栄誉を証跡として扱います。",
    phrases: [
      {
        ja: "会社の受賞実績には受賞歴カードグリッドを使って",
        en: "Use an Awards Card Grid for the company awards showcase",
      },
      {
        ja: "設計メモではこの構造を「受賞歴カードグリッド」と呼んで",
        en: "Refer to this structure as an Awards Card Grid in the design notes",
      },
    ],
  },
  {
    id: "nl2-booking-flow",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/booking-flow",
    prompt:
      "サービス、日付、時間、連絡先、確認、固定サマリーを1ページに並べた予約完了までの画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "単一ページ予約フロー",
        en: "Single-Page Booking Flow",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "d",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
    ],
    explanation:
      "離脱を減らすため複数ページへ分けず、選択中の内容を横のサマリーで常時確認できるようにしています。",
    phrases: [
      {
        ja: "この店舗予約を単一ページ予約フローにして",
        en: "Turn this store appointment booking into a Single-Page Booking Flow",
      },
      {
        ja: "実装メモには「単一ページ予約フロー」という名前を残して",
        en: "Keep the name Single-Page Booking Flow in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-bundle-builder-box",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/bundle-builder-box",
    prompt:
      "商品カードを選ぶ左側グリッドと、個数進捗・小計・割引・合計を示す右側stickyサマリーを持つ構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ボックス詰め合わせビルダー",
        en: "Bundle Box Builder",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "最低個数や割引条件がある詰め合わせ販売で、選択のたびに条件達成度を確認できるようにしたEC UIです。",
    phrases: [
      {
        ja: "ボックス詰め合わせビルダーで詰め合わせ商品の作成を組み立てて",
        en: "Build the bundle creation with a Bundle Box Builder",
      },
      {
        ja: "レビューではこの構造を「ボックス詰め合わせビルダー」として扱って",
        en: "Treat this structure as a Bundle Box Builder in the review",
      },
    ],
  },
  {
    id: "nl2-cancel-subscription",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/cancel-subscription",
    prompt:
      "解約理由、コメント、一時停止や割引提案、影響説明、破壊的確定ボタンを1つの流れに置く画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "解約引き留めフロー",
        en: "Subscription Cancellation Flow",
      },
      {
        id: "b",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
    ],
    explanation:
      "単に解約させるのでなく、理由収集と代替提案を同じ文脈で行うサブスク運用向け構造です。",
    phrases: [
      {
        ja: "サブスク解約手続きには解約引き留めフローを使って",
        en: "Use a Subscription Cancellation Flow for the subscription cancellation",
      },
      {
        ja: "設計メモではこの構造を「解約引き留めフロー」と呼んで",
        en: "Refer to this structure as a Subscription Cancellation Flow in the design notes",
      },
    ],
  },
  {
    id: "nl2-careers",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/careers",
    prompt:
      "文化紹介と福利厚生バッジの下に、部門ごとへ分かれた求人行と応募ボタンを並べる採用セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "部門別採用リスト",
        en: "Department-Grouped Careers List",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "候補者が部門単位で募集を探せるように、企業情報と求人索引を同じ採用ページへまとめています。",
    phrases: [
      {
        ja: "この採用ページを部門別採用リストにして",
        en: "Turn this careers page into a Department-Grouped Careers List",
      },
      {
        ja: "実装メモには「部門別採用リスト」という名前を残して",
        en: "Keep the name Department-Grouped Careers List in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-case-studies",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/case-studies",
    prompt:
      "カテゴリ、大きな成果数値、抜粋、クライアント名、詳細リンクを持つ導入事例カードの一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "成果指標つき導入事例グリッド",
        en: "Metric-Led Case Study Grid",
      },
      {
        id: "b",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "事例の長文を読む前に成果を比較できるよう、数字をカードの主役にしたB2Bマーケティング構造です。",
    phrases: [
      {
        ja: "成果指標つき導入事例グリッドで導入事例の一覧を組み立てて",
        en: "Build the customer story listing with a Metric-Led Case Study Grid",
      },
      {
        ja: "レビューではこの構造を「成果指標つき導入事例グリッド」として扱って",
        en: "Treat this structure as a Metric-Led Case Study Grid in the review",
      },
    ],
  },
  {
    id: "nl2-collapsible-content-about",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/collapsible-content-about",
    prompt:
      "大きな画像とブランド紹介文を並べ、素材や手入れ方法を折りたたみ行で畳んだエディトリアル構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "アコーディオン付きブランド紹介",
        en: "About Section with Accordions",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "読み物としての世界観を保ちつつ、詳細仕様は必要な人だけ開けるように情報量を調整しています。",
    phrases: [
      {
        ja: "ブランドストーリーにはアコーディオン付きブランド紹介を使って",
        en: "Use About Section with Accordions for the brand story",
      },
      {
        ja: "設計メモではこの構造を「アコーディオン付きブランド紹介」と呼んで",
        en: "Refer to this structure as About Section with Accordions in the design notes",
      },
    ],
  },
  {
    id: "nl2-color-palette-generator",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/color-palette-generator",
    prompt:
      "基準色を選ぶとセマンティックカラー一式が生成され、スウォッチ複写とCSS出力を備えたツールは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ブランドカラーパレット生成器",
        en: "Brand Color Palette Generator",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "d",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
    ],
    explanation:
      "配色を手作業で組むのでなく、ブランド色から実装可能なトークンへ変換する開発者向けの実用ツールです。",
    phrases: [
      {
        ja: "このブランド配色の作成をブランドカラーパレット生成器にして",
        en: "Turn this brand palette creation into a Brand Color Palette Generator",
      },
      {
        ja: "実装メモには「ブランドカラーパレット生成器」という名前を残して",
        en: "Keep the name Brand Color Palette Generator in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-community",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/community",
    prompt:
      "全体統計の下にDiscord・GitHub・Xなどの参加カードを並べ、各カードから参加できる構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "コミュニティチャネルグリッド",
        en: "Community Channel Grid",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
    ],
    explanation:
      "複数の交流場所を比較しながら適切な参加先へ誘導する、オープンソースやSaaSのコミュニティ導線です。",
    phrases: [
      {
        ja: "コミュニティチャネルグリッドでコミュニティ参加を組み立てて",
        en: "Build the community joining with a Community Channel Grid",
      },
      {
        ja: "レビューではこの構造を「コミュニティチャネルグリッド」として扱って",
        en: "Treat this structure as a Community Channel Grid in the review",
      },
    ],
  },
  {
    id: "nl2-compare-products",
    kind: "naming",
    category: "比較・料金",
    sourceId: "brok:blocks/compare-products",
    prompt:
      "推奨プランを強調し、機能ごとの可否と選択ボタンを3列で比較する表は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "3列プラン比較表",
        en: "Three-Column Product Comparison",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
    ],
    explanation:
      "複数プランの違いを同じ行で判断できるように、価格カードを並べるだけでなく機能軸を揃えています。",
    phrases: [
      {
        ja: "プラン選択には3列プラン比較表を使って",
        en: "Use a Three-Column Product Comparison for the plan selection",
      },
      {
        ja: "設計メモではこの構造を「3列プラン比較表」と呼んで",
        en: "Refer to this structure as a Three-Column Product Comparison in the design notes",
      },
    ],
  },
  {
    id: "nl2-compliance",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/compliance",
    prompt:
      "安心を伝える見出しと説明の横に、SOC2やGDPRなどの認証カードと信頼統計を並べる構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "セキュリティ認証グリッド",
        en: "Security Certification Grid",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "B2B製品の導入判断では装飾より証跡が重要なため、コンプライアンス情報をカードとして明示します。",
    phrases: [
      {
        ja: "このセキュリティ信頼の提示をセキュリティ認証グリッドにして",
        en: "Turn this security trust presentation into a Security Certification Grid",
      },
      {
        ja: "実装メモには「セキュリティ認証グリッド」という名前を残して",
        en: "Keep the name Security Certification Grid in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-credentials-strip",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/credentials-strip",
    prompt:
      "認定ロゴ、名称、登録番号、登録機関の確認リンクを横並びで示すサービス業向け資格帯は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "資格認定ストリップ",
        en: "Credentials Strip",
      },
      {
        id: "b",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "職人や専門サービスでは見た目の実績より登録番号を確認できることが信頼につながります。",
    phrases: [
      {
        ja: "資格認定ストリップで専門資格の提示を組み立てて",
        en: "Build the professional credential display with a Credentials Strip",
      },
      {
        ja: "レビューではこの構造を「資格認定ストリップ」として扱って",
        en: "Treat this structure as a Credentials Strip in the review",
      },
    ],
  },
  {
    id: "nl2-docs-layout",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/docs-layout",
    prompt:
      "左に文書ナビ、中央に本文、右にページ内目次を置き、編集や前後リンクも備えたドキュメント画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "3ペイン技術ドキュメント",
        en: "Three-Pane Docs Layout",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "長い技術文書で現在地と全体構造を同時に把握できるように、3つの役割を常時表示します。",
    phrases: [
      {
        ja: "技術文書の閲覧には3ペイン技術ドキュメントを使って",
        en: "Use a Three-Pane Docs Layout for the technical documentation reading",
      },
      {
        ja: "設計メモではこの構造を「3ペイン技術ドキュメント」と呼んで",
        en: "Refer to this structure as a Three-Pane Docs Layout in the design notes",
      },
    ],
  },
  {
    id: "nl2-dot-matrix-board",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/dot-matrix-board",
    prompt:
      "LED風ドット表示盤を中央に、見出し・状態チップ・CTAを配置したレトロなヒーローは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ドットマトリクス掲示板ヒーロー",
        en: "Dot-Matrix Board Hero",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "掲示板の視覚言語を使って稼働感や速度感を演出する、開発者向け製品に似合う表現です。",
    phrases: [
      {
        ja: "この開発者製品の紹介をドットマトリクス掲示板ヒーローにして",
        en: "Turn this developer product introduction into a Dot-Matrix Board Hero",
      },
      {
        ja: "実装メモには「ドットマトリクス掲示板ヒーロー」という名前を残して",
        en: "Keep the name Dot-Matrix Board Hero in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-downloads-list",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/downloads-list",
    prompt:
      "ファイル種別アイコン、タイトル、説明、形式とサイズ、ダウンロードリンクを持つ薄い罫線の行一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ファイルダウンロードリスト",
        en: "Downloads List",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
    ],
    explanation:
      "資料やソフトウェア配布では、装飾よりファイル内容とサイズを精読できる行構造が適しています。",
    phrases: [
      {
        ja: "ファイルダウンロードリストで配布資料の一覧を組み立てて",
        en: "Build the downloadable resource listing with a Downloads List",
      },
      {
        ja: "レビューではこの構造を「ファイルダウンロードリスト」として扱って",
        en: "Treat this structure as a Downloads List in the review",
      },
    ],
  },
  {
    id: "nl2-featured-product-spotlight",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/featured-product-spotlight",
    prompt:
      "大きな商品画像の横にブランド、価格、色選択、購入CTAを置く単一商品の重点紹介は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "単品スポットライト",
        en: "Featured Product Spotlight",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
    ],
    explanation:
      "商品一覧ではなく主力商品へ注意を集中させるため、詳細ページほど情報を増やさず購入導線へ絞ります。",
    phrases: [
      {
        ja: "主力商品の紹介には単品スポットライトを使って",
        en: "Use a Featured Product Spotlight for the featured product introduction",
      },
      {
        ja: "設計メモではこの構造を「単品スポットライト」と呼んで",
        en: "Refer to this structure as a Featured Product Spotlight in the design notes",
      },
    ],
  },
  {
    id: "nl2-file-upload-flow-multipart",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/file-upload-flow-multipart",
    prompt:
      "ドラッグ選択、検証、アップロード進捗、未送信ファイル警告、成功失敗通知を持つ送信画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "マルチパートアップロードフロー",
        en: "Multipart Upload Flow",
      },
      {
        id: "b",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "c",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "d",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
    ],
    explanation:
      "ファイル投入から失敗時の回復までを一連の状態として扱う、実運用のフォーム送信に必要な構造です。",
    phrases: [
      {
        ja: "この資料ファイルの送信をマルチパートアップロードフローにして",
        en: "Turn this document file submission into a Multipart Upload Flow",
      },
      {
        ja: "実装メモには「マルチパートアップロードフロー」という名前を残して",
        en: "Keep the name Multipart Upload Flow in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-flight-status-card",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/flight-status-card",
    prompt:
      "航空会社、便名、状態、出発到着、移動する飛行機、ゲートや座席、切り離し線とバーコードを持つカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "搭乗券風フライトカード",
        en: "Boarding-Pass Flight Card",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "搭乗券という親しみある紙の構造をそのまま状態確認に使い、旅行中に必要な情報を1枚へ集約します。",
    phrases: [
      {
        ja: "搭乗券風フライトカードで搭乗便の確認を組み立てて",
        en: "Build the flight status checking with a Boarding-Pass Flight Card",
      },
      {
        ja: "レビューではこの構造を「搭乗券風フライトカード」として扱って",
        en: "Treat this structure as a Boarding-Pass Flight Card in the review",
      },
    ],
  },
  {
    id: "nl2-flip-cards-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/flip-cards-grid",
    prompt:
      "表面に機能概要、裏面に詳細と行動ボタンを持ち、ホバーやキー操作で裏返るカードを並べた構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "3Dフリップカードグリッド",
        en: "3D Flip Card Grid",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "一覧性を保ちながら詳細を裏面へ隠せるため、軽い販促紹介で使われる立体カードです。",
    phrases: [
      {
        ja: "機能の概要紹介には3Dフリップカードグリッドを使って",
        en: "Use a 3D Flip Card Grid for the feature overview introduction",
      },
      {
        ja: "設計メモではこの構造を「3Dフリップカードグリッド」と呼んで",
        en: "Refer to this structure as a 3D Flip Card Grid in the design notes",
      },
    ],
  },
  {
    id: "nl2-form-wizard",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/form-wizard",
    prompt:
      "複数ステップ、各段の検証、値の復元、再開、送信進捗、サーバー応答、未保存警告を備えた入力画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サーバー連携フォームウィザード",
        en: "Server-Ready Form Wizard",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目を単一画面の一覧で変更する構造で、入力を複数ステップへ分割しません。",
      },
    ],
    explanation:
      "長い申請を分割しながら、中断や失敗から復帰できるようにした実務向け多段フォームです。",
    phrases: [
      {
        ja: "この多段の申請入力をサーバー連携フォームウィザードにして",
        en: "Turn this multi-step application input into a Server-Ready Form Wizard",
      },
      {
        ja: "実装メモには「サーバー連携フォームウィザード」という名前を残して",
        en: "Keep the name Server-Ready Form Wizard in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-frequently-bought-together",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/frequently-bought-together",
    prompt:
      "商品サムネイルをプラス記号でつなぎ、合計と一括カート追加、個別チェックを持つECパネルは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "まとめ買いクロスセルパネル",
        en: "Frequently Bought Together Panel",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "商品詳細ページで関連商品を追加購入へ誘うため、選択と合計変化を同じ領域にまとめています。",
    phrases: [
      {
        ja: "まとめ買いクロスセルパネルで関連商品の追加購入を組み立てて",
        en: "Build the related product upsell with a Frequently Bought Together Panel",
      },
      {
        ja: "レビューではこの構造を「まとめ買いクロスセルパネル」として扱って",
        en: "Treat this structure as a Frequently Bought Together Panel in the review",
      },
    ],
  },
  {
    id: "nl2-guarantee-band",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/guarantee-band",
    prompt:
      "アイコン、保証名、説明を1〜4件並べ、保証条件へのリンクを添えた信頼カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サービス保証バンド",
        en: "Service Guarantee Band",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "d",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
    ],
    explanation:
      "購入前の不安を減らす短い保証群で、利用規約への確認導線まで持つ現実的な信頼表示です。",
    phrases: [
      {
        ja: "サービス保証の提示にはサービス保証バンドを使って",
        en: "Use a Service Guarantee Band for the service guarantee presentation",
      },
      {
        ja: "設計メモではこの構造を「サービス保証バンド」と呼んで",
        en: "Refer to this structure as a Service Guarantee Band in the design notes",
      },
    ],
  },
  {
    id: "nl2-help-center-home",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/help-center-home",
    prompt:
      "大きな検索欄、よくある検索、トピックカード、人気記事、サポートカードを置くヘルプ首页は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "検索主導ヘルプセンター",
        en: "Search-Led Help Center Home",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "問題解決ではサイト内を回遊させるより、まず検索させ、見つからない場合の分類導線を併置します。",
    phrases: [
      {
        ja: "この使い方の自己解決を検索主導ヘルプセンターにして",
        en: "Turn this self-service troubleshooting into a Search-Led Help Center Home",
      },
      {
        ja: "実装メモには「検索主導ヘルプセンター」という名前を残して",
        en: "Keep the name Search-Led Help Center Home in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-hover-reveal-list-index",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/hover-reveal-list-index",
    prompt:
      "左に番号付きの大きな項目行、右にホバーやフォーカスで入れ替わるstickyな画像プレビューを置く構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ホバー連動インデックスリスト",
        en: "Hover-Reveal Index List",
      },
      {
        id: "b",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
    ],
    explanation:
      "テキスト索引と視覚的な作品確認を同期させる、ポートフォリオやメニューで使われる探索UIです。",
    phrases: [
      {
        ja: "ホバー連動インデックスリストで作品カテゴリの探索を組み立てて",
        en: "Build the portfolio category exploration with a Hover-Reveal Index List",
      },
      {
        ja: "レビューではこの構造を「ホバー連動インデックスリスト」として扱って",
        en: "Treat this structure as a Hover-Reveal Index List in the review",
      },
    ],
  },
  {
    id: "nl2-industries",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/industries",
    prompt:
      "業界名、アイコン、一行の価値提案を持つカードを複数並べる業種別紹介セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "業種カードグリッド",
        en: "Industry Card Grid",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "B2B訪問者が自分の業界に関係するかを早く判断できるように、短い価値提案を業種単位で示します。",
    phrases: [
      {
        ja: "業種別導入先の確認には業種カードグリッドを使って",
        en: "Use an Industry Card Grid for the industry fit checking",
      },
      {
        ja: "設計メモではこの構造を「業種カードグリッド」と呼んで",
        en: "Refer to this structure as an Industry Card Grid in the design notes",
      },
    ],
  },
  {
    id: "nl2-invite-teammates",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/invite-teammates",
    prompt:
      "メールと役割の行追加、一括貼り付け、招待リンク、席数案内、スキップを備えた初期招待画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "チームメイト招待フォーム",
        en: "Teammate Invite Form",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "1人ずつ招待するUIに加え、運用で必要な複数投入と共有可能なリンクまで1画面へ集約しています。",
    phrases: [
      {
        ja: "このチームメンバーの招待をチームメイト招待フォームにして",
        en: "Turn this team member invitation into a Teammate Invite Form",
      },
      {
        ja: "実装メモには「チームメイト招待フォーム」という名前を残して",
        en: "Keep the name Teammate Invite Form in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-landing-mobile-saas",
    kind: "naming",
    category: "モバイル紹介",
    sourceId: "brok:blocks/landing-mobile-saas",
    prompt:
      "モバイル向けヒーロー、ロゴ、ベントー紹介、スマホ枠チャット、声マルキー、料金、CTAフッターを持つLPは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "モバイルアプリSaaSランディング",
        en: "Mobile SaaS Landing Page",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
      {
        id: "d",
        ja: "チャットパネル",
        en: "Chat Panel",
        diffNote:
          "吹き出し履歴と入力欄を持つ会話UIで、商品や統計の一覧構造ではありません。",
      },
    ],
    explanation:
      "モバイル製品の使用感をスマホ枠で示しながら、信頼と料金まで1ページで説明する構成です。",
    phrases: [
      {
        ja: "モバイルアプリSaaSランディングでモバイルSaaSの紹介を組み立てて",
        en: "Build the mobile SaaS introduction with a Mobile SaaS Landing Page",
      },
      {
        ja: "レビューではこの構造を「モバイルアプリSaaSランディング」として扱って",
        en: "Treat this structure as a Mobile SaaS Landing Page in the review",
      },
    ],
  },
  {
    id: "nl2-leaderboard",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/leaderboard",
    prompt:
      "上位3名の表彰台と、順位・チーム・スコア・変動を持つ番号付き一覧を組み合わせたカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "表彰台つきランキングカード",
        en: "Podium Leaderboard Card",
      },
      {
        id: "b",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "トップ層を特別に称えつつ全体順位も追えるように、競技や営業成績で使われる二段構造です。",
    phrases: [
      {
        ja: "販売成績の競争には表彰台つきランキングカードを使って",
        en: "Use a Podium Leaderboard Card for the sales performance competition",
      },
      {
        ja: "設計メモではこの構造を「表彰台つきランキングカード」と呼んで",
        en: "Refer to this structure as a Podium Leaderboard Card in the design notes",
      },
    ],
  },
  {
    id: "nl2-maintenance-page",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/maintenance-page",
    prompt:
      "中央アイコン、見出し、説明、復帰リンク、最小フッターを持つ全画面の停止案内は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "メンテナンス全画面通知",
        en: "Maintenance Notice Page",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "サービス停止中は通常導線を出さず、状況と復帰方法だけを簡潔に伝える画面が必要です。",
    phrases: [
      {
        ja: "このサービス停止中の案内をメンテナンス全画面通知にして",
        en: "Turn this service outage notice into a Maintenance Notice Page",
      },
      {
        ja: "実装メモには「メンテナンス全画面通知」という名前を残して",
        en: "Keep the name Maintenance Notice Page in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-offer-modal-discount",
    kind: "naming",
    category: "オーバーレイ",
    sourceId: "brok:blocks/offer-modal-discount",
    prompt:
      "左に大きな割引グラデーション、右に期限バッジ・メール入力・閉じる導線を持つ中央モーダルは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "割引オファーモーダル",
        en: "Discount Offer Modal",
      },
      {
        id: "b",
        ja: "アラートバナー",
        en: "Alert Banner",
        diffNote:
          "警告や通知を帯で示す構造で、個別レコードや購入手続きを扱う画面ではありません。",
      },
      {
        id: "c",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "d",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
    ],
    explanation:
      "ページ内容を覆ってでも期限付き提案へ注意を向け、メール取得と辞退の両方を明示する販促UIです。",
    phrases: [
      {
        ja: "割引オファーモーダルで初回購入割引の提示を組み立てて",
        en: "Build the first-purchase discount offer with a Discount Offer Modal",
      },
      {
        ja: "レビューではこの構造を「割引オファーモーダル」として扱って",
        en: "Treat this structure as a Discount Offer Modal in the review",
      },
    ],
  },
  {
    id: "nl2-payment-methods",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/payment-methods",
    prompt:
      "既定バッジ、編集削除、カード追加ボタンを持つアカウント設定内のカード一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "保存済み支払い方法リスト",
        en: "Saved Payment Methods List",
      },
      {
        id: "b",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
    ],
    explanation:
      "決済手段の追加よりも、既存カードの既定値と更新操作を安全に管理することが目的の設定UIです。",
    phrases: [
      {
        ja: "支払い方法の管理には保存済み支払い方法リストを使って",
        en: "Use a Saved Payment Methods List for the payment method management",
      },
      {
        ja: "設計メモではこの構造を「保存済み支払い方法リスト」と呼んで",
        en: "Refer to this structure as a Saved Payment Methods List in the design notes",
      },
    ],
  },
  {
    id: "nl2-permission-matrix-roles",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/permission-matrix-roles",
    prompt:
      "権限グループを行、役割を列にして許可状態や継承状態を一括編集できる管理表は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "役割権限マトリクス",
        en: "Role Permission Matrix",
      },
      {
        id: "b",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "c",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "複数役割の権限差分を同じ項目軸で確認・変更できるため、個別フォームより誤設定を防げます。",
    phrases: [
      {
        ja: "この権限設定の調整を役割権限マトリクスにして",
        en: "Turn this permission configuration into a Role Permission Matrix",
      },
      {
        ja: "実装メモには「役割権限マトリクス」という名前を残して",
        en: "Keep the name Role Permission Matrix in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-plan-switch",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/plan-switch",
    prompt:
      "月額年額切替、複数プランカード、現在との差額や開始時期を示すライブサマリーを持つ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "プラン変更サマリー画面",
        en: "Plan Switching Screen",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "選択だけでなく変更後の請求影響を同時に示し、昇格と降格の違いを理解させる必要があります。",
    phrases: [
      {
        ja: "プラン変更サマリー画面で契約プランの変更を組み立てて",
        en: "Build the subscription plan change with a Plan Switching Screen",
      },
      {
        ja: "レビューではこの構造を「プラン変更サマリー画面」として扱って",
        en: "Treat this structure as a Plan Switching Screen in the review",
      },
    ],
  },
  {
    id: "nl2-projects-board",
    kind: "naming",
    category: "ボード",
    sourceId: "brok:blocks/projects-board",
    prompt:
      "状態フィルターの下に、担当者・期間・金額を持つ案件カードを状態別列へ並べる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "状態別プロジェクトカンバン",
        en: "Status-Grouped Projects Board",
      },
      {
        id: "b",
        ja: "プロジェクト一覧テーブル",
        en: "Project List Table",
        diffNote:
          "案件を行ベースで並べる構造で、ステータス列ごとのカード群として整理しません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "プロジェクトの進行段階と滞留を一目で把握するため、表形式より列移動の比喩が有効です。",
    phrases: [
      {
        ja: "案件進行の確認には状態別プロジェクトカンバンを使って",
        en: "Use a Status-Grouped Projects Board for the project pipeline review",
      },
      {
        ja: "設計メモではこの構造を「状態別プロジェクトカンバン」と呼んで",
        en: "Refer to this structure as a Status-Grouped Projects Board in the design notes",
      },
    ],
  },
  {
    id: "nl2-promo-banner",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/promo-banner",
    prompt:
      "グラデーション帯に見出し、コピー可能なコード、CTA、閉じる操作を置いた全面バナーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "プロモコード付き告知バナー",
        en: "Promo Code Banner",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "プロモーションヒーロー",
        en: "Promotional Hero",
        diffNote:
          "大きな冒頭領域で販促を展開する構造で、細い帯に短いコード案内を置く形ではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "告知だけでなく割引コードの取得までその場で完結させる、ECやSaaSで使われる販促帯です。",
    phrases: [
      {
        ja: "このキャンペーン告知をプロモコード付き告知バナーにして",
        en: "Turn this campaign announcement into a Promo Code Banner",
      },
      {
        ja: "実装メモには「プロモコード付き告知バナー」という名前を残して",
        en: "Keep the name Promo Code Banner in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-resume",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/resume",
    prompt:
      "顔写真、連絡先、要約、経歴、スキル、学歴、最小フッターを1列に整えた履歴書ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "単一カラム履歴書",
        en: "Single-Column Resume",
      },
      {
        id: "b",
        ja: "アコーディオン",
        en: "Accordion",
        diffNote:
          "質問や詳細を開閉する構造で、検索や複合ページ全体の編成ではありません。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "印刷やPDF化を意識し、情報を装飾で分断せず上から順に読める採用向け構造です。",
    phrases: [
      {
        ja: "単一カラム履歴書で職務経歴の提示を組み立てて",
        en: "Build the professional history presentation with a Single-Column Resume",
      },
      {
        ja: "レビューではこの構造を「単一カラム履歴書」として扱って",
        en: "Treat this structure as a Single-Column Resume in the review",
      },
    ],
  },
  {
    id: "nl2-review-score-badges",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/review-score-badges",
    prompt:
      "複数レビュー媒体ごとの点数、星、件数、確認日、媒体リンクを示す信頼バッジの並びは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "レビュースコアバッジ群",
        en: "Review Score Badges",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "自社主張ではなく外部評価を確認できるように、出典と確認日まで示すサービス業向けの信頼表示です。",
    phrases: [
      {
        ja: "外部評価の提示にはレビュースコアバッジ群を使って",
        en: "Use Review Score Badges for the external review presentation",
      },
      {
        ja: "設計メモではこの構造を「レビュースコアバッジ群」と呼んで",
        en: "Refer to this structure as Review Score Badges in the design notes",
      },
    ],
  },
  {
    id: "nl2-scroll-reveal",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/scroll-reveal",
    prompt:
      "左のstickyな画像がスクロールで切り替わり、右の番号付き解説と縦のアクセント線が進む構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "スクロール連動メディア解説",
        en: "Scroll-Linked Media Explainer",
      },
      {
        id: "b",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "c",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "長い説明をスクロール物語として読ませ、今どの段階かをメディアと線の両方で示します。",
    phrases: [
      {
        ja: "この製品仕組みの説明をスクロール連動メディア解説にして",
        en: "Turn this product mechanism explanation into a Scroll-Linked Media Explainer",
      },
      {
        ja: "実装メモには「スクロール連動メディア解説」という名前を残して",
        en: "Keep the name Scroll-Linked Media Explainer in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-search-results",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/search-results",
    prompt:
      "クエリ、種類と日付の絞り込み、並び替え、強調表示つき結果、ページネーション、各種状態を持つ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ファセット付き検索結果ページ",
        en: "Faceted Search Results Page",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "検索入力だけでなく結果の探索と絞り込みを継続できる、ナレッジ基盤やアプリ内検索の実務構造です。",
    phrases: [
      {
        ja: "ファセット付き検索結果ページで社内情報の検索を組み立てて",
        en: "Build the internal information search with a Faceted Search Results Page",
      },
      {
        ja: "レビューではこの構造を「ファセット付き検索結果ページ」として扱って",
        en: "Treat this structure as a Faceted Search Results Page in the review",
      },
    ],
  },
  {
    id: "nl2-select-card",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/select-card",
    prompt:
      "アカウントやワークスペースをカードで並べ、選択リングとチェック円で現在値を示す選択UIは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "選択カードラジオグループ",
        en: "Selectable Card Radio Group",
      },
      {
        id: "b",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "チェックボックスカード群",
        en: "Checkbox Card Grid",
        diffNote:
          "複数選択を前提にするカード群で、一つだけを選ぶラジオカードの排他制御はありません。",
      },
    ],
    explanation:
      "テキストだけのラジオより、選択対象の名前やメタ情報を比較しながら選べるカード型です。",
    phrases: [
      {
        ja: "利用ワークスペースの選択には選択カードラジオグループを使って",
        en: "Use a Selectable Card Radio Group for the workspace selection",
      },
      {
        ja: "設計メモではこの構造を「選択カードラジオグループ」と呼んで",
        en: "Refer to this structure as a Selectable Card Radio Group in the design notes",
      },
    ],
  },
  {
    id: "nl2-session-expired",
    kind: "naming",
    category: "認証・アカウント",
    sourceId: "brok:blocks/session-expired",
    prompt:
      "期限切れ理由、アカウント、パスワードだけの再認証欄、元ページへの復帰情報を示す画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "セッション期限切れ再認証",
        en: "Session Expired Reauthentication",
      },
      {
        id: "b",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "c",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "d",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
    ],
    explanation:
      "完全なログインへ戻すのでなく、利用者と復帰先を保ったまま最短で再認証する必要があります。",
    phrases: [
      {
        ja: "この作業再開前の認証をセッション期限切れ再認証にして",
        en: "Turn this authentication before resuming work into a Session Expired Reauthentication",
      },
      {
        ja: "実装メモには「セッション期限切れ再認証」という名前を残して",
        en: "Keep the name Session Expired Reauthentication in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-shoppable-reels-carousel",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/shoppable-reels-carousel",
    prompt:
      "縦長動画カードを横スクロールし、再生操作、商品チップ、ポップオーバー購入導線を持つ構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ショッピング可能リールカルーセル",
        en: "Shoppable Reels Carousel",
      },
      {
        id: "b",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
      {
        id: "c",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "d",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
    ],
    explanation:
      "SNS的な短動画の閲覧体験から商品詳細へ自然に移動させる、近年のECで使われる販売形式です。",
    phrases: [
      {
        ja: "ショッピング可能リールカルーセルで動画からの商品購入を組み立てて",
        en: "Build the video-led product purchase with a Shoppable Reels Carousel",
      },
      {
        ja: "レビューではこの構造を「ショッピング可能リールカルーセル」として扱って",
        en: "Treat this structure as a Shoppable Reels Carousel in the review",
      },
    ],
  },
  {
    id: "nl2-size-chart-table",
    kind: "naming",
    category: "比較・料金",
    sourceId: "brok:blocks/size-chart-table",
    prompt:
      "cm/in切替、部位ごとの測定表、測り方の手順、フィット感バッジを組み合わせたサイズ案内は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "単位切替サイズ表",
        en: "Unit-Toggle Size Chart",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "サイズ選択ミスを減らすため、数値だけでなく測定方法と着用感を同じ画面で補足します。",
    phrases: [
      {
        ja: "衣類サイズの確認には単位切替サイズ表を使って",
        en: "Use an Unit-Toggle Size Chart for the clothing size checking",
      },
      {
        ja: "設計メモではこの構造を「単位切替サイズ表」と呼んで",
        en: "Refer to this structure as an Unit-Toggle Size Chart in the design notes",
      },
    ],
  },
  {
    id: "nl2-spin-to-win-wheel",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/spin-to-win-wheel",
    prompt:
      "左に賞品ホイール、右にメール入力と抽選ボタン、当選コード表示を持つ二分割販促カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "抽選ホイール付き販促カード",
        en: "Spin-to-Win Promo Card",
      },
      {
        id: "b",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "c",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "割引提示をゲーム化し、メール登録と引き換えに参加させるECのキャンペーンUIです。",
    phrases: [
      {
        ja: "この割引抽選キャンペーンを抽選ホイール付き販促カードにして",
        en: "Turn this discount lottery campaign into a Spin-to-Win Promo Card",
      },
      {
        ja: "実装メモには「抽選ホイール付き販促カード」という名前を残して",
        en: "Keep the name Spin-to-Win Promo Card in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-status-page",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/status-page",
    prompt:
      "全体稼働バナー、サービスごとの状態一覧、過去障害履歴、最小フッターを持つ公開画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サービスステータスページ",
        en: "Service Status Page",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "d",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
    ],
    explanation:
      "障害時の問い合わせを減らし、現在と過去の稼働状況を利用者自身が確認できるようにします。",
    phrases: [
      {
        ja: "サービスステータスページで稼働状況の確認を組み立てて",
        en: "Build the service uptime checking with a Service Status Page",
      },
      {
        ja: "レビューではこの構造を「サービスステータスページ」として扱って",
        en: "Treat this structure as a Service Status Page in the review",
      },
    ],
  },
  {
    id: "nl2-sticky-content-gallery-split",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/sticky-content-gallery-split",
    prompt:
      "左の見出し・本文・CTAをstickyに保ち、右側の画像タイルだけがスクロールする二分割セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "固定文書とスクロールギャラリー",
        en: "Sticky Copy Scrolling Gallery",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
    ],
    explanation:
      "複数の使用場面を見せながら、訴求文と行動導線を常に視界へ残す編集的な構成です。",
    phrases: [
      {
        ja: "製品使用場面の紹介には固定文書とスクロールギャラリーを使って",
        en: "Use a Sticky Copy Scrolling Gallery for the product use-case showcase",
      },
      {
        ja: "設計メモではこの構造を「固定文書とスクロールギャラリー」と呼んで",
        en: "Refer to this structure as a Sticky Copy Scrolling Gallery in the design notes",
      },
    ],
  },
  {
    id: "nl2-style-guide",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/style-guide",
    prompt:
      "色、書体、角丸、余白、影、動き、コントラスト評価を実トークンで示すデザイン仕様ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "デザイントークンスタイルガイド",
        en: "Design Token Style Guide",
      },
      {
        id: "b",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "実装と見た目のずれを防ぐため、単なる説明文ではなく実際のトークンを使った生きた仕様書にします。",
    phrases: [
      {
        ja: "このデザイン仕様の確認をデザイントークンスタイルガイドにして",
        en: "Turn this design specification review into a Design Token Style Guide",
      },
      {
        ja: "実装メモには「デザイントークンスタイルガイド」という名前を残して",
        en: "Keep the name Design Token Style Guide in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-text-banner-statement",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/text-banner-statement",
    prompt:
      "余白の広い画面に大きな短文、強調語、補足、インラインCTAだけを置いた編集バナーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "大型テキストステートメント",
        en: "Oversized Text Statement",
      },
      {
        id: "b",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "c",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "画像に頼らず言葉の力でブランド姿勢を示す、ミニマルなマーケティングセクションです。",
    phrases: [
      {
        ja: "大型テキストステートメントでブランドメッセージの提示を組み立てて",
        en: "Build the brand message presentation with an Oversized Text Statement",
      },
      {
        ja: "レビューではこの構造を「大型テキストステートメント」として扱って",
        en: "Treat this structure as an Oversized Text Statement in the review",
      },
    ],
  },
  {
    id: "nl2-themes-gallery",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/themes-gallery",
    prompt:
      "各カードが配色を示し、スコープ付きプレビューをライトとダークで切り替えられるテーマ一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "テーマカタログギャラリー",
        en: "Theme Catalog Gallery",
      },
      {
        id: "b",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "色見本だけでなく実際のUI印象まで比較できるように、テーマ選択を実用化したギャラリーです。",
    phrases: [
      {
        ja: "UIテーマの比較にはテーマカタログギャラリーを使って",
        en: "Use a Theme Catalog Gallery for the UI theme comparison",
      },
      {
        ja: "設計メモではこの構造を「テーマカタログギャラリー」と呼んで",
        en: "Refer to this structure as a Theme Catalog Gallery in the design notes",
      },
    ],
  },
  {
    id: "nl2-todo-list",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/todo-list",
    prompt:
      "進捗概要、追加入力、優先度バッジと期限付きチェック行を持つタスクカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "進捗つきタスクリスト",
        en: "Progress Summary Todo List",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "d",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
    ],
    explanation:
      "タスクの登録と完了管理を同じ小さなカードで行い、残量を進捗として見せる個人向けUIです。",
    phrases: [
      {
        ja: "この今日のタスク管理を進捗つきタスクリストにして",
        en: "Turn this daily task management into a Progress Summary Todo List",
      },
      {
        ja: "実装メモには「進捗つきタスクリスト」という名前を残して",
        en: "Keep the name Progress Summary Todo List in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-transactions-list",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/transactions-list",
    prompt:
      "アイコン、店名、分類、符号付き金額、相対時刻を区切り行で示す財務パネルは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "コンパクト取引リスト",
        en: "Compact Transactions List",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
    ],
    explanation:
      "詳細表へ行く前に最近の入出金を素早く確認できるよう、必要最低限の属性だけを並べています。",
    phrases: [
      {
        ja: "コンパクト取引リストで最近の入出金確認を組み立てて",
        en: "Build the recent transaction review with a Compact Transactions List",
      },
      {
        ja: "レビューではこの構造を「コンパクト取引リスト」として扱って",
        en: "Treat this structure as a Compact Transactions List in the review",
      },
    ],
  },
  {
    id: "nl2-trust-strip",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/trust-strip",
    prompt:
      "送料、返品、安全な決済、サポートなど4つの特典をアイコン付きで横並びにした帯は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "安心特典ストリップ",
        en: "Trust Incentive Strip",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "d",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
    ],
    explanation:
      "購入直前の不安を小さな面積で払拭する、ECの商品ページやカートでよく使われる補助帯です。",
    phrases: [
      {
        ja: "購入前の安心提示には安心特典ストリップを使って",
        en: "Use a Trust Incentive Strip for the pre-purchase reassurance",
      },
      {
        ja: "設計メモではこの構造を「安心特典ストリップ」と呼んで",
        en: "Refer to this structure as a Trust Incentive Strip in the design notes",
      },
    ],
  },
  {
    id: "nl2-user-profile",
    kind: "naming",
    category: "プロフィール",
    sourceId: "brok:blocks/user-profile",
    prompt:
      "グラデーションカバー、重なるアバター、名前・役割・bio、行動ボタン、統計、詳細と活動を持つ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "カバー付きアカウントプロフィール",
        en: "Cover Account Profile",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "長文プローズ",
        en: "Long-Form Prose",
        diffNote:
          "段落と見出しを読ませる本文構造で、編集ツールや複雑なナビゲーションは持ちません。",
      },
    ],
    explanation:
      "SNS的な人物像とアカウント情報の両方を1ページで提示する、プロフィール画面の定型的な構造です。",
    phrases: [
      {
        ja: "この公開プロフィールをカバー付きアカウントプロフィールにして",
        en: "Turn this public profile into a Cover Account Profile",
      },
      {
        ja: "実装メモには「カバー付きアカウントプロフィール」という名前を残して",
        en: "Keep the name Cover Account Profile in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-waitlist",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/waitlist",
    prompt:
      "Coming soonバッジ、見出し、説明、メール入力、重なった参加者アバターを中央に置く事前登録画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ウェイトリスト登録セクション",
        en: "Waitlist Capture Section",
      },
      {
        id: "b",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "c",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "公開前の需要を集めるため、製品説明より登録行動を主役にした単一目的セクションです。",
    phrases: [
      {
        ja: "ウェイトリスト登録セクションで事前登録の募集を組み立てて",
        en: "Build the waitlist signup collection with a Waitlist Capture Section",
      },
      {
        ja: "レビューではこの構造を「ウェイトリスト登録セクション」として扱って",
        en: "Treat this structure as a Waitlist Capture Section in the review",
      },
    ],
  },
  {
    id: "nl2-work-experience",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/work-experience",
    prompt:
      "会社ロゴ、役職、会社名、期間、短い成果説明を縦に並べる履歴書の職歴セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "会社マークつき職歴リスト",
        en: "Company-Marked Work History",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "アコーディオン",
        en: "Accordion",
        diffNote:
          "質問や詳細を開閉する構造で、検索や複合ページ全体の編成ではありません。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "時系列の経歴をスキャンしやすくし、各社での役割を短く伝える採用向け構造です。",
    phrases: [
      {
        ja: "職務経歴の閲覧には会社マークつき職歴リストを使って",
        en: "Use Company-Marked Work History for the employment history review",
      },
      {
        ja: "設計メモではこの構造を「会社マークつき職歴リスト」と呼んで",
        en: "Refer to this structure as Company-Marked Work History in the design notes",
      },
    ],
  },
  {
    id: "nl2-product-reviews-list",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/product-reviews-list",
    prompt:
      "平均点、投稿者、認証購入バッジ、写真、役に立った投票を含む詳細なレビュー一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "写真つき商品レビューリスト",
        en: "Photo Product Review List",
      },
      {
        id: "b",
        ja: "アコーディオン",
        en: "Accordion",
        diffNote:
          "質問や詳細を開閉する構造で、検索や複合ページ全体の編成ではありません。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "購入判断では単なる星評価より、実際の使用感と信頼できる投稿者情報を読み比べる必要があります。",
    phrases: [
      {
        ja: "この商品レビューの確認を写真つき商品レビューリストにして",
        en: "Turn this product review reading into a Photo Product Review List",
      },
      {
        ja: "実装メモには「写真つき商品レビューリスト」という名前を残して",
        en: "Keep the name Photo Product Review List in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-features-bento-tiles",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/features-bento-tiles",
    prompt:
      "大きなワークフロー枠、縦長のデプロイ枠、標準機能枠を大小のタイルで組んだ機能紹介は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "機能ベントーグリッド",
        en: "Feature Bento Tiles",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
    ],
    explanation:
      "重要度に応じて面積を変え、複数機能を単調な等分割よりリズムよく見せるSaaSの定番です。",
    phrases: [
      {
        ja: "機能ベントーグリッドで製品機能の俯瞰を組み立てて",
        en: "Build the product feature overview with Feature Bento Tiles",
      },
      {
        ja: "レビューではこの構造を「機能ベントーグリッド」として扱って",
        en: "Treat this structure as Feature Bento Tiles in the review",
      },
    ],
  },
  {
    id: "nl2-hero-mockup",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/hero-mockup",
    prompt:
      "中央の見出しとCTAの下に、ダッシュボード画面をブラウザ枠で包んだ製品ヒーローは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ブラウザモックアップヒーロー",
        en: "Browser Mockup Hero",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "d",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
    ],
    explanation:
      "言葉だけでなく実際の画面を第一印象として見せるため、プロダクト系LPでよく使われます。",
    phrases: [
      {
        ja: "プロダクト画面の紹介にはブラウザモックアップヒーローを使って",
        en: "Use a Browser Mockup Hero for the product screen introduction",
      },
      {
        ja: "設計メモではこの構造を「ブラウザモックアップヒーロー」と呼んで",
        en: "Refer to this structure as a Browser Mockup Hero in the design notes",
      },
    ],
  },
  {
    id: "nl2-app-shell-workspace",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/app-shell-workspace",
    prompt:
      "サイドバーに強い検索と⌘K、ナビ、テーマ切替、更新情報を持つアプリ全体の骨格は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "コマンド検索付きワークスペースシェル",
        en: "Command-Search Workspace Shell",
      },
      {
        id: "b",
        ja: "マスターディテール",
        en: "Master-Detail View",
        diffNote:
          "一覧と詳細を左右に分ける構造で、全体ナビゲーションや単一カード画面ではありません。",
      },
      {
        id: "c",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "画面遷移の器として、主要ナビと高速検索を常設し、作業中の状態確認まで一つの殻にまとめます。",
    phrases: [
      {
        ja: "この業務アプリの骨格をコマンド検索付きワークスペースシェルにして",
        en: "Turn this business application shell into a Command-Search Workspace Shell",
      },
      {
        ja: "実装メモには「コマンド検索付きワークスペースシェル」という名前を残して",
        en: "Keep the name Command-Search Workspace Shell in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-auth-reset-password",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/auth-reset-password",
    prompt:
      "新しいパスワード、強度メーター、確認欄、無効リンク時の再発行、戻りリンクを持つカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "強度メーター付きパスワード再設定",
        en: "Password Reset with Strength Meter",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "再設定の失敗を減らすため、ルールを満たすかを入力中に示し、期限切れ時の回復も用意しています。",
    phrases: [
      {
        ja: "強度メーター付きパスワード再設定でパスワード再設定を組み立てて",
        en: "Build the password reset with a Password Reset with Strength Meter",
      },
      {
        ja: "レビューではこの構造を「強度メーター付きパスワード再設定」として扱って",
        en: "Treat this structure as a Password Reset with Strength Meter in the review",
      },
    ],
  },
  {
    id: "nl2-blog-post-header",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/blog-post-header",
    prompt:
      "戻りリンク、カテゴリ、読みやすいタイトル、読了時間、日付、複数著者の署名を持つ記事冒頭は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "複数著者つき記事ヘッダー",
        en: "Multi-Author Article Header",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "本文以前に記事の種類と信頼できる執筆者を示す、編集メディア向けのヘッダー構造です。",
    phrases: [
      {
        ja: "記事冒頭の提示には複数著者つき記事ヘッダーを使って",
        en: "Use a Multi-Author Article Header for the article header presentation",
      },
      {
        ja: "設計メモではこの構造を「複数著者つき記事ヘッダー」と呼んで",
        en: "Refer to this structure as a Multi-Author Article Header in the design notes",
      },
    ],
  },
  {
    id: "nl2-faq-search",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/faq-search",
    prompt:
      "大きな検索欄と記事数の下に、分類された質問を開閉形式で並べるFAQセクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "検索付きFAQアコーディオン",
        en: "Searchable FAQ Accordion",
      },
      {
        id: "b",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "c",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "件数が多いFAQではスクロールだけに頼らず、検索と開閉の両方で目的の回答へ到達させます。",
    phrases: [
      {
        ja: "このFAQの検索を検索付きFAQアコーディオンにして",
        en: "Turn this FAQ searching into a Searchable FAQ Accordion",
      },
      {
        ja: "実装メモには「検索付きFAQアコーディオン」という名前を残して",
        en: "Keep the name Searchable FAQ Accordion in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-pricing-tabbed",
    kind: "naming",
    category: "比較・料金",
    sourceId: "brok:blocks/pricing-tabbed",
    prompt:
      "個人や法人などの対象をピルタブで切り替え、装飾付き料金カード群を入れ替える価格セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "対象切替料金タブ",
        en: "Audience-Tabbed Pricing",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "異なる利用者層のプランを1ページに収めつつ、無関係なプランで比較を難しくしない構成です。",
    phrases: [
      {
        ja: "対象切替料金タブで料金プランの比較を組み立てて",
        en: "Build the pricing plan comparison with an Audience-Tabbed Pricing",
      },
      {
        ja: "レビューではこの構造を「対象切替料金タブ」として扱って",
        en: "Treat this structure as an Audience-Tabbed Pricing in the review",
      },
    ],
  },
  {
    id: "nl2-settings-api-keys",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/settings-api-keys",
    prompt:
      "マスク済みトークン、権限範囲、作成・最終利用日、発行ダイアログ、一度だけの表示、失効確認を持つ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "APIキー管理設定",
        en: "API Key Settings",
      },
      {
        id: "b",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
      {
        id: "c",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "d",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
    ],
    explanation:
      "秘密情報を安全に扱いながら運用できるよう、作成・確認・失効の状態遷移を設定画面に含めます。",
    phrases: [
      {
        ja: "APIキーの運用にはAPIキー管理設定を使って",
        en: "Use an API Key Settings for the API key management",
      },
      {
        ja: "設計メモではこの構造を「APIキー管理設定」と呼んで",
        en: "Refer to this structure as an API Key Settings in the design notes",
      },
    ],
  },
  {
    id: "nl2-contact-split",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/contact-split",
    prompt:
      "左に案内と連絡先リスト、右にカード化した送信フォームを置く2カラムの問い合わせ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "連絡先分割コンタクト",
        en: "Split Contact Section",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "フォームへ進む人と別の連絡手段を探す人の両方を同じページで受け止められます。",
    phrases: [
      {
        ja: "この問い合わせ送信を連絡先分割コンタクトにして",
        en: "Turn this contact inquiry submission into a Split Contact Section",
      },
      {
        ja: "実装メモには「連絡先分割コンタクト」という名前を残して",
        en: "Keep the name Split Contact Section in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-dashboard-support",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/dashboard-support",
    prompt:
      "CSATと件数KPI、問い合わせ対解決グラフ、当番チーム、最近チケット表を並べた画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サポート運用ダッシュボード",
        en: "Support Operations Dashboard",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "顧客対応の品質と滞留を同時に監視できるよう、指標・人・案件を1画面に配置します。",
    phrases: [
      {
        ja: "サポート運用ダッシュボードでサポート体制の監視を組み立てて",
        en: "Build the support operation monitoring with a Support Operations Dashboard",
      },
      {
        ja: "レビューではこの構造を「サポート運用ダッシュボード」として扱って",
        en: "Treat this structure as a Support Operations Dashboard in the review",
      },
    ],
  },
  {
    id: "nl2-store-hero-editorial",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/store-hero-editorial",
    prompt:
      "大きな商品写真の上にスクリムを掛け、下部左に見出しとCTA、上部にタグ、静かなスクロール案内を置く構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "全幅エディトリアルストアヒーロー",
        en: "Full-Bleed Editorial Store Hero",
      },
      {
        id: "b",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
    ],
    explanation:
      "商品世界観を全面で見せながら、購入導線を写真の上へ重ねる高級ECの冒頭表現です。",
    phrases: [
      {
        ja: "新作コレクションの紹介には全幅エディトリアルストアヒーローを使って",
        en: "Use a Full-Bleed Editorial Store Hero for the new collection introduction",
      },
      {
        ja: "設計メモではこの構造を「全幅エディトリアルストアヒーロー」と呼んで",
        en: "Refer to this structure as a Full-Bleed Editorial Store Hero in the design notes",
      },
    ],
  },
  {
    id: "nl2-auth-two-factor",
    kind: "naming",
    category: "認証・アカウント",
    sourceId: "brok:blocks/auth-two-factor",
    prompt:
      "盾アイコン、6桁コード入力、全幅確認ボタン、再送と別手段リンクを中央カードへ集めた認証画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "二要素認証カード",
        en: "Two-Factor Authentication Card",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "d",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
    ],
    explanation:
      "ログイン後の追加確認に必要な要素だけへ絞り、コード入力と回復導線を同じカードに置きます。",
    phrases: [
      {
        ja: "このログイン後の本人確認を二要素認証カードにして",
        en: "Turn this post-login identity verification into a Two-Factor Authentication Card",
      },
      {
        ja: "実装メモには「二要素認証カード」という名前を残して",
        en: "Keep the name Two-Factor Authentication Card in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-blog-post-related",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/blog-post-related",
    prompt:
      "浮動ヘッダー、本文、関連記事グリッド、最小フッターを持つ長文ブログ記事ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "関連記事つきブログ記事",
        en: "Blog Article with Related Posts",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "記事カードグリッド",
        en: "Article Card Grid",
        diffNote:
          "複数記事をカードで並べる一覧構造で、本文と関連記事を一画面に接続しません。",
      },
      {
        id: "d",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
    ],
    explanation:
      "本文を読み終えた後の回遊先まで用意し、メディアサイトで記事単体を完結した体験にします。",
    phrases: [
      {
        ja: "関連記事つきブログ記事でブログ記事の閲覧を組み立てて",
        en: "Build the blog article reading with Blog Article with Related Posts",
      },
      {
        ja: "レビューではこの構造を「関連記事つきブログ記事」として扱って",
        en: "Treat this structure as Blog Article with Related Posts in the review",
      },
    ],
  },
  {
    id: "nl2-dashboard-widget-system",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/dashboard-widget-system",
    prompt:
      "円形使用率ゲージと、データベース情報のラベル付き表を組み合わせた監視ウィジェットは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "システム状態ゲージウィジェット",
        en: "System Status Gauge Widget",
      },
      {
        id: "b",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "容量や稼働率の直感値と詳細メタ情報を小面積で併記する運用監視向け構成です。",
    phrases: [
      {
        ja: "システム容量の監視にはシステム状態ゲージウィジェットを使って",
        en: "Use a System Status Gauge Widget for the system capacity monitoring",
      },
      {
        ja: "設計メモではこの構造を「システム状態ゲージウィジェット」と呼んで",
        en: "Refer to this structure as a System Status Gauge Widget in the design notes",
      },
    ],
  },
  {
    id: "nl2-testimonials-masonry",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/testimonials-masonry",
    prompt:
      "高さの違う顧客コメントカードを段組みへ敷き詰め、引用・顔・名前・役職を見せる構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "マソンリー声カード壁",
        en: "Masonry Testimonial Wall",
      },
      {
        id: "b",
        ja: " testimonial carousel",
        en: "Testimonial Carousel",
        diffNote:
          "証言を横方向に切り替える構造で、高さの違うカードを同時に並べる壁面ではありません。",
      },
      {
        id: "c",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "短い声と長い声を無駄なく並べ、多数の社会的証明を圧倒感のある壁として見せられます。",
    phrases: [
      {
        ja: "この顧客の声の提示をマソンリー声カード壁にして",
        en: "Turn this customer testimonial display into a Masonry Testimonial Wall",
      },
      {
        ja: "実装メモには「マソンリー声カード壁」という名前を残して",
        en: "Keep the name Masonry Testimonial Wall in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-ai-tools-code",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/ai-tools-code",
    prompt:
      "言語選択、ウィンドウ枠つきコード表示、コピーと実行操作を備えたAIコードツールは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "AIコード生成パネル",
        en: "AI Code Generator Panel",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "生成結果を単なる文章でなく実行可能なコード片として扱うため、言語と操作をコード枠へ一体化します。",
    phrases: [
      {
        ja: "AIコード生成パネルでコード生成結果の利用を組み立てて",
        en: "Build the generated code use with an AI Code Generator Panel",
      },
      {
        ja: "レビューではこの構造を「AIコード生成パネル」として扱って",
        en: "Treat this structure as an AI Code Generator Panel in the review",
      },
    ],
  },
  {
    id: "nl2-header-drawer",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/header-drawer",
    prompt:
      "細い上部バーのハンバーガーから、全ナビとCTAを持つスライドイン式の側面メニューを開くヘッダーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サイドドロワーヘッダー",
        en: "Header with Side Drawer",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "狭い画面でもブランドと主操作を残しつつ、全項目は開閉式の領域へ退避するナビゲーション構造です。",
    phrases: [
      {
        ja: "モバイルサイトの遷移にはサイドドロワーヘッダーを使って",
        en: "Use a Header with Side Drawer for the mobile site navigation",
      },
      {
        ja: "設計メモではこの構造を「サイドドロワーヘッダー」と呼んで",
        en: "Refer to this structure as a Header with Side Drawer in the design notes",
      },
    ],
  },
  {
    id: "nl2-weather-widget-daily",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/weather-widget-daily",
    prompt:
      "曜日、天気アイコン、最低気温と最高気温を行で並べた4日分の天気カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "週間天気予報ウィジェット",
        en: "Daily Weather Forecast Widget",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "d",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
    ],
    explanation:
      "現在値だけでなく今後の気温差をコンパクトに比較できる、予報確認向けリスト構造です。",
    phrases: [
      {
        ja: "この週間天気の確認を週間天気予報ウィジェットにして",
        en: "Turn this weekly weather checking into a Daily Weather Forecast Widget",
      },
      {
        ja: "実装メモには「週間天気予報ウィジェット」という名前を残して",
        en: "Keep the name Daily Weather Forecast Widget in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-about-page-story",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/about-page-story",
    prompt:
      "ナビ、会社の物語、チーム、顧客の声、CTA、フッターを1ページに組み合わせた会社紹介画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "会社紹介フルページ",
        en: "Company About Page",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "会社の理念から顔の見えるチーム、第三者評価、行動導線までを一つの編集物として読ませます。",
    phrases: [
      {
        ja: "会社紹介フルページで会社概要の紹介を組み立てて",
        en: "Build the company overview presentation with a Company About Page",
      },
      {
        ja: "レビューではこの構造を「会社紹介フルページ」として扱って",
        en: "Treat this structure as a Company About Page in the review",
      },
    ],
  },
  {
    id: "nl2-team-split-lead",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/team-split-lead",
    prompt:
      "左に代表メンバーの大きな紹介カード、右に残りメンバーのコンパクトカードを並べるチーム紹介は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "代表強調チームグリッド",
        en: "Lead-Featured Team Grid",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
    ],
    explanation:
      "全員を同じ大きさにせず、代表者へ文脈を与えながらメンバー一覧性も保つ会社紹介構成です。",
    phrases: [
      {
        ja: "チームメンバーの紹介には代表強調チームグリッドを使って",
        en: "Use a Lead-Featured Team Grid for the team member introduction",
      },
      {
        ja: "設計メモではこの構造を「代表強調チームグリッド」と呼んで",
        en: "Refer to this structure as a Lead-Featured Team Grid in the design notes",
      },
    ],
  },
  {
    id: "nl2-testimonials-tweets",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/testimonials-tweets",
    prompt:
      "SNS投稿に似たカードを段組みで並べ、認証購入バッジ付きの顧客発言を見せる構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "SNS投稿風テスティモニアル壁",
        en: "Tweet-Style Testimonial Wall",
      },
      {
        id: "b",
        ja: "引用カルーセル",
        en: "Quote Carousel",
        diffNote:
          "引用を一枚ずつ横に切り替える構造で、投稿カードを段組みで同時に見せる壁面ではありません。",
      },
      {
        id: "c",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "公式の推薦文よりSNSらしい軽い文体を借りて、生の評価が集まっている印象を作ります。",
    phrases: [
      {
        ja: "この顧客投稿の紹介をSNS投稿風テスティモニアル壁にして",
        en: "Turn this customer post showcase into a Tweet-Style Testimonial Wall",
      },
      {
        ja: "実装メモには「SNS投稿風テスティモニアル壁」という名前を残して",
        en: "Keep the name Tweet-Style Testimonial Wall in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-footer-newsletter",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/footer-newsletter",
    prompt:
      "上部にメルマガ登録、続いて複数列リンク、ブランド欄、著作権とSNSアイコンの底帯を持つフッターは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "購読フォーム主導フッター",
        en: "Newsletter-Led Footer",
      },
      {
        id: "b",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "ページ終端を単なるリンク置き場にせず、継続接触のための登録導線を最上部へ置きます。",
    phrases: [
      {
        ja: "購読フォーム主導フッターでサイト末端での購読獲得を組み立てて",
        en: "Build the footer newsletter capture with a Newsletter-Led Footer",
      },
      {
        ja: "レビューではこの構造を「購読フォーム主導フッター」として扱って",
        en: "Treat this structure as a Newsletter-Led Footer in the review",
      },
    ],
  },
  {
    id: "nl2-integrations-page-mega-menu",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/integrations-page-mega-menu",
    prompt:
      "大きなメニュー、分割説明、連携の軌道図、FAQ、大型フッターを持つ連携紹介ページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "連携ハブ型メガメニューページ",
        en: "Integrations Hub Mega-Menu Page",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "多数の連携先を単なる一覧でなく、製品間の関係性と利用イメージとして説明する構成です。",
    phrases: [
      {
        ja: "連携サービスの探索には連携ハブ型メガメニューページを使って",
        en: "Use an Integrations Hub Mega-Menu Page for the integration service exploration",
      },
      {
        ja: "設計メモではこの構造を「連携ハブ型メガメニューページ」と呼んで",
        en: "Refer to this structure as an Integrations Hub Mega-Menu Page in the design notes",
      },
    ],
  },
  {
    id: "nl2-ai-tools-inbox",
    kind: "naming",
    category: "チャット・AI",
    sourceId: "brok:blocks/ai-tools-inbox",
    prompt:
      "アプリ横に全高の会話レールを置き、空状態、提案チップ、固定入力欄、連携フッターを持つ画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "アシスタント受信箱レール",
        en: "AI Assistant Inbox Rail",
      },
      {
        id: "b",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "c",
        ja: "長文プローズ",
        en: "Long-Form Prose",
        diffNote:
          "段落と見出しを読ませる本文構造で、編集ツールや複雑なナビゲーションは持ちません。",
      },
      {
        id: "d",
        ja: "メール受信トレイ",
        en: "Email Inbox",
        diffNote:
          "通常メールの件名一覧と本文を開く構造で、AI補助アクション付きの会話レールではありません。",
      },
    ],
    explanation:
      "チャットを別ページへ追いやらず、作業画面の横で継続的に使える常駐型AI導線にします。",
    phrases: [
      {
        ja: "このアプリ内AI相談をアシスタント受信箱レールにして",
        en: "Turn this in-app AI assistance into an AI Assistant Inbox Rail",
      },
      {
        ja: "実装メモには「アシスタント受信箱レール」という名前を残して",
        en: "Keep the name AI Assistant Inbox Rail in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-header-search",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/header-search",
    prompt:
      "ブランドとログイン導線の間に、大きな検索欄とショートカット表示を置くサイトヘッダーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "検索中心マーケティングヘッダー",
        en: "Search-Centered Marketing Header",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "サイドバーアプリシェル",
        en: "Sidebar App Shell",
        diffNote:
          "左のナビゲーションと中央作業領域を持つ骨格で、単発の販促や本文表示ではありません。",
      },
      {
        id: "d",
        ja: "マスターディテール",
        en: "Master-Detail View",
        diffNote:
          "一覧と詳細を左右に分ける構造で、全体ナビゲーションや単一カード画面ではありません。",
      },
    ],
    explanation:
      "コンテンツ探索が主目的のサイトでは、ナビゲーションより検索を最上位の操作として見せます。",
    phrases: [
      {
        ja: "検索中心マーケティングヘッダーでサイト内コンテンツの検索を組み立てて",
        en: "Build the site content search with a Search-Centered Marketing Header",
      },
      {
        ja: "レビューではこの構造を「検索中心マーケティングヘッダー」として扱って",
        en: "Treat this structure as a Search-Centered Marketing Header in the review",
      },
    ],
  },
  {
    id: "nl2-weather-widget-metrics",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/weather-widget-metrics",
    prompt:
      "現在気温を大きく示し、体感温度と湿度、時刻ヘッダーを組み合わせた正方形の天気ウィジェットは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "現在気象メトリクスカード",
        en: "Current Weather Metrics Card",
      },
      {
        id: "b",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "予報ではなく今の快適さを判断するため、現在値と補助指標を一つのカードに凝縮します。",
    phrases: [
      {
        ja: "現在の気象確認には現在気象メトリクスカードを使って",
        en: "Use a Current Weather Metrics Card for the current weather checking",
      },
      {
        ja: "設計メモではこの構造を「現在気象メトリクスカード」と呼んで",
        en: "Refer to this structure as a Current Weather Metrics Card in the design notes",
      },
    ],
  },
  {
    id: "nl2-about-timeline",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/about-timeline",
    prompt:
      "会社の節目を年ラベル付きで縦の連続レールに沿って並べる紹介セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "会社年表タイムライン",
        en: "Company Milestone Timeline",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "歴史を単なる文章でなく時系列の出来事として示し、成長の流れを追いやすくします。",
    phrases: [
      {
        ja: "この会社沿革の紹介を会社年表タイムラインにして",
        en: "Turn this company history presentation into a Company Milestone Timeline",
      },
      {
        ja: "実装メモには「会社年表タイムライン」という名前を残して",
        en: "Keep the name Company Milestone Timeline in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-changelog-cards",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/changelog-cards",
    prompt:
      "バージョンバッジ、カテゴリ、概要、変更件数を持つリリースカードをレスポンシブに並べる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "リリースカードグリッド",
        en: "Release Card Grid",
      },
      {
        id: "b",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "時系列レールより各リリースを独立した成果物として比較したい場合に向く履歴表示です。",
    phrases: [
      {
        ja: "リリースカードグリッドでリリース内容の確認を組み立てて",
        en: "Build the release content review with a Release Card Grid",
      },
      {
        ja: "レビューではこの構造を「リリースカードグリッド」として扱って",
        en: "Treat this structure as a Release Card Grid in the review",
      },
    ],
  },
  {
    id: "nl2-closing-cta-split",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/closing-cta-split",
    prompt:
      "左に見出しと信頼行、右にメール登録フォームと主ボタンを置く角丸カードの末尾CTAは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フォーム付き分割クロージングCTA",
        en: "Split Closing CTA with Form",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "単なるボタンよりその場で入力まで完結させたい場合に、訴求と送信手段を横へ分割します。",
    phrases: [
      {
        ja: "末尾でのメール登録にはフォーム付き分割クロージングCTAを使って",
        en: "Use a Split Closing CTA with Form for the page-end email signup",
      },
      {
        ja: "設計メモではこの構造を「フォーム付き分割クロージングCTA」と呼んで",
        en: "Refer to this structure as a Split Closing CTA with Form in the design notes",
      },
    ],
  },
  {
    id: "nl2-comparison-toggle",
    kind: "naming",
    category: "比較・料金",
    sourceId: "brok:blocks/comparison-toggle",
    prompt:
      "比較したい競合をタブで選ぶと、自社優位の2列比較表の相手列だけが入れ替わる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "競合切替比較表",
        en: "Competitor-Toggle Comparison",
      },
      {
        id: "b",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
      {
        id: "c",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "複数競合を別表にせず、比較軸を固定したまま対象だけを切り替えられるため理解が速いです。",
    phrases: [
      {
        ja: "この競合との違いの確認を競合切替比較表にして",
        en: "Turn this competitive difference checking into a Competitor-Toggle Comparison",
      },
      {
        ja: "実装メモには「競合切替比較表」という名前を残して",
        en: "Keep the name Competitor-Toggle Comparison in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-error-page-404-masked",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/error-page-404-masked",
    prompt:
      "画面いっぱいに装飾された404数字を置き、最小フッターを下端に固定したエラーページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "マスク数字404全画面ページ",
        en: "Masked Numeral 404 Page",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "状態を特大の数字で印象づけながら、余計な遷移を増やさないブランド性の高い404表現です。",
    phrases: [
      {
        ja: "マスク数字404全画面ページで不明ページの案内を組み立てて",
        en: "Build the unknown page notice with a Masked Numeral 404 Page",
      },
      {
        ja: "レビューではこの構造を「マスク数字404全画面ページ」として扱って",
        en: "Treat this structure as a Masked Numeral 404 Page in the review",
      },
    ],
  },
  {
    id: "nl2-gallery-split",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/gallery-split",
    prompt:
      "左に大きな画像と前後操作、右に2列サムネイルを置き、クリックで表示画像を切り替える構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サムネイル連動分割ギャラリー",
        en: "Split Gallery with Thumbnails",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "エディトリアルルックブック",
        en: "Editorial Lookbook",
        diffNote:
          "大きな写真と文章を雑誌風に見せる構造で、分割ビューとサムネイル操作を備えません。",
      },
      {
        id: "d",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
    ],
    explanation:
      "一覧と拡大表示を同じ画面で連動させ、商品や作品の詳細を連続して見比べられます。",
    phrases: [
      {
        ja: "作品画像の拡大確認にはサムネイル連動分割ギャラリーを使って",
        en: "Use a Split Gallery with Thumbnails for the artwork close inspection",
      },
      {
        ja: "設計メモではこの構造を「サムネイル連動分割ギャラリー」と呼んで",
        en: "Refer to this structure as a Split Gallery with Thumbnails in the design notes",
      },
    ],
  },
  {
    id: "nl2-resource-table",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/resource-table",
    prompt:
      "検索、絞り込み、並べ替え、行選択、一括操作、行操作、ページネーション、各種状態を持つ一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サーバー駆動レソース一覧表",
        en: "Server-Driven Resource Table",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "管理対象データの探索から一括処理までを担う、バックオフィスの中核となる表構造です。",
    phrases: [
      {
        ja: "この管理データの一覧操作をサーバー駆動レソース一覧表にして",
        en: "Turn this admin record list operation into a Server-Driven Resource Table",
      },
      {
        ja: "実装メモには「サーバー駆動レソース一覧表」という名前を残して",
        en: "Keep the name Server-Driven Resource Table in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-sports-widget-breakdown",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/sports-widget-breakdown",
    prompt:
      "両チームの合計点と、ピリオドごとの得点内訳表を示すバスケットボール用カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ピリオド別得点ウィジェット",
        en: "Period Scoring Breakdown Widget",
      },
      {
        id: "b",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "最終結果だけでなく試合の流れを把握できるよう、時系列の得点分解を表で示します。",
    phrases: [
      {
        ja: "ピリオド別得点ウィジェットで試合経過の確認を組み立てて",
        en: "Build the game progression review with a Period Scoring Breakdown Widget",
      },
      {
        ja: "レビューではこの構造を「ピリオド別得点ウィジェット」として扱って",
        en: "Treat this structure as a Period Scoring Breakdown Widget in the review",
      },
    ],
  },
  {
    id: "nl2-admin-record",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/admin-record",
    prompt:
      "注意バナー、stickyヘッダー、権限別操作、前後移動、タブ本文、関連カード、活動履歴を持つ詳細画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "連続処理向けレコード詳細",
        en: "Sequential Admin Record Detail",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "1件を閉じずに次々処理できるよう、詳細確認とキュー内移動を同じ画面構造に統合します。",
    phrases: [
      {
        ja: "申請レコードの審査には連続処理向けレコード詳細を使って",
        en: "Use a Sequential Admin Record Detail for the application record review",
      },
      {
        ja: "設計メモではこの構造を「連続処理向けレコード詳細」と呼んで",
        en: "Refer to this structure as a Sequential Admin Record Detail in the design notes",
      },
    ],
  },
  {
    id: "nl2-logo-cloud-cards",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/logo-cloud-cards",
    prompt:
      "顧客ロゴをそれぞれ枠付きカードに入れ、ホバーで彩度が戻る信頼ロゴ一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "カード型ロゴクラウド",
        en: "Carded Logo Cloud",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "無秩序なロゴ帯よりブランド間の視認性を揃え、多数の導入先を整然と見せられます。",
    phrases: [
      {
        ja: "この導入企業の一覧をカード型ロゴクラウドにして",
        en: "Turn this customer company listing into a Carded Logo Cloud",
      },
      {
        ja: "実装メモには「カード型ロゴクラウド」という名前を残して",
        en: "Keep the name Carded Logo Cloud in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-metrics-traffic",
    kind: "naming",
    category: "データ可視化",
    sourceId: "brok:blocks/metrics-traffic",
    prompt:
      "APIやリクエスト量の大きな数値、増減バッジ、期間選択、面グラフを備えた分析カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "範囲切替トラフィックチャート",
        en: "Range-Selectable Traffic Chart",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "KPIカード群",
        en: "KPI Card Group",
        diffNote:
          "単一数値を複数カードで示す構造で、期間切替つきの推移グラフではありません。",
      },
      {
        id: "d",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
    ],
    explanation:
      "現在の規模と期間ごとの変化を同じカードで確認し、用途に応じて時間幅を変えられます。",
    phrases: [
      {
        ja: "範囲切替トラフィックチャートでAPI利用量の監視を組み立てて",
        en: "Build the API usage monitoring with a Range-Selectable Traffic Chart",
      },
      {
        ja: "レビューではこの構造を「範囲切替トラフィックチャート」として扱って",
        en: "Treat this structure as a Range-Selectable Traffic Chart in the review",
      },
    ],
  },
  {
    id: "nl2-music-player-spotify-vertical",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/music-player-spotify-vertical",
    prompt:
      "上部のアルバム画像を下の暗い操作面へ溶かし、曲情報、シーク、再生操作を縦に積むカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "縦型ダーク音楽カード",
        en: "Vertical Dark Music Card",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "プロダクトギャラリー",
        en: "Product Gallery",
        diffNote:
          "商品画像の切替と購入情報を並べる商品詳細構造で、一覧や決済履歴ではありません。",
      },
      {
        id: "d",
        ja: "ライトボックス",
        en: "Lightbox",
        diffNote:
          "画像などを前面に拡大表示する構造で、商品選択や連続した探索一覧ではありません。",
      },
    ],
    explanation:
      "モバイル音楽アプリらしい没入感を小さなカードへ移し、画像と操作面を連続した表面に見せます。",
    phrases: [
      {
        ja: "楽曲再生の操作には縦型ダーク音楽カードを使って",
        en: "Use a Vertical Dark Music Card for the song playback control",
      },
      {
        ja: "設計メモではこの構造を「縦型ダーク音楽カード」と呼んで",
        en: "Refer to this structure as a Vertical Dark Music Card in the design notes",
      },
    ],
  },
  {
    id: "nl2-banner-announcement",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/banner-announcement",
    prompt:
      "小さなバッジ、一文の告知、インラインリンク、右端の閉じる操作を持つ細い最上部バーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "細帯お知らせバー",
        en: "Slim Announcement Bar",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "センタードヒーロー通知",
        en: "Centered Hero Notice",
        diffNote:
          "ページ中央の大きな領域で知らせる構造で、ページ上部の細い帯ではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "全画面を妨げずに重要な告知を全ページへ出せる、軽量な継続通知構造です。",
    phrases: [
      {
        ja: "このサイト全体の告知を細帯お知らせバーにして",
        en: "Turn this site-wide announcement into a Slim Announcement Bar",
      },
      {
        ja: "実装メモには「細帯お知らせバー」という名前を残して",
        en: "Keep the name Slim Announcement Bar in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-checkout-subscription",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/checkout-subscription",
    prompt:
      "月額年額切替、価格再計算、支払い入力、stickyな注文サマリーを持つ2カラム決済画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サブスク決済チェックアウト",
        en: "Subscription Checkout Layout",
      },
      {
        id: "b",
        ja: "プロダクトギャラリー",
        en: "Product Gallery",
        diffNote:
          "商品画像の切替と購入情報を並べる商品詳細構造で、一覧や決済履歴ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "継続課金では金額条件を確認しながら支払い情報を入力できるよう、条件とサマリーを常に近くに置きます。",
    phrases: [
      {
        ja: "サブスク決済チェックアウトでサブスク契約の支払いを組み立てて",
        en: "Build the subscription payment with a Subscription Checkout Layout",
      },
      {
        ja: "レビューではこの構造を「サブスク決済チェックアウト」として扱って",
        en: "Treat this structure as a Subscription Checkout Layout in the review",
      },
    ],
  },
  {
    id: "nl2-maps-heatmap",
    kind: "naming",
    category: "データ可視化",
    sourceId: "brok:blocks/maps-heatmap",
    prompt: "地域の密度や強度を色の濃淡で地図上に重ねて示す地理分析画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "地理ヒートマップ",
        en: "Geographic Density Heatmap",
      },
      {
        id: "b",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "位置ごとの分布を数表より直感的に把握できるため、地震や需要など空間データに適しています。",
    phrases: [
      {
        ja: "地域分布の分析には地理ヒートマップを使って",
        en: "Use a Geographic Density Heatmap for the geographic distribution analysis",
      },
      {
        ja: "設計メモではこの構造を「地理ヒートマップ」と呼んで",
        en: "Refer to this structure as a Geographic Density Heatmap in the design notes",
      },
    ],
  },
  {
    id: "nl2-order-history",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/order-history",
    prompt:
      "注文ごとの状態、商品サムネイル、合計、再注文や詳細操作を一覧にしたアカウントカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "注文履歴カード",
        en: "Order History Card",
      },
      {
        id: "b",
        ja: "アコーディオン",
        en: "Accordion",
        diffNote:
          "質問や詳細を開閉する構造で、検索や複合ページ全体の編成ではありません。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "過去の購入を追跡や再購入へつなげるため、注文単位で状態と行動を並べます。",
    phrases: [
      {
        ja: "この過去注文の確認を注文履歴カードにして",
        en: "Turn this past order review into an Order History Card",
      },
      {
        ja: "実装メモには「注文履歴カード」という名前を残して",
        en: "Keep the name Order History Card in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-productivity-widget-focus",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/productivity-widget-focus",
    prompt:
      "集中時間の統計行と、時間配分を示す4つの円形プログレスを並べた生産性カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "円環フォーカス配分ウィジェット",
        en: "Circular Focus Allocation Widget",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "d",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
    ],
    explanation:
      "合計時間だけでなく活動別のバランスを一目で見るため、複数の小さなゲージを使います。",
    phrases: [
      {
        ja: "円環フォーカス配分ウィジェットで集中時間の内訳確認を組み立てて",
        en: "Build the focus time breakdown review with a Circular Focus Allocation Widget",
      },
      {
        ja: "レビューではこの構造を「円環フォーカス配分ウィジェット」として扱って",
        en: "Treat this structure as a Circular Focus Allocation Widget in the review",
      },
    ],
  },
  {
    id: "nl2-shop-listing",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/shop-listing",
    prompt:
      "カートドロワー付きヘッダー、並び替えと表示切替、左フィルター、商品グリッド、レコメンドを持つ商品一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フィルター付きストア商品一覧",
        en: "Filtered Storefront Listing",
      },
      {
        id: "b",
        ja: "サイドバーアプリシェル",
        en: "Sidebar App Shell",
        diffNote:
          "左のナビゲーションと中央作業領域を持つ骨格で、単発の販促や本文表示ではありません。",
      },
      {
        id: "c",
        ja: "マスターディテール",
        en: "Master-Detail View",
        diffNote:
          "一覧と詳細を左右に分ける構造で、全体ナビゲーションや単一カード画面ではありません。",
      },
      {
        id: "d",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
    ],
    explanation:
      "商品数の多い店舗で、絞り込みながら購入へ進むためのEC一覧ページの基本構成です。",
    phrases: [
      {
        ja: "オンラインストアの商品探索にはフィルター付きストア商品一覧を使って",
        en: "Use a Filtered Storefront Listing for the online store product browsing",
      },
      {
        ja: "設計メモではこの構造を「フィルター付きストア商品一覧」と呼んで",
        en: "Refer to this structure as a Filtered Storefront Listing in the design notes",
      },
    ],
  },
  {
    id: "nl2-shopping-cart-table",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/shopping-cart-table",
    prompt:
      "商品、価格、数量、合計を列で示し、クーポン入力と注文集計を添えたカート画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "表形式ショッピングカート",
        en: "Tabular Shopping Cart",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "複数商品の単価と数量を正確に確認したい場合、カード列より表の方が比較しやすくなります。",
    phrases: [
      {
        ja: "この購入内容の最終確認を表形式ショッピングカートにして",
        en: "Turn this purchase content final review into a Tabular Shopping Cart",
      },
      {
        ja: "実装メモには「表形式ショッピングカート」という名前を残して",
        en: "Keep the name Tabular Shopping Cart in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-activity-feed-timeline",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/activity-feed-timeline",
    prompt:
      "アバター、行動文、対象バッジ、時刻、引用スニペットを縦のレールに沿って並べるアプリ内履歴は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "カード型活動タイムライン",
        en: "Carded Activity Timeline",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "誰が何をしたかを時系列で追うため、単なる通知一覧より文脈つきの出来事列にします。",
    phrases: [
      {
        ja: "カード型活動タイムラインでアプリ内活動の確認を組み立てて",
        en: "Build the in-app activity review with a Carded Activity Timeline",
      },
      {
        ja: "レビューではこの構造を「カード型活動タイムライン」として扱って",
        en: "Treat this structure as a Carded Activity Timeline in the review",
      },
    ],
  },
  {
    id: "nl2-biolink-card",
    kind: "naming",
    category: "プロフィール",
    sourceId: "brok:blocks/biolink-card",
    prompt:
      "顔写真、認証名、bio、2列リンクタイル、SNSアイコンを中央カードへまとめたプロフィールリンクは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "タイル型リンクインバイオカード",
        en: "Tile Link-in-Bio Card",
      },
      {
        id: "b",
        ja: "長文プローズ",
        en: "Long-Form Prose",
        diffNote:
          "段落と見出しを読ませる本文構造で、編集ツールや複雑なナビゲーションは持ちません。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "設定リスト",
        en: "Settings List",
        diffNote:
          "項目と操作を縦に並べる設定画面で、公開向けの紹介セクションではありません。",
      },
    ],
    explanation:
      "SNSプロフィールから複数目的地へ分岐するため、縦長ボタンだけでなく視覚的なタイルへ整理します。",
    phrases: [
      {
        ja: "SNSからの誘導にはタイル型リンクインバイオカードを使って",
        en: "Use a Tile Link-in-Bio Card for the social profile redirection",
      },
      {
        ja: "設計メモではこの構造を「タイル型リンクインバイオカード」と呼んで",
        en: "Refer to this structure as a Tile Link-in-Bio Card in the design notes",
      },
    ],
  },
  {
    id: "nl2-calendar-widget-week",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/calendar-widget-week",
    prompt:
      "色付きヘッダー、7日間ピッカー、担当者アバター付き予定リストを縦にまとめたカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "週間予定カレンダーウィジェット",
        en: "Weekly Calendar Widget",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "週次アジェンダリスト",
        en: "Weekly Agenda List",
        diffNote:
          "予定を縦のリストに並べる構造で、曜日列を持つ週間グリッドではありません。",
      },
    ],
    explanation:
      "月全体より今週の予定を把握したい場面で、日付選択とその日の予定を密接に配置します。",
    phrases: [
      {
        ja: "この今週の予定確認を週間予定カレンダーウィジェットにして",
        en: "Turn this weekly schedule review into a Weekly Calendar Widget",
      },
      {
        ja: "実装メモには「週間予定カレンダーウィジェット」という名前を残して",
        en: "Keep the name Weekly Calendar Widget in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-chart-comparison",
    kind: "naming",
    category: "データ可視化",
    sourceId: "brok:blocks/chart-comparison",
    prompt:
      "収入と費用など2系列の凡例数値、増減、期間切替、比較棒グラフを1つの枠に置く分析カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "二系列比較棒グラフ",
        en: "Two-Series Comparison Bar Chart",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "KPIタイルグリッド",
        en: "KPI Tile Grid",
        diffNote:
          "個別KPIをタイルに分けて示す構造で、二系列を同じ軸で比較しません。",
      },
      {
        id: "d",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
    ],
    explanation:
      "2つの指標を同じ時間軸で比較し、グラフ上だけでなく凡例にも現在値を示す実務的な構成です。",
    phrases: [
      {
        ja: "二系列比較棒グラフで収支の比較を組み立てて",
        en: "Build the revenue and expense comparison with a Two-Series Comparison Bar Chart",
      },
      {
        ja: "レビューではこの構造を「二系列比較棒グラフ」として扱って",
        en: "Treat this structure as a Two-Series Comparison Bar Chart in the review",
      },
    ],
  },
  {
    id: "nl2-chat-showcase-iphone",
    kind: "naming",
    category: "モバイル紹介",
    sourceId: "brok:blocks/chat-showcase-iphone",
    prompt:
      "左に機能紹介とチェックリスト、右にスマホ枠内のメッセージ会話と入力中表示を置く販促構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "スマホ枠チャットショーケース",
        en: "iPhone Chat Showcase",
      },
      {
        id: "b",
        ja: "アプリストア用スクリーンショット",
        en: "App Store Screenshot",
        diffNote:
          "端末内画面を販売資料として切り出す静止表現で、会話UIの特徴を伝える構成を兼ねません。",
      },
      {
        id: "c",
        ja: "メッセージング受信トレイ",
        en: "Messaging Inbox",
        diffNote:
          "会話一覧と本文を実務画面として並べる構造で、端末モックアップによる紹介表現ではありません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "アプリ体験を文章だけでなく実際の会話画面として見せるため、モバイル製品の紹介に適しています。",
    phrases: [
      {
        ja: "チャットアプリの紹介にはスマホ枠チャットショーケースを使って",
        en: "Use an iPhone Chat Showcase for the chat app introduction",
      },
      {
        ja: "設計メモではこの構造を「スマホ枠チャットショーケース」と呼んで",
        en: "Refer to this structure as an iPhone Chat Showcase in the design notes",
      },
    ],
  },
  {
    id: "nl2-data-tables-transactions",
    kind: "naming",
    category: "テーブル・管理画面",
    sourceId: "brok:blocks/data-tables-transactions",
    prompt:
      "フィルター、出力ボタン、店名アバター、分類、符号付き金額、状態バッジを持つ取引一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "金融取引テーブル",
        en: "Financial Transactions Table",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "資金の流れを監査や確認できるように、状態と分類を揃えた高密度の財務表構造です。",
    phrases: [
      {
        ja: "この取引履歴の確認を金融取引テーブルにして",
        en: "Turn this transaction history review into a Financial Transactions Table",
      },
      {
        ja: "実装メモには「金融取引テーブル」という名前を残して",
        en: "Keep the name Financial Transactions Table in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-editor-document",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/editor-document",
    prompt:
      "固定書式バー、選択時の浮動ツールバー、多様な本文要素、注意書きを備えた文書編集画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フルページ文書エディター",
        en: "Full-Page Document Editor",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "文章作成に集中できるよう、編集操作をコンテキストに応じて固定と浮動へ分けています。",
    phrases: [
      {
        ja: "フルページ文書エディターで文書作成を組み立てて",
        en: "Build the document authoring with a Full-Page Document Editor",
      },
      {
        ja: "レビューではこの構造を「フルページ文書エディター」として扱って",
        en: "Treat this structure as a Full-Page Document Editor in the review",
      },
    ],
  },
  {
    id: "nl2-image-text-band",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/image-text-band",
    prompt:
      "角丸の画像帯にグラデーションスクリムを掛け、一端に見出し・本文・CTAを重ねた短いセクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "画像上テキストバンド",
        en: "Image Text Overlay Band",
      },
      {
        id: "b",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
    ],
    explanation:
      "ページ途中に挿入する小さな物語性と行動導線を、読みやすさを保ったまま画像へ重ねます。",
    phrases: [
      {
        ja: "キャンペーン途中の案内には画像上テキストバンドを使って",
        en: "Use an Image Text Overlay Band for the mid-page campaign guidance",
      },
      {
        ja: "設計メモではこの構造を「画像上テキストバンド」と呼んで",
        en: "Refer to this structure as an Image Text Overlay Band in the design notes",
      },
    ],
  },
  {
    id: "nl2-media-content-slider-alternating",
    kind: "naming",
    category: "メディア・EC",
    sourceId: "brok:blocks/media-content-slider-alternating",
    prompt:
      "画像と本文を左右交互に組み合わせたスライドを、前後操作とドットで切り替える編集カルーセルは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "メディア本文交互スライダー",
        en: "Alternating Media Content Slider",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "スマホモックアップ",
        en: "Phone Mockup",
        diffNote:
          "アプリ画面を端末枠で見せる演出で、実際の作業画面そのものではありません。",
      },
      {
        id: "d",
        ja: "静止交互コンテンツ行",
        en: "Static Alternating Content Rows",
        diffNote:
          "画像と文章を固定した交互行に配置する構造で、スライド切替や送り操作は持ちません。",
      },
    ],
    explanation:
      "複数の事例や機能を同じ面積で順に見せつつ、各スライドの視覚と文章を対に保ちます。",
    phrases: [
      {
        ja: "この複数事例の紹介をメディア本文交互スライダーにして",
        en: "Turn this multiple story presentation into an Alternating Media Content Slider",
      },
      {
        ja: "実装メモには「メディア本文交互スライダー」という名前を残して",
        en: "Keep the name Alternating Media Content Slider in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-not-found-links",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/not-found-links",
    prompt:
      "大きな404、検索欄、役立つ移動先アイコン行をグリッドに並べた回復重視のエラーページは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "検索と誘導つき404",
        en: "Search-and-Links 404 Page",
      },
      {
        id: "b",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
    ],
    explanation:
      "404を終端にせず、検索と代表的な目的地で利用者をサイト内へ戻す構造です。",
    phrases: [
      {
        ja: "検索と誘導つき404で迷子利用者の誘導を組み立てて",
        en: "Build the lost visitor redirection with a Search-and-Links 404 Page",
      },
      {
        ja: "レビューではこの構造を「検索と誘導つき404」として扱って",
        en: "Treat this structure as a Search-and-Links 404 Page in the review",
      },
    ],
  },
  {
    id: "nl2-paywall-content",
    kind: "naming",
    category: "オーバーレイ",
    sourceId: "brok:blocks/paywall-content",
    prompt:
      "記事冒頭を読ませ、続きをぼかしとグラデーションで隠し、中央に購読カードを重ねる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "本文ぼかしペイウォール",
        en: "Blurred Content Paywall",
      },
      {
        id: "b",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "c",
        ja: "ボトムシート",
        en: "Bottom Sheet",
        diffNote:
          "画面下から重なる操作面で、中央カードやページ全体の構造ではありません。",
      },
      {
        id: "d",
        ja: "アラートバナー",
        en: "Alert Banner",
        diffNote:
          "警告や通知を帯で示す構造で、個別レコードや購入手続きを扱う画面ではありません。",
      },
    ],
    explanation:
      "無料部分で価値を示しながら、未購読の続きは視覚的に読めないことを明確にします。",
    phrases: [
      {
        ja: "有料記事の購読誘導には本文ぼかしペイウォールを使って",
        en: "Use a Blurred Content Paywall for the paid article subscription conversion",
      },
      {
        ja: "設計メモではこの構造を「本文ぼかしペイウォール」と呼んで",
        en: "Refer to this structure as a Blurred Content Paywall in the design notes",
      },
    ],
  },
  {
    id: "nl2-portfolio-case-studies-rows",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/portfolio-case-studies-rows",
    prompt:
      "サムネイル、案件名、顧客、成果数値、詳細リンクを横に並べたポートフォリオ行一覧は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "成果指標つき案件行",
        en: "Metric Portfolio Case Rows",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "グリッドより一行ごとの比較性を高め、B2B案件の成果を簡潔に読み込ませます。",
    phrases: [
      {
        ja: "この案件実績の比較を成果指標つき案件行にして",
        en: "Turn this case study comparison into Metric Portfolio Case Rows",
      },
      {
        ja: "実装メモには「成果指標つき案件行」という名前を残して",
        en: "Keep the name Metric Portfolio Case Rows in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-rich-text-with-toc",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/rich-text-with-toc",
    prompt:
      "stickyなページ内目次を横に置き、本文に見出し・リスト・引用を含む長文記事は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "目次付き長文記事",
        en: "Long-Form Article with TOC",
      },
      {
        id: "b",
        ja: "アコーディオン",
        en: "Accordion",
        diffNote:
          "質問や詳細を開閉する構造で、検索や複合ページ全体の編成ではありません。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "長い記事で現在位置と章構造を把握できるよう、本文とナビゲーションを常時対応させます。",
    phrases: [
      {
        ja: "目次付き長文記事で長文ガイドの閲覧を組み立てて",
        en: "Build the long guide reading with a Long-Form Article with TOC",
      },
      {
        ja: "レビューではこの構造を「目次付き長文記事」として扱って",
        en: "Treat this structure as a Long-Form Article with TOC in the review",
      },
    ],
  },
  {
    id: "nl2-sale-promo",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/sale-promo",
    prompt:
      "グラデーション面上に見出し、時間単位ピル、2つのCTA、割引コードを置く大型販促セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "カウントダウン大型セールセクション",
        en: "Countdown Sale Section",
      },
      {
        id: "b",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
    ],
    explanation:
      "ページ内の一区画をキャンペーン専用に割き、期限と行動を同じ視線内へ集めます。",
    phrases: [
      {
        ja: "大型セールの訴求にはカウントダウン大型セールセクションを使って",
        en: "Use a Countdown Sale Section for the major sale promotion",
      },
      {
        ja: "設計メモではこの構造を「カウントダウン大型セールセクション」と呼んで",
        en: "Refer to this structure as a Countdown Sale Section in the design notes",
      },
    ],
  },
  {
    id: "nl2-scheduling-gantt",
    kind: "naming",
    category: "カレンダー・予定",
    sourceId: "brok:blocks/scheduling-gantt",
    prompt:
      "部屋や人を縦、時間を横に取り、色分けした予約ブロックを共通時間軸へ置く表は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ガント型リソーススケジュール",
        en: "Gantt Resource Schedule",
      },
      {
        id: "b",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "複数資源の空きと重なりを時間軸で比較できるため、会議室や現場割当に適しています。",
    phrases: [
      {
        ja: "この会議室割り当ての確認をガント型リソーススケジュールにして",
        en: "Turn this meeting room allocation review into a Gantt Resource Schedule",
      },
      {
        ja: "実装メモには「ガント型リソーススケジュール」という名前を残して",
        en: "Keep the name Gantt Resource Schedule in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-stock-widget-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/stock-widget-grid",
    prompt:
      "銘柄の丸い頭文字、ティッカー、現在値を複数セルの格子で示す小型株価ボードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "モノグラム株式グリッド",
        en: "Stock Monogram Grid",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
    ],
    explanation:
      "個別チャートより多くの銘柄を一覧したい場合に、記号と価格だけへ情報を絞ります。",
    phrases: [
      {
        ja: "モノグラム株式グリッドで複数銘柄の価格確認を組み立てて",
        en: "Build the multi-stock price checking with a Stock Monogram Grid",
      },
      {
        ja: "レビューではこの構造を「モノグラム株式グリッド」として扱って",
        en: "Treat this structure as a Stock Monogram Grid in the review",
      },
    ],
  },
  {
    id: "nl2-tracker-board",
    kind: "naming",
    category: "ボード",
    sourceId: "brok:blocks/tracker-board",
    prompt:
      "チームビューのサイドバー、フィルター、識別子や優先度付きカンバン、詳細側面シートを持つ課題画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "サイドシート付きスプリントボード",
        en: "Sprint Board with Side Sheet",
      },
      {
        id: "b",
        ja: "プロジェクトテーブル",
        en: "Project Table",
        diffNote:
          "課題を行ベースで一覧する構造で、状態列のカード移動や詳細サイドシートは持ちません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "一覧での流れ把握と個別課題の詳細確認を画面遷移なしで往復できるようにしています。",
    phrases: [
      {
        ja: "スプリント課題の整理にはサイドシート付きスプリントボードを使って",
        en: "Use a Sprint Board with Side Sheet for the sprint issue organization",
      },
      {
        ja: "設計メモではこの構造を「サイドシート付きスプリントボード」と呼んで",
        en: "Refer to this structure as a Sprint Board with Side Sheet in the design notes",
      },
    ],
  },
  {
    id: "nl2-clock-widget-world",
    kind: "naming",
    category: "リスト・履歴",
    sourceId: "brok:blocks/clock-widget-world",
    prompt:
      "複数都市、UTC差、現地時刻、昼夜アイコンを行で並べた世界時計カードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "世界時計ウィジェット",
        en: "World Clock Widget",
      },
      {
        id: "b",
        ja: "アクティビティストリーム",
        en: "Activity Stream",
        diffNote:
          "誰かの行動を縦に流す履歴で、計画表や複数系列の数値分析ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
    ],
    explanation:
      "各地点の時刻を計算させず、昼夜まで同時に把握できる分散チーム向け表示です。",
    phrases: [
      {
        ja: "この海外拠点の時刻確認を世界時計ウィジェットにして",
        en: "Turn this overseas office time checking into a World Clock Widget",
      },
      {
        ja: "実装メモには「世界時計ウィジェット」という名前を残して",
        en: "Keep the name World Clock Widget in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-countdown-banner-flip",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/countdown-banner-flip",
    prompt:
      "日時分秒をめくりカードで示し、見出し・説明・CTAを添えたレトロな期限告知帯は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "フリップ時計カウントダウン帯",
        en: "Flip-Clock Countdown Band",
      },
      {
        id: "b",
        ja: "カウントダウン付きヒーロー",
        en: "Countdown Hero",
        diffNote:
          "ページの主役として大きく販促する構造で、幅いっぱいの薄い帯だけではありません。",
      },
      {
        id: "c",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
      {
        id: "d",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
    ],
    explanation:
      "数値の変化そのものを演出に使い、期限が近づく体感を強めるキャンペーン表現です。",
    phrases: [
      {
        ja: "フリップ時計カウントダウン帯で限定販売の開始告知を組み立てて",
        en: "Build the limited sale launch announcement with a Flip-Clock Countdown Band",
      },
      {
        ja: "レビューではこの構造を「フリップ時計カウントダウン帯」として扱って",
        en: "Treat this structure as a Flip-Clock Countdown Band in the review",
      },
    ],
  },
  {
    id: "nl2-description-list-detail",
    kind: "naming",
    category: "フォーム・設定",
    sourceId: "brok:blocks/description-list-detail",
    prompt:
      "見出し、補足、編集操作の下に、状態バッジ・タグ・長文・添付を含むキー値一覧を置く詳細画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "詳細プロパティ一覧",
        en: "Record Detail Description List",
      },
      {
        id: "b",
        ja: "モーダルダイアログ",
        en: "Modal Dialog",
        diffNote:
          "現在の画面の上に小さな確認面を重ねる構造で、ページ本体の編成ではありません。",
      },
      {
        id: "c",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
      {
        id: "d",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
    ],
    explanation:
      "1レコードの属性を編集画面へ行かずに構造化して確認できる、管理画面の基本構造です。",
    phrases: [
      {
        ja: "レコード詳細の確認には詳細プロパティ一覧を使って",
        en: "Use a Record Detail Description List for the record detail review",
      },
      {
        ja: "設計メモではこの構造を「詳細プロパティ一覧」と呼んで",
        en: "Refer to this structure as a Record Detail Description List in the design notes",
      },
    ],
  },
  {
    id: "nl2-empty-state-no-results",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/empty-state-no-results",
    prompt:
      "アイコン、見出し、該当なしの説明、提案チップ、再操作ボタンを中央に置く検索失敗画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "検索結果なしエンプティステート",
        en: "No-Results Empty State",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "失敗で終わらせず、条件を変えて再探索できるように次の候補や操作を提示します。",
    phrases: [
      {
        ja: "この検索条件の見直しを検索結果なしエンプティステートにして",
        en: "Turn this search criteria revision into a No-Results Empty State",
      },
      {
        ja: "実装メモには「検索結果なしエンプティステート」という名前を残して",
        en: "Keep the name No-Results Empty State in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-gift-card-purchase",
    kind: "naming",
    category: "EC・購入フロー",
    sourceId: "brok:blocks/gift-card-purchase",
    prompt:
      "左に金額が反映されるギフトカード面、右に金額・受取人・メッセージ・配送日を入力する購入画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ライブプレビュー付きギフト購入",
        en: "Gift Card Purchase with Live Preview",
      },
      {
        id: "b",
        ja: "選択カード",
        en: "Selectable Cards",
        diffNote:
          "複数の選択肢をカードとして選ぶ構造で、記録済みデータの管理画面ではありません。",
      },
      {
        id: "c",
        ja: "汎用チェックアウト",
        en: "Generic Checkout",
        diffNote:
          "入力欄と注文集計を置く購入画面で、販促や価格比較そのものではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "贈り物の仕上がりを確認しながら購入できるよう、プレビューと入力を即時に連動させます。",
    phrases: [
      {
        ja: "ライブプレビュー付きギフト購入でギフトカードの購入を組み立てて",
        en: "Build the gift card purchase with a Gift Card Purchase with Live Preview",
      },
      {
        ja: "レビューではこの構造を「ライブプレビュー付きギフト購入」として扱って",
        en: "Treat this structure as a Gift Card Purchase with Live Preview in the review",
      },
    ],
  },
  {
    id: "nl2-onboarding-checklist",
    kind: "naming",
    category: "ダッシュボード・ウィジェット",
    sourceId: "brok:blocks/onboarding-checklist",
    prompt:
      "進捗、開閉式の設定手順、各手順の実行ボタン、完了表示、非表示操作をアプリホームへ置くカードは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "アプリホームセットアップチェックリスト",
        en: "App Home Setup Checklist",
      },
      {
        id: "b",
        ja: "KPIカード",
        en: "KPI Card",
        diffNote:
          "大きな数値と増減だけを示すカードで、明細や作業一覧は持ちません。",
      },
      {
        id: "c",
        ja: "チャートカード",
        en: "Chart Card",
        diffNote:
          "1つの系列や指標をグラフで示すカードで、地理分布や複数資源の時間割とは限りません。",
      },
      {
        id: "d",
        ja: "汎用データテーブル",
        en: "Generic Data Table",
        diffNote:
          "行と列でデータを一覧する汎用表で、編集フローや視覚的な状態演出までは含みません。",
      },
    ],
    explanation:
      "初回利用時に必要な設定をタスク化し、完了状況をホーム画面で継続的に確認できます。",
    phrases: [
      {
        ja: "初回セットアップの進行にはアプリホームセットアップチェックリストを使って",
        en: "Use an App Home Setup Checklist for the initial setup progression",
      },
      {
        ja: "設計メモではこの構造を「アプリホームセットアップチェックリスト」と呼んで",
        en: "Refer to this structure as an App Home Setup Checklist in the design notes",
      },
    ],
  },
  {
    id: "nl2-page-state-centered",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/page-state-centered",
    prompt:
      "アイコン、補助ラベル、題名、説明、再試行、追加操作を全画面中央に配置するオフラインやエラー画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "中央配置ページ状態通知",
        en: "Centered Page State Notice",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "告知バナー",
        en: "Announcement Banner",
        diffNote:
          "細い帯で短い告知を出す構造で、カードやページ全体のレイアウトではありません。",
      },
      {
        id: "d",
        ja: "汎用エンプティステート",
        en: "Generic Empty State",
        diffNote:
          "何もない状態へ操作を添える単純な中央表示で、業務データや複合フォームは持ちません。",
      },
    ],
    explanation:
      "操作不能な状態では画面中央に状況と復帰手段だけを集め、利用者の迷いを減らします。",
    phrases: [
      {
        ja: "この接続失敗時の復帰を中央配置ページ状態通知にして",
        en: "Turn this connection failure recovery into a Centered Page State Notice",
      },
      {
        ja: "実装メモには「中央配置ページ状態通知」という名前を残して",
        en: "Keep the name Centered Page State Notice in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-process-horizontal",
    kind: "naming",
    category: "タイムライン・計画",
    sourceId: "brok:blocks/process-horizontal",
    prompt:
      "番号バッジ、アイコン、題名、説明を持つ工程カードを接続線で横に並べる手順紹介は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "横並びプロセスステップ",
        en: "Horizontal Process Steps",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
      {
        id: "d",
        ja: "カレンダービュー",
        en: "Calendar View",
        diffNote:
          "日付を格子状に見る汎用構造で、料金・予約・資源割当の特化した意味までは持ちません。",
      },
    ],
    explanation:
      "短い工程なら縦より横の流れで順序を示せ、マーケティングページでも横断的に配置できます。",
    phrases: [
      {
        ja: "横並びプロセスステップで利用開始手順の説明を組み立てて",
        en: "Build the getting-started process explanation with Horizontal Process Steps",
      },
      {
        ja: "レビューではこの構造を「横並びプロセスステップ」として扱って",
        en: "Treat this structure as Horizontal Process Steps in the review",
      },
    ],
  },
  {
    id: "nl2-project-kickoff",
    kind: "naming",
    category: "記事・文書",
    sourceId: "brok:blocks/project-kickoff",
    prompt:
      "題名カバー、ヒント、ボード、成果物チェックリストを含むプロジェクト開始文書は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "プロジェクトキックオフ文書",
        en: "Project Kickoff Document",
      },
      {
        id: "b",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "c",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "開始時に目的だけでなく、作業の見取り図と完了条件まで同じ文書で共有できます。",
    phrases: [
      {
        ja: "プロジェクト開始の共有にはプロジェクトキックオフ文書を使って",
        en: "Use a Project Kickoff Document for the project kickoff sharing",
      },
      {
        ja: "設計メモではこの構造を「プロジェクトキックオフ文書」と呼んで",
        en: "Refer to this structure as a Project Kickoff Document in the design notes",
      },
    ],
  },
  {
    id: "nl2-roadmap-columns",
    kind: "naming",
    category: "ボード",
    sourceId: "brok:blocks/roadmap-columns",
    prompt:
      "今・次・後の列に、状態、説明、投票数、目標時期を持つ要望カードを分ける製品計画画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "Now Next Laterロードマップ",
        en: "Now Next Later Roadmap",
      },
      {
        id: "b",
        ja: "汎用タイムライン",
        en: "Generic Timeline",
        diffNote:
          "出来事を時系列のレールに沿って並べる構造で、資源割当や比較表とは違います。",
      },
      {
        id: "c",
        ja: "サイドバーアプリシェル",
        en: "Sidebar App Shell",
        diffNote:
          "左のナビゲーションと中央作業領域を持つ骨格で、単発の販促や本文表示ではありません。",
      },
      {
        id: "d",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
    ],
    explanation:
      "厳密な日付より優先順位を伝えたい場合に、時間帯を粗い列として扱えます。",
    phrases: [
      {
        ja: "この機能要望の優先度共有をNow Next Laterロードマップにして",
        en: "Turn this feature priority sharing into a Now Next Later Roadmap",
      },
      {
        ja: "実装メモには「Now Next Laterロードマップ」という名前を残して",
        en: "Keep the name Now Next Later Roadmap in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-social-feed-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/social-feed-grid",
    prompt:
      "ブランドアバターとフォロー行の下に、正方形投稿を並べ、開くと商品購入つきライトボックスになる構成は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "ショッピング可能ソーシャルフィード",
        en: "Shoppable Social Feed Grid",
      },
      {
        id: "b",
        ja: "カンバンボード",
        en: "Kanban Board",
        diffNote:
          "カードを状態列で移動する構造で、時系列や単一レコード詳細とは違います。",
      },
      {
        id: "c",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "d",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
    ],
    explanation:
      "SNS投稿の見た目をECへ取り込み、投稿単位から購入導線へ接続します。",
    phrases: [
      {
        ja: "ショッピング可能ソーシャルフィードで投稿からの商品発見を組み立てて",
        en: "Build the product discovery from posts with a Shoppable Social Feed Grid",
      },
      {
        ja: "レビューではこの構造を「ショッピング可能ソーシャルフィード」として扱って",
        en: "Treat this structure as a Shoppable Social Feed Grid in the review",
      },
    ],
  },
  {
    id: "nl2-stats-split",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/stats-split",
    prompt:
      "左に見出し・説明・CTA、右に2×2の数値カードと増減指標を置く実績セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "2列統計スプリット",
        en: "Two-Column Stats Split",
      },
      {
        id: "b",
        ja: "分割ヒーロー",
        en: "Split Hero",
        diffNote:
          "媒体と文章を左右に分ける冒頭セクションで、全画面通知やデータ一覧とは構造が違います。",
      },
      {
        id: "c",
        ja: "メディアオブジェクト",
        en: "Media Object",
        diffNote:
          "小さな画像と文章を横に並べる単純構造で、大型の編集セクションではありません。",
      },
      {
        id: "d",
        ja: "スティッキーサイドバー",
        en: "Sticky Sidebar",
        diffNote:
          "補助情報を画面脇に固定する構造で、本文と媒体が一体化した編集構成ではありません。",
      },
    ],
    explanation:
      "文章での文脈づけと数値の比較を左右に分担させ、実績の意味を伝えやすくします。",
    phrases: [
      {
        ja: "事業成果の紹介には2列統計スプリットを使って",
        en: "Use a Two-Column Stats Split for the business outcome presentation",
      },
      {
        ja: "設計メモではこの構造を「2列統計スプリット」と呼んで",
        en: "Refer to this structure as a Two-Column Stats Split in the design notes",
      },
    ],
  },
  {
    id: "nl2-wishlist-grid",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/wishlist-grid",
    prompt:
      "在庫バッジ、評価、価格、カート移動を持つ保存商品を画像中心のグリッドで並べる画面は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "保存商品グリッド",
        en: "Saved Items Wishlist Grid",
      },
      {
        id: "b",
        ja: "マソンリーグリッド",
        en: "Masonry Grid",
        diffNote:
          "高さの違うカードを段組みで敷き詰める構造で、整然とした表や管理画面とは異なります。",
      },
      {
        id: "c",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "d",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
    ],
    explanation:
      "欲しいものを視覚的に眺めて選ぶ場合に、表より商品画像を主役にした一覧が適しています。",
    phrases: [
      {
        ja: "この保存商品の見直しを保存商品グリッドにして",
        en: "Turn this saved item review into a Saved Items Wishlist Grid",
      },
      {
        ja: "実装メモには「保存商品グリッド」という名前を残して",
        en: "Keep the name Saved Items Wishlist Grid in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-product-category-editorial",
    kind: "naming",
    category: "グリッド・一覧",
    sourceId: "brok:blocks/product-category-editorial",
    prompt:
      "大きな画像リンクとカテゴリ名、件数、静かなショップ誘導を3列で並べる品のある分類セクションは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "エディトリアル商品カテゴリグリッド",
        en: "Editorial Product Category Grid",
      },
      {
        id: "b",
        ja: "ベントーグリッド",
        en: "Bento Grid",
        diffNote:
          "大小のタイルで複数機能を紹介する構造で、同一種別の実務データ一覧ではありません。",
      },
      {
        id: "c",
        ja: "料金プランマトリクス",
        en: "Pricing Tier Matrix",
        diffNote:
          "複数プランを並べて価格と機能を比較する構造で、個別の運用画面や履歴表示ではありません。",
      },
      {
        id: "d",
        ja: "シンプルリスト行",
        en: "Simple List Rows",
        diffNote:
          "タイトルと少量のメタ情報を縦に並べるだけの構造で、表やタイムラインのような追加軸はありません。",
      },
    ],
    explanation:
      "商品そのものより世界観のあるカテゴリ入口を作り、ブランドECの回遊を促します。",
    phrases: [
      {
        ja: "エディトリアル商品カテゴリグリッドで商品カテゴリの回遊を組み立てて",
        en: "Build the product category browsing with an Editorial Product Category Grid",
      },
      {
        ja: "レビューではこの構造を「エディトリアル商品カテゴリグリッド」として扱って",
        en: "Treat this structure as an Editorial Product Category Grid in the review",
      },
    ],
  },
  {
    id: "nl2-features-alternating",
    kind: "naming",
    category: "分割レイアウト",
    sourceId: "brok:blocks/features-alternating",
    prompt:
      "画像風パネルと、見出し・説明・チェックリスト・ボタンを左右交互に反転しながら並べる機能紹介は？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "交互配置フィーチャー行",
        en: "Alternating Feature Rows",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "ドキュメントレイアウト",
        en: "Docs Layout",
        diffNote:
          "文書ナビ・本文・ページ内目次を持つ構造で、作業用ダッシュボードではありません。",
      },
      {
        id: "d",
        ja: "フォームウィザード",
        en: "Form Wizard",
        diffNote:
          "入力を段階へ分ける構造で、単一画面の管理表や一覧ではありません。",
      },
    ],
    explanation:
      "複数機能を同じリズムで読ませつつ、左右反転で単調さを避けるSaaS LPの基本構成です。",
    phrases: [
      {
        ja: "複数機能の順次紹介には交互配置フィーチャー行を使って",
        en: "Use Alternating Feature Rows for the sequential feature introduction",
      },
      {
        ja: "設計メモではこの構造を「交互配置フィーチャー行」と呼んで",
        en: "Refer to this structure as Alternating Feature Rows in the design notes",
      },
    ],
  },
  {
    id: "nl2-hero-reviews",
    kind: "naming",
    category: "マーケティング・状態ページ",
    sourceId: "brok:blocks/hero-reviews",
    prompt:
      "中央の見出しとCTAの下に、重なった顧客顔、星評価、利用者数、提携ロゴを置くヒーローは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "レビュー信頼つきヒーロー",
        en: "Review-Anchored Hero",
      },
      {
        id: "b",
        ja: "均等カードグリッド",
        en: "Uniform Card Grid",
        diffNote:
          "同じ大きさのカードを並べる汎用構造で、密度や連携状態などの特化した意味は持ちません。",
      },
      {
        id: "c",
        ja: "カルーセル",
        en: "Carousel",
        diffNote:
          "1枚ずつ切り替える表示構造で、複数要素を同時に比較するレイアウトではありません。",
      },
      {
        id: "d",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
    ],
    explanation:
      "最初の価値訴求と同時に第三者評価を示し、登録や購入への心理的障壁を下げます。",
    phrases: [
      {
        ja: "この製品登録の最初の訴求をレビュー信頼つきヒーローにして",
        en: "Turn this initial product conversion pitch into a Review-Anchored Hero",
      },
      {
        ja: "実装メモには「レビュー信頼つきヒーロー」という名前を残して",
        en: "Keep the name Review-Anchored Hero in the implementation notes",
      },
    ],
  },
  {
    id: "nl2-app-navbar-default",
    kind: "naming",
    category: "アプリシェル",
    sourceId: "brok:blocks/app-navbar-default",
    prompt:
      "ブランド、主要リンク、検索欄、通知件数、ユーザーメニューを横並びにしたアプリ上部バーは？",
    correctOptionId: "a",
    options: [
      {
        id: "a",
        ja: "標準アプリケーションナビバー",
        en: "Application Navbar",
      },
      {
        id: "b",
        ja: "センタードヒーロー",
        en: "Centered Hero",
        diffNote:
          "中央の見出しとCTAを主役にする単純な冒頭セクションで、状態表示や一覧構造は持ちません。",
      },
      {
        id: "c",
        ja: "サイドバーアプリシェル",
        en: "Sidebar App Shell",
        diffNote:
          "左のナビゲーションと中央作業領域を持つ骨格で、単発の販促や本文表示ではありません。",
      },
      {
        id: "d",
        ja: "マスターディテール",
        en: "Master-Detail View",
        diffNote:
          "一覧と詳細を左右に分ける構造で、全体ナビゲーションや単一カード画面ではありません。",
      },
    ],
    explanation:
      "業務画面では移動・検索・通知・アカウント操作を常時最上部へ集約するのが基本です。",
    phrases: [
      {
        ja: "標準アプリケーションナビバーで業務アプリの移動を組み立てて",
        en: "Build the business app navigation with an Application Navbar",
      },
      {
        ja: "レビューではこの構造を「標準アプリケーションナビバー」として扱って",
        en: "Treat this structure as an Application Navbar in the review",
      },
    ],
  },
];
export const LAYOUT_EXPANSION_PART1_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(0, 30);
export const LAYOUT_EXPANSION_PART2_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(30, 60);
export const LAYOUT_EXPANSION_PART3_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(60, 90);
export const LAYOUT_EXPANSION_PART4_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(90, 120);
export const LAYOUT_EXPANSION_PART5_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(120, 150);
export const LAYOUT_EXPANSION_PART6_QUESTIONS =
  LAYOUT_EXPANSION_QUESTIONS.slice(150, 180);
