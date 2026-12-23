import React from 'react';

export const DATA_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-comparison-slider': () => (
    <div className="relative h-44 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900 select-none">
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600">
        <div className="absolute bottom-4 left-6 h-20 w-20 rounded-full bg-white/25 blur-sm" />
        <div className="absolute top-6 right-8 h-14 w-14 rounded-2xl bg-amber-200/40 rotate-12" />
        <span className="absolute top-3 right-3 rounded bg-black/45 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white">
          AFTER
        </span>
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-500 via-slate-600 to-slate-700"
        style={{ clipPath: 'inset(0 46% 0 0)' }}
      >
        <div className="absolute bottom-4 left-6 h-20 w-20 rounded-full bg-white/10 blur-sm" />
        <div className="absolute top-6 right-8 h-14 w-14 rounded-2xl bg-white/10 rotate-12" />
        <span className="absolute top-3 left-3 rounded bg-black/45 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-white">
          BEFORE
        </span>
      </div>
      <div
        className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
        style={{ left: '54%' }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-slate-900/80 text-[10px] font-bold text-white shadow-md">
          ◀▶
        </div>
      </div>
    </div>
  ),

  'n-donut-chart': () => {
    const ringStyle: React.CSSProperties = {
      background:
        'conic-gradient(#2563eb 0% 42%, #06b6d4 42% 68%, #f59e0b 68% 86%, #cbd5e1 86% 100%)',
    };
    const rows = [
      { color: 'bg-blue-600', label: 'A', pct: '42%' },
      { color: 'bg-cyan-500', label: 'B', pct: '26%' },
      { color: 'bg-amber-500', label: 'C', pct: '18%' },
      { color: 'bg-slate-300', label: 'D', pct: '14%' },
    ];
    return (
      <div className="flex w-full items-center justify-center gap-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="relative h-32 w-32 shrink-0 rounded-full" style={ringStyle}>
          <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-white shadow-inner">
            <span className="text-[10px] font-medium text-slate-400">TOTAL</span>
            <span className="text-lg font-bold tracking-tight text-slate-800">1,280</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-xs">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-sm ${r.color}`} />
              <span className="w-4 font-medium text-slate-600">{r.label}</span>
              <span className="font-mono text-slate-800">{r.pct}</span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'n-meter': () => {
    const items = [
      { label: 'Storage', val: '82 / 100 GB', pct: '82%', tone: 'bg-amber-500', text: 'text-amber-700' },
      { label: 'Memory', val: '3.4 / 8 GB', pct: '42%', tone: 'bg-emerald-500', text: 'text-emerald-700' },
    ];
    return (
      <div className="flex w-full flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5">
        {items.map((it) => (
          <div key={it.label} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-semibold text-slate-700">{it.label}</span>
              <span className={`font-mono font-semibold ${it.text}`}>{it.val}</span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200">
              <div className={`h-full rounded-full ${it.tone}`} style={{ width: it.pct }} />
              <div className="absolute inset-y-0 left-[80%] w-px bg-slate-400/70" />
            </div>
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0</span>
              <span>80% limit</span>
              <span>100</span>
            </div>
          </div>
        ))}
      </div>
    );
  },

  'n-pie-chart': () => {
    const discStyle: React.CSSProperties = {
      background:
        'conic-gradient(#4f46e5 0% 45%, #38bdf8 45% 75%, #fb7185 75% 90%, #e2e8f0 90% 100%)',
    };
    const rows = [
      { color: 'bg-indigo-600', label: 'Alpha', pct: '45%' },
      { color: 'bg-sky-400', label: 'Beta', pct: '30%' },
      { color: 'bg-rose-400', label: 'Gamma', pct: '15%' },
      { color: 'bg-slate-200', label: 'Other', pct: '10%' },
    ];
    return (
      <div className="flex w-full items-center justify-center gap-6 rounded-xl border border-slate-200 bg-white p-5">
        <div
          className="h-32 w-32 shrink-0 rounded-full border border-white shadow-sm"
          style={discStyle}
        />
        <div className="flex flex-col gap-2 text-xs">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${r.color}`} />
              <span className="w-12 text-slate-600">{r.label}</span>
              <span className="font-mono font-semibold text-slate-800">{r.pct}</span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'n-data-table': () => {
    const rows = [
      { name: 'Plan A', users: '1,240', rev: '¥496,000' },
      { name: 'Plan B', users: '860', rev: '¥688,000' },
      { name: 'Plan C', users: '312', rev: '¥936,000' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-xs">
        <table className="w-full border-collapse">
          <thead className="bg-slate-50 text-slate-600">
            <tr className="border-b border-slate-200">
              <th className="px-3 py-2 text-left font-semibold">Name ↕</th>
              <th className="px-3 py-2 text-right font-semibold">Users ↕</th>
              <th className="px-3 py-2 text-right font-semibold text-blue-600">Amount ▼</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {rows.map((r) => (
              <tr key={r.name} className="hover:bg-slate-50">
                <td className="px-3 py-2 font-medium text-slate-800">{r.name}</td>
                <td className="px-3 py-2 text-right font-mono">{r.users}</td>
                <td className="px-3 py-2 text-right font-mono font-semibold text-slate-900">
                  {r.rev}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },

  'n-treegrid': () => (
    <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-xs">
      <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-600">
        <span className="col-span-6">Unit</span>
        <span className="col-span-3 text-right">Head</span>
        <span className="col-span-3 text-right">Budget</span>
      </div>
      <div className="divide-y divide-slate-100 text-slate-700">
        <div className="grid grid-cols-12 bg-slate-50/50 px-3 py-2 font-semibold text-slate-900">
          <span className="col-span-6">▾ Engineering</span>
          <span className="col-span-3 text-right font-mono">18</span>
          <span className="col-span-3 text-right font-mono">¥24M</span>
        </div>
        <div className="grid grid-cols-12 px-3 py-2">
          <span className="col-span-6 pl-4">▸ Frontend</span>
          <span className="col-span-3 text-right font-mono">7</span>
          <span className="col-span-3 text-right font-mono">¥9M</span>
        </div>
        <div className="grid grid-cols-12 px-3 py-2">
          <span className="col-span-6 pl-4">▾ Backend</span>
          <span className="col-span-3 text-right font-mono">11</span>
          <span className="col-span-3 text-right font-mono">¥15M</span>
        </div>
        <div className="grid grid-cols-12 px-3 py-1.5 text-slate-500">
          <span className="col-span-6 pl-8">• API Core</span>
          <span className="col-span-3 text-right font-mono">5</span>
          <span className="col-span-3 text-right font-mono">¥7M</span>
        </div>
      </div>
    </div>
  ),

  'n-tree-view': () => (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-3 font-mono text-xs text-slate-700">
      <div className="rounded px-2 py-1 font-semibold text-slate-900">▾ src</div>
      <div className="ml-3 border-l border-slate-200 pl-2">
        <div className="rounded px-2 py-1 text-slate-800">▾ components</div>
        <div className="ml-3 border-l border-slate-200 pl-2">
          <div className="rounded bg-blue-50 px-2 py-1 font-medium text-blue-700">
            ◦ Header.tsx
          </div>
          <div className="rounded px-2 py-1">◦ Footer.tsx</div>
        </div>
        <div className="rounded px-2 py-1 text-slate-600">▸ hooks</div>
        <div className="rounded px-2 py-1 text-slate-600">◦ index.ts</div>
      </div>
    </div>
  ),

  'n-accordion': () => (
    <div className="w-full divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white text-xs">
      <div>
        <div className="flex items-center justify-between bg-slate-50 px-4 py-2.5 font-semibold text-slate-900">
          <span>Section 1: Overview</span>
          <span className="text-slate-500">−</span>
        </div>
        <div className="px-4 py-3 leading-relaxed text-slate-600">
          Content inside the first expanded panel is visible while the remaining panels stay collapsed.
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-2.5 font-medium text-slate-700">
        <span>Section 2: Pricing</span>
        <span className="text-slate-400">+</span>
      </div>
      <div className="flex items-center justify-between px-4 py-2.5 font-medium text-slate-700">
        <span>Section 3: Support</span>
        <span className="text-slate-400">+</span>
      </div>
    </div>
  ),

  'n-disclosure': () => (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-4 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-slate-800">Notification Settings</span>
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">
          Standard
        </span>
      </div>
      <div className="mt-3 border-t border-slate-100 pt-3">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 font-medium text-blue-600"
        >
          <span>▾</span>
          <span>Show advanced options</span>
        </button>
        <div className="mt-2 rounded-lg bg-slate-50 p-3 text-slate-600">
          <div className="flex items-center justify-between">
            <span>Retry interval</span>
            <span className="font-mono text-slate-800">30s</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between">
            <span>Batch size</span>
            <span className="font-mono text-slate-800">100</span>
          </div>
        </div>
      </div>
    </div>
  ),

  'n-timeline': () => {
    const entries = [
      { dot: 'bg-emerald-500', time: '14:20', title: 'Delivered', desc: 'Signed at front desk' },
      { dot: 'bg-blue-500', time: '09:05', title: 'Out for delivery', desc: 'Local hub #4' },
      { dot: 'bg-slate-300', time: 'Yesterday', title: 'Dispatched', desc: 'Warehouse B' },
    ];
    return (
      <div className="w-full rounded-xl border border-slate-200 bg-white p-4 text-xs">
        <div className="relative ml-2 border-l-2 border-slate-200 pl-5">
          {entries.map((e, i) => (
            <div key={e.title} className={`relative ${i < entries.length - 1 ? 'pb-4' : ''}`}>
              <span
                className={`absolute top-1 -left-[25px] h-3 w-3 rounded-full border-2 border-white shadow-sm ${e.dot}`}
              />
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-slate-800">{e.title}</span>
                <span className="font-mono text-[10px] text-slate-400">{e.time}</span>
              </div>
              <p className="mt-0.5 text-slate-500">{e.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'n-avatar-group': () => {
    const members = [
      { init: 'AK', cls: 'bg-indigo-500 text-white' },
      { init: 'MS', cls: 'bg-emerald-500 text-white' },
      { init: 'YT', cls: 'bg-amber-500 text-white' },
      { init: 'RN', cls: 'bg-rose-500 text-white' },
    ];
    return (
      <div className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-6">
        <div className="text-xs">
          <div className="font-semibold text-slate-800">Project Members</div>
          <div className="text-slate-500">9 active editors</div>
        </div>
        <div className="flex items-center -space-x-2.5">
          {members.map((m) => (
            <span
              key={m.init}
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-xs font-bold shadow-sm ${m.cls}`}
            >
              {m.init}
            </span>
          ))}
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-semibold text-slate-700 shadow-sm">
            +5
          </span>
        </div>
      </div>
    );
  },

  'n-carousel': () => (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-4">
      <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white">
        <span className="absolute left-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/30 text-xs">
          ◀
        </span>
        <div className="text-center">
          <div className="text-[10px] tracking-widest text-white/80">SLIDE 2 / 4</div>
          <div className="mt-1 text-base font-bold">Featured Release</div>
        </div>
        <span className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/30 text-xs">
          ▶
        </span>
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-4 rounded-full bg-blue-600" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      </div>
    </div>
  ),

  'n-sparkline': () => {
    const lineClip =
      'polygon(0% 78%, 14% 62%, 28% 70%, 42% 45%, 56% 52%, 70% 28%, 85% 36%, 100% 12%, 100% 100%, 0% 100%)';
    const bars = [22, 38, 30, 55, 48, 72, 64, 88];
    return (
      <div className="flex w-full flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 text-xs">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
          <div>
            <div className="text-slate-500">Revenue Trend</div>
            <div className="text-base font-bold text-slate-900">¥2.4M</div>
          </div>
          <div className="relative h-8 w-28 overflow-hidden rounded bg-emerald-50">
            <div
              className="absolute inset-0 bg-gradient-to-t from-emerald-200 to-emerald-500"
              style={{ clipPath: lineClip }}
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-slate-500">Daily Visits</div>
            <div className="text-base font-bold text-slate-900">8,910</div>
          </div>
          <div className="flex h-8 w-28 items-end gap-1">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm bg-blue-500"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  },

  'n-heatmap': () => {
    const palette = [
      'bg-slate-100',
      'bg-emerald-100',
      'bg-emerald-300',
      'bg-emerald-500',
      'bg-emerald-700',
    ];
    const grid = [
      [0, 1, 2, 1, 0, 3, 2, 4, 3, 1],
      [1, 2, 3, 4, 2, 1, 0, 2, 4, 3],
      [0, 0, 1, 3, 4, 3, 2, 1, 2, 4],
      [2, 3, 2, 1, 2, 4, 3, 2, 1, 0],
      [1, 1, 0, 2, 3, 2, 4, 4, 3, 2],
    ];
    return (
      <div className="w-full rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-10 gap-1">
          {grid.flat().map((lvl, idx) => (
            <span key={idx} className={`aspect-square rounded-[3px] ${palette[lvl]}`} />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-end gap-1 text-[10px] text-slate-400">
          <span>Low</span>
          {palette.map((c) => (
            <span key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />
          ))}
          <span>High</span>
        </div>
      </div>
    );
  },

  'n-stacked-bar-chart': () => {
    const cols = [
      { lbl: 'Q1', a: 28, b: 22, c: 15 },
      { lbl: 'Q2', a: 34, b: 26, c: 18 },
      { lbl: 'Q3', a: 30, b: 32, c: 24 },
      { lbl: 'Q4', a: 40, b: 28, c: 26 },
    ];
    return (
      <div className="w-full rounded-xl border border-slate-200 bg-white p-4 text-xs">
        <div className="flex h-32 items-end justify-around border-b border-slate-200 px-2">
          {cols.map((col) => (
            <div key={col.lbl} className="flex w-10 flex-col-reverse overflow-hidden rounded-t-sm">
              <div className="bg-indigo-600" style={{ height: `${col.a}px` }} />
              <div className="bg-sky-400" style={{ height: `${col.b}px` }} />
              <div className="bg-amber-400" style={{ height: `${col.c}px` }} />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex justify-around text-[10px] font-medium text-slate-500">
          {cols.map((col) => (
            <span key={col.lbl} className="w-10 text-center">
              {col.lbl}
            </span>
          ))}
        </div>
        <div className="mt-2.5 flex justify-center gap-4 text-[10px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-indigo-600" /> A
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-sky-400" /> B
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-sm bg-amber-400" /> C
          </span>
        </div>
      </div>
    );
  },

  'n-treemap': () => (
    <div className="flex h-40 w-full gap-1 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 text-[10px] font-semibold text-white">
      <div className="flex w-7/12 flex-col gap-1">
        <div className="flex flex-[3] items-end rounded bg-blue-600 p-2">
          <span>Segment A · 42%</span>
        </div>
        <div className="flex flex-[2] gap-1">
          <div className="flex flex-1 items-end rounded bg-cyan-500 p-2">B · 16%</div>
          <div className="flex flex-1 items-end rounded bg-teal-500 p-2">C · 12%</div>
        </div>
      </div>
      <div className="flex w-5/12 flex-col gap-1">
        <div className="flex flex-[3] items-end rounded bg-indigo-500 p-2">D · 18%</div>
        <div className="flex flex-[2] gap-1">
          <div className="flex flex-[3] items-end rounded bg-amber-500 p-1.5">E · 8%</div>
          <div className="flex flex-[2] items-end rounded bg-rose-400 p-1">F</div>
        </div>
      </div>
    </div>
  ),

  'n-kpi-card': () => (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500">Monthly Recurring</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
          ▲ +12.4%
        </span>
      </div>
      <div className="mt-2 text-3xl font-bold tracking-tight text-slate-900">¥4,820,000</div>
      <div className="mt-1 text-xs text-slate-400">vs. ¥4,288,000 last month</div>
    </div>
  ),

  'n-list-row': () => (
    <div className="w-full divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-xs">
      {[
        { badge: 'W', cls: 'bg-blue-100 text-blue-700', title: 'Workspace Preferences', sub: 'Theme, language, timezone' },
        { badge: 'S', cls: 'bg-emerald-100 text-emerald-700', title: 'Security & Access', sub: 'Two-factor authentication on' },
      ].map((r) => (
        <div key={r.title} className="flex items-center gap-3 px-4 py-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${r.cls}`}
          >
            {r.badge}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate font-semibold text-slate-800">{r.title}</div>
            <div className="truncate text-slate-500">{r.sub}</div>
          </div>
          <span className="text-sm text-slate-300">›</span>
        </div>
      ))}
    </div>
  ),

  'n-zebra-striping': () => {
    const rows = [
      ['01', 'North', '¥120,000', 'Done'],
      ['02', 'Central', '¥84,500', 'Open'],
      ['03', 'East', '¥210,000', 'Done'],
      ['04', 'West', '¥63,200', 'Open'],
      ['05', 'South', '¥158,900', 'Done'],
    ];
    return (
      <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-xs">
        <table className="w-full border-collapse">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="px-3 py-2 text-left font-medium">#</th>
              <th className="px-3 py-2 text-left font-medium">Region</th>
              <th className="px-3 py-2 text-right font-medium">Value</th>
              <th className="px-3 py-2 text-right font-medium">State</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r[0]} className={i % 2 === 1 ? 'bg-slate-100/90' : 'bg-white'}>
                <td className="px-3 py-1.5 font-mono text-slate-500">{r[0]}</td>
                <td className="px-3 py-1.5 text-slate-800">{r[1]}</td>
                <td className="px-3 py-1.5 text-right font-mono text-slate-800">{r[2]}</td>
                <td className="px-3 py-1.5 text-right text-slate-600">{r[3]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  },

  'n-activity-stream': () => {
    const feed = [
      { init: 'K', cls: 'bg-indigo-500', actor: 'Ken', action: 'uploaded spec-v3.pdf', time: '2m ago' },
      { init: 'M', cls: 'bg-rose-500', actor: 'Mina', action: 'commented on Task #42', time: '18m ago' },
      { init: 'T', cls: 'bg-emerald-500', actor: 'Taro', action: 'changed status to Ready', time: '1h ago' },
    ];
    return (
      <div className="w-full divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-xs">
        {feed.map((f) => (
          <div key={f.time} className="flex items-start gap-3 px-4 py-3">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ${f.cls}`}
            >
              {f.init}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-slate-700">
                <span className="font-semibold text-slate-900">{f.actor}</span> {f.action}
              </p>
              <span className="text-[10px] text-slate-400">{f.time}</span>
            </div>
          </div>
        ))}
      </div>
    );
  },
};
