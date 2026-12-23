import type { GeneratedQuizQuestion } from './generatedTypes';

export const FORM_QUESTIONS: GeneratedQuizQuestion[] = [
  {
    id: 'n-otp-input',
    category: 'input-form',
    title: 'OTP入力（ワンタイムコード入力）',
    enTitle: 'One-Time Code Input (OTP Input)',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-otp-input',
        label: 'OTP入力（ワンタイムコード入力）',
        enLabel: 'One-Time Code Input (OTP Input)',
      },
      {
        id: 'b',
        termId: 'n-spinbutton',
        label: 'スピンボタン（数値増減ボタン）',
        enLabel: 'Spinbutton',
        diffNote: 'スピンボタンは上下ボタンやキーで1つの連続的な数値を増減する入力欄。桁ごとに区切られた独立スロットや自動フォーカス移動は持たない。',
      },
      {
        id: 'c',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
        diffNote: 'コンボボックスは自由入力と候補リストからの選択を組み合わせた単一テキスト欄。認証コードのような固定桁分割入力ではない。',
      },
      {
        id: 'd',
        termId: 'n-tag-input',
        label: 'タグ入力（トークン入力）',
        enLabel: 'Tag / Token Input',
        diffNote: 'タグ入力は可変長の語句を複数のトークン（チップ）として追加・削除するUI。固定長の1文字ずつ並ぶマス目とは構造も目的も異なる。',
      },
    ],
    explanation:
      'OTP入力はSMSや認証アプリで届く4〜6桁程度のワンタイムコードを、桁ごとの独立したマス目で入力させるUIです。入力すると自動で次の枠へフォーカスが移り、ペースト時の自動振り分けにも対応するのが定番です。',
    phrases: [
      {
        ja: '6桁のOTP入力にして、1文字入力したら次のマスに自動フォーカスさせてください。',
        en: 'Use a 6-digit OTP input that auto-advances focus to the next box as each character is entered.',
      },
      {
        ja: '認証コード欄はペースト時に全桁を自動分割して反映させてください。',
        en: 'Support pasting the full one-time code to automatically split and populate every slot.',
      },
    ],
  },
  {
    id: 'n-choice-cards',
    category: 'input-form',
    title: 'チョイスカード（ラジオカード）',
    enTitle: 'Choice Cards (Radio Cards)',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-segmented-control',
        label: 'セグメントコントロール',
        enLabel: 'Segmented Control',
        diffNote: 'セグメントコントロールは短いラベルを1行の連結バーに並べる切り替えUI。説明文や価格・特典などを内包する大きなカード群ではない。',
      },
      {
        id: 'b',
        termId: 'n-choice-cards',
        label: 'チョイスカード（ラジオカード）',
        enLabel: 'Choice Cards (Radio Cards)',
      },
      {
        id: 'c',
        termId: 'n-radio-group',
        label: 'ラジオボタングループ',
        enLabel: 'Radio Group',
        diffNote: 'ラジオボタングループは丸い選択子と短いテキスト行を縦に並べる基本形。枠線・余白・補足情報を持つカード全体をクリック領域にしない点が異なる。',
      },
      {
        id: 'd',
        termId: 'n-checkbox-group',
        label: 'チェックボックスグループ',
        enLabel: 'Checkbox Group',
        diffNote: 'チェックボックスグループは複数選択を前提とした四角いチェック群。単一のプランや配送方法を排他的に選ばせるカード表現とは選択モデルが異なる。',
      },
    ],
    explanation:
      'チョイスカード（ラジオカード）は、排他的選択の各オプションをカード全体で表現したUIです。見出しに加えて補足説明や料金、バッジを収めやすく、クリック領域も広いため料金プランや配送手段の選択に向きます。',
    phrases: [
      {
        ja: '料金プランの選択は通常のラジオボタンではなく、説明付きのチョイスカードにしてください。',
        en: 'Present the pricing plans as choice cards with descriptions instead of plain radio buttons.',
      },
      {
        ja: '選択中のラジオカードは枠線と背景トーンを変えて強調表示してください。',
        en: 'Highlight the selected radio card with a distinct border and subtle background tint.',
      },
    ],
  },
  {
    id: 'n-combobox',
    category: 'input-form',
    title: 'コンボボックス',
    enTitle: 'Combo Box',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-listbox',
        label: 'リストボックス',
        enLabel: 'Listbox',
        diffNote: 'リストボックスは選択肢一覧を常時画面上に展開して表示するUI。テキスト入力による絞り込みや自由入力との複合機能は基本要素ではない。',
      },
      {
        id: 'b',
        termId: 'n-dropdown-list',
        label: 'ドロップダウンリスト（セレクト）',
        enLabel: 'Dropdown List (Select)',
        diffNote: 'ドロップダウンリストは既定の選択肢から1つ選ぶだけで、原則としてテキスト入力やキーワード絞り込みができない。',
      },
      {
        id: 'c',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
      },
      {
        id: 'd',
        termId: 'n-autocomplete-search',
        label: 'オートコンプリート検索',
        enLabel: 'Autocomplete Search',
        diffNote: 'オートコンプリート検索は検索クエリの入力補助が目的で、候補はサジェストに留まる。フォームの「値」を候補から確定・保持する入力部品とは役割が異なる。',
      },
    ],
    explanation:
      'コンボボックスは「テキスト入力欄」と「開閉式の候補リスト」を1つに統合した入力部品です。選択肢が多くて通常のセレクトで探しにくいときや、候補にない値の自由入力も許したいときに使われます。',
    phrases: [
      {
        ja: '国名フィールドは数が多いので、入力で絞り込めるコンボボックスにしてください。',
        en: 'Make the country field a combo box so users can filter the long list by typing.',
      },
      {
        ja: '候補に一致しない自由入力値も確定できるコンボボックスで実装してください。',
        en: 'Implement a combo box that also accepts custom values not present in the dropdown list.',
      },
    ],
  },
  {
    id: 'n-checkbox-group',
    category: 'input-form',
    title: 'チェックボックスグループ',
    enTitle: 'Checkbox Group',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-radio-group',
        label: 'ラジオボタングループ',
        enLabel: 'Radio Group',
        diffNote: 'ラジオボタングループは複数項目の中から「1つだけ」選ぶ排他選択。同時にいくつでもオン・オフできる点と四角／丸の記号が異なる。',
      },
      {
        id: 'b',
        termId: 'n-choice-cards',
        label: 'チョイスカード（ラジオカード）',
        enLabel: 'Choice Cards (Radio Cards)',
        diffNote: 'チョイスカードは大きなカード枠に説明や価格を載せて主に単一選択をさせるUI。軽量なリスト形式で複数選択をまとめる構成とは異なる。',
      },
      {
        id: 'c',
        termId: 'n-multi-select-chips',
        label: 'チップ付きマルチセレクト',
        enLabel: 'Multi-Select Chip Field',
        diffNote: 'チップ付きマルチセレクトは選択済みの値だけを入力欄内にチップで格納し、候補は開閉式リストに出す。全項目を常時並べてチェックする構造ではない。',
      },
      {
        id: 'd',
        termId: 'n-checkbox-group',
        label: 'チェックボックスグループ',
        enLabel: 'Checkbox Group',
      },
    ],
    explanation:
      'チェックボックスグループは関連する複数の選択肢をまとめ、0個以上の複数選択を可能にする基本フォーム部品です。各項目は独立した四角いチェックボックスで示され、すべてを同時に一覧できるのが特徴です。',
    phrases: [
      {
        ja: '通知チャネルの選択は複数選べるチェックボックスグループにしてください。',
        en: 'Use a checkbox group for notification channels so users can opt into multiple options.',
      },
      {
        ja: 'グループ見出しに紐づけて「1つ以上選択」のバリデーションを入れてください。',
        en: 'Tie the options under a group label and validate that at least one checkbox is selected.',
      },
    ],
  },
  {
    id: 'n-radio-group',
    category: 'input-form',
    title: 'ラジオボタングループ',
    enTitle: 'Radio Group',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-radio-group',
        label: 'ラジオボタングループ',
        enLabel: 'Radio Group',
      },
      {
        id: 'b',
        termId: 'n-checkbox-group',
        label: 'チェックボックスグループ',
        enLabel: 'Checkbox Group',
        diffNote: 'チェックボックスグループは独立した複数選択が前提。1つを選ぶと他の選択が外れる排他制御を持たない。',
      },
      {
        id: 'c',
        termId: 'n-choice-cards',
        label: 'チョイスカード（ラジオカード）',
        enLabel: 'Choice Cards (Radio Cards)',
        diffNote: 'チョイスカードは枠付きの大きなカード単位で選択肢を見せるUI。丸いラジオ記号と短いラベル行が並ぶ最小構成とは見た目の密度が異なる。',
      },
      {
        id: 'd',
        termId: 'n-segmented-control',
        label: 'セグメントコントロール',
        enLabel: 'Segmented Control',
        diffNote: 'セグメントコントロールは2〜4個程度の短い選択肢を横並びの連結ボタンに収め、即時表示切替に使うことが多い。フォームの縦リスト型選択肢とは異なる。',
      },
    ],
    explanation:
      'ラジオボタングループは、複数の選択肢の中から必ず1つだけを排他的に選ばせる入力部品です。全項目が常に見えるため比較しやすく、選択肢が2〜5個程度で確定ボタン付きのフォームと相性が良いUIです。',
    phrases: [
      {
        ja: '支払い方法は3つだけなので、ドロップダウンにせずラジオボタングループで一覧表示してください。',
        en: 'Since there are only three payment methods, show them as a radio group instead of a dropdown.',
      },
      {
        ja: '初期状態で推奨の選択肢が1つ選ばれたラジオグループにしてください。',
        en: 'Default the radio group to the recommended option on initial load.',
      },
    ],
  },
  {
    id: 'n-toggle-switch',
    category: 'input-form',
    title: 'トグルスイッチ',
    enTitle: 'Toggle Switch',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-checkbox-group',
        label: 'チェックボックスグループ',
        enLabel: 'Checkbox Group',
        diffNote: 'チェックボックスは通常「保存」ボタンで確定するフォーム値や複数選択リストに使う。即時に有効・無効が切り替わる物理スイッチ表現とはニュアンスが異なる。',
      },
      {
        id: 'b',
        termId: 'n-toggle-switch',
        label: 'トグルスイッチ',
        enLabel: 'Toggle Switch',
      },
      {
        id: 'c',
        termId: 'n-segmented-control',
        label: 'セグメントコントロール',
        enLabel: 'Segmented Control',
        diffNote: 'セグメントコントロールは「一覧／グリッド」など2つ以上の対等なモード名を選んで切り替えるUI。単純なON/OFFの2値状態だけを表すスイッチではない。',
      },
      {
        id: 'd',
        termId: 'n-radio-group',
        label: 'ラジオボタングループ',
        enLabel: 'Radio Group',
        diffNote: 'ラジオボタングループは複数のラベル付き選択肢から1つを選ぶ構造。1つの設定項目の有効・無効を切り替えるつまみUIとは役割が異なる。',
      },
    ],
    explanation:
      'トグルスイッチは設定のON/OFFを直感的に切り替える2値コントロールです。操作した瞬間にシステム状態へ即時反映される設定画面でよく使われ、送信ボタンを伴う同意確認などにはチェックボックスのほうが適します。',
    phrases: [
      {
        ja: 'ダークモードや通知のON/OFFは、即時反映されるトグルスイッチにしてください。',
        en: 'Use toggle switches for dark mode and notifications so changes apply immediately.',
      },
      {
        ja: '利用規約への同意はトグルスイッチではなくチェックボックスを使ってください。',
        en: 'Use a checkbox rather than a toggle switch for agreeing to the terms of service.',
      },
    ],
  },
  {
    id: 'n-dropdown-list',
    category: 'input-form',
    title: 'ドロップダウンリスト（セレクト）',
    enTitle: 'Dropdown List (Select)',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
        diffNote: 'コンボボックスはテキスト入力による候補絞り込みや自由入力が可能。標準のセレクトのように選択専用トリガーから開くだけの部品ではない。',
      },
      {
        id: 'b',
        termId: 'n-listbox',
        label: 'リストボックス',
        enLabel: 'Listbox',
        diffNote: 'リストボックスは選択肢一覧が最初から画面内に展開・固定表示されている。クリックで開閉して省スペースに収める挙動を持たない。',
      },
      {
        id: 'c',
        termId: 'n-dropdown-list',
        label: 'ドロップダウンリスト（セレクト）',
        enLabel: 'Dropdown List (Select)',
      },
      {
        id: 'd',
        termId: 'n-cascader',
        label: 'カスケードメニュー（多段選択）',
        enLabel: 'Cascader',
        diffNote: 'カスケードメニューは親カテゴリを選ぶと隣に子階層の列が連鎖展開する。単一のフラットな選択肢リストを開くだけのセレクトとは構造が異なる。',
      },
    ],
    explanation:
      'ドロップダウンリスト（セレクト）は、普段は現在の選択値だけを1行の枠に収め、クリックすると候補一覧が下に開く単一選択のUIです。入力欄の省スペース性に優れる一方、一覧を比較するには1クリック多く必要になります。',
    phrases: [
      {
        ja: '都道府県は省スペースに収まるドロップダウンリスト（セレクト）で選ばせてください。',
        en: 'Use a dropdown list (select) for the prefecture field to keep the form compact.',
      },
      {
        ja: '選択肢が4件以下ならセレクトに隠さず、ラジオグループで直接見せてください。',
        en: 'If there are four or fewer options, avoid hiding them in a select dropdown and use a radio group.',
      },
    ],
  },
  {
    id: 'n-listbox',
    category: 'input-form',
    title: 'リストボックス',
    enTitle: 'Listbox',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-dropdown-list',
        label: 'ドロップダウンリスト（セレクト）',
        enLabel: 'Dropdown List (Select)',
        diffNote: 'ドロップダウンリストは閉じた状態で現在値だけを表示し、開くまで候補が見えない。常時スクロール枠に一覧を表示するリストボックスと異なる。',
      },
      {
        id: 'b',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
        diffNote: 'コンボボックスはテキスト入力欄を主体として候補をポップアップで出す。独立した常設ボックス内で項目を一覧選択する構成とは異なる。',
      },
      {
        id: 'c',
        termId: 'n-transfer-list',
        label: 'トランスファーリスト（2ペイン移動選択）',
        enLabel: 'Transfer List',
        diffNote: 'トランスファーリストは「候補」と「選択済み」の2つのリストを左右に並べ、矢印ボタン等で項目を移動させる。単一ペインの選択枠ではない。',
      },
      {
        id: 'd',
        termId: 'n-listbox',
        label: 'リストボックス',
        enLabel: 'Listbox',
      },
    ],
    explanation:
      'リストボックスは、枠で囲われたスクロール可能な領域に選択肢を常時表示し、クリックや矢印キーで単一・複数選択させるUIです。候補同士を見比べたい設定画面や管理画面のフォームでよく使われます。',
    phrases: [
      {
        ja: 'タイムゾーンは常に数件見渡せるリストボックスで表示してください。',
        en: 'Display the time zones inside a scrollable listbox so several options stay visible at once.',
      },
      {
        ja: 'リストボックス内で上下キー移動と選択ハイライトに対応させてください。',
        en: 'Support arrow-key navigation and clear active highlighting within the listbox.',
      },
    ],
  },
  {
    id: 'n-cascader',
    category: 'input-form',
    title: 'カスケードメニュー（多段選択）',
    enTitle: 'Cascader',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-cascader',
        label: 'カスケードメニュー（多段選択）',
        enLabel: 'Cascader',
      },
      {
        id: 'b',
        termId: 'n-submenu',
        label: 'サブメニュー',
        enLabel: 'Submenu',
        diffNote: 'サブメニューは主に操作コマンドやナビゲーションを実行するための入れ子メニュー。階層パスを1つのフォーム値として選択・格納する部品ではない。',
      },
      {
        id: 'c',
        termId: 'n-drill-down-menu',
        label: 'ドリルダウンメニュー',
        enLabel: 'Drill-Down Menu',
        diffNote: 'ドリルダウンメニューは同じパネル内を切り替えて下層へ潜り「戻る」で戻るUI。複数階層の列を横並びに同時展開して見渡す形式とは異なる。',
      },
      {
        id: 'd',
        termId: 'n-dropdown-list',
        label: 'ドロップダウンリスト（セレクト）',
        enLabel: 'Dropdown List (Select)',
        diffNote: 'ドロップダウンリストは1階層のみのフラットな一覧選択。大分類→中分類→小分類のような親子連動の多段カラムは持たない。',
      },
    ],
    explanation:
      'カスケードメニュー（カスケード選択）は、親階層を選ぶとすぐ右に子階層のリストが展開され、階層構造をたどってフォームの値を決定するUIです。カテゴリ分類や住所、部署ツリーの選択に強みがあります。',
    phrases: [
      {
        ja: '大分類・中分類・小分類の選択は、横並びに展開するカスケードメニューにしてください。',
        en: 'Use a cascader so users can drill across category, subcategory, and leaf item columns.',
      },
      {
        ja: '選択後は「家電 / キッチン / コーヒーメーカー」のようにパス形式で入力欄へ表示してください。',
        en: 'Display the selected cascader path in the input field, such as "Appliances / Kitchen / Coffee".',
      },
    ],
  },
  {
    id: 'n-transfer-list',
    category: 'input-form',
    title: 'トランスファーリスト（2ペイン移動選択）',
    enTitle: 'Transfer List',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-listbox',
        label: 'リストボックス',
        enLabel: 'Listbox',
        diffNote: 'リストボックスは1つの枠内で項目を選択状態にするだけ。未選択と選択済みを左右2ペインに物理的に分離して移動させる仕組みはない。',
      },
      {
        id: 'b',
        termId: 'n-transfer-list',
        label: 'トランスファーリスト（2ペイン移動選択）',
        enLabel: 'Transfer List',
      },
      {
        id: 'c',
        termId: 'n-multi-select-chips',
        label: 'チップ付きマルチセレクト',
        enLabel: 'Multi-Select Chip Field',
        diffNote: 'チップ付きマルチセレクトは単一の入力欄内に選択済みを小さなタグで並べる省スペースUI。数十件の候補と割当済みを左右で対比する構成ではない。',
      },
      {
        id: 'd',
        termId: 'n-master-detail',
        label: 'マスター・ディテール',
        enLabel: 'Master-Detail',
        diffNote: 'マスター・ディテールは左の一覧で選んだ項目の詳細情報を右に表示する閲覧構造。項目そのものを左右に行き来させて選択集合を作る部品ではない。',
      },
    ],
    explanation:
      'トランスファーリストは「利用可能な項目」と「選択済みの項目」を2つのリストに分け、中央の移動ボタン（> / < / >> / <<）などで出し入れする複数選択UIです。権限割り当てやメンバー追加などの業務画面で定番です。',
    phrases: [
      {
        ja: 'ロールへの権限割り当ては、左右で移動できるトランスファーリストにしてください。',
        en: 'Use a transfer list to move permissions between the available and assigned panes.',
      },
      {
        ja: 'トランスファーリストの各ペインには件数と絞り込み検索を付けてください。',
        en: 'Include an item count and a quick filter inside both panes of the transfer list.',
      },
    ],
  },
  {
    id: 'n-multi-select-chips',
    category: 'input-form',
    title: 'チップ付きマルチセレクト',
    enTitle: 'Multi-Select Chip Field',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-tag-input',
        label: 'タグ入力（トークン入力）',
        enLabel: 'Tag / Token Input',
        diffNote: 'タグ入力はユーザーが任意の文字列をEnterやカンマで自由作成・追加するUI。定義済み候補リストを開いてチェック選択する設計とは異なる。',
      },
      {
        id: 'b',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
        diffNote: 'コンボボックスは原則として単一のテキスト値を入力・選択する部品。選んだ複数項目を個別に「×」で消せるチップ群として欄内に保持しない。',
      },
      {
        id: 'c',
        termId: 'n-multi-select-chips',
        label: 'チップ付きマルチセレクト',
        enLabel: 'Multi-Select Chip Field',
      },
      {
        id: 'd',
        termId: 'n-transfer-list',
        label: 'トランスファーリスト（2ペイン移動選択）',
        enLabel: 'Transfer List',
        diffNote: 'トランスファーリストは広い2ペイン領域を常設して項目を移動させる。1つのフォーム入力欄の中に選択済み値をチップで畳む省スペース構造とは異なる。',
      },
    ],
    explanation:
      'チップ付きマルチセレクトは、定義済みの候補リストから複数項目を選び、選択済みの値を入力欄内に削除可能なチップとして並べるUIです。限られた幅の中で「何が選ばれているか」をひと目で把握・解除できます。',
    phrases: [
      {
        ja: '担当者の複数指定は、入力欄内に「×」付きで並ぶチップ付きマルチセレクトにしてください。',
        en: 'Use a multi-select chip field for assignees so selected users appear as removable chips.',
      },
      {
        ja: 'チップが折り返されても崩れないよう、マルチセレクト欄の高さを可変にしてください。',
        en: 'Allow the multi-select chip field to grow vertically as selected chips wrap onto new lines.',
      },
    ],
  },
  {
    id: 'n-tag-input',
    category: 'input-form',
    title: 'タグ入力（トークン入力）',
    enTitle: 'Tag / Token Input',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-multi-select-chips',
        label: 'チップ付きマルチセレクト',
        enLabel: 'Multi-Select Chip Field',
        diffNote: 'チップ付きマルチセレクトは用意された候補リストから複数選ぶUI。リストに存在しない任意の語句をEnterで新規トークン化していく自由入力が主ではない。',
      },
      {
        id: 'b',
        termId: 'n-otp-input',
        label: 'OTP入力（ワンタイムコード入力）',
        enLabel: 'One-Time Code Input (OTP Input)',
        diffNote: 'OTP入力は固定桁数の1文字ずつをマス目に入れる認証用UI。可変長の自由キーワードを次々とトークン化して増やす仕組みとは完全に異なる。',
      },
      {
        id: 'c',
        termId: 'n-autocomplete-search',
        label: 'オートコンプリート検索',
        enLabel: 'Autocomplete Search',
        diffNote: 'オートコンプリート検索は単一の検索語を入力中に候補提示する検索バー。入力済みの語句を欄内で個別のバッジに確定・蓄積する編集部品ではない。',
      },
      {
        id: 'd',
        termId: 'n-tag-input',
        label: 'タグ入力（トークン入力）',
        enLabel: 'Tag / Token Input',
      },
    ],
    explanation:
      'タグ入力（トークン入力）は、テキストを打ってEnterやカンマを押すたびにその語句を独立したタグ（トークン）に変換し、複数の自由値を登録・削除できる入力部品です。記事のキーワードや宛先メールアドレスの入力に定番です。',
    phrases: [
      {
        ja: '記事のキーワード欄は、Enterまたはカンマで確定できるタグ入力にしてください。',
        en: 'Use a tag input for article keywords that commits a new token on Enter or comma.',
      },
      {
        ja: 'Backspaceキーで直前のトークンを削除できると操作感が良くなります。',
        en: 'Allow pressing Backspace in the empty cursor position to remove the previous token.',
      },
    ],
  },
  {
    id: 'n-date-picker',
    category: 'input-form',
    title: 'デートピッカー（日付選択）',
    enTitle: 'Date Picker',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-date-picker',
        label: 'デートピッカー（日付選択）',
        enLabel: 'Date Picker',
      },
      {
        id: 'b',
        termId: 'n-date-range-picker',
        label: '日付範囲ピッカー',
        enLabel: 'Date Range Picker',
        diffNote: '日付範囲ピッカーは開始日と終了日の2点を選び、その間の期間全体を帯状にハイライトする。単一の1日を選ぶデートピッカーとは異なる。',
      },
      {
        id: 'c',
        termId: 'n-wheel-picker',
        label: 'ホイールピッカー',
        enLabel: 'Wheel Picker',
        diffNote: 'ホイールピッカーは縦に並んだドラムをスワイプして回すモバイル志向のUI。月間カレンダーのグリッドから曜日や週を見て日付を押す構造ではない。',
      },
      {
        id: 'd',
        termId: 'n-time-field',
        label: 'タイムフィールド（時刻入力）',
        enLabel: 'Time Field',
        diffNote: 'タイムフィールドは時・分などの時刻をセグメント単位で数値入力する部品。年月のカレンダー表から日付を選ぶUIとは対象データが異なる。',
      },
    ],
    explanation:
      'デートピッカーは、日付入力欄と月間カレンダーのポップオーバーを組み合わせ、単一の日付を視覚的に選ばせるコンポーネントです。曜日との対応がひと目でわかるため、締切日や予約日の指定に適しています。',
    phrases: [
      {
        ja: '公開予定日はカレンダーから直感的に選べるデートピッカーにしてください。',
        en: 'Provide a date picker so users can select the publish date from a calendar popover.',
      },
      {
        ja: '過去の日付はデートピッカー上で非活性にして選べなくしてください。',
        en: 'Disable past dates inside the date picker so users can only choose upcoming days.',
      },
    ],
  },
  {
    id: 'n-date-range-picker',
    category: 'input-form',
    title: '日付範囲ピッカー',
    enTitle: 'Date Range Picker',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-date-picker',
        label: 'デートピッカー（日付選択）',
        enLabel: 'Date Picker',
        diffNote: 'デートピッカーは単一の1日だけを点として選択する。開始日・終了日のペアと中間の期間ハイライトは持たない。',
      },
      {
        id: 'b',
        termId: 'n-date-range-picker',
        label: '日付範囲ピッカー',
        enLabel: 'Date Range Picker',
      },
      {
        id: 'c',
        termId: 'n-slider-multi-thumb',
        label: 'レンジスライダー（2つまみ）',
        enLabel: 'Multi-Thumb Slider',
        diffNote: 'レンジスライダーは1次元の直線バー上で2つのつまみをスライドさせ数値範囲を決めるUI。カレンダーグリッド上の日付範囲指定とは表現が異なる。',
      },
      {
        id: 'd',
        termId: 'n-calendar-view',
        label: 'カレンダービュー',
        enLabel: 'Calendar View',
        diffNote: 'カレンダービューは予定やイベントを月・週・日単位で閲覧・管理する画面レイアウト。フォームへ開始〜終了の日付値を返す選択部品ではない。',
      },
    ],
    explanation:
      '日付範囲ピッカーは、開始日と終了日を1つのカレンダー操作で指定させ、その間の日付を連続した帯で強調表示するUIです。宿泊予約や分析レポートの期間フィルタでよく使われ、プリセット（過去7日間など）を添えることも多いです。',
    phrases: [
      {
        ja: '分析レポートの期間フィルタは開始〜終了を一度に選べる日付範囲ピッカーにしてください。',
        en: 'Use a date range picker for the report filter so users can set start and end dates in one control.',
      },
      {
        ja: '「過去7日」「今月」などのショートカットを日付範囲ピッカーに添えてください。',
        en: 'Add quick presets like "Last 7 days" and "This month" alongside the date range picker.',
      },
    ],
  },
  {
    id: 'n-wheel-picker',
    category: 'input-form',
    title: 'ホイールピッカー',
    enTitle: 'Wheel Picker',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-time-field',
        label: 'タイムフィールド（時刻入力）',
        enLabel: 'Time Field',
        diffNote: 'タイムフィールドはキーボード入力を前提に時・分の桁をテキスト枠内に区切ったUI。前後の値が透けて回転するドラム表現ではない。',
      },
      {
        id: 'b',
        termId: 'n-clock-dial',
        label: 'クロックダイヤル（時計型時刻選択）',
        enLabel: 'Clock Dial',
        diffNote: 'クロックダイヤルはアナログ時計の文字盤に沿って針を回し時刻を決める円形UI。縦列の値をスクロールして中央に合わせるドラム式とは異なる。',
      },
      {
        id: 'c',
        termId: 'n-wheel-picker',
        label: 'ホイールピッカー',
        enLabel: 'Wheel Picker',
      },
      {
        id: 'd',
        termId: 'n-date-picker',
        label: 'デートピッカー（日付選択）',
        enLabel: 'Date Picker',
        diffNote: 'デートピッカーは通常7列の月間カレンダーグリッドから日付をクリックして選ぶ。上下スワイプで値を回すドラム構造とは異なる。',
      },
    ],
    explanation:
      'ホイールピッカー（ドラムロール）は、縦に並んだ候補を回転する円筒のようにスクロールさせ、中央のハイライト行に止まった値を採用するUIです。タッチ操作に強く、モバイルアプリの日時・数値選択で定番となっています。',
    phrases: [
      {
        ja: 'モバイルの誕生日入力はスクロールしやすいホイールピッカーにしてください。',
        en: 'Use a wheel picker on mobile so users can smoothly scroll to their birth date.',
      },
      {
        ja: 'ホイールピッカーの中央行に選択ガイドの帯を敷き、上下の値は薄く表示してください。',
        en: 'Add a center selection band in the wheel picker and fade adjacent rows above and below.',
      },
    ],
  },
  {
    id: 'n-time-field',
    category: 'input-form',
    title: 'タイムフィールド（時刻入力）',
    enTitle: 'Time Field',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-wheel-picker',
        label: 'ホイールピッカー',
        enLabel: 'Wheel Picker',
        diffNote: 'ホイールピッカーは縦に並んだ候補をドラム状に回して選ぶタッチ向けUI。キーボードで時・分を直接打ち込む1行の入力欄ではない。',
      },
      {
        id: 'b',
        termId: 'n-clock-dial',
        label: 'クロックダイヤル（時計型時刻選択）',
        enLabel: 'Clock Dial',
        diffNote: 'クロックダイヤルは丸いアナログ時計盤の上で針や角度を操作して時刻を指定する。テキスト枠内のセグメント入力とは構造も操作性も異なる。',
      },
      {
        id: 'c',
        termId: 'n-spinbutton',
        label: 'スピンボタン（数値増減ボタン）',
        enLabel: 'Spinbutton',
        diffNote: 'スピンボタンは単一の汎用数値を増減させる部品。時・分・AM/PMのように区切られて24時間制などを扱う時刻専用構造は持たない。',
      },
      {
        id: 'd',
        termId: 'n-time-field',
        label: 'タイムフィールド（時刻入力）',
        enLabel: 'Time Field',
      },
    ],
    explanation:
      'タイムフィールドは「時」「分」（必要に応じて「秒」「AM/PM」）がそれぞれ独立した編集セグメントとして1行に並ぶ時刻専用の入力欄です。キーボードだけで素早く正確な時刻を打てるため、デスクトップ業務アプリに向きます。',
    phrases: [
      {
        ja: '会議の開始時刻はキーボードで直接打てるタイムフィールドにしてください。',
        en: 'Use a time field for the meeting start time so users can type hours and minutes directly.',
      },
      {
        ja: 'タイムフィールドの「時」を入力したら自動で「分」セグメントへフォーカス移動させてください。',
        en: 'Auto-advance focus from the hour segment to the minute segment in the time field.',
      },
    ],
  },
  {
    id: 'n-clock-dial',
    category: 'input-form',
    title: 'クロックダイヤル（時計型時刻選択）',
    enTitle: 'Clock Dial',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-clock-dial',
        label: 'クロックダイヤル（時計型時刻選択）',
        enLabel: 'Clock Dial',
      },
      {
        id: 'b',
        termId: 'n-wheel-picker',
        label: 'ホイールピッカー',
        enLabel: 'Wheel Picker',
        diffNote: 'ホイールピッカーは数値を縦のドラム列として回転させる。円形の文字盤と針で時刻の相対位置を示すアナログ時計表現とは異なる。',
      },
      {
        id: 'c',
        termId: 'n-time-field',
        label: 'タイムフィールド（時刻入力）',
        enLabel: 'Time Field',
        diffNote: 'タイムフィールドは時と分を1行のテキストセグメントとして直接入力するUI。時計盤をタップ・ドラッグして視覚的に選ぶ方式ではない。',
      },
      {
        id: 'd',
        termId: 'n-virtual-knob',
        label: 'バーチャルノブ（回転つまみ）',
        enLabel: 'Virtual Knob',
        diffNote: 'バーチャルノブは音量やゲインなどの連続量をひねって調整する回転ツマミ。12/24の時刻目盛りや時針で時→分を切り替えるUIではない。',
      },
    ],
    explanation:
      'クロックダイヤルはアナログ時計の文字盤を模し、中心から伸びる針をドラッグまたは目盛りをタップして「時」と「分」を選ぶUIです。Material Designなどで採用され、時刻の感覚的な位置を捉えやすいのが特長です。',
    phrases: [
      {
        ja: 'アラーム設定画面は視覚的に針を動かせるクロックダイヤルを採用してください。',
        en: 'Use a clock dial on the alarm screen so users can drag the hand visually to pick a time.',
      },
      {
        ja: 'クロックダイヤルで「時」を選んだら自動的に「分」の文字盤へ切り替えてください。',
        en: 'Automatically transition the clock dial from the hour face to the minute face after selection.',
      },
    ],
  },
  {
    id: 'n-slider',
    category: 'input-form',
    title: 'スライダー',
    enTitle: 'Slider',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-slider-multi-thumb',
        label: 'レンジスライダー（2つまみ）',
        enLabel: 'Multi-Thumb Slider',
        diffNote: 'レンジスライダーはつまみが2つあり下限〜上限の「範囲」を指定する。単一のつまみで1つの値だけを決めるスライダーとは異なる。',
      },
      {
        id: 'b',
        termId: 'n-slider',
        label: 'スライダー',
        enLabel: 'Slider',
      },
      {
        id: 'c',
        termId: 'n-meter',
        label: 'メーター（ゲージ）',
        enLabel: 'Meter',
        diffNote: 'メーターはバッテリー残量や容量などの現在値を表示するための読み取り専用インジケーター。ユーザーがつまみで値を操作する入力部品ではない。',
      },
      {
        id: 'd',
        termId: 'n-virtual-knob',
        label: 'バーチャルノブ（回転つまみ）',
        enLabel: 'Virtual Knob',
        diffNote: 'バーチャルノブは円形のダイヤルを回転操作で調整する省スペース部品。水平（または垂直）のトラック上を直線移動するスライダーと形状が異なる。',
      },
    ],
    explanation:
      'スライダーは直線トラック上のつまみ（サム）をドラッグし、最小値と最大値の間から単一の数値を直感的に調整するUIです。厳密な桁打ちが不要な音量・明るさ・不透明度などの連続調整に向きます。',
    phrases: [
      {
        ja: '音量や画像の不透明度はおおまかに調整できるスライダーにしてください。',
        en: 'Use a slider for approximate adjustments like volume or image opacity.',
      },
      {
        ja: 'スライダーの横に現在値ラベルを出し、ドラッグ中にリアルタイム更新させてください。',
        en: 'Show the current value next to the slider and update it live while dragging.',
      },
    ],
  },
  {
    id: 'n-slider-multi-thumb',
    category: 'input-form',
    title: 'レンジスライダー（2つまみ）',
    enTitle: 'Multi-Thumb Slider',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-slider',
        label: 'スライダー',
        enLabel: 'Slider',
        diffNote: '通常のスライダーはつまみが1つだけで、最小端からつまみまでの単一値を表す。下限と上限を同時に動かす区間指定はできない。',
      },
      {
        id: 'b',
        termId: 'n-date-range-picker',
        label: '日付範囲ピッカー',
        enLabel: 'Date Range Picker',
        diffNote: '日付範囲ピッカーはカレンダー表で開始日と終了日を選ぶUI。価格帯やサイズなどの数値区間を直線バー上で調整する部品ではない。',
      },
      {
        id: 'c',
        termId: 'n-slider-multi-thumb',
        label: 'レンジスライダー（2つまみ）',
        enLabel: 'Multi-Thumb Slider',
      },
      {
        id: 'd',
        termId: 'n-comparison-slider',
        label: '比較スライダー',
        enLabel: 'Comparison Slider',
        diffNote: '比較スライダーは重ねた2枚の画像やBefore/Afterの境界線を左右に動かして見比べるUI。数値の最小〜最大レンジを入力するフォーム部品ではない。',
      },
    ],
    explanation:
      'レンジスライダー（マルチサムスライダー）は、1本のトラック上に2つ以上のつまみを持ち、下限値と上限値で挟まれた区間を選択するUIです。ECの価格帯フィルタや検索条件の数値絞り込みでよく用いられます。',
    phrases: [
      {
        ja: '価格帯フィルタは下限と上限を同時に絞れる2つまみのレンジスライダーにしてください。',
        en: 'Use a multi-thumb slider for the price filter so users can set both min and max bounds.',
      },
      {
        ja: 'レンジスライダーの上下に数値入力欄を併用して、細かい金額も指定できるようにしてください。',
        en: 'Pair the range slider with numeric inputs so users can also enter exact boundary values.',
      },
    ],
  },
  {
    id: 'n-spinbutton',
    category: 'input-form',
    title: 'スピンボタン（数値増減ボタン）',
    enTitle: 'Spinbutton',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-slider',
        label: 'スライダー',
        enLabel: 'Slider',
        diffNote: 'スライダーはトラック上をつまみでドラッグして大まかに値を動かすUI。正確な数値を1ステップずつ増減・直接打ち込みする部品とは異なる。',
      },
      {
        id: 'b',
        termId: 'n-otp-input',
        label: 'OTP入力（ワンタイムコード入力）',
        enLabel: 'One-Time Code Input (OTP Input)',
        diffNote: 'OTP入力は認証コードを1桁ずつの独立ボックスに分けて入力するUI。数量や金額を＋／－ボタンで段階調整する単一数値欄ではない。',
      },
      {
        id: 'c',
        termId: 'n-time-field',
        label: 'タイムフィールド（時刻入力）',
        enLabel: 'Time Field',
        diffNote: 'タイムフィールドは時・分などの時刻構成要素を区切って入力する専用欄。汎用的な数量・整数値を増減させるスピンボタンとは異なる。',
      },
      {
        id: 'd',
        termId: 'n-spinbutton',
        label: 'スピンボタン（数値増減ボタン）',
        enLabel: 'Spinbutton',
      },
    ],
    explanation:
      'スピンボタン（ステッパー／数値入力）は、数値テキスト欄と増減ボタン（▲/▼ や −/＋）を組み合わせたUIです。キーボードの上下キーやクリックで正確なステップ刻みに調整でき、数量や人数の入力に向いています。',
    phrases: [
      {
        ja: 'カートの商品数量は誤操作しにくいスピンボタン（− / ＋）で変更させてください。',
        en: 'Use a spinbutton (minus/plus stepper) so shoppers can adjust item quantity accurately.',
      },
      {
        ja: '最小値1に達したらスピンボタンの減少ボタンを非活性にしてください。',
        en: 'Disable the decrement control on the spinbutton when the value reaches the minimum of 1.',
      },
    ],
  },
  {
    id: 'n-virtual-knob',
    category: 'input-form',
    title: 'バーチャルノブ（回転つまみ）',
    enTitle: 'Virtual Knob',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'a',
    options: [
      {
        id: 'a',
        termId: 'n-virtual-knob',
        label: 'バーチャルノブ（回転つまみ）',
        enLabel: 'Virtual Knob',
      },
      {
        id: 'b',
        termId: 'n-slider',
        label: 'スライダー',
        enLabel: 'Slider',
        diffNote: 'スライダーは直線トラック上のつまみをスライドさせる1次元UI。円形のツマミを上下ドラッグや回転で回して値を読む方式とは異なる。',
      },
      {
        id: 'c',
        termId: 'n-clock-dial',
        label: 'クロックダイヤル（時計型時刻選択）',
        enLabel: 'Clock Dial',
        diffNote: 'クロックダイヤルは時計の12/24目盛り上で時・分を指定する時刻専用UI。音響や照明のパラメータを無段階にひねるノブとは用途が異なる。',
      },
      {
        id: 'd',
        termId: 'n-meter',
        label: 'メーター（ゲージ）',
        enLabel: 'Meter',
        diffNote: 'メーターは状態量を表示するだけの読み取り専用UI。ユーザーがドラッグして連続値を変更できるツマミ（入力器）ではない。',
      },
    ],
    explanation:
      'バーチャルノブは物理機器の回転ダイヤルを画面上に再現した連続値コントロールです。スライダーより省スペースに多数のパラメータを並べられるため、DTM・ミキサー・カラー調整などの専門ツールでよく使われます。',
    phrases: [
      {
        ja: 'エフェクトのパラメータが多いので、スライダーではなく省スペースなバーチャルノブを並べてください。',
        en: 'Arrange compact virtual knobs instead of sliders to fit all effect parameters cleanly.',
      },
      {
        ja: 'バーチャルノブは上下ドラッグで値を増減させ、ダブルクリックで初期値へ戻せるようにしてください。',
        en: 'Allow vertical dragging to turn the virtual knob and double-clicking to reset it to default.',
      },
    ],
  },
  {
    id: 'n-rule-editor',
    category: 'input-form',
    title: 'ルールエディター（条件ビルダー）',
    enTitle: 'Rule Editor (Predicate Editor)',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'b',
    options: [
      {
        id: 'a',
        termId: 'n-autocomplete-search',
        label: 'オートコンプリート検索',
        enLabel: 'Autocomplete Search',
        diffNote: 'オートコンプリート検索は単一テキスト欄で候補キーワードを補完する検索UI。フィールド・演算子・値を組み合わせてAND/OR条件行を組む構造ではない。',
      },
      {
        id: 'b',
        termId: 'n-rule-editor',
        label: 'ルールエディター（条件ビルダー）',
        enLabel: 'Rule Editor (Predicate Editor)',
      },
      {
        id: 'c',
        termId: 'n-combobox',
        label: 'コンボボックス',
        enLabel: 'Combo Box',
        diffNote: 'コンボボックスは1つの入力欄を絞り込み選択する基本部品。複数行の条件式と論理演算子（AND/OR）を動的に追加・削除する複合UIではない。',
      },
      {
        id: 'd',
        termId: 'n-inline-editor',
        label: 'インラインエディター（その場編集）',
        enLabel: 'Inline Editor',
        diffNote: 'インラインエディターは表示中のテキストをクリックして同じ位置で書き換える編集方式。条件ロジックを組み立てる行ベースのビルダーとは役割が異なる。',
      },
    ],
    explanation:
      'ルールエディター（条件ビルダー／Predicate Editor）は、「項目」「比較演算子」「値」の3要素を1行のルールとして並べ、AND/OR結合や行の追加・削除で複雑な抽出条件や自動化ルールをノーコードで組むUIです。',
    phrases: [
      {
        ja: 'セグメント抽出は「項目・演算子・値」をAND/ORで組めるルールエディターにしてください。',
        en: 'Build a rule editor where users combine field, operator, and value rows with AND/OR logic.',
      },
      {
        ja: '選んだ項目のデータ型に応じて、ルールエディターの演算子候補を自動で切り替えてください。',
        en: 'Dynamically update the operator dropdown in the rule editor based on the selected field type.',
      },
    ],
  },
  {
    id: 'n-dropzone',
    category: 'input-form',
    title: 'ドロップゾーン（ファイル投入領域）',
    enTitle: 'Dropzone (File Upload)',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'c',
    options: [
      {
        id: 'a',
        termId: 'n-empty-state',
        label: 'エンプティステート',
        enLabel: 'Empty State',
        diffNote: 'エンプティステートは一覧や検索結果が0件であることを伝える案内画面。ドラッグ＆ドロップを受け付けてファイルを投入させる入力領域とは目的が異なる。',
      },
      {
        id: 'b',
        termId: 'n-inline-editor',
        label: 'インラインエディター（その場編集）',
        enLabel: 'Inline Editor',
        diffNote: 'インラインエディターは既存テキストをクリックしてその場で書き換えるUI。破線枠にファイルをドラッグしてアップロードする領域ではない。',
      },
      {
        id: 'c',
        termId: 'n-dropzone',
        label: 'ドロップゾーン（ファイル投入領域）',
        enLabel: 'Dropzone (File Upload)',
      },
      {
        id: 'd',
        termId: 'n-placeholder',
        label: 'プレースホルダー',
        enLabel: 'Placeholder',
        diffNote: 'プレースホルダーは未入力欄の中に薄く表示する入力例テキストや仮画像枠。ファイルの受け入れや形式検証・ドラッグ反応を持つ操作領域ではない。',
      },
    ],
    explanation:
      'ドロップゾーンは破線枠などで囲まれた領域に、ファイルをドラッグ＆ドロップまたはクリック選択してアップロードさせるUIです。対応拡張子や容量上限を併記し、ドラッグ中は枠色を変えて受け入れ可能であることを示します。',
    phrases: [
      {
        ja: 'PDFの提出欄はドラッグ＆ドロップとクリックの両方に対応するドロップゾーンにしてください。',
        en: 'Use a dropzone for PDF submissions that supports both drag-and-drop and click-to-browse.',
      },
      {
        ja: 'ドロップゾーンにファイルを重ねたときは、枠線と背景色を変えてドロップ可能と示してください。',
        en: 'Change the dropzone border and fill while dragging a file over it to signal drop readiness.',
      },
    ],
  },
  {
    id: 'n-inline-editor',
    category: 'input-form',
    title: 'インラインエディター（その場編集）',
    enTitle: 'Inline Editor',
    prompt: 'プレビューに示されている UI コンポーネントの名称はどれ？',
    correctOptionId: 'd',
    options: [
      {
        id: 'a',
        termId: 'n-bubble-menu',
        label: 'バブルメニュー',
        enLabel: 'Bubble Menu',
        diffNote: 'バブルメニューは選択したテキストの直上に浮かぶ書式ツールバー。本文や見出し自体がその場で入力欄へ切り替わる編集コントロールではない。',
      },
      {
        id: 'b',
        termId: 'n-rule-editor',
        label: 'ルールエディター（条件ビルダー）',
        enLabel: 'Rule Editor (Predicate Editor)',
        diffNote: 'ルールエディターは項目・演算子・値を複数行並べて条件式を組み立てるUI。1箇所の表示テキストをそのまま編集モードに変える仕組みとは異なる。',
      },
      {
        id: 'c',
        termId: 'n-autosave-indicator',
        label: '自動保存インジケーター',
        enLabel: 'Autosave Indicator',
        diffNote: '自動保存インジケーターは「保存中…／保存済み」の状態を知らせる表示要素。クリックでテキストを書き換える入力部品そのものではない。',
      },
      {
        id: 'd',
        termId: 'n-inline-editor',
        label: 'インラインエディター（その場編集）',
        enLabel: 'Inline Editor',
      },
    ],
    explanation:
      'インラインエディターは、通常の閲覧表示で見えている見出しやセルをクリックすると、別画面やモーダルを開かずに同じ位置で入力欄へ切り替わるUIです。Enterやフォーカス外れで確定し、Escで破棄するのが定番です。',
    phrases: [
      {
        ja: 'プロジェクト名は詳細モーダルを開かず、クリックで書き換えられるインラインエディターにしてください。',
        en: 'Make the project title an inline editor so users can rename it in place without a modal.',
      },
      {
        ja: 'インラインエディターではEnterで確定、Escで元のテキストにキャンセルできるようにしてください。',
        en: 'Commit changes on Enter and revert to the previous value on Escape in the inline editor.',
      },
    ],
  },
];
