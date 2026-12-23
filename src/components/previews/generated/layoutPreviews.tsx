import type React from 'react';

const Frame: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`w-full max-w-sm rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs ${className}`}
  >
    {children}
  </div>
);

const LayoutPreview01 = () => (
  <Frame className="p-3 bg-slate-50">
    <div className="grid grid-cols-4 grid-rows-3 gap-2 h-44">
      <div className="col-span-2 row-span-2 rounded-lg bg-indigo-500 p-2.5 flex flex-col justify-between">
        <div className="h-2.5 w-16 rounded-full bg-indigo-200/80" />
        <div className="space-y-1.5">
          <div className="h-3 w-3/4 rounded bg-white/90" />
          <div className="h-2 w-1/2 rounded bg-indigo-100/70" />
        </div>
      </div>
      <div className="col-span-2 row-span-1 rounded-lg bg-white border border-slate-200 p-2 flex items-center gap-2">
        <div className="h-6 w-6 rounded-md bg-amber-400/90 shrink-0" />
        <div className="space-y-1 flex-1">
          <div className="h-2 w-3/4 rounded bg-slate-300" />
          <div className="h-1.5 w-1/2 rounded bg-slate-200" />
        </div>
      </div>
      <div className="col-span-1 row-span-2 rounded-lg bg-emerald-50 border border-emerald-200 p-2 flex flex-col justify-end gap-1.5">
        <div className="h-10 rounded bg-emerald-300/70" />
        <div className="h-2 w-4/5 rounded bg-emerald-400/80" />
      </div>
      <div className="col-span-1 row-span-1 rounded-lg bg-slate-900 p-2 flex flex-col justify-center gap-1">
        <div className="h-3 w-3/4 rounded bg-white/90" />
        <div className="h-1.5 w-1/2 rounded bg-slate-400" />
      </div>
      <div className="col-span-2 row-span-1 rounded-lg bg-white border border-slate-200 p-2 flex items-center justify-between">
        <div className="space-y-1 w-2/3">
          <div className="h-2 w-full rounded bg-slate-300" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
        <div className="h-7 w-7 rounded-full bg-indigo-100 shrink-0" />
      </div>
      <div className="col-span-1 row-span-1 rounded-lg bg-rose-100 border border-rose-200 p-2 flex items-center justify-center">
        <div className="h-5 w-5 rounded bg-rose-400/80" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview02 = () => (
  <Frame className="p-3 bg-slate-50">
    <div className="grid grid-cols-3 gap-2 h-44 items-start overflow-hidden">
      <div className="flex flex-col gap-2">
        <div className="h-20 rounded-lg bg-sky-200/80 border border-sky-300/60" />
        <div className="h-12 rounded-lg bg-white border border-slate-200 p-1.5 space-y-1">
          <div className="h-2 w-3/4 rounded bg-slate-300" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
        </div>
        <div className="h-12 rounded-lg bg-indigo-100" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="h-11 rounded-lg bg-white border border-slate-200 p-1.5 space-y-1">
          <div className="h-2 w-2/3 rounded bg-slate-300" />
          <div className="h-1.5 w-1/2 rounded bg-slate-200" />
        </div>
        <div className="h-24 rounded-lg bg-emerald-200/80 border border-emerald-300/60" />
        <div className="h-10 rounded-lg bg-amber-100" />
      </div>
      <div className="flex flex-col gap-2">
        <div className="h-16 rounded-lg bg-violet-200/80 border border-violet-300/60" />
        <div className="h-14 rounded-lg bg-white border border-slate-200 p-1.5 space-y-1">
          <div className="h-2 w-4/5 rounded bg-slate-300" />
          <div className="h-1.5 w-2/3 rounded bg-slate-200" />
        </div>
        <div className="h-16 rounded-lg bg-rose-200/70" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview03 = () => (
  <Frame className="flex flex-col h-48">
    <div className="h-8 bg-slate-900 px-3 flex items-center justify-between shrink-0">
      <div className="h-2.5 w-12 rounded bg-white/85" />
      <div className="flex gap-1.5">
        <div className="h-2 w-6 rounded bg-slate-500" />
        <div className="h-2 w-6 rounded bg-slate-500" />
      </div>
    </div>
    <div className="flex flex-1 min-h-0">
      <div className="w-16 bg-slate-100 border-r border-slate-200 p-2 space-y-1.5 shrink-0">
        <div className="h-2 w-full rounded bg-indigo-400" />
        <div className="h-2 w-4/5 rounded bg-slate-300" />
        <div className="h-2 w-full rounded bg-slate-300" />
        <div className="h-2 w-3/4 rounded bg-slate-300" />
      </div>
      <div className="flex-1 bg-white p-2.5 space-y-2">
        <div className="h-3 w-2/3 rounded bg-slate-800" />
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-5/6 rounded bg-slate-200" />
        <div className="h-10 rounded-md bg-slate-100 border border-slate-200" />
        <div className="h-2 w-4/5 rounded bg-slate-200" />
      </div>
      <div className="w-14 bg-amber-50/70 border-l border-slate-200 p-2 space-y-1.5 shrink-0">
        <div className="h-2 w-3/4 rounded bg-amber-300" />
        <div className="h-10 rounded bg-white border border-amber-200" />
        <div className="h-2 w-full rounded bg-slate-200" />
      </div>
    </div>
    <div className="h-7 bg-slate-800 px-3 flex items-center justify-center shrink-0">
      <div className="h-2 w-24 rounded bg-slate-500" />
    </div>
  </Frame>
);

const LayoutPreview04 = () => (
  <Frame className="flex h-48">
    <div className="w-1/2 bg-gradient-to-br from-indigo-600 to-violet-700 p-4 flex flex-col justify-between">
      <div className="h-2.5 w-10 rounded-full bg-white/70" />
      <div className="space-y-2">
        <div className="h-3.5 w-4/5 rounded bg-white/95" />
        <div className="h-2 w-2/3 rounded bg-indigo-200/80" />
      </div>
      <div className="h-6 w-20 rounded-md bg-white/25 border border-white/40" />
    </div>
    <div className="w-1/2 bg-white p-4 flex flex-col justify-center gap-2.5">
      <div className="h-3 w-1/2 rounded bg-slate-800" />
      <div className="h-6 rounded border border-slate-300 bg-slate-50" />
      <div className="h-6 rounded border border-slate-300 bg-slate-50" />
      <div className="h-7 rounded-md bg-slate-900 mt-1" />
    </div>
  </Frame>
);

const LayoutPreview05 = () => (
  <Frame className="flex flex-col h-48 relative bg-slate-50">
    <div className="h-10 bg-white/95 border-b border-slate-300 shadow-sm px-3 flex items-center justify-between z-10 shrink-0">
      <div className="flex items-center gap-2">
        <div className="h-4 w-4 rounded bg-indigo-600" />
        <div className="h-2.5 w-12 rounded bg-slate-800" />
      </div>
      <div className="flex items-center gap-2">
        <div className="h-2 w-8 rounded bg-slate-300" />
        <div className="h-2 w-8 rounded bg-slate-300" />
        <div className="h-5 w-10 rounded bg-indigo-600" />
      </div>
    </div>
    <div className="flex-1 p-3 space-y-2.5 overflow-hidden relative">
      <div className="h-8 rounded-lg bg-slate-200/70 -mt-5 opacity-60" />
      <div className="space-y-1.5">
        <div className="h-2.5 w-3/4 rounded bg-slate-700" />
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-5/6 rounded bg-slate-200" />
      </div>
      <div className="h-14 rounded-lg bg-indigo-100 border border-indigo-200" />
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-2/3 rounded bg-slate-200" />
      </div>
      <div className="absolute right-1.5 top-2 bottom-2 w-1 rounded-full bg-slate-200">
        <div className="h-10 w-1 rounded-full bg-slate-400 mt-4" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview06 = () => (
  <Frame className="flex h-48">
    <div className="w-24 bg-slate-900 p-2.5 flex flex-col justify-between shrink-0">
      <div className="space-y-3">
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded bg-indigo-400" />
          <div className="h-2 w-10 rounded bg-white/85" />
        </div>
        <div className="space-y-1.5">
          <div className="h-5 rounded bg-indigo-500/30 border border-indigo-400/40 px-1.5 flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-xs bg-indigo-300" />
            <div className="h-1.5 w-8 rounded bg-white/90" />
          </div>
          <div className="h-5 px-1.5 flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-xs bg-slate-500" />
            <div className="h-1.5 w-10 rounded bg-slate-400" />
          </div>
          <div className="h-5 px-1.5 flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-xs bg-slate-500" />
            <div className="h-1.5 w-9 rounded bg-slate-400" />
          </div>
          <div className="h-5 px-1.5 flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-xs bg-slate-500" />
            <div className="h-1.5 w-7 rounded bg-slate-400" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1.5 pt-2 border-t border-slate-700">
        <div className="h-4 w-4 rounded-full bg-slate-600" />
        <div className="h-1.5 w-10 rounded bg-slate-400" />
      </div>
    </div>
    <div className="flex-1 bg-slate-50 flex flex-col">
      <div className="h-8 bg-white border-b border-slate-200 px-3 flex items-center justify-between">
        <div className="h-2.5 w-16 rounded bg-slate-700" />
        <div className="h-4 w-12 rounded bg-slate-200" />
      </div>
      <div className="p-3 space-y-2.5 flex-1">
        <div className="grid grid-cols-2 gap-2">
          <div className="h-12 rounded-lg bg-white border border-slate-200 p-2 space-y-1">
            <div className="h-1.5 w-8 rounded bg-slate-300" />
            <div className="h-3 w-12 rounded bg-slate-800" />
          </div>
          <div className="h-12 rounded-lg bg-white border border-slate-200 p-2 space-y-1">
            <div className="h-1.5 w-8 rounded bg-slate-300" />
            <div className="h-3 w-10 rounded bg-emerald-600" />
          </div>
        </div>
        <div className="h-16 rounded-lg bg-white border border-slate-200" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview07 = () => (
  <Frame className="flex h-48">
    <div className="w-2/5 border-r border-slate-200 bg-white divide-y divide-slate-100">
      <div className="p-2.5 bg-slate-50 flex items-center justify-between">
        <div className="h-2 w-10 rounded bg-slate-600" />
        <div className="h-2 w-4 rounded bg-slate-300" />
      </div>
      <div className="p-2.5 space-y-1">
        <div className="h-2 w-3/4 rounded bg-slate-400" />
        <div className="h-1.5 w-full rounded bg-slate-200" />
      </div>
      <div className="p-2.5 bg-indigo-50 border-l-2 border-indigo-500 space-y-1">
        <div className="h-2 w-4/5 rounded bg-indigo-800" />
        <div className="h-1.5 w-full rounded bg-indigo-300" />
      </div>
      <div className="p-2.5 space-y-1">
        <div className="h-2 w-2/3 rounded bg-slate-400" />
        <div className="h-1.5 w-5/6 rounded bg-slate-200" />
      </div>
      <div className="p-2.5 space-y-1">
        <div className="h-2 w-3/4 rounded bg-slate-400" />
        <div className="h-1.5 w-2/3 rounded bg-slate-200" />
      </div>
    </div>
    <div className="flex-1 bg-slate-50 p-3 flex flex-col gap-2.5">
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div className="space-y-1">
          <div className="h-3 w-24 rounded bg-slate-800" />
          <div className="h-1.5 w-16 rounded bg-slate-400" />
        </div>
        <div className="h-5 w-10 rounded bg-indigo-600" />
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-slate-300" />
        <div className="h-2 w-11/12 rounded bg-slate-300" />
        <div className="h-2 w-3/4 rounded bg-slate-300" />
      </div>
      <div className="h-14 rounded-lg bg-white border border-slate-200 p-2 space-y-1.5 mt-auto">
        <div className="h-2 w-1/3 rounded bg-slate-400" />
        <div className="h-2 w-5/6 rounded bg-slate-200" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview08 = () => (
  <Frame className="bg-slate-50 p-3 h-48 flex flex-col items-center overflow-hidden">
    <div className="w-3/5 flex flex-col gap-2.5 h-full">
      <div className="h-3.5 w-4/5 rounded bg-slate-800" />
      <div className="space-y-1">
        <div className="h-2 w-full rounded bg-slate-300" />
        <div className="h-2 w-11/12 rounded bg-slate-300" />
        <div className="h-2 w-4/5 rounded bg-slate-300" />
      </div>
      <div className="h-14 rounded-lg bg-sky-100 border border-sky-200 w-full" />
      <div className="space-y-1">
        <div className="h-2 w-full rounded bg-slate-300" />
        <div className="h-2 w-5/6 rounded bg-slate-300" />
      </div>
      <div className="h-6 rounded-md bg-indigo-600 w-full mt-auto" />
    </div>
  </Frame>
);

const LayoutPreview09 = () => (
  <Frame className="flex h-48 divide-x divide-slate-200">
    <div className="w-1/4 bg-slate-50 p-2.5 space-y-2">
      <div className="h-3 w-3/4 rounded bg-slate-700" />
      <div className="h-2 w-full rounded bg-indigo-300" />
      <div className="h-2 w-4/5 rounded bg-slate-300" />
      <div className="h-2 w-5/6 rounded bg-slate-300" />
      <div className="h-2 w-2/3 rounded bg-slate-300" />
    </div>
    <div className="flex-1 bg-white p-2.5 space-y-2">
      <div className="h-14 rounded-lg bg-slate-100 border border-slate-200 p-2 space-y-1">
        <div className="h-2 w-1/2 rounded bg-slate-400" />
        <div className="h-2 w-5/6 rounded bg-slate-200" />
      </div>
      <div className="h-14 rounded-lg bg-slate-100 border border-slate-200 p-2 space-y-1">
        <div className="h-2 w-2/3 rounded bg-slate-400" />
        <div className="h-2 w-3/4 rounded bg-slate-200" />
      </div>
      <div className="h-8 rounded-lg bg-slate-100 border border-slate-200" />
    </div>
    <div className="w-1/4 bg-slate-50 p-2.5 space-y-2">
      <div className="h-2.5 w-2/3 rounded bg-slate-600" />
      <div className="h-12 rounded-md bg-white border border-slate-200 p-1.5 space-y-1">
        <div className="h-1.5 w-full rounded bg-slate-300" />
        <div className="h-1.5 w-2/3 rounded bg-slate-200" />
      </div>
      <div className="h-12 rounded-md bg-white border border-slate-200 p-1.5 space-y-1">
        <div className="h-1.5 w-4/5 rounded bg-slate-300" />
        <div className="h-1.5 w-1/2 rounded bg-slate-200" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview10 = () => (
  <Frame className="p-3 bg-slate-50 h-48 flex items-center">
    <div className="grid grid-cols-3 gap-2 w-full">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="rounded-lg bg-white border border-slate-200 overflow-hidden flex flex-col"
        >
          <div className="h-10 bg-slate-200" />
          <div className="p-1.5 space-y-1">
            <div className="h-2 w-3/4 rounded bg-slate-700" />
            <div className="h-1.5 w-1/2 rounded bg-slate-300" />
          </div>
        </div>
      ))}
    </div>
  </Frame>
);

const LayoutPreview11 = () => (
  <Frame className="h-48 relative flex items-center justify-center bg-gradient-to-br from-slate-800 via-indigo-900 to-purple-900">
    <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-indigo-400/25 blur-xl" />
    <div className="absolute -bottom-8 -left-4 h-28 w-28 rounded-full bg-pink-400/20 blur-xl" />
    <div className="absolute inset-0 bg-slate-950/35" />
    <div className="relative z-10 text-center px-6 flex flex-col items-center gap-2.5">
      <div className="h-2 w-16 rounded-full bg-indigo-300/80" />
      <div className="h-4 w-44 rounded bg-white/95" />
      <div className="h-2.5 w-36 rounded bg-slate-200/80" />
      <div className="flex gap-2 mt-1">
        <div className="h-7 w-20 rounded-md bg-white" />
        <div className="h-7 w-20 rounded-md bg-white/15 border border-white/50" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview12 = () => (
  <Frame className="flex flex-col h-48 bg-white">
    <div className="px-6 py-3 flex flex-col gap-1.5 items-center">
      <div className="h-2.5 w-32 rounded bg-slate-700" />
      <div className="h-2 w-44 rounded bg-slate-200" />
    </div>
    <div className="w-full flex-1 bg-gradient-to-r from-teal-600 to-cyan-600 px-6 flex flex-col justify-center items-center gap-2">
      <div className="h-3 w-36 rounded bg-white/95" />
      <div className="h-2 w-48 rounded bg-cyan-100/80" />
      <div className="h-5 w-16 rounded bg-white/90 mt-1" />
    </div>
    <div className="px-6 py-3 flex flex-col gap-1.5 items-center">
      <div className="h-2 w-44 rounded bg-slate-200" />
      <div className="h-2 w-36 rounded bg-slate-200" />
    </div>
  </Frame>
);

const LayoutPreview13 = () => (
  <Frame className="h-48 bg-slate-200/70 px-10 py-3 flex flex-col">
    <div className="flex-1 bg-white border-x border-dashed border-indigo-400 p-3 flex flex-col justify-between">
      <div className="space-y-1.5">
        <div className="h-3 w-1/2 rounded bg-slate-800" />
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-4/5 rounded bg-slate-200" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="h-14 rounded bg-slate-100 border border-slate-200" />
        <div className="h-14 rounded bg-slate-100 border border-slate-200" />
      </div>
      <div className="flex items-center justify-between text-[10px] text-indigo-600 font-mono">
        <span>←</span>
        <span className="h-1 flex-1 mx-2 bg-indigo-200 rounded" />
        <span>→</span>
      </div>
    </div>
  </Frame>
);

const LayoutPreview14 = () => (
  <Frame className="flex flex-col h-48 bg-slate-50">
    <div className="flex-1 p-3 space-y-2.5">
      <div className="h-3 w-1/2 rounded bg-slate-700" />
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-2/3 rounded bg-slate-200" />
      </div>
      <div className="h-8 rounded border border-dashed border-slate-300 bg-white/50" />
    </div>
    <div className="h-12 bg-slate-900 px-3 flex items-center justify-between border-t-2 border-indigo-500 shrink-0">
      <div className="space-y-1">
        <div className="h-2 w-20 rounded bg-white/80" />
        <div className="h-1.5 w-14 rounded bg-slate-400" />
      </div>
      <div className="flex gap-2">
        <div className="h-6 w-12 rounded bg-slate-700" />
        <div className="h-6 w-14 rounded bg-indigo-500" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview15 = () => (
  <Frame className="flex h-48 bg-white">
    <div className="w-[46%] bg-slate-50 p-3 space-y-2">
      <div className="h-2.5 w-16 rounded bg-slate-600" />
      <div className="h-2 w-full rounded bg-slate-200" />
      <div className="h-2 w-4/5 rounded bg-slate-200" />
      <div className="h-14 rounded bg-white border border-slate-200" />
    </div>
    <div className="w-2.5 bg-indigo-50 border-x border-indigo-300 flex flex-col items-center justify-center gap-1 shrink-0 relative">
      <div className="h-1 w-1 rounded-full bg-indigo-600" />
      <div className="h-1 w-1 rounded-full bg-indigo-600" />
      <div className="h-1 w-1 rounded-full bg-indigo-600" />
    </div>
    <div className="flex-1 bg-white p-3 space-y-2">
      <div className="h-2.5 w-20 rounded bg-slate-600" />
      <div className="h-20 rounded bg-slate-100 border border-slate-200" />
      <div className="h-2 w-3/4 rounded bg-slate-200" />
    </div>
  </Frame>
);

const LayoutPreview16 = () => (
  <Frame className="p-3 bg-slate-50 h-48 flex flex-col justify-center gap-2.5">
    {[0, 1, 2].map((idx) => (
      <div
        key={idx}
        className="flex items-start gap-2.5 bg-white p-2 rounded-lg border border-slate-200"
      >
        <div
          className={`h-10 w-10 rounded-lg shrink-0 ${
            idx === 0 ? 'bg-indigo-200' : idx === 1 ? 'bg-emerald-200' : 'bg-amber-200'
          }`}
        />
        <div className="flex-1 space-y-1.5 min-w-0">
          <div className="h-2.5 w-1/2 rounded bg-slate-700" />
          <div className="h-1.5 w-full rounded bg-slate-200" />
          <div className="h-1.5 w-4/5 rounded bg-slate-200" />
        </div>
      </div>
    ))}
  </Frame>
);

const LayoutPreview17 = () => (
  <Frame className="p-3 bg-white h-48 flex gap-3 items-center">
    <div className="w-[68%] flex flex-col gap-2.5">
      <div className="h-4 w-4/5 rounded bg-slate-900" />
      <div className="h-3 w-3/5 rounded bg-slate-900" />
      <div className="h-2 w-11/12 rounded bg-slate-200 mt-1" />
      <div className="h-2 w-2/3 rounded bg-slate-200" />
      <div className="h-6 w-20 rounded-full bg-indigo-600 mt-2" />
    </div>
    <div className="w-[32%] flex flex-col gap-2 self-stretch">
      <div className="h-24 rounded-lg bg-gradient-to-b from-amber-300 to-orange-400 mt-auto" />
      <div className="h-10 rounded-lg bg-slate-100 border border-slate-200" />
    </div>
  </Frame>
);

const LayoutPreview18 = () => (
  <Frame className="p-3.5 bg-slate-50 h-48 flex flex-col justify-between relative">
    <div className="flex items-center justify-between relative z-10">
      <div className="flex items-center gap-1.5">
        <div className="h-5 w-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
          1
        </div>
        <div className="h-3 w-12 rounded bg-slate-800" />
      </div>
      <div className="flex items-center gap-1.5">
        <div className="h-4 w-10 rounded bg-slate-300" />
        <div className="h-5 w-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
          2
        </div>
      </div>
    </div>
    <div className="absolute inset-x-10 top-6 bottom-6 pointer-events-none">
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-indigo-300" />
      <div className="absolute top-0 left-0 right-0 bottom-0 border-b-2 border-indigo-300" />
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="w-[120%] h-0.5 bg-indigo-400/70 -rotate-24" />
      </div>
    </div>
    <div className="flex items-end justify-between relative z-10">
      <div className="flex items-center gap-1.5">
        <div className="h-5 w-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
          3
        </div>
        <div className="h-12 w-24 rounded-lg bg-slate-200 border border-slate-300" />
      </div>
      <div className="flex items-center gap-1.5">
        <div className="h-7 w-16 rounded-md bg-indigo-600" />
        <div className="h-5 w-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center">
          4
        </div>
      </div>
    </div>
  </Frame>
);

const LayoutPreview19 = () => (
  <Frame className="p-3.5 bg-slate-50 h-48 flex flex-col justify-between relative">
    <div className="space-y-1.5">
      <div className="h-5 w-full rounded bg-indigo-500/20 border border-indigo-300 flex items-center px-2">
        <div className="h-2.5 w-3/4 rounded bg-indigo-700" />
      </div>
      <div className="h-2 w-11/12 rounded bg-slate-200" />
    </div>
    <div className="space-y-1.5">
      <div className="h-5 w-3/4 rounded bg-indigo-500/20 border border-indigo-300 flex items-center px-2">
        <div className="h-2.5 w-4/5 rounded bg-indigo-700" />
      </div>
      <div className="h-2 w-5/6 rounded bg-slate-200" />
    </div>
    <div className="flex items-stretch gap-2.5 flex-1 mt-2">
      <div className="w-8 rounded bg-indigo-500/20 border border-indigo-300 flex flex-col justify-around items-center py-1">
        <div className="h-2 w-2 rounded-full bg-indigo-600" />
        <div className="h-2 w-2 rounded-full bg-indigo-600" />
        <div className="h-2 w-2 rounded-full bg-indigo-600" />
      </div>
      <div className="flex-1 flex flex-col justify-around py-1">
        <div className="h-2 w-2/3 rounded bg-slate-300" />
        <div className="h-2 w-1/2 rounded bg-slate-300" />
        <div className="h-2 w-3/5 rounded bg-slate-300" />
      </div>
    </div>
  </Frame>
);

const LayoutPreview20 = () => (
  <Frame className="p-3 bg-slate-100 h-48 relative flex flex-col items-center justify-end overflow-hidden">
    <div className="w-[82%] h-24 rounded-xl bg-indigo-200 border border-indigo-300 absolute top-3 shadow-xs px-3 pt-2">
      <div className="h-2 w-12 rounded bg-indigo-500/70" />
    </div>
    <div className="w-[89%] h-24 rounded-xl bg-sky-200 border border-sky-300 absolute top-9 shadow-sm px-3 pt-2">
      <div className="h-2 w-14 rounded bg-sky-600/70" />
    </div>
    <div className="w-[96%] h-28 rounded-xl bg-white border border-slate-300 shadow-lg relative z-10 p-3 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-16 rounded bg-slate-800" />
        <div className="h-4 w-4 rounded-full bg-slate-900" />
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-slate-200" />
        <div className="h-2 w-3/4 rounded bg-slate-200" />
      </div>
      <div className="h-5 w-20 rounded bg-slate-900" />
    </div>
  </Frame>
);

export const LAYOUT_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-bento-grid': () => <LayoutPreview01 />,
  'n-masonry-grid': () => <LayoutPreview02 />,
  'n-holy-grail': () => <LayoutPreview03 />,
  'n-split-screen': () => <LayoutPreview04 />,
  'n-sticky-header': () => <LayoutPreview05 />,
  'n-sidebar-shell': () => <LayoutPreview06 />,
  'n-master-detail': () => <LayoutPreview07 />,
  'n-single-column-layout': () => <LayoutPreview08 />,
  'n-three-column-layout': () => <LayoutPreview09 />,
  'n-card-grid': () => <LayoutPreview10 />,
  'n-hero-overlay': () => <LayoutPreview11 />,
  'n-full-bleed': () => <LayoutPreview12 />,
  'n-container-layout': () => <LayoutPreview13 />,
  'n-sticky-footer': () => <LayoutPreview14 />,
  'n-window-splitter': () => <LayoutPreview15 />,
  'n-media-object': () => <LayoutPreview16 />,
  'n-asymmetric-layout': () => <LayoutPreview17 />,
  'n-z-pattern-layout': () => <LayoutPreview18 />,
  'n-f-pattern-layout': () => <LayoutPreview19 />,
  'n-stacking-cards': () => <LayoutPreview20 />,
};
