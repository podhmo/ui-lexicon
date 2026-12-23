import React from 'react';

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-800">
    {children}
  </div>
);

const Scene01 = () => (
  <Frame>
    <div className="relative w-full max-w-xs overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex gap-2 overflow-hidden px-3 py-3">
        <div className="h-14 w-20 shrink-0 rounded-md bg-slate-100 p-2">
          <div className="h-2 w-10 rounded bg-slate-300" />
          <div className="mt-2 h-2 w-14 rounded bg-slate-200" />
        </div>
        <div className="h-14 w-20 shrink-0 rounded-md bg-slate-100 p-2">
          <div className="h-2 w-12 rounded bg-slate-300" />
          <div className="mt-2 h-2 w-9 rounded bg-slate-200" />
        </div>
        <div className="h-14 w-20 shrink-0 rounded-md bg-slate-100 p-2">
          <div className="h-2 w-11 rounded bg-slate-300" />
          <div className="mt-2 h-2 w-12 rounded bg-slate-200" />
        </div>
        <div className="h-14 w-20 shrink-0 rounded-md bg-slate-100 p-2">
          <div className="h-2 w-10 rounded bg-slate-300" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white via-white/85 to-transparent ring-0" />
      <div className="pointer-events-none absolute inset-y-1 right-0 w-8 bg-gradient-to-l from-slate-900/15 to-transparent" />
    </div>
  </Frame>
);

const Scene02 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-3 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200" />
          <div className="h-2.5 w-1/2 animate-pulse rounded bg-slate-100" />
        </div>
      </div>
      <div className="h-14 w-full animate-pulse rounded-md bg-slate-200/80" />
      <div className="flex gap-2">
        <div className="h-2.5 w-16 animate-pulse rounded bg-slate-200" />
        <div className="h-2.5 w-20 animate-pulse rounded bg-slate-100" />
      </div>
    </div>
  </Frame>
);

const Scene03 = () => (
  <Frame>
    <div className="relative h-full w-full max-w-xs rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="space-y-2 opacity-50">
        <div className="h-3 w-1/2 rounded bg-slate-200" />
        <div className="h-2.5 w-full rounded bg-slate-100" />
        <div className="h-2.5 w-4/5 rounded bg-slate-100" />
      </div>
      <div className="absolute right-3 bottom-3 flex items-center gap-3 rounded-lg bg-slate-900 px-3 py-2 text-xs text-white shadow-lg">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span>変更を保存しました</span>
        <button type="button" className="font-semibold text-sky-300">
          元に戻す
        </button>
      </div>
    </div>
  </Frame>
);

const Scene04 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-2.5 rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="h-2.5 w-20 rounded bg-slate-300" />
      <div className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-2.5 py-2 text-xs text-rose-800">
        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
          !
        </span>
        <div>
          <p className="font-semibold">入力内容を確認してください</p>
          <p className="text-[11px] text-rose-700">メールアドレスの形式が正しくありません。</p>
        </div>
      </div>
      <div className="h-7 w-full rounded border border-rose-300 bg-white" />
    </div>
  </Frame>
);

const Scene05 = () => (
  <Frame>
    <div className="w-full max-w-sm overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between bg-amber-100 px-3 py-2 text-[11px] text-amber-900 border-b border-amber-200">
        <div className="flex items-center gap-2 font-medium">
          <span className="h-2 w-2 rounded-full bg-amber-500" />
          <span>本日 2:00〜3:00 にシステムメンテナンスを行います</span>
        </div>
        <span className="font-bold text-amber-700">×</span>
      </div>
      <div className="space-y-2 p-3">
        <div className="h-3 w-1/3 rounded bg-slate-200" />
        <div className="h-2.5 w-full rounded bg-slate-100" />
        <div className="h-2.5 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  </Frame>
);

const Scene06 = () => (
  <Frame>
    <div className="flex items-center gap-5 rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
      {[
        { initials: 'AK', color: 'bg-emerald-500' },
        { initials: 'MS', color: 'bg-amber-400' },
        { initials: 'RT', color: 'bg-slate-400' },
      ].map((item) => (
        <div key={item.initials} className="relative flex flex-col items-center gap-1.5">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-600">
            {item.initials}
            <span
              className={`absolute right-0 bottom-0 h-3.5 w-3.5 rounded-full border-2 border-white ${item.color}`}
            />
          </div>
          <div className="h-2 w-9 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  </Frame>
);

const Scene07 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-2.5 rounded-lg border border-slate-200 bg-white p-3.5 shadow-sm">
      <div className="h-2.5 w-full rounded bg-slate-100" />
      <div className="rounded-r-md border-l-4 border-sky-500 bg-sky-50 px-3 py-2 text-xs text-sky-900">
        <p className="font-semibold">ヒント</p>
        <p className="mt-0.5 text-[11px] text-sky-800">
          ショートカットキーを使うと、画面を切り替えずに素早く移動できます。
        </p>
      </div>
      <div className="h-2.5 w-4/5 rounded bg-slate-100" />
    </div>
  </Frame>
);

const Scene08 = () => (
  <Frame>
    <div className="flex flex-col items-center pt-5">
      <div className="relative rounded-md bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-md">
        クリップボードにコピー (⌘C)
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" />
      </div>
      <div className="mt-2.5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-600 shadow-sm ring-2 ring-sky-200">
        CC
      </div>
    </div>
  </Frame>
);

const Scene09 = () => (
  <Frame>
    <div className="w-full max-w-xs rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700">配送料の計算</span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full border border-sky-400 bg-sky-50 text-[10px] font-bold text-sky-700 ring-2 ring-sky-100">
            ?
          </span>
        </div>
        <span className="text-xs font-semibold text-slate-800">¥550</span>
        <div className="absolute left-16 bottom-7 w-48 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[10px] text-slate-600 shadow-lg">
          地域と重量に応じて自動計算されます。タップして閉じられます。
          <span className="absolute -bottom-1 left-6 h-2 w-2 rotate-45 border-r border-b border-slate-200 bg-white" />
        </div>
      </div>
      <div className="mt-5 h-2.5 w-3/4 rounded bg-slate-100" />
    </div>
  </Frame>
);

const Scene10 = () => (
  <Frame>
    <div className="flex items-center gap-6 rounded-lg border border-slate-200 bg-white px-6 py-4 shadow-sm">
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold text-slate-600">
        通知
        <span className="absolute -top-1.5 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white shadow">
          12
        </span>
      </div>
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-xs font-semibold text-slate-600">
        新着
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-rose-500" />
      </div>
    </div>
  </Frame>
);

const Scene11 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="h-3 w-2/3 rounded bg-slate-300" />
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 border border-indigo-200">
          デザイン
        </span>
        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 border border-emerald-200">
          公開中
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 border border-slate-200">
          優先: 高
          <span className="text-slate-400">×</span>
        </span>
      </div>
      <div className="h-2.5 w-full rounded bg-slate-100" />
    </div>
  </Frame>
);

const Scene12 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-2.5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between text-xs font-medium text-slate-700">
        <span>ファイルをアップロード中…</span>
        <span className="tabular-nums text-sky-600">68%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
        <div className="h-full w-[68%] rounded-full bg-sky-500" />
      </div>
      <div className="text-[10px] text-slate-400">13.6 MB / 20.0 MB</div>
    </div>
  </Frame>
);

const Scene13 = () => (
  <Frame>
    <div className="flex flex-col items-center gap-3 rounded-lg border border-slate-200 bg-white px-8 py-5 shadow-sm">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-sky-500" />
      <span className="text-xs font-medium text-slate-500">データを読み込み中…</span>
    </div>
  </Frame>
);

const Scene14 = () => (
  <Frame>
    <div className="flex w-full max-w-xs flex-col items-center rounded-lg border border-dashed border-slate-300 bg-white px-5 py-4 text-center">
      <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-400">
        0
      </div>
      <p className="text-xs font-semibold text-slate-800">まだプロジェクトがありません</p>
      <p className="mt-1 text-[11px] text-slate-500">新しい項目を作成して作業を始めましょう。</p>
      <button
        type="button"
        className="mt-3 rounded-md bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white"
      >
        新規作成
      </button>
    </div>
  </Frame>
);

const Scene15 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-1.5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <label className="block text-xs font-semibold text-slate-700">メールアドレス</label>
      <div className="flex h-9 w-full items-center rounded-md border border-slate-300 bg-white px-3 text-xs text-slate-400">
        name@example.com
      </div>
    </div>
  </Frame>
);

const Scene16 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-1.5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <label className="block text-xs font-semibold text-slate-700">ユーザーID</label>
      <div className="flex h-9 w-full items-center rounded-md border border-slate-300 bg-white px-3 text-xs text-slate-800">
        hana_tanaka
      </div>
      <p className="text-[11px] font-medium text-sky-700">
        半角英数字とアンダースコアで4〜16文字で指定してください。
      </p>
    </div>
  </Frame>
);

const Scene17 = () => (
  <Frame>
    <div className="w-full max-w-xs space-y-2 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex h-8 w-full items-center rounded-md border border-slate-300 px-3 text-xs tracking-widest text-slate-700">
        ••••••••••
      </div>
      <div className="flex gap-1.5">
        <div className="h-2 flex-1 rounded-full bg-emerald-500" />
        <div className="h-2 flex-1 rounded-full bg-emerald-500" />
        <div className="h-2 flex-1 rounded-full bg-emerald-500" />
        <div className="h-2 flex-1 rounded-full bg-slate-200" />
      </div>
      <div className="flex justify-between text-[11px]">
        <span className="text-slate-400">記号を含めるとさらに安全</span>
        <span className="font-semibold text-emerald-700">強い</span>
      </div>
    </div>
  </Frame>
);

const Scene18 = () => (
  <Frame>
    <div className="w-full max-w-xs overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
        <span className="text-xs font-semibold text-slate-700">議事録メモ</span>
        <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700 ring-1 ring-emerald-200">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>10:42 保存済み</span>
        </div>
      </div>
      <div className="space-y-2 p-3">
        <div className="h-2.5 w-5/6 rounded bg-slate-100" />
        <div className="h-2.5 w-2/3 rounded bg-slate-100" />
      </div>
    </div>
  </Frame>
);

const Scene19 = () => (
  <Frame>
    <div className="relative flex h-full w-full max-w-xs items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="absolute inset-0 space-y-2 p-3">
        <div className="h-3 w-1/2 rounded bg-slate-300" />
        <div className="h-8 w-full rounded bg-slate-200" />
        <div className="h-8 w-full rounded bg-slate-200" />
      </div>
      <div className="absolute inset-0 bg-slate-900/55" />
      <div className="relative z-10 w-44 rounded-lg bg-white p-3 text-center shadow-xl">
        <div className="mx-auto h-2.5 w-24 rounded bg-slate-300" />
        <div className="mx-auto mt-2 h-2 w-32 rounded bg-slate-100" />
        <div className="mt-3 flex justify-center gap-2">
          <div className="h-5 w-14 rounded bg-slate-200" />
          <div className="h-5 w-14 rounded bg-slate-800" />
        </div>
      </div>
    </div>
  </Frame>
);

const Scene20 = () => (
  <Frame>
    <div className="flex h-full w-full max-w-sm flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="flex-1 space-y-2 p-3">
        <div className="h-2.5 w-2/3 rounded bg-slate-100" />
        <div className="h-2.5 w-5/6 rounded bg-slate-100" />
        <div className="h-2.5 w-1/2 rounded bg-slate-100" />
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-100 px-3 py-1.5 text-[10px] font-medium text-slate-600">
        <div className="flex items-center gap-3">
          <span>行 14, 列 8</span>
          <span>1,240 文字</span>
        </div>
        <div className="flex items-center gap-3">
          <span>UTF-8</span>
          <span className="text-emerald-700">同期完了</span>
        </div>
      </div>
    </div>
  </Frame>
);

export const FEEDBACK_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-scroll-edge-fade': Scene01,
  'n-skeleton-screen': Scene02,
  'n-toast': Scene03,
  'n-inline-alert': Scene04,
  'n-banner': Scene05,
  'n-presence-indicator': Scene06,
  'n-callout': Scene07,
  'n-tooltip': Scene08,
  'n-popup-tip': Scene09,
  'n-badge': Scene10,
  'n-tag-chip': Scene11,
  'n-progress-bar': Scene12,
  'n-spinner': Scene13,
  'n-empty-state': Scene14,
  'n-placeholder': Scene15,
  'n-helper-text': Scene16,
  'n-password-strength-meter': Scene17,
  'n-autosave-indicator': Scene18,
  'n-backdrop': Scene19,
  'n-status-bar': Scene20,
};
