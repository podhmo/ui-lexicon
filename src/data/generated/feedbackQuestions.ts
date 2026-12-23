import type { GeneratedQuizQuestion } from './generatedTypes';

export const FEEDBACK_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-scroll-edge-fade',
    category: '通知・状態表示',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        refId: 'n-scroll-edge-fade',
        ja: 'スクロールエッジフェード（スクロールシャドウ）',
        en: 'Scroll-Edge Fade (Scroll Shadow)',
      },
      {
        id: 'b',
        refId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
        diffNote: '読み込み中にグレーの仮枠でレイアウト構造を先に見せる表現であり、スクロールの続きは示さない。',
      },
      {
        id: 'c',
        refId: 'n-backdrop',
        ja: 'バックドロップ（背景暗転層）',
        en: 'Backdrop (Scrim)',
        diffNote: 'モーダル背面の画面全体を半透明で覆って操作対象を切り離す層で、領域端だけのぼかしとは別物。',
      },
      {
        id: 'd',
        refId: 'n-progress-bar',
        ja: 'プログレスバー（進捗棒）',
        en: 'Progress Bar',
        diffNote: '処理や読み込みの完了割合を棒の伸びで示す部品で、溢れたコンテンツの続きを示すものではない。',
      },
    ],
    explanation: 'リストや横スクロール領域の端にフェードや影を置き、見切れている続きがあることを伝えるUIパターンです。',
    phrases: [
      {
        ja: '横スクロールの右端にスクロールエッジフェードを入れて、続きがあることが分かるようにして。',
        en: 'Add a scroll-edge fade on the right side of the horizontal list so users see more content.',
      },
      {
        ja: '下部が切れて見えるので、下端にスクロールシャドウを追加して。',
        en: 'Add a scroll shadow at the bottom edge since the list overflows.',
      },
    ],
  },
  {
    id: 'n-skeleton-screen',
    category: '通知・状態表示',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        refId: 'n-empty-state',
        ja: 'エンプティステート（空状態画面）',
        en: 'Empty State',
        diffNote: '取得結果が「本当に0件」のときに出す案内画面であり、読み込み中の仮レイアウトとは役割が逆。',
      },
      {
        id: 'b',
        refId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
      },
      {
        id: 'c',
        refId: 'n-spinner',
        ja: 'スピナー（ローディングリング）',
        en: 'Spinner (Activity Indicator)',
        diffNote: '回転する円だけで待機中を伝える単体アイコンで、画面構成の予測はできない。',
      },
      {
        id: 'd',
        refId: 'n-text-shimmer',
        ja: 'テキストシマー（文字光沢）',
        en: 'Text Shimmer',
        diffNote: '「生成中…」などの文字列上を光が走る演出であり、カードや画像の仮枠全体ではない。',
      },
    ],
    explanation: 'コンテンツの形を模した灰色のプレースホルダーブロックを表示して、読み込み完了後の配置を予告します。',
    phrases: [
      {
        ja: '一覧の取得中はスピナーではなくスケルトンスクリーンを表示して。',
        en: 'Show a skeleton screen instead of a spinner while the list is loading.',
      },
      {
        ja: 'プロフィールカードの骨組みをスケルトンで先に出したい。',
        en: 'Render a skeleton placeholder for the profile card before data arrives.',
      },
    ],
  },
  {
    id: 'n-toast',
    category: '通知・状態表示',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        refId: 'n-banner',
        ja: 'バナー（告知帯）',
        en: 'Banner',
        diffNote: '画面上部などに横幅いっぱいで常駐し、手動で閉じるまで残りやすい告知帯。',
      },
      {
        id: 'b',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: 'フォームやセクションの文脈内に埋め込まれ、他の要素を押し下げて表示される通知。',
      },
      {
        id: 'c',
        refId: 'n-toast',
        ja: 'トースト（スナックバー）',
        en: 'Toast (Snackbar)',
      },
      {
        id: 'd',
        refId: 'n-alert-dialog',
        ja: 'アラートダイアログ',
        en: 'Alert Dialog',
        diffNote: '操作をブロックして背景を暗くし、ユーザーの明示的な確認を強制するモーダル。',
      },
    ],
    explanation: '画面下部や右下に一時的に浮上し、作業を止めずに完了通知や取り消し導線を返す軽量フィードバックです。',
    phrases: [
      {
        ja: '保存完了したら右下にトーストで「保存しました」を出して、3秒で消して。',
        en: 'Show a toast saying "Saved" in the bottom-right and auto-dismiss it after 3 seconds.',
      },
      {
        ja: '削除後は「元に戻す」ボタン付きのスナックバーを出して。',
        en: 'Display a snackbar with an "Undo" action after deleting an item.',
      },
    ],
  },
  {
    id: 'n-inline-alert',
    category: '通知・状態表示',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        refId: 'n-callout',
        ja: 'コールアウト（補足枠）',
        en: 'Callout',
        diffNote: 'ドキュメントや記事内で参考情報・Tipsを強調する装飾枠で、システム状態やエラー通知とは目的が異なる。',
      },
      {
        id: 'b',
        refId: 'n-banner',
        ja: 'バナー（告知帯）',
        en: 'Banner',
        diffNote: 'ページ最上部などグローバルな位置に置く告知帯で、特定フォームや領域の直近には紐づかない。',
      },
      {
        id: 'c',
        refId: 'n-toast',
        ja: 'トースト（スナックバー）',
        en: 'Toast (Snackbar)',
        diffNote: 'レイアウトの外に浮いて数秒で消える一時通知で、ページ内に残り続けて読ませるものではない。',
      },
      {
        id: 'd',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
      },
    ],
    explanation: '該当する操作領域や本文のフロー内に直接差し込まれ、問題が解消されるまで視認できる状態通知です。',
    phrases: [
      {
        ja: '送信失敗時はフォーム上部にインラインアラートでエラー内容を出して。',
        en: 'Show an inline alert above the form describing the error when submission fails.',
      },
      {
        ja: '決済セクション内にカード期限切れのインライン警告を入れて。',
        en: 'Place an inline warning alert inside the billing section for the expired card.',
      },
    ],
  },
  {
    id: 'n-banner',
    category: '通知・状態表示',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        refId: 'n-banner',
        ja: 'バナー（告知帯）',
        en: 'Banner',
      },
      {
        id: 'b',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: '特定フォームやカードの内部に置く局所的なアラートで、サイト全体への告知には使わない。',
      },
      {
        id: 'c',
        refId: 'n-callout',
        ja: 'コールアウト（補足枠）',
        en: 'Callout',
        diffNote: '記事や説明文の途中でヒントや注意書きを囲むブロックで、全幅のシステム告知帯ではない。',
      },
      {
        id: 'd',
        refId: 'n-toast',
        ja: 'トースト（スナックバー）',
        en: 'Toast (Snackbar)',
        diffNote: '画面の隅に一時的に浮いて自動消去される通知で、継続的に見せる重要告知には不向き。',
      },
    ],
    explanation: 'ヘッダー直下などに全幅で表示し、システム障害や規約改定など全体に影響する情報を伝える帯状UIです。',
    phrases: [
      {
        ja: '画面最上部にメンテナンス予定を知らせるバナーを表示して。',
        en: 'Display a top banner announcing the scheduled maintenance.',
      },
      {
        ja: '閉じるボタン付きの告知帯をヘッダーの下に入れて。',
        en: 'Add a dismissible announcement banner right below the header.',
      },
    ],
  },
  {
    id: 'n-presence-indicator',
    category: '通知・状態表示',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        refId: 'n-badge',
        ja: '通知バッジ（未読ドット・件数）',
        en: 'Badge',
        diffNote: '未読数や新着ありを伝える印で、ユーザーの在席状態（オンライン/離席中）を表すものではない。',
      },
      {
        id: 'b',
        refId: 'n-presence-indicator',
        ja: 'プレゼンスインジケーター（ステータスドット）',
        en: 'Status Dot (Presence Indicator)',
      },
      {
        id: 'c',
        refId: 'n-tag-chip',
        ja: 'タグ・チップ（属性ラベル）',
        en: 'Tag (Chip)',
        diffNote: 'カテゴリや属性をテキスト付きで示す角丸ラベルで、アイコン上の小さな状態点ではない。',
      },
      {
        id: 'd',
        refId: 'n-spinner',
        ja: 'スピナー（ローディングリング）',
        en: 'Spinner (Activity Indicator)',
        diffNote: '処理待機を表す回転インジケーターで、在席・稼働ステータスを色分け表示するものではない。',
      },
    ],
    explanation: '緑・黄・灰などの小さな丸点で、ユーザーやサービスの現在の接続・在席状態をひと目で伝えます。',
    phrases: [
      {
        ja: 'アバター右下にオンライン状態を示すプレゼンスインジケーターを重ねて。',
        en: 'Overlay a presence indicator on the bottom-right of the avatar for online status.',
      },
      {
        ja: '各サーバー名の横に稼働状況のステータスドットを付けて。',
        en: 'Place a status dot next to each server name to indicate availability.',
      },
    ],
  },
  {
    id: 'n-callout',
    category: '通知・状態表示',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: '処理エラーや成功などシステムイベントの結果を伝える警告枠で、文脈の補足・解説とは役割が違う。',
      },
      {
        id: 'b',
        refId: 'n-banner',
        ja: 'バナー（告知帯）',
        en: 'Banner',
        diffNote: 'ページ上端に横幅いっぱいで固定・配置する全体告知帯であり、本文中の囲み枠ではない。',
      },
      {
        id: 'c',
        refId: 'n-callout',
        ja: 'コールアウト（補足枠）',
        en: 'Callout',
      },
      {
        id: 'd',
        refId: 'n-tooltip',
        ja: 'ツールチップ',
        en: 'Tooltip',
        diffNote: 'ホバー時にだけ一時的に浮く短いラベルで、常時本文中に表示される囲み枠ではない。',
      },
    ],
    explanation: '説明文や設定画面の途中で、知っておくと便利な補足情報や注意点を淡い面と左線で際立たせる枠です。',
    phrases: [
      {
        ja: 'この注意事項を本文から分けるため、コールアウト枠で囲って。',
        en: 'Wrap this note in a callout box to separate it from the body text.',
      },
      {
        ja: '左ライン付きの補足枠で「ヒント」を追加して。',
        en: 'Add a "Tip" callout with a left accent border.',
      },
    ],
  },
  {
    id: 'n-tooltip',
    category: '通知・状態表示',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        refId: 'n-popup-tip',
        ja: 'ポップアップチップ（タップ補足）',
        en: 'Popup Tip',
        diffNote: '主にモバイルなどでタップや初回起動をきっかけに表示される補足吹き出しで、PCのホバー表示とは異なる。',
      },
      {
        id: 'b',
        refId: 'n-popover',
        ja: 'ポップオーバー',
        en: 'Popover',
        diffNote: 'クリックで開き、内部にボタンやフォームなど操作要素を含められる高機能なフローティングパネル。',
      },
      {
        id: 'c',
        refId: 'n-callout',
        ja: 'コールアウト（補足枠）',
        en: 'Callout',
        diffNote: 'ページ内に常時表示される静的な囲み枠で、要素へのホバーで出現する吹き出しではない。',
      },
      {
        id: 'd',
        refId: 'n-tooltip',
        ja: 'ツールチップ',
        en: 'Tooltip',
      },
    ],
    explanation: 'カーソルを乗せたときだけ一時的に浮かぶ、短いラベルやショートカット案内専用の軽量吹き出しです。',
    phrases: [
      {
        ja: 'アイコンボタンにホバーしたときだけツールチップで名称を出して。',
        en: 'Show a tooltip with the button label on hover.',
      },
      {
        ja: '短縮されたファイル名の上にマウスを置いたらツールチップで全文を表示して。',
        en: 'Display the full filename in a tooltip when hovering over the truncated text.',
      },
    ],
  },
  {
    id: 'n-popup-tip',
    category: '通知・状態表示',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        refId: 'n-popup-tip',
        ja: 'ポップアップチップ（タップ補足）',
        en: 'Popup Tip',
      },
      {
        id: 'b',
        refId: 'n-tooltip',
        ja: 'ツールチップ',
        en: 'Tooltip',
        diffNote: 'マウスオーバーやキーボードフォーカスで自動的に出て、カーソルを外すとすぐ消える。',
      },
      {
        id: 'c',
        refId: 'n-popover',
        ja: 'ポップオーバー',
        en: 'Popover',
        diffNote: '内部にメニューや入力欄などインタラクティブな操作要素を持つ小型パネル。',
      },
      {
        id: 'd',
        refId: 'n-coach-marks',
        ja: 'コーチマーク（段階ガイド）',
        en: 'Coach Marks',
        diffNote: '初回オンボーディングで画面を暗転し、順序立てて各機能を指し示すツアーUI。',
      },
    ],
    explanation: 'ホバーできない環境や明示的な確認向けに、「?」アイコン等をタップしたとき表示される補足吹き出しです。',
    phrases: [
      {
        ja: 'スマホでも読めるよう、料金の?アイコンをタップしたらポップアップチップを出して。',
        en: 'Open a popup tip when users tap the "?" icon next to the fee on mobile.',
      },
      {
        ja: 'ホバー非対応なので、タップ補足チップで説明を表示するようにして。',
        en: 'Use a tap-triggered popup tip instead of a hover tooltip.',
      },
    ],
  },
  {
    id: 'n-badge',
    category: '通知・状態表示',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        refId: 'n-presence-indicator',
        ja: 'プレゼンスインジケーター（ステータスドット）',
        en: 'Status Dot (Presence Indicator)',
        diffNote: '在席・稼働状態（オンライン等）を色で表す点で、未読件数や新着通知の数え上げとは別。',
      },
      {
        id: 'b',
        refId: 'n-badge',
        ja: '通知バッジ（未読ドット・件数）',
        en: 'Badge',
      },
      {
        id: 'c',
        refId: 'n-tag-chip',
        ja: 'タグ・チップ（属性ラベル）',
        en: 'Tag (Chip)',
        diffNote: '記事や項目の分類・属性を表すラベルで、アイコンに重ねて件数を示すものではない。',
      },
      {
        id: 'd',
        refId: 'n-status-bar',
        ja: 'ステータスバー（下部状態帯）',
        en: 'Status Bar',
        diffNote: '画面最下部に常駐して文字数や接続状態などを並べる帯で、角に重ねる通知印ではない。',
      },
    ],
    explanation: 'ベルアイコンやタブの右上に添えて、未読メッセージ数や新着アクションの存在を一目で伝える部品です。',
    phrases: [
      {
        ja: '受信箱タブの右上に未読件数の通知バッジを表示して。',
        en: 'Show an unread count badge on the top-right of the Inbox tab.',
      },
      {
        ja: '新着があるときだけベルアイコンに赤い未読ドットを付けて。',
        en: 'Display a red dot badge on the bell icon only when there are new notifications.',
      },
    ],
  },
  {
    id: 'n-tag-chip',
    category: '通知・状態表示',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        refId: 'n-badge',
        ja: '通知バッジ（未読ドット・件数）',
        en: 'Badge',
        diffNote: 'アイコン右上に重ねて未読件数や新着を知らせる印で、カテゴリ分類や属性表示には使わない。',
      },
      {
        id: 'b',
        refId: 'n-presence-indicator',
        ja: 'プレゼンスインジケーター（ステータスドット）',
        en: 'Status Dot (Presence Indicator)',
        diffNote: 'オンライン・退席中といった稼働状態を示す小さな色丸で、テキストの属性ラベルではない。',
      },
      {
        id: 'c',
        refId: 'n-tag-chip',
        ja: 'タグ・チップ（属性ラベル）',
        en: 'Tag (Chip)',
      },
      {
        id: 'd',
        refId: 'n-tag-input',
        ja: 'タグ入力欄',
        en: 'Tag Input',
        diffNote: 'ユーザーがテキストを入力してEnterでタグを追加・削除するフォーム部品そのもの。',
      },
    ],
    explanation: '記事のカテゴリやタスクの属性などを、コンパクトなピル型のラベルとして一覧表示・選択に使う部品です。',
    phrases: [
      {
        ja: '各カードの下にカテゴリ名を表すタグ・チップを並べて。',
        en: 'Display category tags as chips along the bottom of each card.',
      },
      {
        ja: '選択済みのフィルター条件を×ボタン付きのチップで表示して。',
        en: 'Show active filter criteria as dismissible chips.',
      },
    ],
  },
  {
    id: 'n-progress-bar',
    category: '通知・状態表示',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        refId: 'n-meter',
        ja: 'メーター（水準ゲージ）',
        en: 'Meter (Gauge)',
        diffNote: '容量使用率やスコアなど「現在の水準」を静的に表す棒で、完了へ向かう進捗アニメーションではない。',
      },
      {
        id: 'b',
        refId: 'n-stepper',
        ja: 'ステッパー（手順インジケーター）',
        en: 'Stepper',
        diffNote: '「1.入力 → 2.確認 → 3.完了」のような離散的な段階を示す部品で、連続的な％進捗とは異なる。',
      },
      {
        id: 'c',
        refId: 'n-spinner',
        ja: 'スピナー（ローディングリング）',
        en: 'Spinner (Activity Indicator)',
        diffNote: '残り割合が分からないときに回転で待機だけを示すもので、達成率を棒で可視化しない。',
      },
      {
        id: 'd',
        refId: 'n-progress-bar',
        ja: 'プログレスバー（進捗棒）',
        en: 'Progress Bar',
      },
    ],
    explanation: 'タスクの進行度合いやファイル転送の完了割合を、水平トラック上の塗り幅で直感的に示します。',
    phrases: [
      {
        ja: 'アップロード中は完了パーセント付きのプログレスバーを出して。',
        en: 'Show a progress bar with percentage while the file is uploading.',
      },
      {
        ja: 'データ移行の進捗が分かるよう上部に細い進捗棒を入れて。',
        en: 'Add a slim progress bar at the top to track the migration.',
      },
    ],
  },
  {
    id: 'n-spinner',
    category: '通知・状態表示',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        refId: 'n-spinner',
        ja: 'スピナー（ローディングリング）',
        en: 'Spinner (Activity Indicator)',
      },
      {
        id: 'b',
        refId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
        diffNote: '読み込み後の画面レイアウトを模した灰色の仮枠を出す方式で、単体の回転リングではない。',
      },
      {
        id: 'c',
        refId: 'n-progress-bar',
        ja: 'プログレスバー（進捗棒）',
        en: 'Progress Bar',
        diffNote: '完了までの割合を直線バーの伸びで示す部品で、不確定な短時間の待機表現とは異なる。',
      },
      {
        id: 'd',
        refId: 'n-text-shimmer',
        ja: 'テキストシマー（文字光沢）',
        en: 'Text Shimmer',
        diffNote: 'テキスト自体に光が流れる表現で、回転する円形インジケーターとは別物。',
      },
    ],
    explanation: 'ボタン内や画面中央で回転し、処理が進んでいること・フリーズしていないことを伝える待機表示です。',
    phrases: [
      {
        ja: '送信ボタンをクリックしたら、テキストの横にスピナーを出して二重押しを防いで。',
        en: 'Show a spinner inside the submit button while sending to prevent double clicks.',
      },
      {
        ja: 'API応答待ちの間は中央にローディングリングを表示して。',
        en: 'Display an activity indicator in the center while waiting for the API response.',
      },
    ],
  },
  {
    id: 'n-empty-state',
    category: '通知・状態表示',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        refId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
        diffNote: 'データ取得中の「まだ届いていない状態」の仮枠であり、0件が確定した後の案内画面ではない。',
      },
      {
        id: 'b',
        refId: 'n-empty-state',
        ja: 'エンプティステート（空状態画面）',
        en: 'Empty State',
      },
      {
        id: 'c',
        refId: 'n-placeholder',
        ja: 'プレースホルダー（薄字入力例）',
        en: 'Placeholder',
        diffNote: '空のテキスト入力欄の中に薄く表示する記入例で、リスト領域全体の空状態デザインではない。',
      },
      {
        id: 'd',
        refId: 'n-suggested-prompts',
        ja: 'サジェストプロンプト（質問候補）',
        en: 'Suggested Prompts',
        diffNote: 'チャット等の初回に表示するワンクリック入力候補群で、0件理由を伝える状態画面そのものではない。',
      },
    ],
    explanation: 'データがないとき真っ白にして不安にさせず、「まだ項目がありません」と行動ボタンで次の一歩を示します。',
    phrases: [
      {
        ja: '検索結果が0件のときは「条件をリセット」ボタン付きのエンプティステートを出して。',
        en: 'Show an empty state with a "Reset filters" button when search returns no results.',
      },
      {
        ja: 'プロジェクト未作成時の空状態画面に新規作成CTAを置いて。',
        en: 'Include a primary "Create project" CTA in the empty state view.',
      },
    ],
  },
  {
    id: 'n-placeholder',
    category: '通知・状態表示',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        refId: 'n-empty-state',
        ja: 'エンプティステート（空状態画面）',
        en: 'Empty State',
        diffNote: '一覧やパネル全体が0件であることを示す案内表示で、入力フィールド内の薄字例ではない。',
      },
      {
        id: 'b',
        refId: 'n-helper-text',
        ja: 'ヘルパーテキスト（入力補足）',
        en: 'Helper Text',
        diffNote: '入力欄の外（直下）に常時表示される説明文で、文字を打つと消えてしまう薄字例ではない。',
      },
      {
        id: 'c',
        refId: 'n-placeholder',
        ja: 'プレースホルダー（薄字入力例）',
        en: 'Placeholder',
      },
      {
        id: 'd',
        refId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
        diffNote: '読み込み中にデータ構造を仮表示する灰色のブロックで、入力欄の記入例とは別物。',
      },
    ],
    explanation: '空の入力欄の内側に薄いグレーで配置し、「例: name@example.com」のように期待される形式を示します。',
    phrases: [
      {
        ja: 'メール入力欄のプレースホルダーに「taro@example.com」を入れて。',
        en: 'Set the email input placeholder to "taro@example.com".',
      },
      {
        ja: '入力を始めると消えるので、大事な条件はプレースホルダー以外に書いて。',
        en: 'Avoid putting critical requirements in the placeholder since it disappears when typing.',
      },
    ],
  },
  {
    id: 'n-helper-text',
    category: '通知・状態表示',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        refId: 'n-placeholder',
        ja: 'プレースホルダー（薄字入力例）',
        en: 'Placeholder',
        diffNote: '入力欄の内側にあり文字を入力すると消えてしまうため、常に読ませたい制約には不向き。',
      },
      {
        id: 'b',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: 'エラー発生や処理結果を強い色・枠で知らせる通知で、通常の入力ガイド小文字とは異なる。',
      },
      {
        id: 'c',
        refId: 'n-tooltip',
        ja: 'ツールチップ',
        en: 'Tooltip',
        diffNote: 'ホバーしないと見えない吹き出しで、入力欄の直下に常時露出する補足説明ではない。',
      },
      {
        id: 'd',
        refId: 'n-helper-text',
        ja: 'ヘルパーテキスト（入力補足）',
        en: 'Helper Text',
      },
    ],
    explanation: '入力中でも消えないようフィールドの外（直下）に置く、小さな補足・制約ガイドのテキストです。',
    phrases: [
      {
        ja: 'パスワード欄の下に「8文字以上・英数字混在」のヘルパーテキストを常時表示して。',
        en: 'Add persistent helper text below the password field specifying the length requirement.',
      },
      {
        ja: '入力後にルールを見失わないよう、ヘルパーテキストを下に添えて。',
        en: 'Place helper text underneath so users can still read the rule while typing.',
      },
    ],
  },
  {
    id: 'n-password-strength-meter',
    category: '通知・状態表示',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        refId: 'n-password-strength-meter',
        ja: 'パスワード強度メーター',
        en: 'Password Strength Meter',
      },
      {
        id: 'b',
        refId: 'n-meter',
        ja: 'メーター（水準ゲージ）',
        en: 'Meter (Gauge)',
        diffNote: 'ストレージ使用量やバッテリー残量など一般的な水準値を示す部品で、安全度判定ラベルは伴わない。',
      },
      {
        id: 'c',
        refId: 'n-progress-bar',
        ja: 'プログレスバー（進捗棒）',
        en: 'Progress Bar',
        diffNote: '処理の完了率（0〜100%）を表す棒で、パスワードの「弱・普通・強」といった質的評価ではない。',
      },
      {
        id: 'd',
        refId: 'n-inline-alert',
        ja: 'インラインアラート',
        en: 'Inline Alert',
        diffNote: '送信後のエラーや警告を文章で知らせる枠であり、段階的な強度バーではない。',
      },
    ],
    explanation: '入力文字数や文字種に応じてバーの色と本数・強度ラベルが即時変化し、安全な設定を促すメーターです。',
    phrases: [
      {
        ja: '新規登録フォームのパスワード欄の下にパスワード強度メーターを追加して。',
        en: 'Add a password strength meter below the password field on the signup form.',
      },
      {
        ja: '「弱・中・強」のラベルが色付きのバーと一緒に変わるようにして。',
        en: 'Update the "Weak / Medium / Strong" label alongside the segmented bar.',
      },
    ],
  },
  {
    id: 'n-autosave-indicator',
    category: '通知・状態表示',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        refId: 'n-toast',
        ja: 'トースト（スナックバー）',
        en: 'Toast (Snackbar)',
        diffNote: '保存のたびに画面端に浮き出て消えると煩わしくなるため、頻繁な自動保存には不向き。',
      },
      {
        id: 'b',
        refId: 'n-autosave-indicator',
        ja: 'オートセーブ状態表示',
        en: 'Autosave Indicator',
      },
      {
        id: 'c',
        refId: 'n-status-bar',
        ja: 'ステータスバー（下部状態帯）',
        en: 'Status Bar',
        diffNote: '文字数・行番号・エンコードなど多様な情報を並べる画面最下部の帯全体を指す。',
      },
      {
        id: 'd',
        refId: 'n-spinner',
        ja: 'スピナー（ローディングリング）',
        en: 'Spinner (Activity Indicator)',
        diffNote: '回転中しか表現できず、「いつ保存されたか」「オフラインで未保存か」の常駐表示には足りない。',
      },
    ],
    explanation: 'エディタの隅などに小さく配置し、作業を邪魔せずに「保存済み」「同期中」などの安心感を返します。',
    phrases: [
      {
        ja: 'ヘッダー右上に控えめなオートセーブ状態表示（「保存済み」）を出して。',
        en: 'Place a subtle autosave indicator ("Saved") in the top-right header.',
      },
      {
        ja: '編集直後は「保存中…」、完了したら「10:42 保存済み」に切り替えて。',
        en: 'Switch the autosave status from "Saving..." to "Saved at 10:42".',
      },
    ],
  },
  {
    id: 'n-backdrop',
    category: '通知・状態表示',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        refId: 'n-scroll-edge-fade',
        ja: 'スクロールエッジフェード（スクロールシャドウ）',
        en: 'Scroll-Edge Fade (Scroll Shadow)',
        diffNote: 'スクロール領域の端だけをぼかして続きを示す表現で、画面全体を暗転して遮断する層ではない。',
      },
      {
        id: 'b',
        refId: 'n-lightbox',
        ja: 'ライトボックス',
        en: 'Lightbox',
        diffNote: '画像を拡大閲覧するためのビューアーUI全体を指し、背面の暗転膜そのものの名称ではない。',
      },
      {
        id: 'c',
        refId: 'n-backdrop',
        ja: 'バックドロップ（背景暗転層）',
        en: 'Backdrop (Scrim)',
      },
      {
        id: 'd',
        refId: 'n-modal-dialog',
        ja: 'モーダルダイアログ',
        en: 'Modal Dialog',
        diffNote: '暗転層の上に乗る手前のダイアログ本体であり、背後を覆う膜とはレイヤーが違う。',
      },
    ],
    explanation: 'ダイアログやドロワーの裏側全体に重ねる半透明の暗い層で、背面のクリックを遮断しつつ主題を際立たせます。',
    phrases: [
      {
        ja: 'モーダルのバックドロップをクリックしたら閉じるようにして。',
        en: 'Close the modal when the user clicks on the backdrop.',
      },
      {
        ja: '背景の暗転層（スクリム）を少し濃くしてドロワーを見やすくして。',
        en: 'Darken the scrim behind the drawer to improve foreground contrast.',
      },
    ],
  },
  {
    id: 'n-status-bar',
    category: '通知・状態表示',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        refId: 'n-path-bar',
        ja: 'パスバー（パンくず階層バー）',
        en: 'Path Bar',
        diffNote: '現在のファイルやフォルダの階層位置を示す専用バーで、文字数や接続状態などの総合帯ではない。',
      },
      {
        id: 'b',
        refId: 'n-banner',
        ja: 'バナー（告知帯）',
        en: 'Banner',
        diffNote: 'ページ上部に臨時で出してユーザーに注意を促す告知帯で、常時下部に並ぶ作業情報帯ではない。',
      },
      {
        id: 'c',
        refId: 'n-autosave-indicator',
        ja: 'オートセーブ状態表示',
        en: 'Autosave Indicator',
        diffNote: '「保存中／保存済み」の1項目だけを示す部品で、アプリ下端の横長バー全体ではない。',
      },
      {
        id: 'd',
        refId: 'n-status-bar',
        ja: 'ステータスバー（下部状態帯）',
        en: 'Status Bar',
      },
    ],
    explanation: '作業画面の下端に細く固定され、現在の編集状態や環境情報をひと目で確認できる情報バーです。',
    phrases: [
      {
        ja: 'エディタの最下部にステータスバーを付けて、文字数とカーソル位置を表示して。',
        en: 'Add a status bar at the bottom of the editor showing character count and cursor position.',
      },
      {
        ja: '下部状態帯の右側にズーム率と同期ステータスを並べて。',
        en: 'Place zoom level and sync status on the right side of the bottom status bar.',
      },
    ],
  },
];
