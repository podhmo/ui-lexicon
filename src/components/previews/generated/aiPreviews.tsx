import React from 'react';

const AiPreview01 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-900/80 overflow-hidden relative p-4 h-44">
    <div className="grid grid-cols-3 gap-2 opacity-25">
      <div className="h-7 rounded bg-slate-300" />
      <div className="h-7 rounded bg-slate-300" />
      <div className="h-7 rounded bg-slate-300" />
      <div className="col-span-2 h-16 rounded bg-slate-300" />
      <div className="h-16 rounded bg-slate-300" />
    </div>
    <div className="absolute top-4 right-4 w-24 h-7 rounded-lg bg-white ring-4 ring-indigo-400/70 flex items-center justify-center text-[11px] font-semibold text-indigo-700 shadow-lg">
      ＋ 新規作成
    </div>
    <div className="absolute top-14 right-4 w-56 rounded-xl bg-white p-3 shadow-2xl border border-slate-100">
      <div className="w-2.5 h-2.5 bg-white rotate-45 absolute -top-1 right-10 border-l border-t border-slate-100" />
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-bold text-indigo-600">ステップ 1 / 3</span>
        <span className="text-[10px] text-slate-400">スキップ</span>
      </div>
      <div className="text-xs font-bold text-slate-900 mb-0.5">ここからプロジェクトを作成</div>
      <p className="text-[10px] text-slate-500 leading-snug mb-2">
        テンプレートを選ぶと数秒で準備できます。
      </p>
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <span className="w-3 h-1 rounded-full bg-indigo-600" />
          <span className="w-1 h-1 rounded-full bg-slate-200" />
          <span className="w-1 h-1 rounded-full bg-slate-200" />
        </div>
        <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[10px] font-semibold">
          次へ
        </span>
      </div>
    </div>
  </div>
);

const AiPreview02 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="text-center space-y-1">
      <div className="text-xs font-bold text-slate-800">今日は何をお手伝いしましょうか？</div>
      <div className="text-[10px] text-slate-400">下の例をタップしてすぐに始められます</div>
    </div>
    <div className="flex flex-wrap gap-1.5 justify-center">
      <div className="px-2.5 py-1.5 rounded-full border border-indigo-200 bg-indigo-50 text-[11px] font-medium text-indigo-700">
        ✦ 会議メモを3行で要約
      </div>
      <div className="px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-[11px] font-medium text-slate-700">
        ✦ 丁寧な返信メール案を作成
      </div>
      <div className="px-2.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-[11px] font-medium text-slate-700">
        ✦ 週末の旅行プランを提案
      </div>
    </div>
    <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2">
      <span className="text-[11px] text-slate-400 flex-1">メッセージを入力...</span>
      <span className="w-5 h-5 rounded-md bg-slate-900 text-white text-[10px] flex items-center justify-center">
        ↑
      </span>
    </div>
  </div>
);

const AiPreview03 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="text-xs text-slate-700 leading-relaxed">
      国内の再生可能エネルギー比率は昨年度に過去最高を更新し
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[9px] font-bold mx-0.5 align-top">
        1
      </span>
      、特に太陽光発電の導入ペースが伸長しています
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-100 text-indigo-700 text-[9px] font-bold mx-0.5 align-top">
        2
      </span>
      。
    </div>
    <div className="border-t border-slate-100 pt-2.5 space-y-1.5">
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[9px] font-bold flex items-center justify-center shrink-0">
          1
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-semibold text-slate-800 truncate">エネルギー白書 2026</div>
          <div className="text-[9px] text-slate-400 truncate">meti.example.jp/report</div>
        </div>
        <span className="text-[10px] text-slate-400">↗</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
        <span className="w-4 h-4 rounded-full bg-slate-300 text-slate-700 text-[9px] font-bold flex items-center justify-center shrink-0">
          2
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-semibold text-slate-800 truncate">電力統計年次レビュー</div>
          <div className="text-[9px] text-slate-400 truncate">stats.example.org/solar</div>
        </div>
        <span className="text-[10px] text-slate-400">↗</span>
      </div>
    </div>
  </div>
);

const AiPreview04 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-3 space-y-2">
      <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-900">
        <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-900 text-[10px] flex items-center justify-center">
          i
        </span>
        このアシスタントについて
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px]">
        <div className="space-y-1">
          <div className="font-semibold text-emerald-700">✓ できること</div>
          <div className="text-slate-600">要約・翻訳・下書き作成</div>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-amber-800">! 注意・制限</div>
          <div className="text-slate-600">誤りを含む場合があります</div>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
      <span className="text-[11px] text-slate-400 flex-1">質問を入力...</span>
      <span className="text-[10px] font-semibold text-slate-500">送信</span>
    </div>
    <div className="text-[9px] text-center text-slate-400">
      重要な判断の前に必ず一次情報をご確認ください
    </div>
  </div>
);

const AiPreview05 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
      <div className="h-2.5 w-11/12 rounded bg-slate-700" />
      <div className="h-2.5 w-full rounded bg-slate-300" />
      <div className="h-2.5 w-4/5 rounded bg-slate-300" />
    </div>
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="px-2 py-1 rounded-md border border-indigo-300 bg-indigo-50 text-[10px] font-semibold text-indigo-700">
        短くする
      </span>
      <span className="px-2 py-1 rounded-md border border-slate-200 bg-white text-[10px] font-medium text-slate-600">
        丁寧に
      </span>
      <span className="px-2 py-1 rounded-md border border-slate-200 bg-white text-[10px] font-medium text-slate-600">
        箇条書き
      </span>
      <span className="px-2 py-1 rounded-md border border-slate-200 bg-white text-[10px] font-medium text-slate-600">
        ↺ 再生成
      </span>
    </div>
    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
      <span>トーンをワンクリックで調整</span>
      <div className="flex gap-2">
        <span>コピー</span>
        <span>👍</span>
        <span>👎</span>
      </div>
    </div>
  </div>
);

const AiPreview06 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50">
      <span className="text-xs font-bold text-slate-800">レポート</span>
      <div className="flex items-center gap-2 relative">
        <span className="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-[10px] font-medium text-slate-600">
          共有
        </span>
        <div className="relative">
          <span className="px-2.5 py-1 rounded-md bg-slate-900 text-white text-[10px] font-medium inline-block">
            フィルター
          </span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500 ring-2 ring-white" />
          </span>
        </div>
      </div>
    </div>
    <div className="p-4 flex justify-end relative">
      <div className="w-48 rounded-lg border border-rose-200 bg-rose-50/70 p-2.5 shadow-sm">
        <div className="text-[10px] font-bold text-rose-800 mb-0.5">条件保存が可能に</div>
        <div className="text-[10px] text-rose-700/80">よく使う絞り込みをワンクリックで呼び出せます。</div>
      </div>
    </div>
  </div>
);

const AiPreview07 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-900/75 overflow-hidden p-4 relative h-44 flex items-center justify-center">
    <div className="w-full max-w-[260px] rounded-xl bg-white p-3.5 shadow-2xl border border-indigo-200 ring-4 ring-indigo-500/25 space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[9px] font-bold tracking-wide">
          NEW
        </span>
        <span className="text-slate-400 text-xs">×</span>
      </div>
      <div className="h-10 rounded-lg bg-gradient-to-r from-indigo-50 to-sky-50 border border-indigo-100 flex items-center justify-center gap-2">
        <span className="text-indigo-600 text-sm">✦</span>
        <span className="text-[11px] font-semibold text-indigo-900">自動サマリー機能</span>
      </div>
      <p className="text-[10px] text-slate-600 leading-snug">
        長いスレッドを開いた瞬間に要点を3行でまとめます。
      </p>
      <div className="flex justify-end gap-1.5">
        <span className="px-2.5 py-1 rounded-md text-[10px] text-slate-500">あとで</span>
        <span className="px-2.5 py-1 rounded-md bg-indigo-600 text-white text-[10px] font-semibold">
          使ってみる
        </span>
      </div>
    </div>
  </div>
);

const AiPreview08 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-900">はじめに</span>
        <span className="text-[10px] font-semibold text-emerald-700">2 / 4 完了</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
        <div className="h-full w-1/2 rounded-full bg-emerald-500" />
      </div>
    </div>
    <div className="space-y-1.5 text-[11px]">
      <div className="flex items-center gap-2 text-slate-400 line-through">
        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] flex items-center justify-center no-underline">
          ✓
        </span>
        アカウントを作成
      </div>
      <div className="flex items-center gap-2 text-slate-400 line-through">
        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] flex items-center justify-center">
          ✓
        </span>
        ワークスペース名を設定
      </div>
      <div className="flex items-center gap-2 font-semibold text-slate-900 rounded-md bg-indigo-50/70 px-1.5 py-1 -mx-1.5">
        <span className="w-4 h-4 rounded-full border-2 border-indigo-500 bg-white" />
        チームメンバーを招待
      </div>
      <div className="flex items-center gap-2 text-slate-600">
        <span className="w-4 h-4 rounded-full border-2 border-slate-300 bg-white" />
        最初のタスクを作成
      </div>
    </div>
  </div>
);

const AiPreview09 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden p-4 flex items-center justify-center">
    <div className="w-full rounded-xl bg-white border border-slate-200 p-4 shadow-sm text-center space-y-2.5">
      <div className="w-9 h-9 mx-auto rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm font-bold">
        ●
      </div>
      <div className="text-xs font-bold text-slate-900">通知をオンにしませんか？</div>
      <p className="text-[10px] text-slate-500 leading-snug">
        返信や締切リマインダーだけをリアルタイムでお届けします。次の画面で「許可」を選んでください。
      </p>
      <div className="flex flex-col gap-1.5 pt-1">
        <span className="w-full py-1.5 rounded-lg bg-indigo-600 text-white text-[11px] font-semibold">
          通知を設定する
        </span>
        <span className="w-full py-1 rounded-lg text-slate-500 text-[10px]">あとで</span>
      </div>
    </div>
  </div>
);

const AiPreview10 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-2.5">
    <div className="text-[11px] font-bold text-slate-800">前提条件と参照データ</div>
    <div className="space-y-1.5">
      <div className="text-[10px] font-medium text-slate-500">参照ファイル</div>
      <div className="flex flex-wrap gap-1.5">
        <span className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-[10px] text-slate-700">
          📄 Q4仕様書.pdf ×
        </span>
        <span className="px-2 py-1 rounded-md border border-dashed border-slate-300 text-[10px] text-slate-500">
          ＋ 追加
        </span>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2">
      <div className="space-y-1">
        <div className="text-[10px] font-medium text-slate-500">対象読者</div>
        <div className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] text-slate-700">
          非エンジニア ▾
        </div>
      </div>
      <div className="space-y-1">
        <div className="text-[10px] font-medium text-slate-500">出力形式</div>
        <div className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] text-slate-700">
          箇条書き ▾
        </div>
      </div>
    </div>
  </div>
);

const AiPreview11 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="flex items-start gap-2">
      <div className="w-6 h-6 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
        ✦
      </div>
      <div className="text-xs text-slate-800 leading-relaxed">
        おすすめの手順は3つあります。まず要件を箇条書きにし、次に優先度を決めて
        <span className="inline-block w-1.5 h-3.5 bg-indigo-600 align-middle ml-0.5 animate-pulse" />
      </div>
    </div>
    <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
      <span className="text-[10px] text-slate-400">応答を受信中…</span>
      <span className="px-2.5 py-1 rounded-md border border-slate-300 bg-white text-[10px] font-semibold text-slate-700">
        ■ 停止
      </span>
    </div>
  </div>
);

const AiPreview12 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-2.5">
    <div className="rounded-lg border border-slate-200 bg-slate-50 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200/80">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          思考中…（4秒）
        </div>
        <span className="text-[10px] text-slate-400">▾</span>
      </div>
      <div className="px-3 py-2 space-y-1 text-[10px] text-slate-500">
        <div className="flex items-center gap-1.5">
          <span className="text-emerald-600">✓</span> 関連ドキュメントを検索
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-emerald-600">✓</span> 過去データとの差分を比較
        </div>
        <div className="flex items-center gap-1.5 text-slate-800 font-medium">
          <span className="text-indigo-500">•</span> 回答の構成を作成中
        </div>
      </div>
    </div>
    <div className="h-2.5 w-2/3 rounded bg-slate-100" />
  </div>
);

const AiPreview13 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden p-4 space-y-2.5">
    <div className="flex items-end gap-2">
      <div className="w-6 h-6 rounded-full bg-slate-300 text-[10px] font-bold text-slate-700 flex items-center justify-center shrink-0">
        A
      </div>
      <div className="space-y-0.5 max-w-[75%]">
        <div className="rounded-2xl rounded-bl-sm bg-white border border-slate-200 px-3 py-1.5 text-[11px] text-slate-800 shadow-sm">
          明日の打ち合わせ、14時で大丈夫ですか？
        </div>
        <div className="text-[9px] text-slate-400 pl-1">10:12</div>
      </div>
    </div>
    <div className="flex justify-end">
      <div className="space-y-0.5 max-w-[75%] flex flex-col items-end">
        <div className="rounded-2xl rounded-br-sm bg-indigo-600 px-3 py-1.5 text-[11px] text-white shadow-sm">
          はい、問題ありません！よろしくお願いします。
        </div>
        <div className="text-[9px] text-slate-400 pr-1">10:13 既読</div>
      </div>
    </div>
  </div>
);

const AiPreview14 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4">
    <div className="space-y-1">
      <div className="flex items-center gap-2 rounded-lg border-2 border-indigo-500 bg-white px-3 py-2 text-xs text-slate-900">
        <span className="text-slate-400">⌕</span>
        <span>
          デザ<span className="inline-block w-px h-3.5 bg-indigo-600 align-middle" />
        </span>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white shadow-md overflow-hidden text-xs">
        <div className="px-3 py-2 bg-indigo-50 text-slate-900 flex justify-between">
          <span>
            <strong className="font-bold text-indigo-700">デザ</strong>インシステム
          </span>
          <span className="text-[10px] text-indigo-500">↵</span>
        </div>
        <div className="px-3 py-2 text-slate-700">
          <strong className="font-bold">デザ</strong>インレビュー手順
        </div>
        <div className="px-3 py-2 text-slate-700">
          <strong className="font-bold">デザ</strong>インガイドライン
        </div>
      </div>
    </div>
  </div>
);

const AiPreview15 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-900/55 overflow-hidden p-4">
    <div className="rounded-xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100">
        <span className="text-slate-400 text-xs">⌕</span>
        <span className="text-xs text-slate-400 flex-1">ページ・メンバー・ファイルを検索…</span>
        <kbd className="px-1.5 py-0.5 rounded border border-slate-200 bg-slate-50 text-[9px] font-semibold text-slate-500">
          ⌘K
        </kbd>
      </div>
      <div className="p-2 space-y-1 text-[11px]">
        <div className="px-2 py-0.5 text-[9px] font-semibold text-slate-400">ページ</div>
        <div className="px-2 py-1.5 rounded-md bg-slate-100 text-slate-900 font-medium flex justify-between">
          <span>📄 ロードマップ 2026</span>
          <span className="text-[9px] text-slate-400">移動</span>
        </div>
        <div className="px-2 py-0.5 text-[9px] font-semibold text-slate-400 pt-1">メンバー</div>
        <div className="px-2 py-1.5 rounded-md text-slate-700 flex justify-between">
          <span>👤 佐藤 健太</span>
          <span className="text-[9px] text-slate-400">DM</span>
        </div>
      </div>
    </div>
  </div>
);

const AiPreview16 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="p-3 space-y-2 h-36 overflow-hidden">
      <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2">
        <div className="w-6 h-6 rounded bg-slate-200" />
        <div className="flex-1 space-y-1">
          <div className="h-2 w-2/3 rounded bg-slate-400" />
          <div className="h-1.5 w-1/2 rounded bg-slate-200" />
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 p-2">
        <div className="w-6 h-6 rounded bg-slate-200" />
        <div className="flex-1 space-y-1">
          <div className="h-2 w-3/4 rounded bg-slate-400" />
          <div className="h-1.5 w-2/5 rounded bg-slate-200" />
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 py-2 text-[10px] text-slate-400">
        <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-200 border-t-indigo-500 animate-spin" />
        次の項目を自動で読み込み中…
      </div>
    </div>
  </div>
);

const AiPreview17 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-2.5">
    <div className="space-y-1.5">
      <div className="h-7 rounded-md bg-slate-50 border border-slate-100 px-2.5 flex items-center text-[10px] text-slate-600">
        項目 1
      </div>
      <div className="h-7 rounded-md bg-slate-50 border border-slate-100 px-2.5 flex items-center text-[10px] text-slate-600">
        項目 2
      </div>
    </div>
    <div className="pt-1 flex flex-col items-center gap-1.5">
      <div className="text-[10px] text-slate-500">24件中 6件を表示</div>
      <div className="w-32 h-1 rounded-full bg-slate-100 overflow-hidden">
        <div className="w-1/4 h-full rounded-full bg-slate-700" />
      </div>
      <span className="mt-1 px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold text-slate-800 shadow-sm">
        もっと見る
      </span>
    </div>
  </div>
);

const AiPreview18 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden p-4 flex items-center justify-center">
    <div className="w-60 h-28 rounded-lg border-2 border-indigo-400 bg-white p-3 relative shadow-sm">
      <div className="text-[11px] font-semibold text-slate-700 mb-1">メモ入力欄</div>
      <div className="text-[10px] text-slate-400">右下の角をつかんでサイズを変更…</div>
      <div className="absolute bottom-1.5 right-1.5 w-4 h-4 flex items-end justify-end">
        <div className="relative w-3.5 h-3.5">
          <span className="block w-3.5 h-[1.5px] bg-slate-500 -rotate-45 absolute bottom-1 right-0 origin-center rounded-full" />
          <span className="block w-2.5 h-[1.5px] bg-slate-500 -rotate-45 absolute bottom-0.5 right-0 origin-center rounded-full" />
          <span className="block w-1.5 h-[1.5px] bg-slate-500 -rotate-45 absolute bottom-0 right-0 origin-center rounded-full" />
        </div>
      </div>
      <div className="absolute -bottom-5 right-0 text-[9px] font-mono text-indigo-600">
        240 × 112 px
      </div>
    </div>
  </div>
);

const AiPreview19 = () => {
  const SixDots = ({ active = false }: { active?: boolean }) => (
    <div className={`grid grid-cols-2 gap-[2px] p-0.5 ${active ? 'text-indigo-600' : 'text-slate-400'}`}>
      <span className="w-1 h-1 rounded-full bg-current" />
      <span className="w-1 h-1 rounded-full bg-current" />
      <span className="w-1 h-1 rounded-full bg-current" />
      <span className="w-1 h-1 rounded-full bg-current" />
      <span className="w-1 h-1 rounded-full bg-current" />
      <span className="w-1 h-1 rounded-full bg-current" />
    </div>
  );

  return (
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-2">
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2">
        <SixDots />
        <span className="text-xs text-slate-700">デザイン確認</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border-2 border-indigo-400 bg-indigo-50/70 px-2.5 py-2 shadow-md">
        <SixDots active />
        <span className="text-xs font-semibold text-indigo-900 flex-1">仕様ドキュメント更新</span>
        <span className="text-[9px] text-indigo-600">移動中</span>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2">
        <SixDots />
        <span className="text-xs text-slate-700">QAテスト実施</span>
      </div>
    </div>
  );
};

const AiPreview20 = () => {
  const days = ['日', '月', '火', '水', '木', '金', '土'];
  const cells = [
    { d: '1', ev: '' },
    { d: '2', ev: '定例' },
    { d: '3', ev: '' },
    { d: '4', ev: '' },
    { d: '5', ev: '締切', tone: 'rose' },
    { d: '6', ev: '' },
    { d: '7', ev: '' },
    { d: '8', ev: '' },
    { d: '9', ev: '' },
    { d: '10', ev: '発表', today: true },
    { d: '11', ev: '' },
    { d: '12', ev: '' },
    { d: '13', ev: 'レビュー' },
    { d: '14', ev: '' },
  ];

  return (
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 bg-slate-50">
        <span className="text-xs font-bold text-slate-800">2026年 12月</span>
        <div className="flex gap-1 text-[10px] text-slate-500">
          <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white">‹</span>
          <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white">›</span>
        </div>
      </div>
      <div className="grid grid-cols-7 border-b border-slate-100 text-center text-[9px] font-semibold text-slate-400 py-1">
        {days.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 text-[9px]">
        {cells.map((cell) => (
          <div
            key={cell.d}
            className="h-11 border-r border-b border-slate-100 p-1 flex flex-col justify-between"
          >
            <span
              className={
                cell.today
                  ? 'w-4 h-4 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center'
                  : 'text-slate-600'
              }
            >
              {cell.d}
            </span>
            {cell.ev ? (
              <span
                className={`rounded px-1 py-px text-[8px] font-semibold truncate ${
                  cell.tone === 'rose'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-indigo-100 text-indigo-700'
                }`}
              >
                {cell.ev}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AI_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-coach-marks': AiPreview01,
  'n-suggested-prompts': AiPreview02,
  'n-source-citations': AiPreview03,
  'n-capability-notice': AiPreview04,
  'n-refinement-controls': AiPreview05,
  'n-hotspot': AiPreview06,
  'n-feature-spotlight': AiPreview07,
  'n-onboarding-checklist': AiPreview08,
  'n-permission-priming': AiPreview09,
  'n-context-setup': AiPreview10,
  'n-streaming-response': AiPreview11,
  'n-thinking-indicator': AiPreview12,
  'n-chat-bubble': AiPreview13,
  'n-autocomplete-search': AiPreview14,
  'n-spotlight-search': AiPreview15,
  'n-infinite-scroll': AiPreview16,
  'n-load-more-button': AiPreview17,
  'n-resize-handle': AiPreview18,
  'n-drag-handle': AiPreview19,
  'n-calendar-view': AiPreview20,
};
