import React from 'react';

const Frame: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({
  children,
  dark = false,
}) => (
  <div
    className={`relative h-48 w-full overflow-hidden rounded-xl border border-slate-200 select-none ${
      dark ? 'bg-slate-900' : 'bg-slate-100'
    }`}
  >
    {children}
  </div>
);

const SkeletonLines: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div className="space-y-2.5 p-4">
    <div className={`h-2.5 w-24 rounded-full ${dark ? 'bg-slate-700' : 'bg-slate-300'}`} />
    <div className={`h-2 w-full rounded-full ${dark ? 'bg-slate-800' : 'bg-slate-200'}`} />
    <div className={`h-2 w-4/5 rounded-full ${dark ? 'bg-slate-800' : 'bg-slate-200'}`} />
    <div className="grid grid-cols-2 gap-2 pt-1">
      <div className={`h-10 rounded-lg ${dark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`} />
      <div className={`h-10 rounded-lg ${dark ? 'bg-slate-800' : 'bg-white border border-slate-200'}`} />
    </div>
  </div>
);

const renderLowerPanel: () => React.ReactNode = () => (
  <Frame>
    <div className="mx-auto flex h-full w-44 flex-col justify-end border-x border-slate-200 bg-white relative">
      <div className="absolute inset-0 bg-slate-50 p-3 space-y-2">
        <div className="h-2 w-16 rounded-full bg-slate-300" />
        <div className="h-12 rounded-lg bg-slate-200/80" />
        <div className="h-12 rounded-lg bg-slate-200/60" />
      </div>
      <div className="absolute inset-0 bg-slate-900/40" />
      <div className="relative z-10 rounded-t-2xl bg-white px-3.5 pb-3 pt-2 shadow-xl">
        <div className="mx-auto mb-2.5 h-1 w-9 rounded-full bg-slate-300" />
        <div className="mb-2 h-2.5 w-20 rounded-full bg-slate-800" />
        <div className="space-y-1.5">
          <div className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1.5">
            <span className="h-2 w-16 rounded-full bg-slate-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
          </div>
          <div className="flex items-center justify-between rounded-md px-2 py-1.5">
            <span className="h-2 w-14 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full border border-slate-300" />
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const renderDimmedMediaView: () => React.ReactNode = () => (
  <Frame dark>
    <div className="grid h-full grid-cols-3 gap-2 p-3 opacity-20">
      <div className="rounded-md bg-slate-600" />
      <div className="rounded-md bg-slate-500" />
      <div className="rounded-md bg-slate-600" />
      <div className="rounded-md bg-slate-500" />
      <div className="rounded-md bg-slate-600" />
      <div className="rounded-md bg-slate-500" />
    </div>
    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/75 px-3">
      <button
        type="button"
        aria-label="閉じる"
        className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white"
      >
        ×
      </button>
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm text-white">
        ‹
      </div>
      <div className="relative mx-2.5 h-32 w-52 overflow-hidden rounded-lg bg-gradient-to-br from-sky-300 via-indigo-400 to-fuchsia-400 shadow-2xl ring-1 ring-white/20">
        <div className="absolute right-5 top-4 h-7 w-7 rounded-full bg-amber-200/90 shadow-md" />
        <div className="absolute -bottom-5 -left-4 h-20 w-36 rotate-12 rounded-t-3xl bg-slate-900/45" />
        <div className="absolute -bottom-6 right-0 h-24 w-32 -rotate-12 rounded-t-3xl bg-slate-950/55" />
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-slate-950/45 px-2.5 py-1 text-[9px] text-white/90">
          <span>2 / 12</span>
          <span className="h-1.5 w-16 rounded-full bg-white/40" />
        </div>
      </div>
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm text-white">
        ›
      </div>
    </div>
  </Frame>
);

const renderStrictConfirmBox: () => React.ReactNode = () => (
  <Frame>
    <SkeletonLines />
    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/55 p-4">
      <div className="w-full max-w-[235px] rounded-xl bg-white p-4 shadow-2xl ring-1 ring-slate-200">
        <div className="mb-2 flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-bold text-rose-600">
            !
          </span>
          <span className="text-xs font-bold text-slate-900">本当に削除しますか？</span>
        </div>
        <p className="mb-3.5 text-[10px] leading-relaxed text-slate-500">
          この操作は取り消せません。関連データも完全に失われます。
        </p>
        <div className="flex justify-end gap-2">
          <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-700">
            キャンセル
          </span>
          <span className="rounded-md bg-rose-600 px-2.5 py-1 text-[10px] font-semibold text-white">
            削除する
          </span>
        </div>
      </div>
    </div>
  </Frame>
);

const renderAnchoredCard: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full flex-col items-center justify-start pt-5">
      <div className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-semibold text-slate-800 shadow-sm">
        設定を開く
      </div>
      <div className="relative mt-2 w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
        <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-slate-200 bg-white" />
        <div className="mb-2 text-[10px] font-bold text-slate-800">表示オプション</div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] text-slate-600">外部共有</span>
          <div className="flex h-4 w-7 items-center justify-end rounded-full bg-indigo-600 p-0.5">
            <span className="h-3 w-3 rounded-full bg-white" />
          </div>
        </div>
        <div className="mb-2.5 flex items-center gap-1.5">
          <div className="h-6 flex-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[9px] text-slate-500">
            example.com/share
          </div>
          <span className="rounded-md bg-slate-900 px-2 py-1 text-[9px] font-medium text-white">
            コピー
          </span>
        </div>
      </div>
    </div>
  </Frame>
);

const renderSelectionBar: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full items-center justify-center bg-white px-6">
      <div className="relative space-y-2.5 text-[11px] leading-relaxed text-slate-600">
        <div className="absolute -top-10 left-10 flex items-center gap-1 rounded-lg bg-slate-900 px-1.5 py-1 text-white shadow-xl">
          <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-bold">B</span>
          <span className="rounded px-1.5 py-0.5 text-[10px] italic">I</span>
          <span className="rounded px-1.5 py-0.5 text-[10px] underline">U</span>
          <span className="mx-0.5 h-3.5 w-px bg-slate-700" />
          <span className="rounded px-1.5 py-0.5 text-[9px]">リンク</span>
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900" />
        </div>
        <p>
          文章の一部を{' '}
          <span className="rounded bg-indigo-100 px-0.5 font-medium text-indigo-900">
            このようにドラッグ選択
          </span>{' '}
          すると、視線のすぐ近くに操作帯が出ます。
        </p>
        <div className="h-2 w-4/5 rounded-full bg-slate-200" />
        <div className="h-2 w-3/5 rounded-full bg-slate-100" />
      </div>
    </div>
  </Frame>
);

const renderDualTriggerButton: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full flex-col items-center justify-center">
      <div className="relative flex flex-col items-end">
        <div className="inline-flex overflow-hidden rounded-lg shadow-md">
          <span className="flex items-center bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
            公開する
          </span>
          <span className="flex w-8 items-center justify-center border-l border-indigo-400/70 bg-indigo-700 text-[10px] text-white">
            ▾
          </span>
        </div>
        <div className="mt-1.5 w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
          <div className="rounded-md bg-slate-100 px-2.5 py-1.5 text-[10px] font-medium text-slate-800">
            下書きとして保存
          </div>
          <div className="rounded-md px-2.5 py-1.5 text-[10px] text-slate-600">
            日時を指定して予約
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const renderCenteredOverlayBox: () => React.ReactNode = () => (
  <Frame>
    <SkeletonLines />
    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/45 p-4">
      <div className="w-full max-w-[260px] rounded-xl bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 px-3.5 py-2.5">
          <span className="text-[11px] font-bold text-slate-900">メンバーを招待</span>
          <span className="text-xs font-bold text-slate-400">×</span>
        </div>
        <div className="space-y-2 p-3.5">
          <div className="h-2 w-20 rounded-full bg-slate-300" />
          <div className="h-7 rounded-md border border-slate-200 bg-slate-50" />
          <div className="flex items-center gap-2">
            <div className="h-6 flex-1 rounded-md border border-slate-200 bg-slate-50" />
            <div className="h-6 w-16 rounded-md bg-slate-100" />
          </div>
        </div>
        <div className="flex justify-end gap-1.5 border-t border-slate-100 px-3.5 py-2">
          <span className="rounded-md border border-slate-200 px-2.5 py-1 text-[9px] font-medium text-slate-600">
            キャンセル
          </span>
          <span className="rounded-md bg-indigo-600 px-2.5 py-1 text-[9px] font-semibold text-white">
            送信
          </span>
        </div>
      </div>
    </div>
  </Frame>
);

const renderSidePanel: () => React.ReactNode = () => (
  <Frame>
    <SkeletonLines />
    <div className="absolute inset-0 bg-slate-900/35" />
    <div className="absolute inset-y-0 right-0 flex w-44 flex-col border-l border-slate-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2.5">
        <span className="text-[11px] font-bold text-slate-900">詳細情報</span>
        <span className="text-xs font-bold text-slate-400">×</span>
      </div>
      <div className="flex-1 space-y-2.5 p-3">
        <div className="h-2 w-14 rounded-full bg-slate-300" />
        <div className="h-6 rounded-md border border-slate-200 bg-slate-50" />
        <div className="h-2 w-20 rounded-full bg-slate-300" />
        <div className="h-12 rounded-md border border-slate-200 bg-slate-50" />
      </div>
      <div className="flex justify-end gap-1.5 border-t border-slate-100 px-3 py-2">
        <span className="rounded-md bg-slate-900 px-2.5 py-1 text-[9px] font-medium text-white">
          保存
        </span>
      </div>
    </div>
  </Frame>
);

const renderQuickLauncher: () => React.ReactNode = () => (
  <Frame dark>
    <SkeletonLines dark />
    <div className="absolute inset-0 flex items-start justify-center bg-slate-950/65 pt-5 px-4">
      <div className="w-full max-w-[260px] overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-slate-800 px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full border-2 border-slate-500" />
          <span className="text-[10px] text-slate-300">操作や移動先を入力…</span>
          <span className="ml-auto rounded border border-slate-700 bg-slate-800 px-1 py-0.5 text-[8px] font-semibold text-slate-400">
            ⌘K
          </span>
        </div>
        <div className="p-1.5 space-y-0.5">
          <div className="flex items-center justify-between rounded-md bg-indigo-600/25 px-2.5 py-1.5 text-[10px] text-indigo-200">
            <span>新しいファイルを作成</span>
            <span className="rounded bg-slate-800 px-1 text-[8px] text-slate-300">⌘N</span>
          </div>
          <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-[10px] text-slate-300">
            <span>テーマを切り替え</span>
            <span className="rounded bg-slate-800 px-1 text-[8px] text-slate-400">⌘T</span>
          </div>
          <div className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-[10px] text-slate-400">
            <span>設定画面を開く</span>
            <span className="rounded bg-slate-800 px-1 text-[8px] text-slate-500">⌘,</span>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const renderPointerMenu: () => React.ReactNode = () => (
  <Frame>
    <div className="relative h-full p-4">
      <div className="h-20 w-28 rounded-lg border-2 border-dashed border-indigo-400 bg-indigo-50/80 p-2">
        <div className="h-2 w-12 rounded-full bg-indigo-300" />
        <div className="mt-1.5 h-2 w-16 rounded-full bg-indigo-200" />
      </div>
      <div className="absolute left-20 top-14 flex items-start">
        <div className="mr-1 -mt-2 h-0 w-0 border-b-[8px] border-r-[6px] border-t-[0px] border-b-transparent border-r-slate-900 border-t-transparent rotate-[-20deg]" />
        <div className="w-36 overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-2xl">
          <div className="flex justify-between rounded px-2 py-1 text-[10px] text-slate-700 hover:bg-slate-100">
            <span>コピー</span>
            <span className="text-[9px] text-slate-400">⌘C</span>
          </div>
          <div className="flex justify-between rounded bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-900">
            <span>複製</span>
            <span className="text-[9px] text-slate-400">⌘D</span>
          </div>
          <div className="my-1 h-px bg-slate-100" />
          <div className="flex justify-between rounded px-2 py-1 text-[10px] text-rose-600">
            <span>削除</span>
            <span className="text-[9px] text-rose-300">⌫</span>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const renderVerticalListPanel: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full flex-col items-start justify-start p-5 pl-14">
      <div className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-800 shadow-sm">
        <span>並び替え</span>
        <span className="text-[9px] text-slate-500">▾</span>
      </div>
      <div className="mt-1.5 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
        <div className="flex items-center justify-between rounded-md bg-indigo-50 px-2.5 py-1.5 text-[10px] font-semibold text-indigo-700">
          <span>更新が新しい順</span>
          <span>✓</span>
        </div>
        <div className="rounded-md px-2.5 py-1.5 text-[10px] text-slate-700">
          作成日順
        </div>
        <div className="rounded-md px-2.5 py-1.5 text-[10px] text-slate-700">
          名前順（昇順）
        </div>
        <div className="rounded-md px-2.5 py-1.5 text-[10px] text-slate-700">
          サイズ順
        </div>
      </div>
    </div>
  </Frame>
);

const renderSingleTriggerActionButton: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg ring-2 ring-indigo-300 ring-offset-2">
          <span>書き出し</span>
          <span className="text-[10px] text-slate-300">▾</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          <span>全体が1つのクリック領域</span>
        </div>
      </div>
    </div>
  </Frame>
);

const renderSideNestedList: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full items-center justify-center px-3">
      <div className="relative flex items-start">
        <div className="w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
          <div className="rounded px-2 py-1.5 text-[10px] text-slate-600">編集</div>
          <div className="flex items-center justify-between rounded bg-indigo-50 px-2 py-1.5 text-[10px] font-semibold text-indigo-700">
            <span>形式変換</span>
            <span className="text-xs leading-none">›</span>
          </div>
          <div className="rounded px-2 py-1.5 text-[10px] text-slate-600">共有</div>
        </div>
        <div className="ml-1 mt-7 w-28 rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
          <div className="rounded px-2 py-1.5 text-[10px] text-slate-700">PDF</div>
          <div className="rounded bg-slate-100 px-2 py-1.5 text-[10px] font-medium text-slate-900">
            CSV
          </div>
          <div className="rounded px-2 py-1.5 text-[10px] text-slate-700">JSON</div>
        </div>
      </div>
    </div>
  </Frame>
);

const renderInPlaceSwapList: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full items-center justify-center gap-3 px-4">
      <div className="w-28 rounded-lg border border-dashed border-slate-300 bg-white/60 p-1 opacity-55">
        <div className="flex justify-between rounded px-2 py-1 text-[9px] text-slate-600">
          <span>一般</span>
          <span>›</span>
        </div>
        <div className="flex justify-between rounded bg-slate-200/70 px-2 py-1 text-[9px] font-medium text-slate-800">
          <span>通知</span>
          <span>›</span>
        </div>
        <div className="flex justify-between rounded px-2 py-1 text-[9px] text-slate-600">
          <span>表示</span>
          <span>›</span>
        </div>
      </div>
      <span className="text-xs font-bold text-indigo-500">⇄</span>
      <div className="w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-xl">
        <div className="mb-1 flex items-center gap-1 border-b border-slate-100 px-2 py-1 text-[9px] font-semibold text-indigo-600">
          <span>‹</span>
          <span>通知</span>
        </div>
        <div className="rounded px-2 py-1 text-[9px] text-slate-700">メール</div>
        <div className="rounded px-2 py-1 text-[9px] text-slate-700">プッシュ</div>
        <div className="rounded px-2 py-1 text-[9px] text-slate-700">ダイジェスト</div>
      </div>
    </div>
  </Frame>
);

const renderHorizontalDotsTrigger: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full items-center justify-center px-5">
      <div className="w-full max-w-[250px] rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-slate-200" />
            <div className="h-2.5 w-20 rounded-full bg-slate-300" />
          </div>
          <div className="flex h-7 w-7 items-center justify-center gap-1 rounded-full bg-indigo-50 ring-2 ring-indigo-300">
            <span className="h-1 w-1 rounded-full bg-slate-800" />
            <span className="h-1 w-1 rounded-full bg-slate-800" />
            <span className="h-1 w-1 rounded-full bg-slate-800" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-slate-100" />
          <div className="h-2 w-3/4 rounded-full bg-slate-100" />
        </div>
      </div>
    </div>
  </Frame>
);

const renderVerticalDotsTrigger: () => React.ReactNode = () => (
  <Frame>
    <div className="flex h-full flex-col justify-center gap-2 px-5">
      {[false, true, false].map((active, idx) => (
        <div
          key={idx}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm"
        >
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-slate-200" />
            <span className={`h-2 rounded-full bg-slate-300 ${idx === 1 ? 'w-28' : 'w-20'}`} />
          </div>
          <div
            className={`flex h-7 w-6 flex-col items-center justify-center gap-1 rounded-md ${
              active ? 'bg-indigo-50 ring-2 ring-indigo-300' : ''
            }`}
          >
            <span className="h-1 w-1 rounded-full bg-slate-800" />
            <span className="h-1 w-1 rounded-full bg-slate-800" />
            <span className="h-1 w-1 rounded-full bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

const renderMultiSelectStrip: () => React.ReactNode = () => (
  <Frame>
    <div className="space-y-1.5 p-3.5">
      {[true, true, false, true].map((checked, idx) => (
        <div
          key={idx}
          className={`flex items-center gap-2.5 rounded-md border px-2.5 py-1.5 ${
            checked
              ? 'border-indigo-200 bg-indigo-50/70'
              : 'border-slate-200 bg-white'
          }`}
        >
          <span
            className={`flex h-3.5 w-3.5 items-center justify-center rounded text-[9px] font-bold ${
              checked
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-300 bg-white'
            }`}
          >
            {checked ? '✓' : ''}
          </span>
          <span className="h-2 w-24 rounded-full bg-slate-300" />
          <span className="ml-auto h-2 w-10 rounded-full bg-slate-200" />
        </div>
      ))}
    </div>
    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-slate-900 px-3 py-2 text-[10px] text-white shadow-2xl">
      <div className="flex items-center gap-2">
        <span className="rounded bg-indigo-500 px-1.5 py-0.5 text-[9px] font-bold">3</span>
        <span className="font-medium">件選択中</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="rounded bg-slate-700 px-2 py-0.5 text-[9px]">移動</span>
        <span className="rounded bg-rose-600 px-2 py-0.5 text-[9px] font-semibold">削除</span>
      </div>
    </div>
  </Frame>
);

const renderFloatingCapsuleTools: () => React.ReactNode = () => (
  <Frame>
    <div className="relative h-full w-full bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:14px_14px]">
      <div className="absolute left-8 top-6 h-14 w-24 rounded-lg border-2 border-indigo-400 bg-indigo-100/80" />
      <div className="absolute right-10 top-10 h-14 w-14 rounded-full border-2 border-amber-400 bg-amber-100/80" />
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-xl">
        <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-600 text-[10px] font-bold text-white">
          ↖
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-xl text-[11px] text-slate-600">
          □
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-xl text-[11px] text-slate-600">
          ○
        </span>
        <span className="flex h-7 w-7 items-center justify-center rounded-xl text-[10px] font-semibold text-slate-600">
          T
        </span>
        <span className="mx-0.5 h-4 w-px bg-slate-200" />
        <span className="px-1.5 text-[9px] font-medium text-slate-500">100%</span>
      </div>
    </div>
  </Frame>
);

const renderCornerPrimaryCircle: () => React.ReactNode = () => (
  <Frame>
    <SkeletonLines />
    <div className="px-4 space-y-2">
      <div className="h-8 rounded-lg border border-slate-200 bg-white" />
      <div className="h-8 rounded-lg border border-slate-200 bg-white" />
    </div>
    <button
      type="button"
      aria-label="追加"
      className="absolute bottom-3.5 right-3.5 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-2xl font-light leading-none text-white shadow-xl ring-4 ring-indigo-200/70"
    >
      +
    </button>
  </Frame>
);

const renderCornerSupportWidget: () => React.ReactNode = () => (
  <Frame>
    <SkeletonLines />
    <div className="absolute bottom-14 right-3.5 w-44 rounded-xl border border-slate-200 bg-white p-2.5 shadow-xl">
      <div className="mb-1.5 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-[9px] font-bold text-slate-700">サポート</span>
      </div>
      <div className="rounded-lg bg-slate-100 px-2 py-1 text-[9px] text-slate-600">
        何かお困りですか？
      </div>
    </div>
    <div className="absolute bottom-3 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 shadow-lg">
      <div className="relative h-4 w-5 rounded-md bg-white">
        <span className="absolute -bottom-1 left-1 h-2 w-2 rotate-45 bg-white" />
        <div className="flex h-full items-center justify-center gap-0.5">
          <span className="h-1 w-1 rounded-full bg-emerald-600" />
          <span className="h-1 w-1 rounded-full bg-emerald-600" />
          <span className="h-1 w-1 rounded-full bg-emerald-600" />
        </div>
      </div>
      <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[8px] font-bold text-white ring-2 ring-white">
        1
      </span>
    </div>
  </Frame>
);

export const OVERLAY_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-bottom-sheet': renderLowerPanel,
  'n-lightbox': renderDimmedMediaView,
  'n-alert-dialog': renderStrictConfirmBox,
  'n-popover': renderAnchoredCard,
  'n-bubble-menu': renderSelectionBar,
  'n-split-button': renderDualTriggerButton,
  'n-modal-dialog': renderCenteredOverlayBox,
  'n-drawer': renderSidePanel,
  'n-command-palette': renderQuickLauncher,
  'n-context-menu': renderPointerMenu,
  'n-dropdown-menu': renderVerticalListPanel,
  'n-menu-button': renderSingleTriggerActionButton,
  'n-submenu': renderSideNestedList,
  'n-drill-down-menu': renderInPlaceSwapList,
  'n-meatball-menu': renderHorizontalDotsTrigger,
  'n-kebab-menu': renderVerticalDotsTrigger,
  'n-bulk-action-bar': renderMultiSelectStrip,
  'n-floating-toolbar': renderFloatingCapsuleTools,
  'n-fab': renderCornerPrimaryCircle,
  'n-chat-launcher': renderCornerSupportWidget,
};
