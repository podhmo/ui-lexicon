import React from 'react';

const NavPreview01 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70">
      <div className="flex items-center gap-1.5 text-xs">
        <span className="text-slate-500 hover:underline cursor-pointer">ホーム</span>
        <span className="text-slate-300">›</span>
        <span className="text-slate-500 hover:underline cursor-pointer">電子機器</span>
        <span className="text-slate-300">›</span>
        <span className="text-slate-500 hover:underline cursor-pointer">オーディオ</span>
        <span className="text-slate-300">›</span>
        <span className="font-semibold text-slate-900">ワイヤレスヘッドホン</span>
      </div>
    </div>
    <div className="p-4 space-y-2.5">
      <div className="h-3.5 w-2/3 rounded bg-slate-800" />
      <div className="h-2.5 w-full rounded bg-slate-200" />
      <div className="h-2.5 w-4/5 rounded bg-slate-200" />
    </div>
  </div>
);

const NavPreview02 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-4">
    <div className="flex justify-center">
      <div className="inline-grid grid-cols-3 rounded-lg bg-slate-100 p-1 text-xs font-medium w-full">
        <div className="rounded-md py-1.5 text-center text-slate-500">日</div>
        <div className="rounded-md bg-white py-1.5 text-center text-slate-900 shadow-sm">週</div>
        <div className="rounded-md py-1.5 text-center text-slate-500">月</div>
      </div>
    </div>
    <div className="grid grid-cols-7 gap-1.5 items-end h-14 px-1">
      <div className="h-6 rounded-t bg-slate-200" />
      <div className="h-9 rounded-t bg-slate-200" />
      <div className="h-12 rounded-t bg-indigo-500" />
      <div className="h-8 rounded-t bg-slate-200" />
      <div className="h-10 rounded-t bg-slate-200" />
      <div className="h-5 rounded-t bg-slate-200" />
      <div className="h-7 rounded-t bg-slate-200" />
    </div>
  </div>
);

const NavPreview03 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-4">
    <div className="flex items-center">
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div className="h-6 w-6 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center">
          ✓
        </div>
        <span className="text-[11px] font-medium text-emerald-700">配送先</span>
      </div>
      <div className="h-0.5 flex-1 bg-emerald-500 -mt-5 mx-1.5" />
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div className="h-6 w-6 rounded-full bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center ring-4 ring-slate-100">
          2
        </div>
        <span className="text-[11px] font-semibold text-slate-900">お支払い</span>
      </div>
      <div className="h-0.5 flex-1 bg-slate-200 -mt-5 mx-1.5" />
      <div className="flex flex-col items-center gap-1 shrink-0">
        <div className="h-6 w-6 rounded-full border-2 border-slate-300 text-slate-400 text-[11px] font-semibold flex items-center justify-center">
          3
        </div>
        <span className="text-[11px] text-slate-400">確認</span>
      </div>
    </div>
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 space-y-2">
      <div className="h-2.5 w-1/3 rounded bg-slate-300" />
      <div className="h-6 w-full rounded border border-slate-200 bg-white" />
    </div>
  </div>
);

const NavPreview04 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
    <div className="p-4 space-y-2.5 h-24">
      <div className="h-3 w-1/2 rounded bg-slate-300" />
      <div className="h-10 w-full rounded-lg bg-white border border-slate-200" />
    </div>
    <div className="grid grid-cols-4 border-t border-slate-200 bg-white px-2 py-2 text-[10px]">
      <div className="flex flex-col items-center gap-1 text-indigo-600 font-semibold">
        <span className="h-3.5 w-3.5 rounded-sm bg-indigo-600" />
        <span>ホーム</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-slate-400">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-slate-300" />
        <span>探す</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-slate-400">
        <span className="h-3.5 w-3.5 rounded-sm border-2 border-slate-300" />
        <span>保存</span>
      </div>
      <div className="flex flex-col items-center gap-1 text-slate-400">
        <span className="h-3.5 w-3.5 rounded-full bg-slate-300" />
        <span>設定</span>
      </div>
    </div>
  </div>
);

const NavPreview05 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
    <div className="flex items-center justify-between bg-white border-b border-slate-200 px-3 py-2">
      <div className="flex items-center gap-2">
        <div className="grid grid-cols-3 gap-0.5 p-1.5 rounded-lg bg-indigo-50 ring-1 ring-indigo-200">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-[1px] bg-indigo-600" />
          ))}
        </div>
        <span className="text-xs font-semibold text-slate-800">Workspace</span>
      </div>
      <div className="h-6 w-6 rounded-full bg-slate-200" />
    </div>
    <div className="p-3">
      <div className="w-48 rounded-lg border border-slate-200 bg-white p-2.5 shadow-md grid grid-cols-3 gap-2">
        {['文書', '表計算', '資料', 'メール', '予定', '保管'].map((label, i) => (
          <div key={label} className="flex flex-col items-center gap-1 py-1 rounded hover:bg-slate-50">
            <span
              className={`h-6 w-6 rounded-md ${
                ['bg-blue-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-indigo-500', 'bg-sky-500'][i]
              }`}
            />
            <span className="text-[10px] text-slate-600">{label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const NavPreview06 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden grid grid-cols-3">
    <div className="col-span-2 p-3.5 space-y-2 border-r border-slate-100">
      <div className="text-[10px] font-medium text-slate-300">1. はじめに</div>
      <div className="h-2 w-5/6 rounded bg-slate-100" />
      <div className="pt-1.5 text-[11px] font-bold text-slate-900">2. 基本設定</div>
      <div className="h-2 w-full rounded bg-slate-200" />
      <div className="h-2 w-4/5 rounded bg-slate-200" />
      <div className="pt-1.5 text-[10px] font-medium text-slate-300">3. 応用編</div>
      <div className="h-2 w-2/3 rounded bg-slate-100" />
    </div>
    <div className="p-3 bg-slate-50/70 space-y-1.5 text-[11px]">
      <div className="pl-2 border-l-2 border-transparent text-slate-400">はじめに</div>
      <div className="pl-2 border-l-2 border-indigo-600 text-indigo-700 font-semibold">基本設定</div>
      <div className="pl-2 border-l-2 border-transparent text-slate-400">応用編</div>
      <div className="pl-2 border-l-2 border-transparent text-slate-400">FAQ</div>
    </div>
  </div>
);

const NavPreview07 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-gradient-to-b from-slate-100 to-slate-50 overflow-hidden p-3 space-y-4">
    <div className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-2 shadow-lg">
      <div className="h-3.5 w-3.5 rounded-full bg-slate-900" />
      <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600">
        <span className="text-slate-900 font-semibold">機能</span>
        <span>料金</span>
        <span>事例</span>
      </div>
      <div className="rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-semibold text-white">
        開始
      </div>
    </div>
    <div className="px-2 space-y-2 pb-2">
      <div className="h-4 w-3/4 rounded bg-slate-300/80" />
      <div className="h-2.5 w-full rounded bg-slate-200" />
      <div className="h-2.5 w-5/6 rounded bg-slate-200" />
    </div>
  </div>
);

const NavPreview08 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="flex items-center gap-5 border-b border-slate-200 px-4 pt-3 text-xs">
      <span className="pb-2.5 border-b-2 border-slate-900 font-semibold text-slate-900">概要</span>
      <span className="pb-2.5 border-b-2 border-transparent text-slate-500">メンバー</span>
      <span className="pb-2.5 border-b-2 border-transparent text-slate-500">履歴</span>
      <span className="pb-2.5 border-b-2 border-transparent text-slate-500">設定</span>
    </div>
    <div className="p-4 space-y-2.5">
      <div className="h-3 w-1/3 rounded bg-slate-800" />
      <div className="h-2.5 w-full rounded bg-slate-200" />
      <div className="h-2.5 w-3/4 rounded bg-slate-200" />
    </div>
  </div>
);

const NavPreview09 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden flex h-36">
    <div className="w-14 shrink-0 border-r border-slate-200 bg-slate-50 py-2.5 flex flex-col items-center gap-2.5 text-[9px]">
      <div className="flex flex-col items-center gap-0.5">
        <span className="px-2.5 py-1 rounded-full bg-indigo-100">
          <span className="block h-2.5 w-2.5 rounded-sm bg-indigo-600" />
        </span>
        <span className="font-semibold text-indigo-700">受信</span>
      </div>
      <div className="flex flex-col items-center gap-0.5 text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full border-2 border-slate-400" />
        <span>予定</span>
      </div>
      <div className="flex flex-col items-center gap-0.5 text-slate-500">
        <span className="h-2.5 w-2.5 rounded-sm border-2 border-slate-400" />
        <span>連絡</span>
      </div>
    </div>
    <div className="flex-1 p-3.5 space-y-2.5">
      <div className="h-3 w-2/5 rounded bg-slate-800" />
      <div className="h-8 w-full rounded-lg border border-slate-100 bg-slate-50" />
      <div className="h-8 w-full rounded-lg border border-slate-100 bg-slate-50" />
    </div>
  </div>
);

const NavPreview10 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
    <div className="flex items-center justify-between bg-white border-b border-slate-200 px-3.5 py-2.5">
      <div className="h-3 w-16 rounded bg-slate-800" />
      <div className="flex flex-col justify-center gap-1 rounded-md border border-slate-200 bg-slate-50 p-1.5 w-7 h-7">
        <span className="block h-0.5 w-full rounded-full bg-slate-800" />
        <span className="block h-0.5 w-full rounded-full bg-slate-800" />
        <span className="block h-0.5 w-full rounded-full bg-slate-800" />
      </div>
    </div>
    <div className="flex justify-end p-2.5">
      <div className="w-40 rounded-lg border border-slate-200 bg-white py-1.5 shadow-sm text-xs text-slate-700">
        <div className="px-3 py-1.5 bg-slate-50 font-medium text-slate-900">ホーム</div>
        <div className="px-3 py-1.5">サービス</div>
        <div className="px-3 py-1.5">お知らせ</div>
        <div className="px-3 py-1.5">お問い合わせ</div>
      </div>
    </div>
  </div>
);

const NavPreview11 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
    <div className="flex items-center gap-4 bg-white border-b border-slate-200 px-3.5 py-2 text-[11px]">
      <span className="font-semibold text-indigo-700">製品 ▾</span>
      <span className="text-slate-500">ソリューション</span>
      <span className="text-slate-500">料金</span>
    </div>
    <div className="bg-white border-b border-slate-200 shadow-md p-3.5 grid grid-cols-3 gap-3 text-[10px]">
      <div className="space-y-1.5">
        <div className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">分析</div>
        <div className="font-semibold text-slate-800">ダッシュボード</div>
        <div className="text-slate-500">レポート</div>
      </div>
      <div className="space-y-1.5">
        <div className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">自動化</div>
        <div className="font-semibold text-slate-800">ワークフロー</div>
        <div className="text-slate-500">通知ルール</div>
      </div>
      <div className="space-y-1.5">
        <div className="font-bold text-slate-400 uppercase tracking-wider text-[9px]">連携</div>
        <div className="font-semibold text-slate-800">API</div>
        <div className="text-slate-500">Webhook</div>
      </div>
    </div>
    <div className="h-6 bg-slate-100/70" />
  </div>
);

const NavPreview12 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="space-y-1.5">
      <div className="h-2.5 w-full rounded bg-slate-100" />
      <div className="h-2.5 w-5/6 rounded bg-slate-100" />
    </div>
    <div className="flex items-center justify-center gap-1 pt-2 border-t border-slate-100 text-xs">
      <span className="px-2 py-1 rounded border border-slate-200 text-slate-400">‹</span>
      <span className="h-7 w-7 rounded flex items-center justify-center text-slate-600">1</span>
      <span className="h-7 w-7 rounded bg-slate-900 text-white font-semibold flex items-center justify-center">2</span>
      <span className="h-7 w-7 rounded flex items-center justify-center text-slate-600">3</span>
      <span className="px-1 text-slate-400">…</span>
      <span className="h-7 w-7 rounded flex items-center justify-center text-slate-600">12</span>
      <span className="px-2 py-1 rounded border border-slate-200 text-slate-700">›</span>
    </div>
  </div>
);

const NavPreview13 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="h-24 rounded-lg bg-gradient-to-br from-indigo-100 via-sky-50 to-slate-100 border border-slate-200/70 flex items-center justify-center">
      <div className="h-8 w-8 rounded-full bg-white/80 border border-indigo-200" />
    </div>
    <div className="flex items-center justify-center gap-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-5 rounded-full bg-slate-900" />
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
    </div>
  </div>
);

const NavPreview14 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden p-4 space-y-3">
    <div className="flex flex-wrap gap-2 text-[11px] font-medium text-indigo-600 border-b border-slate-100 pb-2.5">
      <span className="underline underline-offset-2"># 概要</span>
      <span className="underline underline-offset-2"># インストール</span>
      <span className="underline underline-offset-2"># 使用例</span>
    </div>
    <div className="space-y-1.5">
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-bold text-slate-900">インストール</span>
        <span className="text-xs font-mono text-indigo-400">#</span>
      </div>
      <div className="h-2.5 w-full rounded bg-slate-200" />
      <div className="h-2.5 w-3/4 rounded bg-slate-200" />
    </div>
  </div>
);

const NavPreview15 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden relative h-36 p-4 space-y-2.5">
    <div className="h-2.5 w-2/3 rounded bg-slate-200" />
    <div className="h-2.5 w-full rounded bg-slate-200" />
    <div className="h-2.5 w-5/6 rounded bg-slate-200" />
    <div className="h-2.5 w-4/5 rounded bg-slate-200" />
    <div className="h-2.5 w-1/2 rounded bg-slate-200" />
    <div className="absolute bottom-3 right-3 h-9 w-9 rounded-full bg-slate-900 text-white shadow-md flex items-center justify-center text-sm font-bold">
      ↑
    </div>
  </div>
);

const NavPreview16 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
    <div className="flex items-center justify-end gap-2 bg-white border-b border-slate-200 px-3.5 py-2">
      <span className="text-xs font-medium text-slate-700">佐藤 葵</span>
      <span className="h-6 w-6 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
        AS
      </span>
    </div>
    <div className="flex justify-end p-2.5">
      <div className="w-48 rounded-lg border border-slate-200 bg-white shadow-md py-1.5 text-xs">
        <div className="px-3 py-1.5 border-b border-slate-100">
          <div className="font-semibold text-slate-900">佐藤 葵</div>
          <div className="text-[10px] text-slate-400">aoi@example.com</div>
        </div>
        <div className="px-3 py-1.5 text-slate-700">プロフィール</div>
        <div className="px-3 py-1.5 text-slate-700">設定</div>
        <div className="mt-1 border-t border-slate-100 px-3 pt-1.5 text-rose-600 font-medium">
          ログアウト
        </div>
      </div>
    </div>
  </div>
);

const NavPreview17 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="flex items-center gap-1.5 bg-slate-100 border-b border-slate-200 px-3 py-2 font-mono text-[11px] text-slate-700">
      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">src</span>
      <span className="text-slate-400">/</span>
      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500">components</span>
      <span className="text-slate-400">/</span>
      <span className="px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold">
        Header.tsx
      </span>
    </div>
    <div className="p-3.5 space-y-2">
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-amber-300" />
        <div className="h-2.5 w-24 rounded bg-slate-200" />
      </div>
      <div className="flex items-center gap-2">
        <span className="h-3 w-3 rounded-sm bg-sky-300" />
        <div className="h-2.5 w-32 rounded bg-slate-200" />
      </div>
    </div>
  </div>
);

const NavPreview18 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="h-8 bg-slate-50 border-b border-slate-100" />
    <div className="bg-slate-900 text-slate-300 p-4 space-y-3">
      <div className="grid grid-cols-3 gap-3 text-[10px]">
        <div className="space-y-1">
          <div className="font-bold text-white">製品</div>
          <div>機能一覧</div>
          <div>料金</div>
        </div>
        <div className="space-y-1">
          <div className="font-bold text-white">サポート</div>
          <div>ヘルプ</div>
          <div>お問い合わせ</div>
        </div>
        <div className="space-y-1">
          <div className="font-bold text-white">会社情報</div>
          <div>概要</div>
          <div>採用</div>
        </div>
      </div>
      <div className="border-t border-slate-800 pt-2 flex justify-between text-[9px] text-slate-500">
        <span>© 2026 Example Inc.</span>
        <span>利用規約 ・ プライバシー</span>
      </div>
    </div>
  </div>
);

const NavPreview19 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden grid grid-cols-5">
    <div className="col-span-3 p-3.5 space-y-2 border-r border-slate-100">
      <div className="h-3.5 w-3/4 rounded bg-slate-800" />
      <div className="h-2 w-full rounded bg-slate-200" />
      <div className="h-2 w-5/6 rounded bg-slate-200" />
      <div className="h-2 w-2/3 rounded bg-slate-100" />
      <div className="h-2 w-full rounded bg-slate-100" />
    </div>
    <div className="col-span-2 p-3 bg-slate-50/70 space-y-1.5 text-[10px]">
      <div className="font-bold text-slate-800 pb-0.5">このページの内容</div>
      <div className="text-slate-900 font-medium">概要</div>
      <div className="pl-2.5 text-slate-500">主な特徴</div>
      <div className="pl-2.5 text-slate-500">制約事項</div>
      <div className="text-slate-500">導入手順</div>
      <div className="text-slate-500">FAQ</div>
    </div>
  </div>
);

const NavPreview20 = () => (
  <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden relative">
    <div className="p-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
      <div className="rounded bg-slate-900 px-2.5 py-1 text-[10px] font-semibold text-white ring-2 ring-indigo-500 ring-offset-1">
        本文へスキップ
      </div>
      <div className="flex gap-2 text-[10px] text-slate-400">
        <span>メニュー</span>
        <span>検索</span>
      </div>
    </div>
    <div className="p-4 space-y-2">
      <div className="h-3 w-1/2 rounded bg-slate-800" />
      <div className="h-2.5 w-full rounded bg-slate-200" />
      <div className="h-2.5 w-4/5 rounded bg-slate-200" />
    </div>
  </div>
);

export const NAV_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-breadcrumb': NavPreview01,
  'n-segmented-control': NavPreview02,
  'n-stepper': NavPreview03,
  'n-bottom-nav': NavPreview04,
  'n-waffle-menu': NavPreview05,
  'n-scrollspy': NavPreview06,
  'n-floating-navbar': NavPreview07,
  'n-top-tab-bar': NavPreview08,
  'n-rail-navigation': NavPreview09,
  'n-hamburger-menu': NavPreview10,
  'n-mega-menu': NavPreview11,
  'n-pagination': NavPreview12,
  'n-page-control-dots': NavPreview13,
  'n-anchor-link': NavPreview14,
  'n-back-to-top': NavPreview15,
  'n-account-menu': NavPreview16,
  'n-path-bar': NavPreview17,
  'n-fat-footer': NavPreview18,
  'n-toc-sidebar': NavPreview19,
  'n-skip-link': NavPreview20,
};