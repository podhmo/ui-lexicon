import type { GeneratedQuizQuestion } from './generatedTypes';

export const MOTION_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-odometer',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: '各桁が縦方向のドラムのように回転・スライドして目的の数値に揃う演出は？',
    correctOptionId: 'a',
    description:
      'オドメーター（Odometer）は、車の走行距離計のように各桁の数字列を縦方向にロールさせて切り替える数値トランジションです。',
    options: [
      {
        id: 'a',
        termId: 'n-odometer',
        ja: 'オドメーター（ドラムロール数値）',
        en: 'Odometer',
      },
      {
        id: 'b',
        termId: 'n-count-up',
        ja: 'カウントアップ',
        en: 'Count-Up',
        diffNote: '桁ごとの縦ロールではなく、同じテキスト枠の数値そのものが連続的に増加します。',
      },
      {
        id: 'c',
        termId: 'n-flip-clock',
        ja: 'フリップクロック（めくり数値）',
        en: 'Flip Clock',
        diffNote: '連続した縦ドラム回転ではなく、上下二分割のパネルがパタンと折り返してめくれます。',
      },
      {
        id: 'd',
        termId: 'n-text-scramble',
        ja: 'テキストスクランブル（復号演出）',
        en: 'Text Scramble (Decode Effect)',
        diffNote: '数字の縦スライドではなく、ランダムな記号や文字が高速に置換されて確定します。',
      },
    ],
    phrases: [
      {
        ja: '売上のKPIカードに、桁ごとに縦ロールするオドメーター演出を入れてください。',
        en: 'Add an odometer rolling-digit effect to the revenue KPI counter.',
      },
      {
        ja: '数値更新時はカウントアップではなく、ドラムロールで切り替わるようにして。',
        en: 'Animate number updates with a vertical odometer drum roll instead of a plain count-up.',
      },
    ],
  },
  {
    id: 'n-count-up',
    category: 'motion',
    difficulty: 'beginner',
    prompt: '0などの初期値から目標の数値まで、イージングをかけて連続的に増加させる演出は？',
    correctOptionId: 'b',
    description:
      'カウントアップ（Count-Up）は、表示領域に収まった際などに数値を0から目標値まで滑らかに増やして見せ、達成感や規模感を強調します。',
    options: [
      {
        id: 'a',
        termId: 'n-odometer',
        ja: 'オドメーター（ドラムロール数値）',
        en: 'Odometer',
        diffNote: '桁ごとに数字ストリップが縦にスライドするのではなく、数値自体を補間して書き換えます。',
      },
      {
        id: 'b',
        termId: 'n-count-up',
        ja: 'カウントアップ',
        en: 'Count-Up',
      },
      {
        id: 'c',
        termId: 'n-flip-clock',
        ja: 'フリップクロック（めくり数値）',
        en: 'Flip Clock',
        diffNote: '立体的なめくりカード演出ではなく、平面テキストの数値インクリメントです。',
      },
      {
        id: 'd',
        termId: 'n-rotating-words',
        ja: 'ローテーティングワーズ（単語切替）',
        en: 'Rotating Words',
        diffNote: '複数の語句を周期的に入れ替える演出であり、数値の連続増加ではありません。',
      },
    ],
    phrases: [
      {
        ja: '導入社数の数字はスクロール表示時に0からカウントアップさせてください。',
        en: 'Trigger a count-up animation from 0 when the customer stat enters the viewport.',
      },
      {
        ja: '合計金額は後半に向けて減速するイージングでカウントアップして。',
        en: 'Count up the total amount using an ease-out timing curve.',
      },
    ],
  },
  {
    id: 'n-hover-lift',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'ポインタを重ねた際、要素がわずかに上へ浮き上がり影が強まるインタラクションは？',
    correctOptionId: 'c',
    description:
      'ホバーリフト（Hover Lift）は、`translateY(-Npx)` と `box-shadow` の拡張を組み合わせ、カードやボタンが手前に浮く物理的な反応を示します。',
    options: [
      {
        id: 'a',
        termId: 'n-hover-highlight',
        ja: 'ホバーハイライト',
        en: 'Hover Highlight',
        diffNote: '背景色や枠線の色変化が中心で、要素の位置移動や影による浮き上がりは伴いません。',
      },
      {
        id: 'b',
        termId: 'n-cursor-spotlight',
        ja: 'カーソルスポットライト',
        en: 'Cursor Spotlight',
        diffNote: 'カーソル座標を追従する光のグラデーションではなく、要素全体の垂直リフトと影変化です。',
      },
      {
        id: 'c',
        termId: 'n-hover-lift',
        ja: 'ホバーリフト',
        en: 'Hover Lift',
      },
      {
        id: 'd',
        termId: 'n-spring-animation',
        ja: 'スプリングアニメーション（バネ挙動）',
        en: 'Spring Animation',
        diffNote: '物理演算の減衰モデル全般を指す用語で、ホバー時に浮くUIパターン固有の名前ではありません。',
      },
    ],
    phrases: [
      {
        ja: '商品カードにホバーリフトを追加して、4pxほど浮き上がらせてください。',
        en: 'Add a subtle hover lift to the product cards so they rise about 4px with a deeper shadow.',
      },
      {
        ja: 'クリックできるカードだと分かるよう、カーソルを乗せたら軽くリフトさせて。',
        en: 'Give clickable cards a hover-lift effect on pointer hover to signal interactivity.',
      },
    ],
  },
  {
    id: 'n-cursor-spotlight',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: 'マウスポインタの位置に追従して、カード表面や背景が丸く淡く照らされる演出は？',
    correctOptionId: 'd',
    description:
      'カーソルスポットライト（Cursor Spotlight）は、ポインタ座標に合わせて放射グラデーションを移動させ、ダークUIの奥行きや質感を演出します。',
    options: [
      {
        id: 'a',
        termId: 'n-hover-lift',
        ja: 'ホバーリフト',
        en: 'Hover Lift',
        diffNote: '要素自体が上へ浮き上がる変化ではなく、ポインタ座標を追う局所的な光の演出です。',
      },
      {
        id: 'b',
        termId: 'n-hover-highlight',
        ja: 'ホバーハイライト',
        en: 'Hover Highlight',
        diffNote: '要素全体が一様に色変更されるのではなく、カーソル周辺だけが放射状に照らされます。',
      },
      {
        id: 'c',
        termId: 'n-text-shimmer',
        ja: 'テキストシマー（光沢走り文字）',
        en: 'Text Shimmer',
        diffNote: '文字の上を自動で光沢が走る演出で、ポインタ座標への追従はしません。',
      },
      {
        id: 'd',
        termId: 'n-cursor-spotlight',
        ja: 'カーソルスポットライト',
        en: 'Cursor Spotlight',
      },
    ],
    phrases: [
      {
        ja: 'ダークテーマの機能カードにカーソルスポットライトを付けて質感を上げてください。',
        en: 'Add a cursor spotlight glow that tracks the pointer across the dark feature cards.',
      },
      {
        ja: 'ボーダーと背景の両方がマウス位置の周りで淡く光るスポットライト演出にして。',
        en: 'Use a subtle radial cursor spotlight on both the card surface and border.',
      },
    ],
  },
  {
    id: 'n-text-shimmer',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: 'テキストの塗りの中を、明るい光沢の帯が横方向へ滑らかに走り抜ける演出は？',
    correctOptionId: 'a',
    description:
      'テキストシマー（Text Shimmer）は、`background-clip: text` と移動する線形グラデーションで、文字自体に光が流れるような質感を与えます。',
    options: [
      {
        id: 'a',
        termId: 'n-text-shimmer',
        ja: 'テキストシマー（光沢走り文字）',
        en: 'Text Shimmer',
      },
      {
        id: 'b',
        termId: 'n-typewriter',
        ja: 'タイプライター演出',
        en: 'Typewriter Effect',
        diffNote: '文字を1文字ずつ出現させる演出ではなく、表示済みの文字上を光沢が通過します。',
      },
      {
        id: 'c',
        termId: 'n-rotating-words',
        ja: 'ローテーティングワーズ（単語切替）',
        en: 'Rotating Words',
        diffNote: '単語そのものを切り替える演出ではなく、同じ文字列の輝きが移動します。',
      },
      {
        id: 'd',
        termId: 'n-text-scramble',
        ja: 'テキストスクランブル（復号演出）',
        en: 'Text Scramble (Decode Effect)',
        diffNote: '文字コードがランダムに変化する演出ではなく、グラデーションの光沢スイープです。',
      },
    ],
    phrases: [
      {
        ja: 'AIの「考え中…」ラベルにテキストシマーをかけて待機中を表現してください。',
        en: 'Apply a text shimmer effect to the "Thinking..." status label.',
      },
      {
        ja: '見出しのキーワードだけに控えめな光沢が走るテキストシマーを入れて。',
        en: 'Add a subtle looping text shimmer highlight to the headline keyword.',
      },
    ],
  },
  {
    id: 'n-marquee',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'ロゴやテキストの列が途切れずに一定速度で横方向へ無限ループする演出は？',
    correctOptionId: 'b',
    description:
      'マーキー（Marquee）は、同一トラックを複製して連続スクロールさせることで、導入企業ロゴ帯やニュースティッカーを途切れなく流します。',
    options: [
      {
        id: 'a',
        termId: 'n-carousel',
        ja: 'カルーセル',
        en: 'Carousel',
        diffNote: 'ユーザーが矢印やスワイプで1枚ずつ送るUIではなく、自動・連続の無限ループ帯です。',
      },
      {
        id: 'b',
        termId: 'n-marquee',
        ja: 'マーキー（無限横スクロール）',
        en: 'Marquee',
      },
      {
        id: 'c',
        termId: 'n-scroll-edge-fade',
        ja: 'スクロールエッジフェード',
        en: 'Scroll Edge Fade',
        diffNote: 'スクロール領域の端を透明にぼかすマスク処理で、要素を流す動きそのものではありません。',
      },
      {
        id: 'd',
        termId: 'n-parallax-scrolling',
        ja: 'パララックススクロール（視差演出）',
        en: 'Parallax Scrolling',
        diffNote: '縦スクロール量に応じた層ごとの速度差であり、一定速度の横ループ帯ではありません。',
      },
    ],
    phrases: [
      {
        ja: '導入企業のロゴ一覧を、ホバーで一時停止する無限マーキーにしてください。',
        en: 'Turn the partner logo strip into an infinite horizontal marquee that pauses on hover.',
      },
      {
        ja: '左右の端で途切れないよう、コピーを連結したマーキーで流して。',
        en: 'Loop the announcement ticker seamlessly as a continuous marquee.',
      },
    ],
  },
  {
    id: 'n-flip-clock',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: '上下に分割された数字パネルの中央を軸に、上の半分がパタンと下へめくれる演出は？',
    correctOptionId: 'c',
    description:
      'フリップクロック（Flip Clock）は、空港のパタパタ表示盤や置き時計のように、中央のヒンジを軸にした3D回転で数字を切り替えます。',
    options: [
      {
        id: 'a',
        termId: 'n-odometer',
        ja: 'オドメーター（ドラムロール数値）',
        en: 'Odometer',
        diffNote: '数字列が縦方向に滑って移動するのではなく、分割パネルが折り畳まれるように回転します。',
      },
      {
        id: 'b',
        termId: 'n-count-up',
        ja: 'カウントアップ',
        en: 'Count-Up',
        diffNote: '単一テキストの連続増加ではなく、物理的なカードめくり表現を伴います。',
      },
      {
        id: 'c',
        termId: 'n-flip-clock',
        ja: 'フリップクロック（めくり数値）',
        en: 'Flip Clock',
      },
      {
        id: 'd',
        termId: 'n-text-scramble',
        ja: 'テキストスクランブル（復号演出）',
        en: 'Text Scramble (Decode Effect)',
        diffNote: 'ランダム文字の復号演出ではなく、中央スプリット付きの機械式フリップです。',
      },
    ],
    phrases: [
      {
        ja: 'セール終了までのカウントダウンをフリップクロック風にしてください。',
        en: 'Style the sale countdown timer as a split-flap flip clock.',
      },
      {
        ja: '秒が切り替わるたびに上の半分が折れ曲がってめくれる演出を入れて。',
        en: 'Animate each digit change with a top-half folding flip-clock transition.',
      },
    ],
  },
  {
    id: 'n-hover-highlight',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'ポインタを重ねた項目だけ背景色や文字色が変わり、選択候補を明確にする反応は？',
    correctOptionId: 'd',
    description:
      'ホバーハイライト（Hover Highlight）は、リスト行やメニュー項目上で背景のティントやコントラストを切り替え、現在のターゲットを即座に示します。',
    options: [
      {
        id: 'a',
        termId: 'n-hover-lift',
        ja: 'ホバーリフト',
        en: 'Hover Lift',
        diffNote: '上方向の移動やドロップシャドウの増強ではなく、平らな状態での色強調が主体です。',
      },
      {
        id: 'b',
        termId: 'n-cursor-spotlight',
        ja: 'カーソルスポットライト',
        en: 'Cursor Spotlight',
        diffNote: 'カーソル位置を追う円形の光ではなく、行・項目全体が一様にハイライトされます。',
      },
      {
        id: 'c',
        termId: 'ba-focus-ring',
        ja: 'フォーカスリング',
        en: 'Focus Ring',
        diffNote: '主にキーボード操作時の輪郭アウトラインで、ポインタホバー時の面の色変化とは異なります。',
      },
      {
        id: 'd',
        termId: 'n-hover-highlight',
        ja: 'ホバーハイライト',
        en: 'Hover Highlight',
      },
    ],
    phrases: [
      {
        ja: 'テーブルの各行に薄いグレーのホバーハイライトを入れて視認性を上げてください。',
        en: 'Add a subtle background hover highlight to each table row for readability.',
      },
      {
        ja: 'ドロップダウンの候補にカーソルを乗せたとき、背景色が即座に切り替わるようにして。',
        en: 'Highlight dropdown menu items on hover with a crisp background tint.',
      },
    ],
  },
  {
    id: 'n-typewriter',
    category: 'motion',
    difficulty: 'beginner',
    prompt: '点滅カーソルを先頭に、テキストが1文字ずつ順番に打ち込まれるように表示される演出は？',
    correctOptionId: 'a',
    description:
      'タイプライター演出（Typewriter Effect）は、キーボード入力や端末出力を想起させ、チャット応答やヒーロー見出しの視線誘導に使われます。',
    options: [
      {
        id: 'a',
        termId: 'n-typewriter',
        ja: 'タイプライター演出',
        en: 'Typewriter Effect',
      },
      {
        id: 'b',
        termId: 'n-text-shimmer',
        ja: 'テキストシマー（光沢走り文字）',
        en: 'Text Shimmer',
        diffNote: '最初から全文字が見えた状態で光沢が走る演出で、1文字ずつの出現ではありません。',
      },
      {
        id: 'c',
        termId: 'n-text-scramble',
        ja: 'テキストスクランブル（復号演出）',
        en: 'Text Scramble (Decode Effect)',
        diffNote: 'ノイズ文字がランダムに置き換わりながら解読されるのではなく、末尾に文字が追記されます。',
      },
      {
        id: 'd',
        termId: 'n-rotating-words',
        ja: 'ローテーティングワーズ（単語切替）',
        en: 'Rotating Words',
        diffNote: '単語単位で差し替わる表現であり、文字を1文字ずつタイプする演出ではありません。',
      },
    ],
    phrases: [
      {
        ja: 'コードエディタのデモ見出しを、点滅カーソル付きのタイプライター演出にしてください。',
        en: 'Reveal the demo headline with a typewriter effect and blinking caret.',
      },
      {
        ja: '説明文が左から1文字ずつ打ち出されるような速度に調整して。',
        en: 'Tune the typewriter cadence so characters appear cleanly one by one.',
      },
    ],
  },
  {
    id: 'n-rotating-words',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: '見出しの一部スロットで、複数の候補単語が一定間隔で縦スライド等により切り替わる演出は？',
    correctOptionId: 'b',
    description:
      'ローテーティングワーズ（Rotating Words）は、「もっと [速く / 安全に / 簡単に]」のように固定文の一部だけを循環切替し、複数の価値を簡潔に伝えます。',
    options: [
      {
        id: 'a',
        termId: 'n-typewriter',
        ja: 'タイプライター演出',
        en: 'Typewriter Effect',
        diffNote: '1文字ずつ打って消すのではなく、単語全体がスロット内で入れ替わります。',
      },
      {
        id: 'b',
        termId: 'n-rotating-words',
        ja: 'ローテーティングワーズ（単語切替）',
        en: 'Rotating Words',
      },
      {
        id: 'c',
        termId: 'n-text-shimmer',
        ja: 'テキストシマー（光沢走り文字）',
        en: 'Text Shimmer',
        diffNote: '文字色の上を光が流れる演出で、表示される単語自体は変わりません。',
      },
      {
        id: 'd',
        termId: 'n-marquee',
        ja: 'マーキー（無限横スクロール）',
        en: 'Marquee',
        diffNote: '長い帯が横方向に流れ続けるのではなく、文中の1枠で単語が切り替わります。',
      },
    ],
    phrases: [
      {
        ja: 'キャッチコピーの形容詞部分を、3つの単語が順に回るローテーティングワーズにしてください。',
        en: 'Cycle the adjective in the hero headline through three options using rotating words.',
      },
      {
        ja: '切替時にガタつかないよう、最大文字幅を確保したスロットで単語を切り替えて。',
        en: 'Reserve width for the longest word so the rotating-words slot never shifts the layout.',
      },
    ],
  },
  {
    id: 'n-text-scramble',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: 'ランダムな記号や英数字が高速に入れ替わり、徐々に正解の文字列へ復号・確定する演出は？',
    correctOptionId: 'c',
    description:
      'テキストスクランブル（Text Scramble / Decode Effect）は、暗号解読のようなグリッチ感を演出し、テック系ブランドやホバー時のラベル変化に多用されます。',
    options: [
      {
        id: 'a',
        termId: 'n-typewriter',
        ja: 'タイプライター演出',
        en: 'Typewriter Effect',
        diffNote: '空の位置から正しい文字が1つずつ並ぶのではなく、ダミー文字が置換されて確定します。',
      },
      {
        id: 'b',
        termId: 'n-odometer',
        ja: 'オドメーター（ドラムロール数値）',
        en: 'Odometer',
        diffNote: '連続した数字ストリップの縦スライドではなく、文字ごとのランダム置換です。',
      },
      {
        id: 'c',
        termId: 'n-text-scramble',
        ja: 'テキストスクランブル（復号演出）',
        en: 'Text Scramble (Decode Effect)',
      },
      {
        id: 'd',
        termId: 'n-text-shimmer',
        ja: 'テキストシマー（光沢走り文字）',
        en: 'Text Shimmer',
        diffNote: '文字列を変えずに光沢を走らせる演出で、記号ノイズの復号ではありません。',
      },
    ],
    phrases: [
      {
        ja: 'ナビゲーション項目をホバーした際、テキストスクランブルで文字が復号されるようにして。',
        en: 'Trigger a short text-scramble decode effect when hovering navigation links.',
      },
      {
        ja: 'ロード直後にランダム記号から本来のタイトルへ収束する演出を入れてください。',
        en: 'Use a text scramble animation to decode the title from random glyphs on mount.',
      },
    ],
  },
  {
    id: 'n-parallax-scrolling',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'スクロール量に応じて背景・中景・前景が異なる速度で動き、奥行きを生む演出は？',
    correctOptionId: 'd',
    description:
      'パララックススクロール（Parallax Scrolling）は、視差効果を利用して画面に層構造と立体的な奥行きを与えます。',
    options: [
      {
        id: 'a',
        termId: 'n-scroll-reveal',
        ja: 'スクロールリビール（順次フェード表示）',
        en: 'Scroll Reveal',
        diffNote: '要素がビューポートに入った瞬間のフェード出現ではなく、層ごとの相対移動速度差です。',
      },
      {
        id: 'b',
        termId: 'n-stacking-cards',
        ja: 'スタッキングカード',
        en: 'Stacking Cards',
        diffNote: '固定されたカードの上に次のカードが重なり積もる構成で、遠近レイヤーの視差とは異なります。',
      },
      {
        id: 'c',
        termId: 'n-marquee',
        ja: 'マーキー（無限横スクロール）',
        en: 'Marquee',
        diffNote: 'スクロール連動の奥行き表現ではなく、自動再生される無限の横流れ帯です。',
      },
      {
        id: 'd',
        termId: 'n-parallax-scrolling',
        ja: 'パララックススクロール（視差演出）',
        en: 'Parallax Scrolling',
      },
    ],
    phrases: [
      {
        ja: '背景の装飾レイヤーを前景より遅く動かして、控えめなパララックススクロールにしてください。',
        en: 'Move the background layer slower than the foreground for a subtle parallax scrolling effect.',
      },
      {
        ja: '酔わないよう、視差の移動量は抑えめのパララックスに調整して。',
        en: 'Keep the parallax offset restrained so scrolling feels smooth without motion fatigue.',
      },
    ],
  },
  {
    id: 'n-scroll-reveal',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'スクロールして画面内に入った要素から、フェードインや下からのスライドで順次現れる演出は？',
    correctOptionId: 'a',
    description:
      'スクロールリビール（Scroll Reveal）は、Intersection Observer 等で可視化を検知し、コンテンツをリズミカルに提示します。',
    options: [
      {
        id: 'a',
        termId: 'n-scroll-reveal',
        ja: 'スクロールリビール（順次フェード表示）',
        en: 'Scroll Reveal',
      },
      {
        id: 'b',
        termId: 'n-parallax-scrolling',
        ja: 'パララックススクロール（視差演出）',
        en: 'Parallax Scrolling',
        diffNote: 'スクロール量に比例して常時レイヤーがずれるのではなく、入画面時の1回限りの登場演出です。',
      },
      {
        id: 'c',
        termId: 'n-stacking-cards',
        ja: 'スタッキングカード',
        en: 'Stacking Cards',
        diffNote: 'カードを順番に重ねて積む固定スクロールUIではなく、各要素のフェード表示です。',
      },
      {
        id: 'd',
        termId: 'n-skeleton-screen',
        ja: 'スケルトンスクリーン',
        en: 'Skeleton Screen',
        diffNote: '通信待機中のプレースホルダー表示で、スクロール到達に応じた登場演出ではありません。',
      },
    ],
    phrases: [
      {
        ja: '機能紹介の各カードを、スクロールリビールで少しずつ時差表示させてください。',
        en: 'Stagger the feature cards in with a scroll-reveal fade and slight upward shift.',
      },
      {
        ja: '1回表示されたら非表示に戻らないよう、スクロールリビールは once で設定して。',
        en: 'Trigger the scroll reveal only once per section so content stays visible on scroll back.',
      },
    ],
  },
  {
    id: 'n-hide-on-scroll-header',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: '下へスクロールすると画面外へ隠れ、上へ少し戻すと再び現れるヘッダーは？',
    correctOptionId: 'b',
    description:
      'ハイドオンスクロールヘッダー（Hide-on-Scroll Header）は、閲覧中の画面占有面積を減らしつつ、戻る操作で即座にナビゲーションへアクセスできる挙動です。',
    options: [
      {
        id: 'a',
        termId: 'n-sticky-header',
        ja: 'スティッキーヘッダー',
        en: 'Sticky Header',
        diffNote: '常に上端に貼り付いて表示され続けるのに対し、下スクロール時に自動的に隠れます。',
      },
      {
        id: 'b',
        termId: 'n-hide-on-scroll-header',
        ja: 'ハイドオンスクロールヘッダー',
        en: 'Hide-on-Scroll Header',
      },
      {
        id: 'c',
        termId: 'n-floating-navbar',
        ja: 'フローティングナビバー',
        en: 'Floating Navbar',
        diffNote: '外周に余白を取って浮かせる見た目上のスタイルで、スクロール方向の出し入れ挙動とは別軸です。',
      },
      {
        id: 'd',
        termId: 'n-scroll-reveal',
        ja: 'スクロールリビール（順次フェード表示）',
        en: 'Scroll Reveal',
        diffNote: '本文要素の初回表示演出ではなく、固定ヘッダーの表示・非表示切替です。',
      },
    ],
    phrases: [
      {
        ja: 'モバイルでは閲覧領域を広げるため、ハイドオンスクロールヘッダーを採用してください。',
        en: 'Use a hide-on-scroll header on mobile to maximize reading space.',
      },
      {
        ja: '下にスクロールしたら隠し、上方向へ戻した瞬間にヘッダーを再表示させて。',
        en: 'Slide the header out while scrolling down and bring it back immediately on scroll up.',
      },
    ],
  },
  {
    id: 'n-spring-animation',
    category: 'motion',
    difficulty: 'intermediate',
    prompt: '目標位置をわずかに通り越してから弾んで収束する、バネ物理に基づくアニメーションは？',
    correctOptionId: 'c',
    description:
      'スプリングアニメーション（Spring Animation）は、剛性（stiffness）や減衰（damping）といった物理パラメータで動きを決め、自然で生き生きとした手触りを生みます。',
    options: [
      {
        id: 'a',
        termId: 'n-easing-curve',
        ja: 'イージングカーブ（速度曲線）',
        en: 'Easing (Timing Function)',
        diffNote: '固定の時間と3次ベジェ曲線で補間する方式で、質量・減衰による弾み挙動とは異なります。',
      },
      {
        id: 'b',
        termId: 'n-hover-lift',
        ja: 'ホバーリフト',
        en: 'Hover Lift',
        diffNote: 'ホバー時に浮くUIパターンそのもので、運動法則としてのバネ物理モデルではありません。',
      },
      {
        id: 'c',
        termId: 'n-spring-animation',
        ja: 'スプリングアニメーション（バネ挙動）',
        en: 'Spring Animation',
      },
      {
        id: 'd',
        termId: 'n-drag-handle',
        ja: 'ドラッグハンドル',
        en: 'Drag Handle',
        diffNote: 'つかんで移動させる操作パーツであり、アニメーションの物理挙動ではありません。',
      },
    ],
    phrases: [
      {
        ja: 'モーダルの開閉に、軽くオーバーシュートして収まるスプリングアニメーションを使ってください。',
        en: 'Give the modal open/close transition a spring animation with slight overshoot.',
      },
      {
        ja: 'トグルのノブは時間指定のイージングではなく、キレのあるバネ設定で動かして。',
        en: 'Drive the toggle knob with a snappy spring physics curve instead of fixed duration easing.',
      },
    ],
  },
  {
    id: 'n-easing-curve',
    category: 'motion',
    difficulty: 'beginner',
    prompt: 'アニメーションの開始から終了までの「加速・減速の配分」を定義する時間関数は？',
    correctOptionId: 'd',
    description:
      'イージングカーブ（Easing / Timing Function）は、linear や ease-out、`cubic-bezier(...)` などで時間に対する進捗率を制御し、動きの印象を決定づけます。',
    options: [
      {
        id: 'a',
        termId: 'n-spring-animation',
        ja: 'スプリングアニメーション（バネ挙動）',
        en: 'Spring Animation',
        diffNote: '剛性・減衰から動きを計算する物理シミュレーションで、固定時間の速度曲線とは別方式です。',
      },
      {
        id: 'b',
        termId: 'n-count-up',
        ja: 'カウントアップ',
        en: 'Count-Up',
        diffNote: '数値を増やして表示する演出パターンであり、速度配分を決める関数そのものではありません。',
      },
      {
        id: 'c',
        termId: 'n-scroll-reveal',
        ja: 'スクロールリビール（順次フェード表示）',
        en: 'Scroll Reveal',
        diffNote: '入画面タイミングで要素を表示するトリガー演出で、加減速カーブの定義ではありません。',
      },
      {
        id: 'd',
        termId: 'n-easing-curve',
        ja: 'イージングカーブ（速度曲線）',
        en: 'Easing (Timing Function)',
      },
    ],
    phrases: [
      {
        ja: 'ドロワーは linear ではなく、素早く入って最後に止まる ease-out のイージングカーブにしてください。',
        en: 'Replace linear timing with an ease-out easing curve so the drawer settles naturally.',
      },
      {
        ja: 'ブランド全体で統一するため、cubic-bezier(0.22, 1, 0.36, 1) を共通トークンとして定義して。',
        en: 'Standardize motion with a shared cubic-bezier easing curve token across components.',
      },
    ],
  },
];
