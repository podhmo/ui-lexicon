import React from 'react';

const PREVIEW_STYLE_RULES = `
  @keyframes mp-k01a { 0%, 15% { transform: translateY(-10%); } 50%, 65% { transform: translateY(-40%); } 100% { transform: translateY(-10%); } }
  @keyframes mp-k01b { 0%, 10% { transform: translateY(-20%); } 45%, 70% { transform: translateY(-70%); } 100% { transform: translateY(-20%); } }
  @keyframes mp-k02 { 0% { width: 12%; } 65%, 85% { width: 88%; } 100% { width: 12%; } }
  @keyframes mp-k03 { 0%, 20% { transform: translateY(0px); box-shadow: 0 2px 6px rgba(15,23,42,0.08); } 50%, 75% { transform: translateY(-8px); box-shadow: 0 16px 28px rgba(15,23,42,0.18); } 100% { transform: translateY(0px); box-shadow: 0 2px 6px rgba(15,23,42,0.08); } }
  @keyframes mp-k04 { 0%, 100% { transform: translate(-22px, -10px); } 50% { transform: translate(28px, 12px); } }
  @keyframes mp-k05 { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
  @keyframes mp-k06 { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
  @keyframes mp-k07 { 0%, 30% { transform: rotateX(0deg); } 55%, 75% { transform: rotateX(-55deg); } 100% { transform: rotateX(0deg); } }
  @keyframes mp-k09w { 0%, 10% { width: 0ch; } 55%, 85% { width: 14ch; } 100% { width: 0ch; } }
  @keyframes mp-k09c { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
  @keyframes mp-k10 { 0%, 24% { transform: translateY(0%); } 33%, 57% { transform: translateY(-33.333%); } 66%, 90% { transform: translateY(-66.666%); } 100% { transform: translateY(0%); } }
  @keyframes mp-k11glyph { 0%, 28% { opacity: 1; transform: translateY(0); } 42%, 82% { opacity: 0; transform: translateY(-4px); } 100% { opacity: 1; transform: translateY(0); } }
  @keyframes mp-k11final { 0%, 28% { opacity: 0; transform: translateY(4px); } 42%, 82% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(4px); } }
  @keyframes mp-k12a { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
  @keyframes mp-k12b { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-16px); } }
  @keyframes mp-k12c { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-28px); } }
  @keyframes mp-k13 { 0%, 12% { opacity: 0; transform: translateY(14px); } 32%, 82% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(14px); } }
  @keyframes mp-k15 {
    0% { transform: translateX(0px); }
    35% { transform: translateX(132px); }
    52% { transform: translateX(104px); }
    68% { transform: translateX(118px); }
    82%, 100% { transform: translateX(112px); }
  }
  @keyframes mp-k16l { 0% { left: 6%; } 80%, 100% { left: 90%; } }
  @keyframes mp-k16e { 0% { left: 6%; } 80%, 100% { left: 90%; } }
`;

const Frame: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({
  children,
  tone = 'light',
}) => (
  <div
    className={`relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border p-4 select-none ${
      tone === 'dark'
        ? 'border-slate-700/80 bg-slate-950 text-slate-100'
        : 'border-slate-200 bg-slate-50 text-slate-900'
    }`}
  >
    <style>{PREVIEW_STYLE_RULES}</style>
    {children}
  </div>
);

const MP01: React.FC = () => {
  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const cols = [
    { key: 'c0', val: '4', anim: undefined },
    { key: 'c1', val: '8', anim: undefined },
    { key: 'c2', val: '', anim: 'mp-k01a 3.2s cubic-bezier(0.22,1,0.36,1) infinite' },
    { key: 'c3', val: '', anim: 'mp-k01b 2.8s cubic-bezier(0.22,1,0.36,1) infinite' },
  ];

  return (
    <Frame tone="dark">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 shadow-inner">
          {cols.map((col) => (
            <div
              key={col.key}
              className="relative h-12 w-9 overflow-hidden rounded-md border border-slate-700/70 bg-slate-950"
            >
              {col.anim ? (
                <div
                  className="flex flex-col font-mono text-2xl font-bold text-emerald-400"
                  style={{ animation: col.anim }}
                >
                  {digits.map((d) => (
                    <span
                      key={d}
                      className="flex h-12 w-9 shrink-0 items-center justify-center"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="flex h-12 w-9 items-center justify-center font-mono text-2xl font-bold text-slate-100">
                  {col.val}
                </span>
              )}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-slate-950 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-gradient-to-t from-slate-950 to-transparent" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-wide text-slate-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>↕ vertical digit strips</span>
        </div>
      </div>
    </Frame>
  );
};

const MP02: React.FC = () => (
  <Frame tone="light">
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
        Active Total
      </div>
      <div className="mt-1 flex items-baseline gap-2 font-mono">
        <span className="text-sm text-slate-400">0</span>
        <span className="text-xs text-slate-300">→</span>
        <span className="text-sm text-slate-500">340</span>
        <span className="text-xs text-slate-300">→</span>
        <span className="text-2xl font-bold text-indigo-600">1,284</span>
      </div>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-500"
          style={{ animation: 'mp-k02 2.8s cubic-bezier(0.16,1,0.3,1) infinite' }}
        />
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-mono text-slate-400">
        <span>0%</span>
        <span>100%</span>
      </div>
    </div>
  </Frame>
);

const MP03: React.FC = () => (
  <Frame tone="light">
    <div className="flex items-end gap-5">
      <div className="flex h-24 w-28 flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="h-2.5 w-12 rounded bg-slate-200" />
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded bg-slate-100" />
          <div className="h-2 w-2/3 rounded bg-slate-100" />
        </div>
        <span className="text-[10px] font-medium text-slate-400">Default</span>
      </div>

      <div className="relative">
        <div
          className="flex h-24 w-28 flex-col justify-between rounded-xl border border-indigo-200 bg-white p-3"
          style={{ animation: 'mp-k03 2.6s ease-in-out infinite' }}
        >
          <div className="h-2.5 w-12 rounded bg-indigo-500" />
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-2/3 rounded bg-slate-200" />
          </div>
          <span className="text-[10px] font-semibold text-indigo-600">↑ -8px</span>
        </div>
        <div className="pointer-events-none absolute -bottom-1 right-2 h-3.5 w-3.5 rounded-full border-2 border-white bg-slate-800 shadow" />
      </div>
    </div>
  </Frame>
);

const MP04: React.FC = () => (
  <Frame tone="dark">
    <div className="relative h-32 w-full max-w-xs overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900 p-4">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(56,189,248,0.08) 45%, transparent 72%)',
          animation: 'mp-k04 3.4s ease-in-out infinite',
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="h-2.5 w-20 rounded bg-slate-600/80" />
        <div className="space-y-2">
          <div className="h-2 w-full rounded bg-slate-700/80" />
          <div className="h-2 w-4/5 rounded bg-slate-700/80" />
          <div className="h-2 w-3/5 rounded bg-slate-700/80" />
        </div>
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-3 w-3 rounded-full border border-white/90 bg-sky-300 shadow"
        style={{ animation: 'mp-k04 3.4s ease-in-out infinite' }}
      />
    </div>
  </Frame>
);

const MP05: React.FC = () => (
  <Frame tone="dark">
    <div className="flex flex-col items-center gap-3">
      <span
        className="bg-clip-text text-2xl font-bold tracking-tight text-transparent"
        style={{
          backgroundImage:
            'linear-gradient(110deg, #475569 32%, #f8fafc 48%, #38bdf8 52%, #475569 68%)',
          backgroundSize: '220% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'mp-k05 2.8s linear infinite',
        }}
      >
        Generating response...
      </span>
      <div className="h-1 w-40 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: 'linear-gradient(90deg, transparent, #38bdf8, transparent)',
            backgroundSize: '200% 100%',
            animation: 'mp-k05 2.8s linear infinite',
          }}
        />
      </div>
    </div>
  </Frame>
);

const MP06: React.FC = () => {
  const tags = ['ALPHA', 'BETA', 'GAMMA', 'DELTA', 'EPSILON'];
  const doubled = [...tags, ...tags];

  return (
    <Frame tone="light">
      <div className="relative w-full max-w-sm overflow-hidden rounded-lg border border-slate-200 bg-white py-3">
        <div
          className="flex w-max items-center gap-3 px-2"
          style={{ animation: 'mp-k06 9s linear infinite' }}
        >
          {doubled.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="shrink-0 rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 font-mono text-xs font-semibold tracking-wider text-slate-700"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent" />
      </div>
    </Frame>
  );
};

const MP07: React.FC = () => {
  const renderTile = (val: string, fold: boolean) => (
    <div
      className="relative h-16 w-12 rounded-lg bg-slate-800 shadow-md"
      style={{ perspective: '220px' }}
    >
      <div className="flex h-full w-full items-center justify-center font-mono text-3xl font-bold text-slate-100">
        {val}
      </div>
      {fold && (
        <div
          className="absolute inset-x-0 top-0 h-1/2 origin-bottom overflow-hidden rounded-t-lg border-b border-black/60 bg-slate-700"
          style={{ animation: 'mp-k07 2.4s ease-in-out infinite' }}
        >
          <div className="flex h-16 w-12 items-center justify-center font-mono text-3xl font-bold text-white">
            {val}
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-black/70" />
      <div className="pointer-events-none absolute left-0 top-1/2 h-2 w-1 -translate-y-1/2 rounded-r bg-slate-950" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-2 w-1 -translate-y-1/2 rounded-l bg-slate-950" />
    </div>
  );

  return (
    <Frame tone="dark">
      <div className="flex items-center gap-2">
        {renderTile('0', false)}
        {renderTile('4', false)}
        <span className="px-0.5 font-mono text-2xl font-bold text-slate-500">:</span>
        {renderTile('2', false)}
        {renderTile('9', true)}
      </div>
    </Frame>
  );
};

const MP08: React.FC = () => {
  const rows = [
    { id: 'r1', label: 'Overview', active: false },
    { id: 'r2', label: 'Analytics', active: true },
    { id: 'r3', label: 'Reports', active: false },
    { id: 'r4', label: 'Settings', active: false },
  ];

  return (
    <Frame tone="light">
      <div className="w-full max-w-[230px] overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
        {rows.map((row) => (
          <div
            key={row.id}
            className={`relative flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium ${
              row.active
                ? 'bg-sky-50 text-sky-900 ring-1 ring-inset ring-sky-200'
                : 'text-slate-600'
            }`}
          >
            <span>{row.label}</span>
            {row.active && (
              <span className="h-2.5 w-2.5 rounded-full border border-white bg-slate-800 shadow-sm" />
            )}
          </div>
        ))}
      </div>
    </Frame>
  );
};

const MP09: React.FC = () => (
  <Frame tone="dark">
    <div className="w-full max-w-xs rounded-xl border border-slate-700 bg-slate-900 p-4 font-mono">
      <div className="mb-3 flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
      </div>
      <div className="flex items-center text-sm text-emerald-400">
        <span className="mr-2 text-slate-500">&gt;</span>
        <span
          className="inline-block overflow-hidden whitespace-nowrap"
          style={{ animation: 'mp-k09w 3.8s steps(14, end) infinite' }}
        >
          Hello, world!_
        </span>
        <span
          className="ml-0.5 inline-block h-4 w-2 bg-emerald-400"
          style={{ animation: 'mp-k09c 0.9s steps(1, end) infinite' }}
        />
      </div>
    </div>
  </Frame>
);

const MP10: React.FC = () => {
  const words = ['faster', 'safer', 'simpler'];

  return (
    <Frame tone="light">
      <div className="flex items-center gap-2 text-xl font-bold text-slate-800">
        <span>Build</span>
        <div className="relative h-9 w-28 overflow-hidden rounded-lg border border-indigo-200 bg-indigo-50 px-2 text-center text-indigo-600">
          <div
            className="flex flex-col"
            style={{ animation: 'mp-k10 4.2s cubic-bezier(0.22,1,0.36,1) infinite' }}
          >
            {words.map((w) => (
              <span key={w} className="flex h-9 shrink-0 items-center justify-center">
                {w}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
};

const MP11: React.FC = () => {
  const chars = [
    { glyph: 'S', final: 'S', done: true },
    { glyph: 'Y', final: 'Y', done: true },
    { glyph: 'S', final: 'S', done: true },
    { glyph: 'T', final: 'T', done: true },
    { glyph: '#', final: 'E', done: false },
    { glyph: '9', final: 'M', done: false },
    { glyph: '?', final: '!', done: false },
    { glyph: '%', final: '!', done: false },
  ];

  return (
    <Frame tone="dark">
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2.5">
          {chars.map((item, idx) => (
            <span
              key={idx}
              className={`relative flex h-9 w-7 items-center justify-center overflow-hidden rounded font-mono text-base font-bold ${
                item.done
                  ? 'bg-slate-800 text-emerald-300'
                  : 'border border-amber-500/40 bg-amber-500/10'
              }`}
            >
              {item.done ? (
                item.final
              ) : (
                <>
                  <span
                    className="flex h-full w-full items-center justify-center text-emerald-300"
                    style={{
                      animation: 'mp-k11final 2.8s ease-in-out infinite',
                      animationDelay: `${-idx * 0.17}s`,
                    }}
                  >
                    {item.final}
                  </span>
                  <span
                    className="absolute inset-0 flex items-center justify-center text-amber-300 opacity-0"
                    style={{
                      animation: 'mp-k11glyph 2.8s ease-in-out infinite',
                      animationDelay: `${-idx * 0.17}s`,
                    }}
                  >
                    {item.glyph}
                  </span>
                </>
              )}
            </span>
          ))}
        </div>
        <div className="flex w-48 items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="text-emerald-400">resolved</span>
          <span className="text-amber-300">glyphs → text</span>
        </div>
      </div>
    </Frame>
  );
};

const MP12: React.FC = () => (
  <Frame tone="dark">
    <div className="relative flex h-32 w-full max-w-xs items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-900 p-3">
      <div
        className="absolute inset-x-4 top-6 h-16 rounded-lg border border-slate-700/60 bg-slate-800/60 px-2 py-1 text-[9px] font-mono text-slate-400"
        style={{ animation: 'mp-k12a 3.8s ease-in-out infinite' }}
      >
        0.3x far
      </div>
      <div
        className="absolute left-8 right-12 top-12 h-14 rounded-lg border border-sky-500/40 bg-sky-900/50 px-2 py-1 text-[9px] font-mono text-sky-200 shadow"
        style={{ animation: 'mp-k12b 3.8s ease-in-out infinite' }}
      >
        0.7x mid
      </div>
      <div
        className="absolute left-16 right-8 top-18 h-12 rounded-lg border border-emerald-400/60 bg-emerald-600/80 px-2 py-1 text-[10px] font-mono font-semibold text-white shadow-lg"
        style={{ animation: 'mp-k12c 3.8s ease-in-out infinite' }}
      >
        1.2x front
      </div>
      <div className="absolute inset-y-3 right-2 w-1 rounded-full bg-slate-800">
        <div className="h-8 w-full rounded-full bg-slate-400" />
      </div>
    </div>
  </Frame>
);

const MP13: React.FC = () => {
  const blocks = [
    { id: 'b1', label: '+0ms' },
    { id: 'b2', label: '+120ms' },
    { id: 'b3', label: '+240ms' },
    { id: 'b4', label: '+360ms' },
  ];

  return (
    <Frame tone="light">
      <div className="relative w-full max-w-[250px] space-y-2 rounded-xl border border-slate-200 bg-slate-100/70 p-3">
        {blocks.map((b, idx) => (
          <div
            key={b.id}
            className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 opacity-100 shadow-sm"
            style={{
              animation: 'mp-k13 3.6s cubic-bezier(0.22,1,0.36,1) infinite',
              animationDelay: `${-idx * 0.24}s`,
            }}
          >
            <div className="h-2 w-24 rounded bg-slate-300" />
            <span className="font-mono text-[10px] text-slate-500">{b.label}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
};

const MP14: React.FC = () => (
  <Frame tone="light">
    <div className="flex items-center gap-5">
      <div className="relative h-32 w-24 overflow-hidden rounded-xl border-2 border-slate-300 bg-white shadow-sm">
        <div className="absolute inset-x-0 -top-5 h-6 bg-slate-900" />
        <div className="flex h-full flex-col justify-between p-2.5 pt-3">
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-4/5 rounded bg-slate-200" />
            <div className="h-2 w-full rounded bg-slate-200" />
          </div>
          <div className="flex items-center justify-center rounded bg-rose-50 py-1 font-mono text-[10px] font-bold text-rose-600">
            ↓ hidden
          </div>
        </div>
      </div>

      <div className="relative h-32 w-24 overflow-hidden rounded-xl border-2 border-slate-300 bg-white shadow-sm">
        <div className="flex h-6 w-full items-center justify-between bg-slate-900 px-2">
          <span className="h-1.5 w-6 rounded bg-slate-400" />
          <span className="h-1.5 w-3 rounded bg-slate-500" />
        </div>
        <div className="flex h-[calc(100%-24px)] flex-col justify-between p-2.5">
          <div className="space-y-1.5">
            <div className="h-2 w-full rounded bg-slate-200" />
            <div className="h-2 w-4/5 rounded bg-slate-200" />
          </div>
          <div className="flex items-center justify-center rounded bg-emerald-50 py-1 font-mono text-[10px] font-bold text-emerald-700">
            ↑ visible
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const MP15: React.FC = () => (
  <Frame tone="light">
    <div className="w-full max-w-xs space-y-4">
      <div className="relative flex h-12 items-center rounded-full border border-slate-200 bg-white px-4 shadow-inner">
        <div className="absolute left-3 right-3 h-0.5 bg-slate-200" />
        <div className="absolute left-[132px] top-1.5 bottom-1.5 w-0.5 border-l-2 border-dashed border-rose-400" />
        <div className="absolute left-[152px] h-2 w-2 rounded-full bg-rose-300/60" />
        <div className="absolute left-[122px] h-2 w-2 rounded-full bg-indigo-300/70" />
        <div
          className="relative z-10 h-6 w-6 rounded-full bg-indigo-600 shadow-md ring-4 ring-indigo-100"
          style={{ animation: 'mp-k15 3.2s linear infinite' }}
        />
      </div>
      <div className="flex justify-between px-2 font-mono text-[10px] text-slate-500">
        <span>start</span>
        <span className="text-rose-500">target + overshoot</span>
        <span>settle</span>
      </div>
    </div>
  </Frame>
);

const MP16: React.FC = () => {
  const linearTicks = [10, 30, 50, 70, 90];
  const curvedTicks = [10, 48, 72, 85, 90];

  return (
    <Frame tone="light">
      <div className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-slate-400">
            <span>constant</span>
            <span>equal steps</span>
          </div>
          <div className="relative h-5 rounded-full bg-slate-100">
            {linearTicks.map((pct) => (
              <span
                key={`l-${pct}`}
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-300"
                style={{ left: `${pct}%` }}
              />
            ))}
            <span
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-600 shadow"
              style={{ animation: 'mp-k16l 2.4s linear infinite' }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px] text-indigo-600">
            <span>cubic-bezier</span>
            <span>fast → slow</span>
          </div>
          <div className="relative h-5 rounded-full bg-indigo-50">
            {curvedTicks.map((pct, i) => (
              <span
                key={`c-${i}`}
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-300"
                style={{ left: `${pct}%` }}
              />
            ))}
            <span
              className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600 shadow"
              style={{ animation: 'mp-k16e 2.4s cubic-bezier(0.22,1,0.36,1) infinite' }}
            />
          </div>
        </div>
      </div>
    </Frame>
  );
};

const MotionPreviewShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [paused, setPaused] = React.useState(false);
  return (
    <div className="relative w-full">
      <div className={`generated200-motion-stage ${paused ? 'generated200-motion-paused' : ''}`}>
        {children}
      </div>
      <button
        type="button"
        onClick={() => setPaused((current) => !current)}
        className="absolute right-2 top-2 z-20 rounded-md border border-slate-300 bg-white/95 px-2 py-1 text-[10px] font-semibold text-slate-700 shadow-sm"
      >
        {paused ? '再生' : '停止'}
      </button>
    </div>
  );
};

const withMotionControls = (render: () => React.ReactNode) => () => (
  <MotionPreviewShell>{render()}</MotionPreviewShell>
);

const RAW_MOTION_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-odometer': () => <MP01 />,
  'n-count-up': () => <MP02 />,
  'n-hover-lift': () => <MP03 />,
  'n-cursor-spotlight': () => <MP04 />,
  'n-text-shimmer': () => <MP05 />,
  'n-marquee': () => <MP06 />,
  'n-flip-clock': () => <MP07 />,
  'n-hover-highlight': () => <MP08 />,
  'n-typewriter': () => <MP09 />,
  'n-rotating-words': () => <MP10 />,
  'n-text-scramble': () => <MP11 />,
  'n-parallax-scrolling': () => <MP12 />,
  'n-scroll-reveal': () => <MP13 />,
  'n-hide-on-scroll-header': () => <MP14 />,
  'n-spring-animation': () => <MP15 />,
  'n-easing-curve': () => <MP16 />,
};

export const MOTION_PREVIEWS: Record<string, () => React.ReactNode> = Object.fromEntries(
  Object.entries(RAW_MOTION_PREVIEWS).map(([id, render]) => [id, withMotionControls(render)]),
);
