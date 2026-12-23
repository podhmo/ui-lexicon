import type React from "react";
import {
  LAYOUT_EXPANSION_SPECS,
  type LayoutExpansionSpec,
} from "../../data/layoutExpansionQuestions";

type Accent = {
  solid: string;
  soft: string;
  border: string;
  text: string;
  gradient: string;
};

const ACCENTS: Accent[] = [
  {
    solid: "bg-sky-500",
    soft: "bg-sky-100",
    border: "border-sky-200",
    text: "text-sky-700",
    gradient: "from-sky-500 to-indigo-500",
  },
  {
    solid: "bg-emerald-500",
    soft: "bg-emerald-100",
    border: "border-emerald-200",
    text: "text-emerald-700",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    solid: "bg-violet-500",
    soft: "bg-violet-100",
    border: "border-violet-200",
    text: "text-violet-700",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    solid: "bg-amber-500",
    soft: "bg-amber-100",
    border: "border-amber-200",
    text: "text-amber-700",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    solid: "bg-rose-500",
    soft: "bg-rose-100",
    border: "border-rose-200",
    text: "text-rose-700",
    gradient: "from-rose-500 to-pink-500",
  },
];

function has(spec: LayoutExpansionSpec, ...words: string[]) {
  return words.some((word) => spec.slug.includes(word));
}

function accent(index: number) {
  return ACCENTS[index % ACCENTS.length];
}

function Frame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-full max-w-[380px] mx-auto rounded-xl border border-slate-200 overflow-hidden shadow-xs ${className}`}
    >
      {children}
    </div>
  );
}

function Line({ className = "" }: { className?: string }) {
  return <div className={`h-1.5 rounded-full bg-slate-200 ${className}`} />;
}

function TextLine({ className = "" }: { className?: string }) {
  return <div className={`h-2 rounded-full bg-slate-300 ${className}`} />;
}

function TinyLabel({
  children,
  tone = "bg-slate-100 text-slate-600",
  className = "",
}: {
  children: React.ReactNode;
  tone?: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-semibold ${tone} ${className}`}
    >
      {children}
    </span>
  );
}

function IconTile({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${className}`}
    >
      {children ?? "◇"}
    </div>
  );
}

function AvatarDot({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-bold text-white ${className}`}
    >
      {children ?? "A"}
    </div>
  );
}

function Action({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  const customBackground = /\bbg-/.test(className);
  const customText = /\btext-/.test(className);
  const toneClass = dark
    ? `${customBackground ? "" : "bg-slate-900"} ${customText ? "" : "text-white"}`
    : `border border-slate-200 ${customBackground ? "" : "bg-white"} ${customText ? "" : "text-slate-700"}`;
  return (
    <div
      className={`rounded-md px-3 py-1.5 text-center text-[10px] font-semibold ${toneClass} ${className}`}
    >
      {children}
    </div>
  );
}

function Field({ label, wide = false }: { label: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <div className="mb-1 text-[8px] font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="h-7 rounded-md border border-slate-200 bg-white px-2 flex items-center">
        <Line className="w-2/3" />
      </div>
    </div>
  );
}

function MediaBlock({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const customBackground = /\bbg-/.test(className);
  return (
    <div
      className={`relative overflow-hidden rounded-lg ${customBackground ? "" : "bg-gradient-to-br from-slate-200 to-slate-100"} ${className}`}
    >
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_25%_20%,white,transparent_32%),radial-gradient(circle_at_78%_70%,white,transparent_28%)]" />
      {children}
    </div>
  );
}

function RowItem({
  index,
  title,
  meta,
  tone,
}: {
  index: number;
  title: string;
  meta: string;
  tone: Accent;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-100 py-2 last:border-b-0">
      <AvatarDot className={tone.solid}>{String(index + 1)}</AvatarDot>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[10px] font-semibold text-slate-800">
          {title}
        </div>
        <div className="truncate text-[8px] text-slate-500">{meta}</div>
      </div>
      <Line className="w-8" />
    </div>
  );
}

function Bars({ tone }: { tone: Accent }) {
  const heights = [34, 58, 42, 76, 52, 66, 88];
  return (
    <div className="flex h-20 items-end gap-1.5 rounded-lg border border-slate-200 bg-white p-2">
      {heights.map((height) => (
        <div
          key={height}
          className={`flex-1 rounded-t-sm ${tone.soft}`}
          style={{ height: `${height}%` }}
        >
          <div className={`h-1 rounded-t-sm ${tone.solid}`} />
        </div>
      ))}
    </div>
  );
}

function HeroPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "atomist")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-7 items-center border-b border-slate-100 px-3">
          <IconTile className={`${tone.soft} ${tone.text} h-4 w-4`} />
          <div className="ms-auto flex gap-1">
            <Line className="w-5" />
            <Line className="w-5" />
          </div>
        </div>
        <div className="space-y-2 p-3">
          <div className="text-center">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>NEW</TinyLabel>
            <TextLine className="mx-auto mt-1 w-40" />
            <div className="mt-2 flex justify-center gap-1">
              <Action dark className="px-2 py-1">
                Start
              </Action>
              <Action className="px-2 py-1">Demo</Action>
            </div>
          </div>
          <div className="flex justify-center gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-4 w-10 rounded bg-slate-100" />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div className={`col-span-2 h-8 rounded ${tone.soft}`} />
            <div className="h-8 rounded bg-slate-100" />
          </div>
          <div className="grid grid-cols-3 gap-1">
            {["Free", "Pro", "Max"].map((x, i) => (
              <div
                key={x}
                className={`rounded border p-1 text-center text-[7px] ${i === 1 ? `${tone.border} ${tone.soft}` : "border-slate-200"}`}
              >
                {x}
              </div>
            ))}
          </div>
          <div className="rounded bg-slate-50 p-1.5">
            <Line className="w-4/5" />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "social-proof-trust-bar")) {
    return (
      <Frame className="bg-white py-4">
        <div className="flex items-center justify-center gap-3 border-y border-slate-200 px-3 py-3">
          <div className="flex -space-x-1.5">
            {ACCENTS.slice(0, 4).map((a) => (
              <AvatarDot
                key={a.solid}
                className={`${a.solid} ring-2 ring-white`}
              />
            ))}
          </div>
          <div>
            <div className="text-amber-400">★★★★★</div>
            <div className="text-[8px] text-slate-500">
              4.9 from 2,400 teams
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <div className={`font-black ${tone.text}`}>99.9%</div>
            <div className="text-[7px] text-slate-400">uptime</div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "empty-state-no-results")) {
    return (
      <Frame className="bg-white p-5">
        <div className="flex h-36 flex-col items-center justify-center text-center">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${tone.soft} ${tone.text}`}
          >
            ⌕
          </div>
          <TextLine className="mt-3 w-36" />
          <div className="mt-1 text-[9px] text-slate-400">
            No results for “ometepe”
          </div>
          <div className="mt-3 flex gap-2">
            <Action dark>Clear</Action>
            <Action>Help</Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "error-page-404-masked")) {
    return (
      <Frame className="bg-slate-950 p-4">
        <div className="flex h-40 flex-col items-center justify-center">
          <div className="bg-gradient-to-r from-sky-300 via-fuchsia-300 to-amber-200 bg-clip-text text-6xl font-black tracking-tight text-transparent">
            404
          </div>
          <div className="mt-1 h-px w-40 bg-white/20" />
          <Line className="mt-3 w-32 bg-slate-600" />
          <div className="mt-3 flex gap-2">
            <Action className="border-white/30 bg-white text-slate-950">
              Home
            </Action>
            <Action className="border-white/30 bg-transparent text-white">
              Back
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "maintenance")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-8 items-center justify-between border-b border-slate-100 px-3">
          <Line className="w-14" />
          <Line className="w-16" />
        </div>
        <div className="flex h-36 flex-col items-center justify-center p-4 text-center">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${tone.soft} ${tone.text} text-xl`}
          >
            ⚙
          </div>
          <TextLine className="mt-3 w-36" />
          <Line className="mt-1 w-28" />
          <TinyLabel className="mt-3" tone={`${tone.soft} ${tone.text}`}>
            back at 18:00 JST
          </TinyLabel>
        </div>
      </Frame>
    );
  }
  if (has(spec, "promo-banner")) {
    return (
      <Frame className="bg-white">
        <div
          className={`flex h-12 items-center gap-3 px-4 text-white ${tone.solid}`}
        >
          <div className="min-w-0 flex-1">
            <div className="h-2.5 w-36 rounded bg-white" />
            <div className="mt-1 h-1.5 w-24 rounded bg-white/60" />
          </div>
          <div className="flex h-7 items-center rounded border border-white/50 bg-white/15 px-2 font-mono text-[10px] font-bold">
            SPRING24
          </div>
          <span className="text-xs">×</span>
        </div>
        <div className="p-3">
          <Line />
          <Line className="mt-2 w-2/3" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "text-banner")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-44 flex-col justify-center gap-3 p-7">
          <div className="text-3xl font-light leading-tight text-slate-800">
            Design with{" "}
            <span className={`font-semibold ${tone.text}`}>intent</span>
          </div>
          <Line className="w-40" />
          <span className={`text-[10px] font-semibold ${tone.text}`}>
            Read the story →
          </span>
        </div>
      </Frame>
    );
  }
  if (has(spec, "about-page-story")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-7 items-center border-b border-slate-100 px-3">
          <Line className="w-12" />
          <Line className="ms-auto w-12" />
        </div>
        <div className="p-4">
          <TextLine className="w-4/5" />
          <Line className="mt-2 w-2/3" />
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["2019", "2022", "2025"].map((y) => (
              <div key={y} className="rounded-lg bg-slate-50 p-2">
                <div className={`text-[9px] font-bold ${tone.text}`}>{y}</div>
                <Line className="mt-1 w-4/5" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex -space-x-1">
            {ACCENTS.slice(0, 4).map((a) => (
              <AvatarDot
                key={a.solid}
                className={`${a.solid} ring-2 ring-white`}
              />
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "hero-reviews")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-44 flex-col justify-center gap-3 p-5">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>REVIEWED</TinyLabel>
          <TextLine className="w-48" />
          <div className="flex items-center gap-1">
            <span className="text-amber-400">★★★★★</span>
            <span className="text-[9px] font-bold">4.9</span>
            <span className="text-[8px] text-slate-400">2,400 reviews</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-lg border border-slate-200 p-1.5">
                <div className="flex items-center gap-1">
                  <AvatarDot className={`h-3 w-3 ${ACCENTS[i].solid}`} />
                  <span className="text-[7px] text-amber-400">★★★★★</span>
                </div>
                <Line className="mt-1 w-full" />
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Action dark>Start</Action>
            <Action>Reviews</Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "empty-state-create")) {
    return (
      <Frame className="bg-slate-50 p-5">
        <div className="flex h-36 flex-col items-center justify-center gap-3 text-center">
          <IconTile className={`${tone.soft} ${tone.text} h-10 w-10`}>
            +
          </IconTile>
          <TextLine className="w-36" />
          <div className="flex gap-2">
            <Action dark>Create</Action>
            <Action>Import</Action>
          </div>
          <div className="grid w-full grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-200 bg-white p-2"
              >
                <Line className="w-2/3" />
                <Line className="mt-1 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "dot-matrix")) {
    return (
      <Frame className="bg-slate-950 p-4">
        <div className="rounded-lg border border-slate-700 bg-slate-900 p-3">
          <div className="grid grid-cols-12 gap-1">
            {Array.from({ length: 48 }).map((_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-full ${i % 5 === 0 || i % 7 === 0 ? tone.solid : "bg-slate-700"}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <Line className="w-24 bg-slate-600" />
          <TinyLabel tone="bg-emerald-500/20 text-emerald-300">
            ONLINE
          </TinyLabel>
        </div>
      </Frame>
    );
  }
  if (has(spec, "not-found-links")) {
    return (
      <Frame className="bg-white p-4">
        <div className={`text-center text-5xl font-black ${tone.text}`}>
          404
        </div>
        <div className="mx-auto mt-2 flex h-8 max-w-52 items-center rounded-full border border-slate-200 px-3">
          <Line className="w-2/3" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Docs", "Home", "Help"].map((x) => (
            <div
              key={x}
              className="rounded-lg border border-slate-200 p-2 text-center"
            >
              <IconTile className={`mx-auto ${tone.soft} ${tone.text}`}>
                →
              </IconTile>
              <div className="mt-1 text-[9px] font-semibold">{x}</div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "error", "not-found", "maintenance", "page-state-centered")) {
    const code = spec.slug.includes("500")
      ? "500"
      : spec.slug.includes("404") || spec.slug.includes("not-found")
        ? "404"
        : "!";
    return (
      <Frame className="bg-white">
        <div className="flex h-8 items-center justify-between border-b border-slate-100 px-3">
          <Line className="w-14" />
          <Line className="w-16" />
        </div>
        <div className="flex h-40 flex-col items-center justify-center gap-2 p-4 text-center">
          <div
            className={`bg-gradient-to-br ${tone.gradient} bg-clip-text text-6xl font-black tracking-tight text-transparent`}
          >
            {code}
          </div>
          <Line className="w-32" />
          <div className="flex gap-2">
            <Action dark>Home</Action>
            <Action>Support</Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "countdown-banner-flip")) {
    return (
      <Frame className="bg-slate-950 p-4">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <TinyLabel tone="bg-white/15 text-white">FINAL HOURS</TinyLabel>
            <div className="mt-2 h-3 w-4/5 rounded bg-white" />
          </div>
          <div className="flex gap-1">
            {["0", "8", "4", "2"].map((n) => (
              <div
                key={n}
                className="relative h-10 w-8 overflow-hidden rounded bg-slate-800 text-center text-xl font-black leading-10 text-white shadow-inner"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-slate-950" />
                {n}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </Frame>
    );
  }
  if (has(spec, "countdown-banner-promo")) {
    return (
      <Frame className={`bg-gradient-to-r ${tone.gradient}`}>
        <div className="grid h-32 grid-cols-[1fr_130px] items-center gap-3 p-4 text-white">
          <div>
            <div className="text-4xl font-black italic">40% OFF</div>
            <Line className="mt-2 w-24 bg-white/60" />
          </div>
          <div>
            <div className="mb-1 text-center text-[8px] uppercase tracking-widest">
              ends in
            </div>
            <div className="grid grid-cols-3 gap-1">
              {["12", "08", "44"].map((n) => (
                <div
                  key={n}
                  className="rounded bg-white/20 py-1 text-center text-sm font-bold"
                >
                  {n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "sale-banner")) {
    return (
      <Frame className="bg-white">
        <div
          className={`flex h-9 items-center justify-center gap-3 text-white ${tone.solid}`}
        >
          <span className="text-lg font-black">SALE</span>
          <div className="flex gap-1">
            {["02", "14", "36"].map((n) => (
              <span
                key={n}
                className="rounded bg-black/25 px-1 text-[9px] font-bold"
              >
                {n}
              </span>
            ))}
          </div>
          <span className="text-[9px] underline">terms</span>
        </div>
        <div className="p-4">
          <TextLine className="w-3/4" />
          <MediaBlock className="mt-3 h-20 bg-slate-100" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "sale-promo")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[96px_1fr] gap-3">
          <MediaBlock className={`h-28 ${tone.soft}`} />
          <div>
            <TinyLabel tone="bg-rose-100 text-rose-700">24H SALE</TinyLabel>
            <div className="mt-2 text-2xl font-black text-rose-600">¥4,980</div>
            <div className="text-[9px] text-slate-400 line-through">¥8,200</div>
            <div className="mt-2 flex gap-1">
              {["03", "21", "09"].map((n) => (
                <span
                  key={n}
                  className="rounded bg-slate-900 px-1.5 py-1 text-[9px] font-bold text-white"
                >
                  {n}
                </span>
              ))}
            </div>
            <Action dark className="mt-2">
              Buy
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "countdown", "sale", "promo")) {
    return (
      <Frame className={`bg-gradient-to-br ${tone.gradient}`}>
        <div className="flex h-44 flex-col justify-center gap-3 p-5 text-white">
          <TinyLabel tone="bg-white/20 text-white">LIMITED</TinyLabel>
          <div className="space-y-2">
            <div className="h-4 w-4/5 rounded bg-white/90" />
            <div className="h-2 w-2/3 rounded bg-white/60" />
          </div>
          <div className="flex gap-1.5">
            {["12", "08", "44", "19"].map((n) => (
              <div
                key={n}
                className="rounded-md bg-white/18 px-2 py-1 text-center text-sm font-bold"
              >
                {n}
              </div>
            ))}
          </div>
          <Action className="w-24 border-white/40 bg-white text-slate-900">
            Shop now
          </Action>
        </div>
      </Frame>
    );
  }
  if (has(spec, "announcement", "banner")) {
    return (
      <Frame className="bg-white">
        <div
          className={`flex h-9 items-center justify-between px-3 text-white ${tone.solid}`}
        >
          <TinyLabel tone="bg-white/20 text-white">NEW</TinyLabel>
          <Line className="w-32 bg-white/60" />
          <span className="text-[10px]">×</span>
        </div>
        <div className="space-y-3 p-4">
          <TextLine className="w-3/4" />
          <Line />
          <Line className="w-5/6" />
          <div className="h-16 rounded-lg bg-slate-100" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "help-center", "search")) {
    return (
      <Frame className="bg-slate-50">
        <div className="flex h-44 flex-col items-center justify-center gap-3 p-5">
          <TextLine className="w-40" />
          <div className="flex h-10 w-full items-center rounded-full border border-slate-200 bg-white px-3 shadow-xs">
            <Line className="w-2/3" />
            <div className={`ms-auto h-6 w-6 rounded-full ${tone.solid}`} />
          </div>
          <div className="flex gap-1.5">
            <TinyLabel>billing</TinyLabel>
            <TinyLabel>setup</TinyLabel>
            <TinyLabel>API</TinyLabel>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "waitlist", "hero-reviews", "social-proof")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-44 flex-col items-center justify-center gap-3 p-5 text-center">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>COMING SOON</TinyLabel>
          <div className="space-y-2">
            <TextLine className="mx-auto w-44" />
            <Line className="mx-auto w-32" />
          </div>
          <div className="flex w-full max-w-56 items-center rounded-full border border-slate-200 p-1">
            <Line className="mx-2 flex-1" />
            <div className={`h-6 w-12 rounded-full ${tone.solid}`} />
          </div>
          <div className="flex -space-x-1.5">
            {ACCENTS.slice(0, 4).map((a) => (
              <AvatarDot
                key={a.solid}
                className={`${a.solid} ring-2 ring-white`}
              />
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white">
      <div className="flex h-7 items-center justify-between border-b border-slate-100 px-3">
        <IconTile className={`${tone.soft} ${tone.text} h-4 w-4`} />
        <div className="flex gap-1">
          <Line className="w-6" />
          <Line className="w-6" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 p-5 text-center">
        <TinyLabel tone={`${tone.soft} ${tone.text}`}>NEW</TinyLabel>
        <TextLine className="w-48" />
        <Line className="w-36" />
        <div className="flex gap-2">
          <Action dark>Start</Action>
          <Action>Learn</Action>
        </div>
        <div className="w-full rounded-lg border border-slate-200 bg-slate-50 p-1.5">
          <div className="flex h-5 items-center gap-1 border-b border-slate-200 px-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="grid grid-cols-3 gap-1 p-1">
            <div className={`col-span-2 h-12 rounded ${tone.soft}`} />
            <div className="h-12 rounded bg-white" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

function GridPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "case-studies")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          {["+240%", "3.2x", "98%", "-41%"].map((n, i) => (
            <div
              key={n}
              className="rounded-lg border border-slate-200 bg-white p-3"
            >
              <TinyLabel tone={`${tone.soft} ${tone.text}`}>CASE</TinyLabel>
              <div className={`mt-2 text-xl font-black ${tone.text}`}>{n}</div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-1/2" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "themes-gallery")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-2"
            >
              <div className="mb-2 flex gap-1">
                {ACCENTS.slice(i, i + 3)
                  .concat(ACCENTS.slice(0, Math.max(0, i - 2)))
                  .slice(0, 3)
                  .map((a) => (
                    <span
                      key={a.solid}
                      className={`h-4 w-4 rounded-full ${a.solid}`}
                    />
                  ))}
              </div>
              <div
                className={`rounded-md p-2 ${i % 2 ? "bg-slate-900" : "bg-slate-100"}`}
              >
                <Line className={i % 2 ? "bg-slate-600" : "bg-slate-300"} />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "address-book")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-2">
          {["Home", "Office"].map((x, i) => (
            <div key={x} className="rounded-lg border border-slate-200 p-2">
              <div className="flex">
                <span className="text-[9px] font-bold">{x}</span>
                {i === 0 && (
                  <TinyLabel
                    className="ms-auto"
                    tone={`${tone.soft} ${tone.text}`}
                  >
                    default
                  </TinyLabel>
                )}
              </div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-2/3" />
              <div className="mt-2 flex gap-1">
                <TinyLabel>edit</TinyLabel>
                <TinyLabel>delete</TinyLabel>
              </div>
            </div>
          ))}
          <div className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-slate-300 text-lg text-slate-400">
            +
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "awards")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-2">
          {["2024", "2023", "2022", "2021"].map((y, i) => (
            <div
              key={y}
              className="rounded-lg border border-slate-200 p-2 text-center"
            >
              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full border-4 ${tone.border} ${tone.soft} text-xs font-black ${tone.text}`}
              >
                ★
              </div>
              <div className="mt-1 text-[9px] font-bold">{y}</div>
              <Line className="mx-auto mt-1 w-12" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "community")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex justify-around rounded-lg bg-slate-50 py-2">
          {["12k", "480", "98%"].map((n) => (
            <div key={n} className="text-center">
              <div className={`font-black ${tone.text}`}>{n}</div>
              <Line className="mx-auto mt-1 w-8" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["Discord", "GitHub", "X", "Forum"].map((x, i) => (
            <div key={x} className="rounded-lg border border-slate-200 p-2">
              <div className="flex items-center gap-1">
                <IconTile className={`${ACCENTS[i].soft} ${ACCENTS[i].text}`}>
                  #
                </IconTile>
                <span className="text-[9px] font-bold">{x}</span>
              </div>
              <Line className="mt-2 w-4/5" />
              <div className={`mt-2 text-[8px] font-semibold ${tone.text}`}>
                Join →
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "credentials-strip")) {
    return (
      <Frame className="bg-white py-4">
        <div className="flex divide-x divide-slate-200 border-y border-slate-200">
          {["ISO", "SOC2", "PCI", "GDPR"].map((x, i) => (
            <div
              key={x}
              className="flex flex-1 flex-col items-center px-2 py-3"
            >
              <IconTile className={`${tone.soft} ${tone.text}`}>✓</IconTile>
              <div className="mt-1 text-[9px] font-bold">{x}</div>
              <div className="text-[7px] text-slate-400">No.{1024 + i}</div>
            </div>
          ))}
        </div>
        <div className="mt-2 text-center text-[8px] text-slate-400">
          verify certifications ↗
        </div>
      </Frame>
    );
  }
  if (has(spec, "flip-cards")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="relative h-24 [perspective:300px]">
              <div
                className={`absolute inset-0 rounded-lg border border-slate-200 bg-white p-2 ${i === 1 ? "-rotate-2 opacity-40" : ""}`}
              >
                <Line className="w-2/3" />
                <Line className="mt-2 w-1/2" />
              </div>
              <div
                className={`absolute inset-0 rounded-lg p-2 text-white ${i === 1 ? tone.solid : "translate-y-1 bg-slate-200"}`}
              >
                {i === 1 && (
                  <>
                    <div className="text-[9px] font-bold">BACK</div>
                    <Line className="mt-2 w-4/5 bg-white/70" />
                    <Action className="mt-2 border-white/40 bg-white/20 px-2 py-0.5 text-white">
                      Open
                    </Action>
                  </>
                )}
              </div>
              <span className="absolute right-1 top-1 text-[9px] text-slate-400">
                ⟳
              </span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "guarantee-band", "trust-strip")) {
    return (
      <Frame className="bg-white">
        <div
          className={`grid ${has(spec, "guarantee") ? "grid-cols-4" : "grid-cols-3"} divide-x divide-white/25 ${tone.solid} py-4 text-white`}
        >
          {(has(spec, "guarantee")
            ? ["30d", "SSL", "24h", "Free"]
            : ["Shipping", "Returns", "Support"]
          ).map((x) => (
            <div key={x} className="text-center">
              <div className="mx-auto mb-1 h-5 w-5 rounded-full bg-white/20 text-center text-[10px] leading-5">
                ✓
              </div>
              <div className="text-[9px] font-bold">{x}</div>
              <div className="mx-auto mt-1 h-1 w-8 rounded bg-white/40" />
            </div>
          ))}
        </div>
        <div className="p-2 text-center text-[8px] text-slate-400">
          details ↗
        </div>
      </Frame>
    );
  }
  if (has(spec, "industries")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-2">
          {["Retail", "Health", "Finance", "Education"].map((x, i) => (
            <div key={x} className="rounded-lg border border-slate-200 p-2">
              <div className="flex items-center gap-1">
                <IconTile
                  className={`${ACCENTS[(i + index) % 5].soft} ${ACCENTS[(i + index) % 5].text}`}
                >
                  ◆
                </IconTile>
                <span className="text-[9px] font-bold">{x}</span>
              </div>
              <Line className="mt-2 w-full" />
              <div className={`mt-1 text-[8px] ${tone.text}`}>learn more →</div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "review-score-badges")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-3 gap-2">
          {["9.2", "4.8", "A+"].map((x, i) => (
            <div key={x} className="text-center">
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 ${ACCENTS[i].border} ${ACCENTS[i].soft} text-sm font-black ${ACCENTS[i].text}`}
              >
                {x}
              </div>
              <div className="mt-1 text-amber-400">★★★★★</div>
              <Line className="mx-auto mt-1 w-10" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "features-bento")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid h-44 grid-cols-3 grid-rows-3 gap-2">
          <div
            className={`col-span-2 row-span-2 rounded-xl p-3 text-white ${tone.solid}`}
          >
            <TextLine className="w-2/3 bg-white" />
            <Line className="mt-3 w-1/2 bg-white/60" />
          </div>
          <div className="rounded-xl bg-white p-2">
            <IconTile className={`${tone.soft} ${tone.text}`}>⚡</IconTile>
            <Line className="mt-3 w-3/4" />
          </div>
          <div className="rounded-xl bg-white p-2">
            <Line className="w-4/5" />
            <Line className="mt-2 w-1/2" />
          </div>
          <div className="col-span-2 rounded-xl bg-white p-2">
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className={`h-2 flex-1 rounded ${ACCENTS[i].solid}`}
                />
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-white p-2">
            <Line className="w-3/4" />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "changelog-cards")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          {["v2.4", "v2.3", "v2.2", "v2.1"].map((v, i) => (
            <div
              key={v}
              className="rounded-lg border border-slate-200 bg-white p-2"
            >
              <div className="flex">
                <TinyLabel tone={`${tone.soft} ${tone.text}`}>{v}</TinyLabel>
                <span className="ms-auto text-[7px] text-slate-400">
                  Mar {i + 3}
                </span>
              </div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-2/3" />
              <div className={`mt-2 text-[8px] ${tone.text}`}>read notes →</div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "logo-cloud-cards")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-3 gap-2">
          {["ACME", "NORD", "ATLAS", "KITE", "MONO", "ORCA"].map((x) => (
            <div
              key={x}
              className="flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white text-[9px] font-black tracking-widest text-slate-500 grayscale"
            >
              <span className="me-1 h-2 w-2 rounded-sm bg-slate-400" />
              {x}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "wishlist-grid")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              <MediaBlock
                className={`aspect-[4/3] ${ACCENTS[(i + index) % 5].soft}`}
              >
                <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white text-rose-500 shadow">
                  ♥
                </span>
              </MediaBlock>
              <div className="p-2">
                <Line className="w-3/4" />
                <div className="mt-1 flex">
                  <span className="text-[9px] font-bold">
                    ¥{2400 + i * 700}
                  </span>
                  <TinyLabel className="ms-auto">move</TinyLabel>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "product-category-editorial")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-3 text-center">
          <div
            className={`text-[7px] font-bold uppercase tracking-[0.2em] ${tone.text}`}
          >
            Shop by category
          </div>
          <TextLine className="mx-auto mt-1 w-32" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["New", "24 items"],
            ["Women", "38 items"],
            ["Men", "31 items"],
          ].map(([x, count], i) => (
            <div key={x}>
              <MediaBlock
                className={`aspect-[4/5] ${ACCENTS[(i + index) % 5].soft}`}
              />
              <div className="mt-1.5 flex items-end gap-1">
                <div>
                  <div className="text-[10px] font-bold">{x}</div>
                  <div className="text-[7px] text-slate-400">{count}</div>
                </div>
                <span className={`ms-auto text-[7px] ${tone.text}`}>
                  Shop →
                </span>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "testimonials-masonry")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <TextLine className="mx-auto mb-3 w-32" />
        <div className="columns-3 gap-2">
          {[66, 42, 78, 48, 62, 40].map((h, i) => (
            <div
              key={i}
              className="mb-2 break-inside-avoid rounded-lg border border-slate-200 bg-white p-2"
              style={{ height: h }}
            >
              <div className={`text-sm leading-none ${tone.text}`}>“</div>
              <Line className="w-4/5" />
              <Line className="mt-1 w-2/3" />
              <div className="mt-auto flex items-center pt-1">
                <AvatarDot
                  className={`h-3 w-3 ${ACCENTS[(i + index) % 5].solid}`}
                />
                <Line className="ms-1 w-6" />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "testimonials-tweets")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <TextLine className="mx-auto mb-3 w-32" />
        <div className="columns-3 gap-2">
          {[58, 72, 48, 66, 52, 62].map((h, i) => (
            <div
              key={i}
              className="mb-2 break-inside-avoid rounded-xl border border-slate-200 bg-white p-2"
              style={{ height: h }}
            >
              <div className="flex items-center">
                <AvatarDot
                  className={`h-4 w-4 ${ACCENTS[(i + index) % 5].solid}`}
                />
                <Line className="ms-1 w-8" />
                <span className={`ms-auto text-[8px] ${tone.text}`}>✓</span>
              </div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-2/3" />
              <div className="mt-1 text-[7px] text-slate-400">
                ♡ {20 + i * 7}
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "masonry", "tweets")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <TextLine className="mx-auto mb-3 w-32" />
        <div className="columns-3 gap-2">
          {[54, 34, 70, 42, 62, 38].map((h, i) => (
            <div
              key={i}
              className="mb-2 break-inside-avoid rounded-lg border border-slate-200 bg-white p-2"
              style={{ height: h }}
            >
              <Line className="mb-1 w-4/5" />
              <Line className="w-2/3" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "stats")) {
    return (
      <Frame className="bg-white p-4">
        <TextLine className="mx-auto mb-3 w-28" />
        <div className="grid grid-cols-2 gap-2">
          {["48%", "12k", "99.9", "4.8"].map((n) => (
            <div key={n} className="rounded-lg border border-slate-200 p-3">
              <div className={`text-xl font-bold ${tone.text}`}>{n}</div>
              <Line className="mt-2 w-3/4" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "stock")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-3 gap-2">
          {["AC", "NV", "TS", "MC", "SH", "LN"].map((s, i) => (
            <div
              key={s}
              className="rounded-lg border border-slate-200 p-2 text-center"
            >
              <AvatarDot className={`mx-auto ${ACCENTS[i % 5].solid}`}>
                {s[0]}
              </AvatarDot>
              <div className="mt-1 text-[9px] font-bold">{s}</div>
              <div className="text-[8px] text-slate-500">${120 + i * 8}</div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "social-feed")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center gap-2">
          <AvatarDot className={tone.solid}>S</AvatarDot>
          <TextLine className="w-24" />
          <Action className="ms-auto px-2 py-0.5">Follow</Action>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {ACCENTS.concat(ACCENTS.slice(0, 1)).map((a, i) => (
            <MediaBlock key={i} className={`aspect-square ${a.soft}`}>
              {i === 2 && (
                <div className="absolute inset-x-1 bottom-1 rounded bg-white/90 py-0.5 text-center text-[8px] font-semibold">
                  Shop
                </div>
              )}
            </MediaBlock>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "logo-cloud", "awards", "community", "credentials")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-3 gap-2">
          {["A", "B", "C", "D", "E", "F"].map((s, i) => (
            <div
              key={s}
              className="flex h-16 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white"
            >
              <IconTile
                className={`${ACCENTS[i % 5].soft} ${ACCENTS[i % 5].text}`}
              >
                {s}
              </IconTile>
              <Line className="mt-2 w-8" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-3">
      <div className="mb-3 flex justify-center gap-1">
        <TinyLabel tone={`${tone.solid} text-white`}>All</TinyLabel>
        <TinyLabel>Work</TinyLabel>
        <TinyLabel>Shop</TinyLabel>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="overflow-hidden rounded-lg border border-slate-200 bg-white"
          >
            <MediaBlock
              className={`aspect-[4/3] ${ACCENTS[(i + index) % 5].soft}`}
            />
            <div className="p-2">
              <Line className="w-3/4" />
              <Line className="mt-1 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function DashboardPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "weather-widget-metrics")) {
    return (
      <Frame className={`bg-gradient-to-br ${tone.gradient} p-4 text-white`}>
        <div className="flex items-start">
          <div>
            <div className="text-4xl font-black">24°</div>
            <Line className="mt-1 w-16 bg-white/60" />
          </div>
          <div className="ms-auto text-3xl">☀</div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {["32%", "12km", "8km/h"].map((n) => (
            <div key={n} className="rounded-lg bg-white/15 p-2 text-center">
              <div className="font-bold">{n}</div>
              <div className="mx-auto mt-1 h-1 w-8 rounded bg-white/50" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "sports-widget-breakdown")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TinyLabel tone="bg-rose-100 text-rose-700">FINAL</TinyLabel>
          <Line className="ms-auto w-16" />
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-[1fr_repeat(4,.4fr)] bg-slate-50 px-2 py-1 text-[8px] font-bold text-slate-500">
            <span>TEAM</span>
            <span>Q1</span>
            <span>Q2</span>
            <span>Q3</span>
            <span>TOT</span>
          </div>
          {[
            { team: "Home", quarters: [24, 18, 31], total: 73 },
            { team: "Away", quarters: [21, 26, 32], total: 79 },
          ].map((row) => (
            <div
              key={row.team}
              className="grid grid-cols-[1fr_repeat(4,.4fr)] border-t border-slate-100 px-2 py-2 text-center text-[9px]"
            >
              <b className="text-left">{row.team}</b>
              {[...row.quarters, row.total].map((n) => (
                <span key={n} className={n > 70 ? "font-bold" : ""}>
                  {n}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "stock-widget-watchlist")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-2 w-24" />
        {["NVDA", "AAPL", "TSLA"].map((x, i) => (
          <div
            key={x}
            className="grid grid-cols-[44px_1fr_54px] items-center border-b border-slate-100 py-2 last:border-b-0"
          >
            <span className="text-[10px] font-bold">{x}</span>
            <svg viewBox="0 0 80 20" className="h-5 w-full">
              <path
                d={
                  i === 1
                    ? "M0 14 L20 8 L40 12 L60 4 L80 7"
                    : "M0 6 L20 10 L40 7 L60 13 L80 9"
                }
                fill="none"
                stroke={i === 1 ? "#059669" : "#e11d48"}
                strokeWidth="2"
              />
            </svg>
            <span
              className={`text-right text-[9px] font-bold ${i === 1 ? "text-emerald-600" : "text-rose-600"}`}
            >
              {i === 1 ? "+" : "−"}
              {1 + i}.4%
            </span>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "dashboard-support")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-white p-2">
            <div className="text-[8px] text-slate-400">CSAT</div>
            <div className={`text-xl font-black ${tone.text}`}>4.7</div>
          </div>
          <div className="rounded-lg bg-white p-2">
            <div className="text-[8px] text-slate-400">Open</div>
            <div className="text-xl font-black">23</div>
          </div>
        </div>
        <div className="mt-2 rounded-lg bg-white p-2">
          <div className="mb-1 flex">
            <Line className="w-20" />
            <TinyLabel className="ms-auto">today</TinyLabel>
          </div>
          <Bars tone={tone} />
        </div>
        {["Billing", "Bug", "How-to"].map((x, i) => (
          <RowItem
            key={x}
            index={i}
            title={x}
            meta={`${12 - i * 3} min wait`}
            tone={tone}
          />
        ))}
      </Frame>
    );
  }
  if (has(spec, "productivity-widget-planner")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TextLine className="w-24" />
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>Today</TinyLabel>
        </div>
        <div className="relative border-l border-slate-200 pl-3">
          {["09:00", "10:30", "13:00", "15:00"].map((time, i) => (
            <div
              key={time}
              className="relative mb-2 rounded-lg border border-slate-200 p-1.5"
            >
              <span
                className={`absolute -left-[18px] top-2 h-2 w-2 rounded-full ${i === 1 ? tone.solid : "bg-slate-300"}`}
              />
              <div className="flex">
                <span className="w-10 text-[8px] font-semibold text-slate-500">
                  {time}
                </span>
                <Line className="flex-1" />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "todo-list")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TextLine className="w-24" />
          <span className={`text-[9px] font-bold ${tone.text}`}>5/8</span>
        </div>
        <div className={`mb-2 h-1.5 rounded-full ${tone.soft}`}>
          <div className={`h-1.5 w-2/3 rounded-full ${tone.solid}`} />
        </div>
        <div className="mb-2 flex h-7 items-center rounded-full border border-slate-200 px-2">
          <Line className="w-2/3" />
          <span className={`ms-auto ${tone.text}`}>＋</span>
        </div>
        {["Design review", "Ship invoice", "Write docs"].map((x, i) => (
          <div
            key={x}
            className="flex items-center border-b border-slate-100 py-2 last:border-b-0"
          >
            <span
              className={`h-4 w-4 rounded border ${i === 0 ? `${tone.border} ${tone.solid}` : "border-slate-300"}`}
            />
            <Line className="ms-2 flex-1" />
            <TinyLabel
              tone={
                i === 0
                  ? "bg-rose-100 text-rose-700"
                  : "bg-slate-100 text-slate-500"
              }
            >
              {i === 0 ? "high" : "today"}
            </TinyLabel>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "weather")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TextLine className="w-20" />
          <Line className="w-10" />
        </div>
        {["Mon", "Tue", "Wed", "Thu"].map((day, i) => (
          <div
            key={day}
            className="grid grid-cols-[34px_28px_1fr_54px] items-center border-b border-slate-100 py-2 text-[9px] last:border-b-0"
          >
            <span className="font-semibold">{day}</span>
            <span className={`${tone.text}`}>{i % 2 ? "☂" : "☀"}</span>
            <Line className="w-2/3" />
            <span className="text-right text-slate-600">
              {18 + i}° / {25 + i}°
            </span>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "planner", "todo-list")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TextLine className="w-24" />
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>5/8</TinyLabel>
        </div>
        <div className={`mb-3 h-1.5 rounded-full ${tone.soft}`}>
          <div className={`h-1.5 w-2/3 rounded-full ${tone.solid}`} />
        </div>
        {["09:00", "10:30", "13:00", "15:00"].map((time, i) => (
          <div
            key={time}
            className="flex items-center gap-2 border-b border-slate-100 py-2 last:border-b-0"
          >
            <span className="w-10 text-[8px] font-semibold text-slate-500">
              {time}
            </span>
            <span
              className={`h-4 w-4 rounded border ${i < 2 ? `${tone.border} ${tone.solid}` : "border-slate-300"}`}
            />
            <Line className="flex-1" />
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "sports")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TinyLabel tone="bg-rose-100 text-rose-700">LIVE</TinyLabel>
          <Line className="w-16" />
        </div>
        {["Batters", "Bowlers"].map((part, pi) => (
          <div key={part} className="mb-2 rounded-lg border border-slate-200">
            <div className="border-b border-slate-100 bg-slate-50 px-2 py-1 text-[8px] font-bold text-slate-500">
              {part}
            </div>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_34px_34px] px-2 py-1.5 text-[9px]"
              >
                <Line className="w-20" />
                <span>{32 + i * 11}</span>
                <span className="text-slate-400">{pi ? "2/18" : "24"}</span>
              </div>
            ))}
          </div>
        ))}
        <div
          className={`rounded-md px-2 py-1 text-center text-[9px] font-bold text-white ${tone.solid}`}
        >
          need 42 from 30
        </div>
      </Frame>
    );
  }
  if (has(spec, "leaderboard")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-3 flex h-20 items-end justify-center gap-2">
          {[1, 0, 2].map((rank) => (
            <div
              key={rank}
              className={`flex w-16 flex-col items-center justify-end rounded-t-lg ${rank === 0 ? `h-20 ${tone.solid}` : "h-14 bg-slate-200"}`}
            >
              <AvatarDot className="mb-1 bg-slate-700">{rank + 1}</AvatarDot>
              <Line className="mb-2 w-8 bg-white/70" />
            </div>
          ))}
        </div>
        {["Mika", "Ren", "Aya"].map((x, i) => (
          <RowItem
            key={x}
            index={i}
            title={x}
            meta={`${920 - i * 40} pts · ↑`}
            tone={tone}
          />
        ))}
      </Frame>
    );
  }
  if (has(spec, "focus")) {
    return (
      <Frame className="bg-white p-4">
        <div className="mb-3 flex justify-between">
          <Line className="w-20" />
          <Line className="w-12" />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {[72, 48, 84, 35].map((v, i) => (
            <div key={v} className="text-center">
              <div
                className="mx-auto h-14 w-14 rounded-full"
                style={{
                  background: `conic-gradient(${["#0ea5e9", "#10b981", "#8b5cf6", "#f59e0b"][i]} 0 ${v}%, #e2e8f0 ${v}% 100%)`,
                }}
              >
                <div className="m-1.5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[9px] font-bold">
                  {v}%
                </div>
              </div>
              <Line className="mx-auto mt-1 w-8" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "onboarding-checklist")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center justify-between">
          <TextLine className="w-28" />
          <span className={`text-[9px] font-bold ${tone.text}`}>60%</span>
        </div>
        <div className={`mb-3 h-1.5 rounded-full ${tone.soft}`}>
          <div className={`h-1.5 w-3/5 rounded-full ${tone.solid}`} />
        </div>
        {["Profile", "Invite", "Connect"].map((x, i) => (
          <div key={x} className="mb-2 rounded-lg border border-slate-200 p-2">
            <div className="flex items-center gap-2">
              <span
                className={`h-4 w-4 rounded-full ${i === 0 ? tone.solid : "bg-slate-200"}`}
              />
              <Line className="w-20" />
              <span className="ms-auto text-[9px]">{i === 0 ? "▾" : "▸"}</span>
            </div>
            {i === 0 && (
              <div className="mt-2 rounded bg-slate-50 p-2">
                <Line className="w-full" />
                <Action dark className="mt-2 px-2 py-1">
                  Finish
                </Action>
              </div>
            )}
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "style-guide")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-3 w-28" />
        <div className="mb-3 grid grid-cols-5 gap-1">
          {ACCENTS.map((a) => (
            <div key={a.solid} className={`h-8 rounded ${a.solid}`} />
          ))}
        </div>
        <div className="mb-2 text-xl font-light">Aa</div>
        <Line className="mb-1 w-32" />
        <Line className="w-24" />
        <div className="mt-3 flex items-end gap-2">
          <div className="h-4 w-4 rounded-sm bg-slate-300" />
          <div className="h-6 w-6 rounded-md bg-slate-400" />
          <div className="h-8 w-8 rounded-lg bg-slate-500" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "status-page")) {
    return (
      <Frame className="bg-white">
        <div className="bg-emerald-500 px-3 py-2 text-center text-[10px] font-bold text-white">
          All systems operational
        </div>
        <div className="p-3">
          {["API", "Dashboard", "Webhooks"].map((x) => (
            <div
              key={x}
              className="flex items-center border-b border-slate-100 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <Line className="ms-2 w-20" />
              <span className="ms-auto text-[8px] text-emerald-600">
                operational
              </span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "system")) {
    return (
      <Frame className="bg-white p-4">
        <div className="flex items-center gap-4">
          <div
            className="h-20 w-20 rounded-full"
            style={{
              background: `conic-gradient(#0ea5e9 0 68%, #e2e8f0 68% 100%)`,
            }}
          >
            <div className="m-2 flex h-16 w-16 items-center justify-center rounded-full bg-white text-lg font-bold">
              68%
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <RowItem index={0} title="Database" meta="primary" tone={tone} />
            <RowItem index={1} title="Memory" meta="stable" tone={tone} />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "code")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex gap-1">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>TS</TinyLabel>
          <TinyLabel>PY</TinyLabel>
        </div>
        <div className="rounded-lg bg-slate-950 p-3">
          <div className="mb-2 flex gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          {[80, 55, 70, 42].map((w) => (
            <div
              key={w}
              className="mb-1.5 h-1.5 rounded bg-slate-600"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <Action dark>Copy</Action>
          <Action>Run</Action>
        </div>
      </Frame>
    );
  }
  if (has(spec, "color-palette")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-3 w-28" />
        <div className="grid grid-cols-5 gap-1.5">
          {ACCENTS.map((a) => (
            <div key={a.solid} className={`h-14 rounded-lg ${a.solid}`} />
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-slate-200 p-2">
          <Line className="w-full" />
          <Line className="mt-1 w-2/3" />
        </div>
        <Action dark className="mt-2">
          Copy CSS
        </Action>
      </Frame>
    );
  }
  if (has(spec, "flight")) {
    return (
      <Frame className="bg-white p-4">
        <div className="flex items-center justify-between">
          <TextLine className="w-20" />
          <TinyLabel tone="bg-emerald-100 text-emerald-700">ON TIME</TinyLabel>
        </div>
        <div className="my-5 flex items-center gap-2">
          <div className="text-xl font-black">HND</div>
          <div className="relative h-px flex-1 bg-slate-300">
            <div
              className={`absolute -top-1.5 left-1/2 h-3 w-3 rotate-45 ${tone.solid}`}
            />
          </div>
          <div className="text-xl font-black">SFO</div>
        </div>
        <div className="grid grid-cols-4 gap-1 border-t border-dashed border-slate-300 pt-3">
          {["GATE", "TERM", "SEAT", "ZONE"].map((x) => (
            <div key={x}>
              <div className="text-[7px] text-slate-400">{x}</div>
              <Line className="mt-1 w-6" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "clock-widget-analog")) {
    return (
      <Frame className="bg-white p-4">
        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-8 border-slate-200">
          <div className="relative h-1 w-1 rounded-full bg-slate-900">
            <div className="absolute bottom-0 left-0 h-9 w-0.5 origin-bottom rotate-45 bg-slate-900" />
            <div className="absolute bottom-0 left-0 h-12 w-0.5 origin-bottom -rotate-45 bg-slate-500" />
          </div>
        </div>
        <Line className="mx-auto mt-3 w-20" />
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-3">
      <div className="mb-2 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white p-2">
          <Line className="w-10" />
          <div className={`mt-1 text-lg font-bold ${tone.text}`}>84%</div>
        </div>
        <div className="rounded-lg bg-white p-2">
          <Line className="w-12" />
          <div className="mt-1 text-lg font-bold text-slate-800">1.2k</div>
        </div>
      </div>
      <Bars tone={tone} />
      <div className="mt-2 rounded-lg bg-white px-2">
        <RowItem
          index={0}
          title={spec.contextEn}
          meta="updated now"
          tone={tone}
        />
        <RowItem index={1} title="Second item" meta="detail" tone={tone} />
      </div>
    </Frame>
  );
}

function FormPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "resource-page-edit")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="rounded-xl bg-white p-3">
          <div className="mb-2 flex">
            <TextLine className="w-28" />
            <TinyLabel tone="bg-amber-100 text-amber-700">unsaved</TinyLabel>
          </div>
          <div className="mb-2 rounded-lg bg-slate-50 p-2">
            <div className="text-[7px] uppercase text-slate-400">Current</div>
            <Line className="mt-1 w-3/4" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Name" />
            <Field label="Owner" />
          </div>
          <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-[8px] text-amber-700">
            2 changes will be saved
          </div>
          <div className="mt-2 flex gap-2">
            <Action dark className="flex-1">
              Save
            </Action>
            <Action className="flex-1">Discard</Action>
          </div>
          <div className="mt-2 border-t border-rose-100 pt-2">
            <TinyLabel tone="bg-rose-100 text-rose-700">danger</TinyLabel>
            <Action className="mt-1 border-rose-200 text-rose-600">
              Delete record…
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "description-list-sections")) {
    return (
      <Frame className="bg-slate-50 p-3">
        {["General", "Access", "Billing"].map((sec) => (
          <div key={sec} className="mb-2 rounded-lg bg-white p-2">
            <div className={`mb-1 text-[8px] font-bold uppercase ${tone.text}`}>
              {sec}
            </div>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="grid grid-cols-[58px_1fr] border-t border-slate-100 py-1.5"
              >
                <Line className="w-8" />
                <Line className="w-3/4" />
              </div>
            ))}
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "cancel-subscription")) {
    return (
      <Frame className="bg-slate-50 p-4">
        <div className="rounded-xl bg-white p-4">
          <TinyLabel tone="bg-rose-100 text-rose-700">CANCEL</TinyLabel>
          <TextLine className="mt-2 w-36" />
          {["Too expensive", "Not using it", "Missing feature"].map((x, i) => (
            <div
              key={x}
              className="mt-2 flex items-center rounded-lg border border-slate-200 p-2"
            >
              <span
                className={`h-4 w-4 rounded-full border-4 ${i === 0 ? tone.border : "border-slate-200"}`}
              />
              <Line className="ms-2 w-24" />
            </div>
          ))}
          <div className={`mt-3 rounded-lg p-2 ${tone.soft}`}>
            <div className={`text-[9px] font-bold ${tone.text}`}>
              Pause instead?
            </div>
            <Line className="mt-1 w-3/4" />
          </div>
          <div className="mt-3 flex gap-2">
            <Action className="flex-1">Keep</Action>
            <Action dark className="flex-1 bg-rose-600">
              Cancel
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "select-card")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-3 w-32" />
        {["Personal", "Team", "Enterprise"].map((x, i) => (
          <div
            key={x}
            className={`mb-2 flex items-center rounded-xl border-2 p-3 ${i === 1 ? `${tone.border} ${tone.soft}` : "border-slate-200"}`}
          >
            <span
              className={`h-5 w-5 rounded-full border-4 ${i === 1 ? tone.border : "border-slate-300"} bg-white`}
            />
            <div className="ms-3 flex-1">
              <div className="text-[10px] font-bold">{x}</div>
              <Line className="mt-1 w-2/3" />
            </div>
            {i === 1 && <span className={`${tone.text}`}>✓</span>}
          </div>
        ))}
        <Action dark className="mt-1 w-full">
          Continue
        </Action>
      </Frame>
    );
  }
  if (has(spec, "reset-password")) {
    return (
      <Frame className="bg-slate-50 p-4">
        <div className="rounded-xl bg-white p-4 shadow-xs">
          <TextLine className="mb-3 w-36" />
          <Field label="New password" />
          <div className="mt-2 flex gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-1 flex-1 rounded ${i < 3 ? tone.solid : "bg-slate-200"}`}
              />
            ))}
          </div>
          <div className="mt-3">
            <Field label="Confirm" />
          </div>
          <Action dark className="mt-3 w-full">
            Update
          </Action>
          <div className={`mt-2 text-center text-[9px] ${tone.text}`}>
            request a new link
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "editor-document")) {
    return (
      <Frame className="bg-slate-100">
        <div className="sticky top-0 flex h-8 items-center gap-1 border-b border-slate-200 bg-white px-2">
          {["B", "I", "U", "•"].map((x) => (
            <span
              key={x}
              className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-bold"
            >
              {x}
            </span>
          ))}
        </div>
        <div className="mx-auto my-3 w-4/5 rounded bg-white p-4 shadow-xs">
          <TextLine className="w-2/3" />
          <div className="mt-3 space-y-1.5">
            <Line />
            <Line />
            <Line className="w-5/6" />
            <div className="rounded bg-sky-50 p-2">
              <Line className="w-3/4" />
            </div>
            <Line className="w-2/3" />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "editor-minimal")) {
    return (
      <Frame className="bg-white p-3">
        <div className="rounded-lg border border-slate-200">
          <div className="flex h-7 items-center gap-1 border-b border-slate-100 px-2">
            {["B", "I", "↳"].map((x) => (
              <span key={x} className="text-[9px] font-bold text-slate-500">
                {x}
              </span>
            ))}
          </div>
          <div className="h-16 p-2">
            <Line className="w-5/6" />
            <Line className="mt-2 w-1/2" />
          </div>
          <div className="flex items-center border-t border-slate-100 px-2 py-1">
            <span className="text-[8px] text-slate-400">Markdown</span>
            <Action dark className="ms-auto px-2 py-1">
              Post
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "description-list")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-3 flex items-center">
          <TextLine className="w-28" />
          <Action className="ms-auto px-2 py-1">Edit</Action>
        </div>
        {["Status", "Owner", "Tags", "Notes"].map((x, i) => (
          <div
            key={x}
            className="grid grid-cols-[70px_1fr] border-t border-slate-100 py-2"
          >
            <span className="text-[8px] font-bold uppercase text-slate-400">
              {x}
            </span>
            {i === 0 ? (
              <TinyLabel tone="bg-emerald-100 text-emerald-700">
                active
              </TinyLabel>
            ) : (
              <Line className="w-3/4" />
            )}
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "workspace-setup")) {
    return (
      <Frame className="bg-slate-50 p-4">
        <div className="rounded-xl bg-white p-4">
          <TextLine className="mb-3 w-36" />
          <div className="grid grid-cols-[1fr_56px] gap-2">
            <div>
              <Field label="Workspace" />
              <div className="mt-2 flex h-7 items-center rounded-md border border-slate-200 px-2 text-[8px] text-slate-500">
                app.test/<span className={`${tone.text}`}>team</span>
              </div>
            </div>
            <div
              className={`mt-5 flex h-12 w-12 items-center justify-center rounded-lg text-sm font-bold text-white ${tone.solid}`}
            >
              T
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Field label="Size" />
            <Field label="Use" />
          </div>
          <Action dark className="mt-3 w-full">
            Create
          </Action>
        </div>
      </Frame>
    );
  }
  if (has(spec, "invite-teammates")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-3 w-32" />
        {[0, 1].map((i) => (
          <div key={i} className="mb-2 grid grid-cols-[1fr_74px_20px] gap-1">
            <div className="h-7 rounded border border-slate-200" />
            <div className="h-7 rounded border border-slate-200 bg-slate-50" />
            <div className="text-center leading-7">×</div>
          </div>
        ))}
        <Action className="mb-2 px-2 py-1">+ Add</Action>
        <div className={`rounded-md p-2 text-[9px] ${tone.soft} ${tone.text}`}>
          invite.link/abc123
        </div>
      </Frame>
    );
  }
  if (has(spec, "gift-card-balance")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Field label="Card No" />
            <div className="mt-2">
              <Field label="PIN" />
            </div>
            <Action dark className="mt-3 w-full">
              Check
            </Action>
          </div>
          <div className={`rounded-lg p-3 text-white ${tone.solid}`}>
            <div className="text-[8px]">AVAILABLE</div>
            <div className="mt-2 text-xl font-black">¥5,000</div>
            <Line className="mt-3 w-16 bg-white/60" />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "upload")) {
    return (
      <Frame className="bg-white p-4">
        <TextLine className="mb-3 w-32" />
        <div className="flex h-24 flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50">
          <IconTile className={`${tone.soft} ${tone.text}`}>↑</IconTile>
          <Line className="mt-2 w-28" />
        </div>
        <div className={`mt-3 h-1.5 rounded-full ${tone.soft}`}>
          <div className={`h-1.5 w-2/3 rounded-full ${tone.solid}`} />
        </div>
        <Action dark className="mt-3">
          Upload
        </Action>
      </Frame>
    );
  }
  if (has(spec, "payment-methods")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center">
          <TextLine className="w-28" />
          <Action dark className="ms-auto px-2 py-1">
            Add card
          </Action>
        </div>
        {[0, 1].map((i) => (
          <div
            key={i}
            className="mb-2 flex items-center rounded-lg border border-slate-200 p-2"
          >
            <IconTile className={`${tone.soft} ${tone.text}`}>▭</IconTile>
            <div className="ms-2 flex-1">
              <div className="flex items-center gap-1">
                <Line className="w-16" />
                {i === 0 && (
                  <TinyLabel tone="bg-emerald-100 text-emerald-700">
                    default
                  </TinyLabel>
                )}
              </div>
              <div className="mt-1 text-[9px] text-slate-400">
                •••• •••• {4200 + i}
              </div>
            </div>
            <TinyLabel>edit</TinyLabel>
            <span className="ms-2 text-[9px] text-rose-500">remove</span>
          </div>
        ))}
        <div className="flex h-9 items-center justify-center rounded-lg border border-dashed border-slate-300 text-[9px] text-slate-400">
          + new payment card
        </div>
      </Frame>
    );
  }
  if (has(spec, "api-keys")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-center">
          <TextLine className="w-28" />
          <Action dark className="ms-auto px-2 py-1">
            Create key
          </Action>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="mb-2 rounded-lg border border-slate-200 p-2">
            <div className="flex items-center">
              <IconTile className={`${tone.soft} ${tone.text}`}>⚿</IconTile>
              <div className="ms-2 flex-1">
                <Line className="w-20" />
                <div className="mt-1 font-mono text-[8px] text-slate-400">
                  sk_live_••••{4200 + i}
                </div>
              </div>
              <TinyLabel>copy</TinyLabel>
              <span className="ms-2 text-[9px] text-rose-500">revoke</span>
            </div>
            <div className="mt-1.5 flex gap-1">
              <TinyLabel tone={`${tone.soft} ${tone.text}`}>read</TinyLabel>
              <TinyLabel>write</TinyLabel>
              <span className="ms-auto text-[7px] text-slate-400">
                created 12d · used 2h
              </span>
            </div>
          </div>
        ))}
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2">
          <div className="text-[8px] font-bold text-emerald-700">
            shown once
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-mono text-[8px]">sk_new_••••••</span>
            <TinyLabel className="ms-auto">copy</TinyLabel>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "wizard", "booking")) {
    return (
      <Frame className="bg-white p-4">
        <div className="mb-4 flex items-center">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-1 items-center">
              <div
                className={`h-6 w-6 rounded-full text-center text-[9px] font-bold leading-6 text-white ${i < 2 ? tone.solid : "bg-slate-300"}`}
              >
                {i + 1}
              </div>
              {i < 3 && <div className="mx-1 h-px flex-1 bg-slate-300" />}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Name" />
          <Field label="Email" />
          <Field label="Details" wide />
        </div>
        <Action dark className="mt-3">
          Continue
        </Action>
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-4">
      <div className="rounded-lg bg-white p-4 shadow-xs">
        <TextLine className="mb-3 w-32" />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Name" />
          <Field label="Email" />
          <Field label="Plan" />
          <Field label="Date" />
          <Field label="Note" wide />
        </div>
        <div className="mt-3 flex gap-2">
          <Action dark className="flex-1">
            Save
          </Action>
          <Action className="flex-1">Cancel</Action>
        </div>
      </div>
    </Frame>
  );
}

function TablePreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "permission-matrix")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-28" />
          <Action dark className="ms-auto px-2 py-1">
            Apply
          </Action>
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-[1.2fr_repeat(3,.55fr)] bg-slate-50 px-2 py-1.5 text-[8px] font-bold text-slate-500">
            <span>PERMISSION</span>
            <span>ADMIN</span>
            <span>MEMBER</span>
            <span>GUEST</span>
          </div>
          {["Read", "Invite", "Billing", "Delete"].map((x, i) => (
            <div
              key={x}
              className="grid grid-cols-[1.2fr_repeat(3,.55fr)] items-center border-t border-slate-100 px-2 py-2 text-center"
            >
              <span className="text-left text-[9px] font-semibold">{x}</span>
              {[0, 1, 2].map((r) => (
                <span
                  key={r}
                  className={
                    r === 0 || i < 2 - r ? "text-emerald-600" : "text-slate-300"
                  }
                >
                  {r === 0 || i < 2 - r ? "✓" : "—"}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2 text-[8px] text-slate-400">
          inherited permissions are shown dimmed
        </div>
      </Frame>
    );
  }
  if (has(spec, "shopping-cart-table")) {
    return (
      <Frame className="bg-white p-3">
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-[1.3fr_.5fr_.5fr_.6fr] bg-slate-50 px-2 py-1.5 text-[8px] font-bold text-slate-500">
            <span>ITEM</span>
            <span>QTY</span>
            <span>PRICE</span>
            <span>TOTAL</span>
          </div>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="grid grid-cols-[1.3fr_.5fr_.5fr_.6fr] items-center border-t border-slate-100 px-2 py-2"
            >
              <div className="flex items-center gap-1">
                <MediaBlock
                  className={`h-8 w-8 ${ACCENTS[(i + index) % 5].soft}`}
                />
                <Line className="w-10" />
              </div>
              <span className="text-[9px]">1</span>
              <span className="text-[9px]">¥{1200 + i * 500}</span>
              <span className="text-[9px] font-bold">¥{1200 + i * 500}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-end">
          <div className="w-24">
            <div className="flex justify-between text-[8px]">
              <span>Total</span>
              <b>¥4,100</b>
            </div>
            <Action dark className="mt-2 w-full">
              Checkout
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "data-tables-transactions")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-24" />
          <TinyLabel className="ms-auto">export</TinyLabel>
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-[.7fr_1fr_.6fr_.6fr] bg-slate-50 px-2 py-1.5 text-[8px] font-bold text-slate-500">
            <span>DATE</span>
            <span>MERCHANT</span>
            <span>TYPE</span>
            <span>AMOUNT</span>
          </div>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="grid grid-cols-[.7fr_1fr_.6fr_.6fr] border-t border-slate-100 px-2 py-2 text-[9px]"
            >
              <span className="text-slate-400">04/{12 + i}</span>
              <Line className="w-12" />
              <TinyLabel>{i === 2 ? "refund" : "sale"}</TinyLabel>
              <span
                className={`font-bold ${i === 2 ? "text-rose-600" : "text-emerald-600"}`}
              >
                {i === 2 ? "−" : "+"}¥{900 * (i + 1)}
              </span>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "wishlist-table")) {
    return (
      <Frame className="bg-white p-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="mb-2 flex items-center rounded-lg border border-slate-200 p-2"
          >
            <MediaBlock
              className={`h-10 w-10 ${ACCENTS[(i + index) % 5].soft}`}
            />
            <div className="ms-2 flex-1">
              <Line className="w-20" />
              <div className="mt-1 text-[8px] text-slate-400">
                ¥{1800 + i * 400}
              </div>
            </div>
            <TinyLabel
              tone={
                i === 1
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-100 text-emerald-700"
              }
            >
              {i === 1 ? "low" : "stock"}
            </TinyLabel>
            <Action dark className="ms-2 px-2 py-1">
              Add
            </Action>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "search-results")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex h-8 items-center rounded-full border border-slate-200 px-3">
          <Line className="w-2/3" />
          <TinyLabel className="ms-auto">⌘</TinyLabel>
        </div>
        <div className="mb-2 flex gap-1">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>docs</TinyLabel>
          <TinyLabel>type</TinyLabel>
          <TinyLabel>date</TinyLabel>
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="border-b border-slate-100 py-2">
            <div className={`text-[10px] font-semibold ${tone.text}`}>
              search{" "}
              <span className="bg-yellow-100 text-slate-800">result</span>
            </div>
            <Line className="mt-1 w-4/5" />
            <div className="mt-1 text-[7px] text-slate-400">
              docs · 2 days ago
            </div>
          </div>
        ))}
        <div className="mt-2 flex justify-center gap-1">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={`h-5 w-5 rounded text-center text-[8px] leading-5 ${n === 1 ? `${tone.solid} text-white` : "bg-slate-100"}`}
            >
              {n}
            </span>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "course-progress")) {
    return (
      <Frame className="bg-white p-3">
        {["Design", "React", "Ops"].map((x, i) => (
          <div
            key={x}
            className="mb-2 flex items-center gap-2 rounded-lg border border-slate-200 p-2"
          >
            <MediaBlock
              className={`h-10 w-12 ${ACCENTS[(i + index) % 5].soft}`}
            />
            <div className="min-w-0 flex-1">
              <Line className="w-20" />
              <div className={`mt-2 h-1 rounded ${tone.soft}`}>
                <div
                  className={`h-1 rounded ${tone.solid}`}
                  style={{ width: `${35 + i * 25}%` }}
                />
              </div>
            </div>
            <TinyLabel
              tone={
                i === 2
                  ? "bg-slate-100 text-slate-500"
                  : "bg-emerald-100 text-emerald-700"
              }
            >
              {i === 2 ? "locked" : "active"}
            </TinyLabel>
          </div>
        ))}
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="mb-2 flex items-center gap-2">
        <div className="h-7 flex-1 rounded-md border border-slate-200 bg-slate-50 px-2 flex items-center">
          <Line className="w-1/2" />
        </div>
        <Action className="px-2 py-1">Filter</Action>
      </div>
      {has(spec, "worklist") && (
        <div className="mb-2 grid grid-cols-3 gap-1.5">
          {["12", "5", "2"].map((n) => (
            <div
              key={n}
              className={`rounded-md p-1.5 text-center ${tone.soft}`}
            >
              <div className="font-bold">{n}</div>
              <div className="text-[7px]">waiting</div>
            </div>
          ))}
        </div>
      )}
      <div className="overflow-hidden rounded-lg border border-slate-200">
        <div className="grid grid-cols-[1.2fr_.8fr_.7fr_.5fr] bg-slate-50 px-2 py-1.5 text-[8px] font-bold text-slate-500">
          <span>NAME</span>
          <span>OWNER</span>
          <span>STATUS</span>
          <span>ACT</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="grid grid-cols-[1.2fr_.8fr_.7fr_.5fr] items-center border-t border-slate-100 px-2 py-2"
          >
            <div className="flex items-center gap-1.5">
              <AvatarDot className={ACCENTS[(i + index) % 5].solid}>
                {i + 1}
              </AvatarDot>
              <Line className="w-10" />
            </div>
            <Line className="w-8" />
            <TinyLabel
              tone={
                i % 2
                  ? "bg-amber-100 text-amber-700"
                  : "bg-emerald-100 text-emerald-700"
              }
            >
              {i % 2 ? "open" : "done"}
            </TinyLabel>
            <span className="text-[9px] text-slate-400">⋯</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between">
        <Line className="w-16" />
        <Line className="w-10" />
      </div>
    </Frame>
  );
}

function MediaPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "vinyl")) {
    return (
      <Frame className="bg-slate-950 p-4">
        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-[10px] border-slate-800 bg-slate-900">
          <div className={`h-14 w-14 rounded-full ${tone.solid}`} />
        </div>
        <div className="mx-auto mt-3 h-1 w-32 rounded bg-slate-700">
          <div className={`h-1 w-16 rounded ${tone.solid}`} />
        </div>
      </Frame>
    );
  }
  if (has(spec, "spotify")) {
    return (
      <Frame className="bg-slate-950">
        <MediaBlock className={`h-28 rounded-none ${tone.soft}`} />
        <div className="space-y-2 p-3">
          <Line className="w-24 bg-slate-600" />
          <Line className="w-16 bg-slate-700" />
          <div className="h-1 rounded bg-slate-700">
            <div className={`h-1 w-1/2 rounded ${tone.solid}`} />
          </div>
          <div className="flex justify-center gap-3 text-white">
            <span>‹</span>
            <span className={`rounded-full px-2 ${tone.solid}`}>▶</span>
            <span>›</span>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "hotspots")) {
    return (
      <Frame className="bg-white p-3">
        <MediaBlock className={`h-40 ${tone.soft}`}>
          <div
            className={`absolute left-1/4 top-1/3 h-4 w-4 rounded-full ${tone.solid} ring-4 ring-white/60`}
          />
          <div
            className={`absolute right-1/4 top-1/2 h-4 w-4 rounded-full ${tone.solid} ring-4 ring-white/60`}
          />
          <div className="absolute bottom-3 left-1/4 w-24 rounded-lg bg-white p-2 shadow">
            <Line className="w-3/4" />
            <Line className="mt-1 w-1/2" />
          </div>
        </MediaBlock>
      </Frame>
    );
  }
  if (has(spec, "shoppable-reels")) {
    return (
      <Frame className="relative bg-slate-950 p-3">
        <div className="flex gap-2 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <MediaBlock
              key={i}
              className={`aspect-[9/16] w-20 shrink-0 ${ACCENTS[(i + index) % 5].soft}`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-white">
                ▶
              </div>
              <div className="absolute inset-x-1 bottom-1 rounded bg-white p-1">
                <div className="flex items-center gap-1">
                  <span className={`h-3 w-3 rounded ${tone.solid}`} />
                  <Line className="w-8" />
                  <span className="ms-auto text-[7px] font-bold">¥</span>
                </div>
              </div>
            </MediaBlock>
          ))}
        </div>
        <div className="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2">
          {["♡", "＋", "↗"].map((x) => (
            <span
              key={x}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[10px]"
            >
              {x}
            </span>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "reels")) {
    return (
      <Frame className="bg-white p-3">
        <div className="flex gap-2 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <MediaBlock
              key={i}
              className={`aspect-[9/16] w-20 shrink-0 ${ACCENTS[(i + index) % 5].soft}`}
            >
              <div className="absolute inset-0 flex items-center justify-center text-white">
                ▶
              </div>
              <div className="absolute inset-x-1 bottom-1 rounded bg-white/90 p-1">
                <Line className="w-full" />
              </div>
            </MediaBlock>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "gallery-split")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[1.4fr_1fr] gap-2">
          <MediaBlock className={`h-36 ${tone.soft}`}>
            <div className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1">
              <Line className="w-16" />
            </div>
          </MediaBlock>
          <div className="grid grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <MediaBlock
                key={i}
                className={`${ACCENTS[(i + index) % 5].soft}`}
              />
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "media-content-slider-alternating")) {
    return (
      <Frame className="bg-white p-3">
        <div className="relative">
          <MediaBlock className={`h-28 ${tone.soft}`} />
          <div className="absolute inset-y-0 left-1 flex items-center">
            <span className="rounded-full bg-white/90 px-1.5">‹</span>
          </div>
          <div className="absolute inset-y-0 right-1 flex items-center">
            <span className="rounded-full bg-white/90 px-1.5">›</span>
          </div>
        </div>
        <div className="mt-2 grid grid-cols-[1fr_42%] items-center gap-2">
          <div>
            <TextLine className="w-4/5" />
            <Line className="mt-2 w-full" />
          </div>
          <MediaBlock className="h-12 bg-slate-100" />
        </div>
        <div className="mt-2 flex justify-center gap-1">
          <span className={`h-1.5 w-4 rounded-full ${tone.solid}`} />
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "media-widget-radial")) {
    return (
      <Frame className="bg-white p-3">
        <MediaBlock className={`mx-auto h-36 w-36 rounded-full ${tone.soft}`}>
          <div className="absolute inset-4 rounded-full border border-dashed border-slate-400" />
          <div
            className={`absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-white ${tone.solid}`}
          >
            ▶
          </div>
          {[45, 135, 225, 315].map((deg) => (
            <div
              key={deg}
              className="absolute left-1/2 top-1/2 h-6 w-6 rounded-full bg-white shadow"
              style={{
                transform: `rotate(${deg}deg) translateY(-52px) translateX(-50%)`,
              }}
            />
          ))}
        </MediaBlock>
      </Frame>
    );
  }
  if (has(spec, "store-hero-editorial")) {
    return (
      <Frame className="bg-slate-950">
        <MediaBlock className={`h-48 rounded-none ${tone.soft}`}>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <TinyLabel tone="bg-white/20 text-white">EDITORIAL</TinyLabel>
            <div className="mt-2 h-4 w-3/5 rounded bg-white" />
            <Line className="mt-2 w-2/5 bg-white/50" />
          </div>
        </MediaBlock>
      </Frame>
    );
  }
  if (has(spec, "image-text-band")) {
    return (
      <Frame className="bg-white">
        <MediaBlock className={`h-20 rounded-none ${tone.soft}`} />
        <div className="p-4 text-center">
          <TextLine className="mx-auto w-44" />
          <Line className="mx-auto mt-2 w-28" />
          <span
            className={`mt-2 inline-block text-[10px] font-semibold ${tone.text}`}
          >
            Explore →
          </span>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <MediaBlock className={`h-36 ${tone.soft}`}>
        <div className="absolute inset-x-4 bottom-4 rounded-lg bg-white/90 p-3">
          <TextLine className="w-2/3" />
          <Line className="mt-2 w-1/2" />
        </div>
      </MediaBlock>
      <div className="mt-2 flex items-center justify-center gap-1">
        <span className={`h-1.5 w-4 rounded-full ${tone.solid}`} />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
      </div>
    </Frame>
  );
}

function SplitPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  const reverse = index % 2 === 1;
  if (has(spec, "collapsible-content-about")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[42%_1fr] gap-3">
          <MediaBlock className={`h-32 ${tone.soft}`} />
          <div>
            {["Materials", "Care", "Shipping"].map((x, i) => (
              <div key={x} className="border-b border-slate-200 py-2">
                <div className="flex">
                  <span className="text-[9px] font-bold">{x}</span>
                  <span className="ms-auto">{i === 0 ? "−" : "+"}</span>
                </div>
                {i === 0 && (
                  <>
                    <Line className="mt-2 w-full" />
                    <Line className="mt-1 w-4/5" />
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "featured-product-spotlight")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[46%_1fr] gap-3">
          <MediaBlock className={`h-36 ${tone.soft}`} />
          <div className="flex flex-col justify-center">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>FEATURED</TinyLabel>
            <TextLine className="mt-2 w-4/5" />
            <div className="mt-1 text-lg font-black">¥12,800</div>
            <div className="mt-2 flex gap-1">
              {ACCENTS.slice(0, 3).map((a) => (
                <span
                  key={a.solid}
                  className={`h-4 w-4 rounded-full ${a.solid}`}
                />
              ))}
            </div>
            <Action dark className="mt-3">
              Add to cart
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "spin-to-win")) {
    return (
      <Frame className={`bg-gradient-to-br ${tone.gradient} p-3 text-white`}>
        <div className="grid grid-cols-[44%_1fr] items-center gap-3">
          <div className="relative mx-auto h-28 w-28 rounded-full border-8 border-white/80 bg-white/25">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(#fff 0 15%,transparent 15% 25%,#fff 25% 40%,transparent 40% 55%,#fff 55% 70%,transparent 70% 100%)",
                opacity: 0.55,
              }}
            />
            <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white text-center text-sm font-black leading-8 text-slate-900">
              SPIN
            </div>
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 text-white">
              ▼
            </div>
          </div>
          <div>
            <TinyLabel tone="bg-white/20 text-white">WIN</TinyLabel>
            <TextLine className="mt-2 w-4/5 bg-white" />
            <div className="mt-2 h-8 rounded bg-white/90" />
            <Action className="mt-2 border-white/40 bg-white text-slate-900">
              Try luck
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "sticky-content-gallery")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[42%_1fr] gap-3">
          <div className="sticky top-2 h-fit self-start">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>STORY</TinyLabel>
            <TextLine className="mt-2 w-4/5" />
            <Line className="mt-2 w-full" />
            <Action dark className="mt-3">
              Open
            </Action>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <MediaBlock
                key={i}
                className={`${i % 2 ? "h-20" : "h-24"} ${ACCENTS[(i + index) % 5].soft}`}
              />
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "paywall-pricing")) {
    return (
      <Frame className="bg-slate-950 p-4">
        <div className="mx-auto max-w-56 rounded-2xl bg-white p-4 text-center">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>PRO</TinyLabel>
          <TextLine className="mx-auto mt-2 w-32" />
          <div className="mt-3 text-3xl font-black">¥1,480</div>
          <div className="text-[8px] text-slate-400">per month</div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="mt-2 flex items-center gap-1">
              <span className={`${tone.text}`}>✓</span>
              <Line className="w-3/4" />
            </div>
          ))}
          <Action dark className="mt-3 w-full">
            Subscribe
          </Action>
          <div className="mt-2 text-[8px] text-slate-400">cancel anytime</div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "image-text-row")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 items-center gap-3">
          <MediaBlock className={`h-28 ${tone.soft}`} />
          <div>
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>FEATURE</TinyLabel>
            <TextLine className="mt-2 w-4/5" />
            <Line className="mt-2 w-full" />
            <Line className="mt-1 w-2/3" />
            <div className="mt-2 space-y-1">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center gap-1">
                  <span className={`text-[8px] ${tone.text}`}>✓</span>
                  <Line className="w-16" />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-1">
              <Action dark className="px-2 py-1">
                Start
              </Action>
              <Action className="px-2 py-1">More</Action>
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "features-alternating")) {
    return (
      <Frame className="bg-white p-3">
        {[0, 1].map((row) => (
          <div
            key={row}
            className="mb-3 grid grid-cols-[42%_1fr] items-center gap-2 last:mb-0"
          >
            <MediaBlock
              className={`h-16 ${ACCENTS[(row + index) % 5].soft} ${row ? "order-2" : ""}`}
            >
              <div className="absolute inset-x-3 top-3 h-2 rounded bg-white/70" />
              <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-1">
                <span className="h-3 rounded bg-white/60" />
                <span className="h-3 rounded bg-white/60" />
                <span className="h-3 rounded bg-white/60" />
              </div>
            </MediaBlock>
            <div className={row ? "order-1" : ""}>
              <TinyLabel tone={`${tone.soft} ${tone.text}`}>
                0{row + 1}
              </TinyLabel>
              <TextLine className="mt-1 w-4/5" />
              <Line className="mt-2 w-full" />
              <div className="mt-1 flex items-center gap-1">
                <span className={`text-[8px] ${tone.text}`}>✓</span>
                <Line className="w-2/3" />
              </div>
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "hover-reveal")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex items-end">
          <TextLine className="w-28" />
          <TinyLabel className="ms-auto">View all</TinyLabel>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            {["Strategy", "Commerce", "Brand"].map((x, i) => (
              <div
                key={x}
                className={`flex items-center gap-2 border-b border-slate-200 py-2 ${i === 0 ? tone.text : "text-slate-500"}`}
              >
                <span className="font-mono text-[8px]">0{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-[10px] font-bold ${i === 0 ? "translate-x-0.5" : ""}`}
                  >
                    {x}
                  </div>
                  <TinyLabel className="mt-0.5">case</TinyLabel>
                </div>
                <span className="text-[10px]">›</span>
              </div>
            ))}
          </div>
          <div className="relative">
            <MediaBlock
              className={`sticky top-2 h-32 rotate-1 shadow-lg ${tone.soft}`}
            >
              <div className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1">
                <div className={`text-[8px] font-bold ${tone.text}`}>
                  Strategy
                </div>
                <Line className="mt-1 w-16" />
              </div>
            </MediaBlock>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "scroll-reveal")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[46%_1fr] gap-3">
          <MediaBlock className={`h-36 ${tone.soft}`} />
          <div>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`mb-2 border-l-2 py-1 pl-2 ${i === 0 ? tone.border : "border-slate-200"}`}
              >
                <span
                  className={`text-[8px] font-bold ${i === 0 ? tone.text : "text-slate-400"}`}
                >
                  0{i + 1}
                </span>
                <Line className="w-4/5" />
                <Line className="mt-1 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "faq-search")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[38%_1fr] gap-3">
          <div>
            <TextLine className="w-24" />
            <div className="mt-2 h-7 rounded-full border border-slate-200" />
            <div className="mt-2 flex flex-wrap gap-1">
              <TinyLabel tone={`${tone.soft} ${tone.text}`}>all</TinyLabel>
              <TinyLabel>billing</TinyLabel>
            </div>
          </div>
          <div>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="mb-2 rounded-lg border border-slate-200 p-2"
              >
                <div className="flex">
                  <Line className="w-4/5" />
                  <span className="ms-auto">{i === 0 ? "−" : "+"}</span>
                </div>
                {i === 0 && <Line className="mt-2 w-full" />}
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "contact-split")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[42%_1fr] gap-3">
          <div>
            <MediaBlock className={`h-24 ${tone.soft}`} />
            <div className="mt-2 flex gap-1">
              {[0, 1].map((i) => (
                <TinyLabel key={i}>contact</TinyLabel>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Field label="Name" />
            <Field label="Email" />
            <Field label="Message" />
            <Action dark>Send</Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "security", "compliance")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[42%_1fr] gap-3">
          <div className="flex flex-col justify-center">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>TRUST</TinyLabel>
            <TextLine className="mt-2 w-4/5" />
            <Line className="w-full" />
            <Line className="mt-1 w-2/3" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["SOC2", "SSO", "Audit", "GDPR"].map((x) => (
              <div
                key={x}
                className="rounded-lg border border-slate-200 p-2 text-center"
              >
                <IconTile className={`mx-auto ${tone.soft} ${tone.text}`}>
                  ✓
                </IconTile>
                <div className="mt-1 text-[8px] font-bold">{x}</div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "stats-split")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col justify-center">
            <TextLine className="w-4/5" />
            <Line className="mt-2 w-full" />
            <Line className="mt-1 w-2/3" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["98%", "2.4x", "40k", "-31%"].map((n) => (
              <div key={n} className={`rounded-lg p-2 ${tone.soft}`}>
                <div className={`font-black ${tone.text}`}>{n}</div>
                <Line className="mt-1 w-3/4" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "team-split")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[42%_1fr] gap-3">
          <div className={`rounded-xl p-3 text-white ${tone.solid}`}>
            <AvatarDot className="mb-6 bg-white/30">L</AvatarDot>
            <div className="h-3 w-3/4 rounded bg-white" />
            <Line className="mt-2 w-1/2 bg-white/60" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="text-center">
                <AvatarDot
                  className={`mx-auto h-8 w-8 ${ACCENTS[(i + index) % 5].solid}`}
                >
                  {i + 1}
                </AvatarDot>
                <Line className="mx-auto mt-1 w-6" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="grid grid-cols-[42%_1fr] gap-3">
        <MediaBlock
          className={`min-h-36 ${tone.soft} ${reverse ? "order-2" : ""}`}
        />
        <div
          className={`flex flex-col justify-center gap-2 ${reverse ? "order-1" : ""}`}
        >
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>FEATURE</TinyLabel>
          <TextLine className="w-4/5" />
          <Line />
          <Line className="w-5/6" />
          {has(spec, "pricing", "cta") ? (
            <div className="mt-1 rounded-lg border border-slate-200 p-2">
              <Field label="Email" />
              <Action dark className="mt-2">
                Subscribe
              </Action>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className={`text-[9px] ${tone.text}`}>✓</span>
                <Line className="w-2/3" />
              </div>
              <div className="flex items-center gap-1">
                <span className={`text-[9px] ${tone.text}`}>✓</span>
                <Line className="w-1/2" />
              </div>
            </div>
          )}
          <div className="flex gap-2">
            <Action dark>Open</Action>
            <Action>More</Action>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function ShellPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "page-state-application")) {
    return (
      <Frame className="flex h-44 bg-slate-50">
        <div className="w-16 shrink-0 border-r border-slate-200 bg-white p-2">
          <IconTile className={`${tone.soft} ${tone.text} mb-3`}>U</IconTile>
          {[0, 1, 2].map((i) => (
            <Line key={i} className="mb-2 w-8" />
          ))}
        </div>
        <div className="flex flex-1 flex-col">
          <div className="h-8 border-b border-slate-200 bg-white" />
          <div className="flex flex-1 items-center justify-center p-4">
            <div className="text-center">
              <IconTile
                className={`mx-auto ${tone.soft} ${tone.text} h-10 w-10`}
              >
                !
              </IconTile>
              <TextLine className="mx-auto mt-2 w-28" />
              <Line className="mx-auto mt-1 w-20" />
              <div className="mt-3 flex justify-center gap-2">
                <Action dark>Retry</Action>
                <Action>Status</Action>
              </div>
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "header-drawer")) {
    return (
      <Frame className="relative bg-slate-100">
        <div className="flex h-10 items-center border-b border-slate-200 bg-white px-3">
          <span className="text-sm font-black">☰</span>
          <Line className="ms-3 w-16" />
          <Action dark className="ms-auto px-2 py-1">
            CTA
          </Action>
        </div>
        <div className="p-3">
          <Line className="w-2/3" />
          <MediaBlock className="mt-2 h-16 bg-white" />
        </div>
        <div className="absolute inset-0 bg-slate-950/25" />
        <div className="absolute inset-y-0 left-0 w-32 bg-white p-3 shadow-xl">
          <div className="mb-3 flex">
            <Line className="w-12" />
            <span className="ms-auto">×</span>
          </div>
          {["Home", "Docs", "Pricing", "Account"].map((x, i) => (
            <div
              key={x}
              className={`mb-2 rounded px-2 py-1.5 text-[9px] ${i === 0 ? `${tone.soft} font-bold ${tone.text}` : "text-slate-600"}`}
            >
              {x}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "footer-newsletter")) {
    return (
      <Frame className="bg-slate-950 p-4 text-white">
        <div className="grid grid-cols-[1.2fr_1fr] gap-3">
          <div>
            <TextLine className="w-32 bg-white" />
            <Line className="mt-2 w-24 bg-white/40" />
          </div>
          <div>
            <div className="flex h-8 rounded-full bg-white p-1">
              <span className="flex-1" />
              <span className={`w-16 rounded-full ${tone.solid}`} />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <Line className="bg-white/40" />
              <Line className="bg-white/40" />
              <Line className="bg-white/40" />
            </div>
          </div>
        </div>
        <div className="mt-4 border-t border-white/10 pt-2">
          <Line className="w-24 bg-white/30" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "integrations", "mega-menu")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-8 items-center border-b border-slate-200 px-3">
          <Line className="w-8" />
          <Line className="ml-4 w-10" />
          <TinyLabel className="ms-2" tone={`${tone.soft} ${tone.text}`}>
            Integrations ▾
          </TinyLabel>
          <AvatarDot className="ms-auto bg-slate-700">U</AvatarDot>
        </div>
        <div className="grid grid-cols-3 gap-2 border-b border-slate-200 bg-slate-50 p-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-lg bg-white p-2">
              <div className="flex gap-1">
                <IconTile
                  className={`${ACCENTS[(i + index) % 5].soft} ${ACCENTS[(i + index) % 5].text}`}
                >
                  ◆
                </IconTile>
                <Line className="mt-2 w-8" />
              </div>
              <Line className="mt-2 w-4/5" />
            </div>
          ))}
        </div>
        <div className="p-3">
          <Line />
          <Line className="mt-2 w-2/3" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "shop-listing")) {
    return (
      <Frame className="bg-slate-50">
        <div className="flex h-8 items-center border-b border-slate-200 bg-white px-3">
          <Line className="w-12" />
          <Line className="ml-3 w-8" />
          <div className="ms-auto h-5 w-16 rounded-full border border-slate-200" />
        </div>
        <div className="grid grid-cols-[64px_1fr] gap-2 p-2">
          <div className="rounded-lg bg-white p-2">
            {["Price", "Size", "Color"].map((x) => (
              <div key={x} className="mb-2">
                <div className="text-[7px] font-bold text-slate-500">{x}</div>
                <Line className="mt-1 w-8" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-lg bg-white p-1.5">
                <MediaBlock
                  className={`h-12 ${ACCENTS[(i + index) % 5].soft}`}
                />
                <Line className="mt-1 w-3/4" />
                <div className={`mt-1 text-[8px] font-bold ${tone.text}`}>
                  ¥{1200 + i * 300}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "admin-record")) {
    return (
      <Frame className="bg-slate-50">
        <div className="flex h-10 items-center gap-2 border-b border-slate-200 bg-white px-3">
          <Line className="w-20" />
          <TinyLabel tone="bg-emerald-100 text-emerald-700">active</TinyLabel>
          <Action dark className="ms-auto px-2 py-1">
            Save
          </Action>
        </div>
        <div className="flex h-7 gap-2 border-b border-slate-200 bg-white px-3">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>overview</TinyLabel>
          <TinyLabel>events</TinyLabel>
          <TinyLabel>notes</TinyLabel>
        </div>
        <div className="grid grid-cols-[1fr_72px] gap-2 p-2">
          <div className="rounded-lg bg-white p-2">
            <TextLine className="w-24" />
            <Line className="mt-2" />
            <Line className="mt-2 w-4/5" />
            <div className="mt-2 h-14 rounded bg-slate-100" />
          </div>
          <div className="space-y-2">
            <div className="rounded bg-white p-1">
              <Line className="w-8" />
            </div>
            <div className="rounded bg-white p-1">
              <Line className="w-8" />
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "header-search")) {
    return (
      <Frame className="bg-white">
        <div className="flex h-12 items-center gap-3 border-b border-slate-200 px-3">
          <IconTile className={`${tone.solid} text-white`}>U</IconTile>
          <Line className="w-8" />
          <div className="flex h-8 flex-1 items-center rounded-full border border-slate-300 bg-white px-3 shadow-sm">
            <span className="text-[10px] text-slate-400">⌕</span>
            <Line className="ms-2 w-2/3" />
            <TinyLabel className="ms-auto">⌘K</TinyLabel>
          </div>
          <span className="text-[9px] font-semibold text-slate-600">
            Sign in
          </span>
          <Action dark className="px-2 py-1">
            Get started
          </Action>
        </div>
        <div className="p-3">
          <Line />
          <Line className="mt-2 w-2/3" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "app-navbar-default")) {
    return (
      <Frame className="bg-slate-50">
        <div className="flex h-11 items-center gap-2 border-b border-slate-200 bg-white px-3">
          <IconTile className={`${tone.solid} text-white`}>U</IconTile>
          {["Home", "Projects"].map((x, i) => (
            <span
              key={x}
              className={`text-[9px] font-semibold ${i === 0 ? tone.text : "text-slate-500"}`}
            >
              {x}
            </span>
          ))}
          <div className="ms-auto flex h-6 w-24 items-center rounded-md bg-slate-100 px-2">
            <Line className="w-2/3" />
          </div>
          <div className="relative h-6 w-6 rounded-full bg-slate-200">
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-rose-500 text-center text-[7px] text-white">
              3
            </span>
          </div>
          <AvatarDot className="bg-slate-700">P</AvatarDot>
        </div>
        <div className="p-3">
          <Line />
          <Line className="mt-2 w-2/3" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "docs-layout")) {
    return (
      <Frame className="flex h-44 bg-white">
        <div className="w-20 shrink-0 border-r border-slate-200 bg-slate-50 p-2">
          <Line className="mb-3 w-10" />
          {["Guide", "API", "CLI"].map((x, i) => (
            <div
              key={x}
              className={`mb-1 rounded px-1.5 py-1 text-[8px] ${i === 0 ? `${tone.soft} font-bold ${tone.text}` : "text-slate-500"}`}
            >
              {x}
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 p-3">
          <div className="text-[7px] text-slate-400">docs / guide</div>
          <TextLine className="mt-1 w-36" />
          <Line className="mt-2 w-4/5" />
          <Line className="mt-2" />
          <Line className="mt-1 w-5/6" />
          <Line className="mt-1 w-2/3" />
          <div className="mt-3 flex gap-1">
            <TinyLabel tone="bg-emerald-100 text-emerald-700">
              helpful
            </TinyLabel>
            <TinyLabel>edit</TinyLabel>
          </div>
          <div className="mt-3 flex justify-between border-t border-slate-100 pt-2 text-[8px]">
            <span className={tone.text}>← Previous</span>
            <span className={tone.text}>Next →</span>
          </div>
        </div>
        <div className="w-16 shrink-0 border-l border-slate-200 p-2">
          <div className="text-[7px] font-bold text-slate-400">ON PAGE</div>
          <Line className="mt-2 w-10" />
          <Line className="mt-2 w-8" />
          <Line className="mt-2 w-9" />
        </div>
      </Frame>
    );
  }
  if (has(spec, "app-shell-workspace")) {
    return (
      <Frame className="flex h-44 bg-slate-50">
        <div className="flex w-24 shrink-0 flex-col border-r border-slate-200 bg-slate-900 p-2">
          <div className="mb-2 flex h-7 items-center rounded-md bg-white/10 px-2">
            <span className="text-[9px] text-white/70">⌕</span>
            <Line className="ms-1 w-8 bg-white/50" />
            <span className="ms-auto text-[7px] text-white/50">⌘K</span>
          </div>
          <div className="mb-2 flex items-center justify-between rounded bg-white/5 px-1.5 py-1">
            <span className="text-[7px] text-white/60">theme</span>
            <span className={`h-3 w-6 rounded-full ${tone.solid}`} />
          </div>
          {["Work", "Docs", "Team"].map((x, i) => (
            <div
              key={x}
              className={`mb-1.5 h-5 rounded px-1 ${i === 0 ? "bg-white/20" : ""}`}
            >
              <Line
                className={`mt-2 w-10 ${i === 0 ? "bg-white/70" : "bg-slate-600"}`}
              />
            </div>
          ))}
          <div className="mt-auto rounded bg-white/5 p-1.5">
            <div className="text-[7px] text-white/50">latest change</div>
            <Line className="mt-1 w-12 bg-white/40" />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="h-9 border-b border-slate-200 bg-white" />
          <div className="p-2">
            <div className="rounded-lg bg-white p-2">
              <TextLine className="w-2/3" />
              <Line className="mt-2" />
              <MediaBlock className={`mt-2 h-14 ${tone.soft}`} />
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="flex h-44 bg-slate-50">
      <div className="w-20 shrink-0 border-r border-slate-200 bg-slate-900 p-2">
        <IconTile className={`${tone.soft} ${tone.text} mb-3`}>U</IconTile>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`mb-1.5 h-5 rounded ${i === 0 ? "bg-white/20" : ""}`}
          >
            <Line
              className={`mx-1 mt-2 ${i === 0 ? "bg-white/70" : "bg-slate-600"}`}
            />
          </div>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex h-9 items-center justify-between border-b border-slate-200 bg-white px-3">
          <Line className="w-16" />
          <div className="h-5 w-16 rounded bg-slate-100" />
        </div>
        <div className="grid grid-cols-[1fr_34px] gap-2 p-2">
          <div className="space-y-2 rounded-lg bg-white p-2">
            <TextLine className="w-2/3" />
            <Line />
            <Line className="w-5/6" />
            <MediaBlock className={`h-14 ${tone.soft}`} />
          </div>
          <div className="space-y-1">
            {[0, 1, 2].map((i) => (
              <Line key={i} className="w-full" />
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function AuthPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "accept-invite")) {
    return (
      <Frame className="bg-slate-50 p-5">
        <div className="rounded-xl bg-white p-4 text-center shadow-xs">
          <div className="mx-auto flex -space-x-2">
            <AvatarDot className="bg-slate-700 ring-2 ring-white">U</AvatarDot>
            <AvatarDot className={`${tone.solid} ring-2 ring-white`}>
              T
            </AvatarDot>
          </div>
          <TextLine className="mx-auto mt-3 w-36" />
          <div className="mt-1 text-[9px] text-slate-400">
            invited you as <b>Editor</b>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Action dark>Accept</Action>
            <Action>Decline</Action>
          </div>
          <div className="mt-2 text-[8px] text-slate-400">
            expires in 6 days
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "session-expired")) {
    return (
      <Frame className="bg-slate-50 p-5">
        <div className="rounded-xl bg-white p-4 text-center shadow-xs">
          <IconTile className={`mx-auto ${tone.soft} ${tone.text}`}>⌘</IconTile>
          <TextLine className="mx-auto mt-2 w-32" />
          <div className="mt-1 text-[9px] text-slate-400">
            session expired for security
          </div>
          <div className="mt-3 flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-1">
            <AvatarDot className="h-4 w-4 bg-slate-500">U</AvatarDot>
            <Line className="ms-2 w-20" />
          </div>
          <div className="mt-2 h-8 rounded border border-slate-200 bg-slate-50" />
          <Action dark className="mt-3 w-full">
            Sign in again
          </Action>
          <div className="mt-2 text-[8px] text-slate-400">
            unsaved draft is preserved
          </div>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-5">
      <div className="rounded-xl bg-white p-4 text-center shadow-xs">
        <IconTile className={`mx-auto ${tone.soft} ${tone.text}`}>
          {has(spec, "two-factor") ? "✓" : "U"}
        </IconTile>
        <TextLine className="mx-auto mt-2 w-28" />
        <Line className="mx-auto mt-1 w-20" />
        {has(spec, "two-factor") ? (
          <div className="mt-3 flex justify-center gap-1">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-8 w-6 rounded border ${i === 0 ? tone.border : "border-slate-200"} bg-slate-50`}
              />
            ))}
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <div className="h-8 rounded border border-slate-200 bg-slate-50" />
            <div className="h-8 rounded border border-slate-200 bg-slate-50" />
          </div>
        )}
        <Action dark className="mt-3 w-full">
          Continue
        </Action>
        <div className="mt-2 flex justify-center gap-3">
          <span className={`text-[9px] ${tone.text}`}>resend</span>
          <span className="text-[9px] text-slate-400">back</span>
        </div>
      </div>
    </Frame>
  );
}

function RowsPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "work-experience")) {
    return (
      <Frame className="bg-white p-3">
        {["2022", "2020", "2018"].map((year, i) => (
          <div
            key={year}
            className="relative border-l border-slate-200 pb-3 pl-4 last:pb-0"
          >
            <span
              className={`absolute -left-1 top-1 h-2 w-2 rounded-full ${i === 0 ? tone.solid : "bg-slate-300"}`}
            />
            <div className="flex">
              <span className="text-[8px] font-bold text-slate-400">
                {year}–
              </span>
              <span className="ms-auto text-[8px] text-slate-400">Remote</span>
            </div>
            <div className="mt-1 flex items-center gap-1">
              <AvatarDot
                className={`h-4 w-4 ${ACCENTS[(i + index) % 5].solid}`}
              >
                {String.fromCharCode(65 + i)}
              </AvatarDot>
              <Line className="w-24" />
            </div>
            <Line className="mt-1 w-4/5" />
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "product-reviews")) {
    return (
      <Frame className="bg-white p-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="border-b border-slate-100 py-2 last:border-b-0"
          >
            <div className="flex items-center">
              <AvatarDot className={`${ACCENTS[(i + index) % 5].solid}`}>
                {i + 1}
              </AvatarDot>
              <span className="ms-2 text-amber-400">
                {"★★★★★".slice(0, 5 - (i % 2))}
              </span>
              <span className="ms-auto text-[8px] text-slate-400">
                verified
              </span>
            </div>
            <Line className="mt-2 w-11/12" />
            <div className="mt-2 flex gap-1">
              {[0, 1].map((j) => (
                <MediaBlock
                  key={j}
                  className={`h-8 w-8 ${ACCENTS[(i + j) % 5].soft}`}
                />
              ))}
              <span className="ms-auto text-[8px] text-slate-400">
                helpful · {12 - i * 3}
              </span>
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "portfolio-case-studies-rows")) {
    return (
      <Frame className="bg-white p-3">
        {["+240%", "3.2x", "-41%"].map((metric, i) => (
          <div
            key={metric}
            className="mb-2 flex items-center rounded-lg border border-slate-200 p-2"
          >
            <MediaBlock
              className={`h-12 w-16 ${ACCENTS[(i + index) % 5].soft}`}
            />
            <div className="ms-2 flex-1">
              <Line className="w-24" />
              <Line className="mt-1 w-16" />
            </div>
            <div className="text-right">
              <div className={`text-lg font-black ${tone.text}`}>{metric}</div>
              <div className="text-[7px] text-slate-400">case study →</div>
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "clock-widget-world")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-2 w-28" />
        {["Tokyo", "London", "New York"].map((x, i) => (
          <div
            key={x}
            className="flex items-center border-b border-slate-100 py-2 last:border-b-0"
          >
            <span className="text-[10px] font-semibold">{x}</span>
            <span className="ms-3 text-[9px] text-slate-400">
              {i === 0 ? "local" : `−${i * 8}h`}
            </span>
            <span
              className={`ms-auto text-lg font-bold ${i === 0 ? tone.text : "text-slate-700"}`}
            >
              {18 + i}:{30 + i * 5}
            </span>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "downloads")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-28" />
          <Action dark className="ms-auto px-2 py-1">
            CLI
          </Action>
        </div>
        {["macOS", "Windows", "Linux"].map((x) => (
          <div
            key={x}
            className="flex items-center border-b border-slate-100 py-2"
          >
            <IconTile className={`${tone.soft} ${tone.text}`}>↓</IconTile>
            <div className="ms-2">
              <div className="text-[10px] font-semibold">{x}</div>
              <Line className="mt-1 w-16" />
            </div>
            <div className="ms-auto text-right text-[8px] text-slate-400">
              v2.4
              <br />
              sha256
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "order-history")) {
    return (
      <Frame className="bg-white p-3">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="mb-2 flex items-center rounded-lg border border-slate-200 p-2"
          >
            <MediaBlock
              className={`h-12 w-12 ${ACCENTS[(i + index) % 5].soft}`}
            />
            <div className="ms-2 flex-1">
              <div className="flex">
                <Line className="w-20" />
                <span className="ms-auto text-[9px] font-bold">
                  ¥{3200 + i * 900}
                </span>
              </div>
              <div className="mt-1 flex">
                <span className="text-[8px] text-slate-400">#10{i}42</span>
                <TinyLabel
                  className="ms-auto"
                  tone={
                    i
                      ? "bg-amber-100 text-amber-700"
                      : "bg-emerald-100 text-emerald-700"
                  }
                >
                  {i ? "shipping" : "delivered"}
                </TinyLabel>
              </div>
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "careers")) {
    return (
      <Frame className="bg-white p-3">
        {["Design", "Engineering"].map((group, gi) => (
          <div key={group} className="mb-3">
            <div className="mb-1 text-[8px] font-bold uppercase text-slate-400">
              {group}
            </div>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="flex border-b border-slate-100 py-2 last:border-b-0"
              >
                <Line className="w-24" />
                <span className="ms-auto text-[8px] text-slate-400">
                  Remote · Full-time
                </span>
              </div>
            ))}
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "transactions")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-2 w-24" />
        {["Payout", "Subscription", "Refund"].map((x, i) => (
          <div
            key={x}
            className="flex items-center border-b border-slate-100 py-2"
          >
            <AvatarDot className={`${i === 2 ? "bg-rose-500" : tone.solid}`}>
              {i === 2 ? "−" : "+"}
            </AvatarDot>
            <div className="ms-2">
              <Line className="w-20" />
              <div className="mt-1 text-[7px] text-slate-400">Apr {12 + i}</div>
            </div>
            <span
              className={`ms-auto text-[10px] font-bold ${i === 2 ? "text-rose-600" : "text-emerald-600"}`}
            >
              {i === 2 ? "−" : "+"}¥{1200 * (i + 1)}
            </span>
          </div>
        ))}
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <TextLine className="mb-2 w-28" />
      {["Alpha", "Beta", "Gamma", "Delta"].map((x, i) => (
        <RowItem
          key={x}
          index={i}
          title={x}
          meta={`${spec.contextEn} · ${i + 2}h ago`}
          tone={tone}
        />
      ))}
    </Frame>
  );
}

function ComparisonPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "size-chart")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex justify-center gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>cm</TinyLabel>
          <TinyLabel>in</TinyLabel>
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="grid grid-cols-4 bg-slate-50 px-2 py-1.5 text-[8px] font-bold text-slate-500">
            <span>SIZE</span>
            <span>CHEST</span>
            <span>WAIST</span>
            <span>HIP</span>
          </div>
          {["S", "M", "L", "XL"].map((x, i) => (
            <div
              key={x}
              className="grid grid-cols-4 border-t border-slate-100 px-2 py-2 text-center text-[9px]"
            >
              <b>{x}</b>
              <span>{88 + i * 4}</span>
              <span>{70 + i * 4}</span>
              <span>{92 + i * 4}</span>
            </div>
          ))}
        </div>
        <div
          className={`mt-2 rounded-md p-2 text-[8px] ${tone.soft} ${tone.text}`}
        >
          between sizes? choose the larger fit
        </div>
      </Frame>
    );
  }
  if (has(spec, "pricing-tabbed")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="mb-2 flex justify-center gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>Personal</TinyLabel>
          <TinyLabel>Team</TinyLabel>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Free", "Pro", "Scale"].map((x, i) => (
            <div
              key={x}
              className={`rounded-xl border bg-white p-2 ${i === 1 ? `${tone.border} shadow` : "border-slate-200"}`}
            >
              {i === 1 && (
                <TinyLabel tone={`${tone.soft} ${tone.text}`}>
                  popular
                </TinyLabel>
              )}
              <div className="mt-1 text-[10px] font-bold">{x}</div>
              <div className="mt-1 text-lg font-black">¥{i * 980}</div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-2/3" />
              <Action dark={i === 1} className="mt-2 w-full px-1">
                Choose
              </Action>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      {has(spec, "toggle") && (
        <div className="mb-2 flex justify-center gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>A</TinyLabel>
          <TinyLabel>B</TinyLabel>
          <TinyLabel>C</TinyLabel>
        </div>
      )}
      <div className="overflow-hidden rounded-lg border border-slate-200">
        <div className="grid grid-cols-[1.1fr_.7fr_.7fr_.7fr] bg-slate-50 px-2 py-1.5 text-[8px] font-bold">
          <span>FEATURE</span>
          <span className={tone.text}>US</span>
          <span>A</span>
          <span>B</span>
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="grid grid-cols-[1.1fr_.7fr_.7fr_.7fr] border-t border-slate-100 px-2 py-2 text-center text-[10px]"
          >
            <Line className="w-12" />
            <span className="text-emerald-600">✓</span>
            <span className={i % 2 ? "text-rose-500" : "text-emerald-600"}>
              {i % 2 ? "×" : "✓"}
            </span>
            <span className={i % 2 ? "text-emerald-600" : "text-rose-500"}>
              {i % 2 ? "✓" : "×"}
            </span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function TimelinePreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "process-vertical")) {
    return (
      <Frame className="bg-white p-3">
        {["Account", "Details", "Review", "Done"].map((x, i) => (
          <div key={x} className="relative flex gap-2 pb-3 last:pb-0">
            <div className="flex flex-col items-center">
              <span
                className={`z-10 flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold text-white ${i < 2 ? tone.solid : "bg-slate-300"}`}
              >
                {i + 1}
              </span>
              {i < 3 && <span className="h-8 w-px bg-slate-300" />}
            </div>
            <div className="min-w-0 flex-1 rounded-lg border border-slate-200 p-2">
              <div className="text-[10px] font-bold">{x}</div>
              <Line className="mt-1 w-3/4" />
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "activity-feed-timeline")) {
    return (
      <Frame className="bg-white p-3">
        {["created", "commented", "approved"].map((x, i) => (
          <div key={x} className="relative flex gap-2 pb-3 last:pb-0">
            <div className="flex flex-col items-center">
              <AvatarDot className={`${ACCENTS[(i + index) % 5].solid}`}>
                {i + 1}
              </AvatarDot>
              {i < 2 && <span className="h-7 w-px bg-slate-300" />}
            </div>
            <div className="min-w-0 flex-1 rounded-lg border border-slate-200 p-2">
              <div className="flex">
                <span className="text-[9px] font-bold">{x}</span>
                <span className="ms-auto text-[7px] text-slate-400">
                  {i + 2}h
                </span>
              </div>
              <Line className="mt-1 w-4/5" />
            </div>
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "changelog-date-rail")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[44px_1fr] gap-2">
          {["2024", "2023", "2022"].map((year, i) => (
            <div key={year} className="contents">
              <div className="sticky top-2 h-fit text-[8px] font-bold text-slate-500">
                <span
                  className={`me-1 inline-block h-2 w-2 rounded-full ${i === 0 ? tone.solid : "bg-slate-300"}`}
                />
                {year}
              </div>
              <div className="rounded-lg border border-slate-200 p-2">
                <Line className="w-3/4" />
                <Line className="mt-1 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "roadmap-timeline")) {
    return (
      <Frame className="bg-white p-4">
        <div className="mb-2 flex justify-between text-[8px] font-bold text-slate-400">
          <span>Q1</span>
          <span>Q2</span>
          <span>Q3</span>
          <span>Q4</span>
        </div>
        <div className="relative h-2 rounded bg-slate-200">
          <div
            className={`absolute inset-y-0 left-0 w-2/3 rounded ${tone.solid}`}
          />
        </div>
        <div className="relative mt-3 h-16">
          {[5, 42, 74].map((x, i) => (
            <div
              key={x}
              className="absolute w-20 rounded-lg border border-slate-200 p-1"
              style={{ left: `${x}%`, top: `${i * 18}px` }}
            >
              <div className={`h-1 w-1/2 rounded ${ACCENTS[i].solid}`} />
              <Line className="mt-1 w-3/4" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "horizontal")) {
    return (
      <Frame className="bg-white p-4">
        <div className="flex items-start">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1 text-center">
              <div
                className={`mx-auto h-7 w-7 rounded-full ${tone.solid} text-center text-[10px] font-bold leading-7 text-white`}
              >
                {i + 1}
              </div>
              <div className="mx-auto mt-2 h-1 w-full bg-slate-200 first:hidden" />
              <Line className="mx-auto mt-2 w-14" />
              <Line className="mx-auto mt-1 w-10" />
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="relative ps-4">
        <div className="absolute bottom-2 left-1 top-2 w-px bg-slate-300" />
        {["2021", "2022", "2023"].map((year, i) => (
          <div
            key={year}
            className="relative mb-3 rounded-lg border border-slate-200 p-2"
          >
            <span
              className={`absolute -left-[17px] top-3 h-2.5 w-2.5 rounded-full ${i === 0 ? tone.solid : "bg-slate-300"}`}
            />
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>{year}</TinyLabel>
            <Line className="mt-2 w-3/4" />
            <Line className="mt-1 w-1/2" />
          </div>
        ))}
      </div>
    </Frame>
  );
}

function CheckoutPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "frequently-bought-together")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-2 w-32" />
        <div className="mb-2 flex items-center justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-1">
              <div className="text-center">
                <MediaBlock
                  className={`h-12 w-12 ${ACCENTS[(i + index) % 5].soft}`}
                />
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1"
                  readOnly
                />
              </div>
              {i < 2 && <span className="text-slate-400">+</span>}
            </div>
          ))}
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="flex border-t border-slate-100 py-1.5">
            <Line className="w-24" />
            <span className="ms-auto text-[9px] font-bold">
              ¥{1200 + i * 600}
            </span>
          </div>
        ))}
        <div className="mt-2 flex items-center">
          <div>
            <div className="text-[8px] text-slate-400">bundle total</div>
            <div className="font-black">¥3,400</div>
          </div>
          <Action dark className="ms-auto">
            Add all
          </Action>
        </div>
      </Frame>
    );
  }
  if (has(spec, "bundle-builder")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-28" />
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>3/5</TinyLabel>
        </div>
        <div className={`mb-2 h-1.5 rounded ${tone.soft}`}>
          <div className={`h-1.5 w-3/5 rounded ${tone.solid}`} />
        </div>
        <div className="rounded-xl border border-dashed border-slate-300 p-2">
          <div className="grid grid-cols-5 gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`flex aspect-square items-center justify-center rounded ${i < 3 ? ACCENTS[(i + index) % 5].soft : "bg-slate-100 text-slate-300"}`}
              >
                {i < 3 ? "" : "+"}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <MediaBlock
              key={i}
              className={`h-10 ${ACCENTS[(i + 1) % 5].soft}`}
            />
          ))}
        </div>
        <Action dark className="mt-2 w-full">
          Complete box
        </Action>
      </Frame>
    );
  }
  if (has(spec, "plan-switch")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="mb-2 flex justify-center gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>Monthly</TinyLabel>
          <TinyLabel>Yearly</TinyLabel>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["Current", "Pro"].map((x, i) => (
            <div
              key={x}
              className={`rounded-xl border bg-white p-2 ${i ? `${tone.border} shadow` : "border-slate-200"}`}
            >
              <div className="flex">
                <span className="text-[10px] font-bold">{x}</span>
                {i === 0 && <TinyLabel className="ms-auto">now</TinyLabel>}
              </div>
              <div className="mt-1 text-lg font-black">¥{980 + i * 500}</div>
              <Line className="mt-2 w-4/5" />
              <Line className="mt-1 w-2/3" />
              <Action dark={i === 1} className="mt-2 w-full px-1">
                {i ? "Switch" : "Keep"}
              </Action>
            </div>
          ))}
        </div>
        <div
          className={`mt-2 rounded-lg p-2 text-[8px] ${tone.soft} ${tone.text}`}
        >
          prorated difference ¥240 · starts today
        </div>
      </Frame>
    );
  }
  if (has(spec, "booking-flow")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <TextLine className="w-24" />
            <div className="mt-2 grid grid-cols-4 gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded py-1 text-center text-[8px] ${i === 2 ? `${tone.solid} text-white` : "bg-slate-100"}`}
                >
                  {i + 8}
                </span>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {["10:00", "13:00"].map((t) => (
                <span
                  key={t}
                  className="rounded border border-slate-200 py-1 text-center text-[8px]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <Field label="Name" />
            <div className="mt-2">
              <Field label="Guests" />
            </div>
            <div className="mt-3 rounded-lg bg-slate-50 p-2">
              <div className="flex justify-between text-[8px]">
                <span>Total</span>
                <b>¥6,800</b>
              </div>
            </div>
            <Action dark className="mt-2 w-full">
              Book
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "gift-card-purchase")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-[1fr_112px] gap-3">
          <div>
            <Field label="Amount" />
            <div className="mt-2">
              <Field label="Recipient" />
            </div>
            <div className="mt-2">
              <Field label="Message" />
            </div>
            <Action dark className="mt-3 w-full">
              Purchase
            </Action>
          </div>
          <div
            className={`flex h-32 flex-col justify-between rounded-xl p-3 text-white shadow ${tone.solid}`}
          >
            <TinyLabel tone="bg-white/20 text-white">GIFT</TinyLabel>
            <div>
              <div className="text-xl font-black">¥5,000</div>
              <Line className="mt-2 w-16 bg-white/60" />
            </div>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "shopping-cart-editorial")) {
    return (
      <Frame className="bg-white p-4">
        <div className="flex items-start gap-3">
          <MediaBlock className={`h-20 w-16 ${tone.soft}`} />
          <div className="flex-1">
            <Line className="w-3/4" />
            <Line className="mt-1 w-1/2" />
            <div className="mt-2 flex h-6 w-14 items-center justify-center rounded-full border border-slate-200 text-[9px]">
              1 − +
            </div>
          </div>
          <div className="text-right font-bold">¥12,800</div>
        </div>
        <div className="mt-4 border-t border-slate-200 pt-3">
          <div className="flex justify-between text-[9px]">
            <span>Subtotal</span>
            <b>¥12,800</b>
          </div>
          <div className="mt-1 flex justify-between text-[9px] text-slate-400">
            <span>Shipping</span>
            <span>free</span>
          </div>
          <div className="mt-2 h-8 rounded bg-slate-50 px-2 py-1 text-[8px] text-slate-400">
            order note…
          </div>
          <Action dark className="mt-3 w-full">
            Checkout
          </Action>
        </div>
      </Frame>
    );
  }
  if (has(spec, "checkout-subscription")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-[1fr_108px] gap-2">
          <div className="rounded-lg bg-white p-3">
            <div className="mb-2 flex gap-1">
              <TinyLabel tone={`${tone.solid} text-white`}>Monthly</TinyLabel>
              <TinyLabel>Yearly</TinyLabel>
            </div>
            <div
              className={`mb-2 rounded-lg border ${tone.border} ${tone.soft} p-2`}
            >
              <div className="flex">
                <span className="text-[10px] font-bold">Pro</span>
                <span className="ms-auto font-black">¥980</span>
              </div>
              <Line className="mt-1 w-3/4" />
            </div>
            <Field label="Email" />
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Field label="Card" />
              <Field label="CVC" />
            </div>
          </div>
          <div className="h-fit rounded-lg border border-slate-200 bg-white p-3">
            <TextLine className="w-16" />
            <div className="my-2 flex justify-between text-[8px]">
              <span>Today</span>
              <b>¥980</b>
            </div>
            <div className="my-2 flex justify-between text-[8px] text-slate-400">
              <span>Next</span>
              <span>Jan 1</span>
            </div>
            <Action dark className="w-full">
              Subscribe
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-3">
      <div className="grid grid-cols-[1fr_110px] gap-2">
        <div className="rounded-lg bg-white p-3">
          {has(spec, "frequently") ? (
            <div className="mb-3 flex items-center justify-center gap-1">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-1">
                  <MediaBlock
                    className={`h-10 w-10 ${ACCENTS[(i + index) % 5].soft}`}
                  />
                  {i < 2 && <span className="text-slate-400">+</span>}
                </div>
              ))}
            </div>
          ) : (
            <div className="mb-3 flex items-center gap-2">
              <MediaBlock className={`h-12 w-12 ${tone.soft}`} />
              <div className="flex-1">
                <Line className="w-3/4" />
                <Line className="mt-1 w-1/2" />
              </div>
              <div className="flex h-6 w-12 items-center justify-center rounded border border-slate-200 text-[9px]">
                1 − +
              </div>
            </div>
          )}
          <Field label="Email" />
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Field label="Date" />
            <Field label="Option" />
          </div>
        </div>
        <div className="h-fit rounded-lg border border-slate-200 bg-white p-3">
          <TextLine className="w-16" />
          <div className="my-2 space-y-1">
            <div className="flex justify-between">
              <Line className="w-10" />
              <Line className="w-6" />
            </div>
            <div className="flex justify-between">
              <Line className="w-12" />
              <Line className="w-8" />
            </div>
          </div>
          <div className={`my-2 h-1 rounded ${tone.soft}`}>
            <div className={`h-1 w-2/3 rounded ${tone.solid}`} />
          </div>
          <Action dark className="w-full">
            Pay
          </Action>
        </div>
      </div>
    </Frame>
  );
}

function OverlayPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "cookie")) {
    return (
      <Frame className="relative h-44 bg-slate-100">
        <div className="p-4">
          <Line className="w-2/3" />
          <Line className="mt-2 w-1/2" />
        </div>
        <div className="absolute inset-x-3 bottom-3 rounded-xl border border-slate-200 bg-white p-3 shadow-lg">
          <TextLine className="w-32" />
          <Line className="mt-1 w-40" />
          <div className="mt-3 flex gap-2">
            <Action dark>Accept</Action>
            <Action>Reject</Action>
            <Action>Manage</Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "offer-modal-discount")) {
    return (
      <Frame className="relative h-52 bg-slate-200">
        <div className="absolute inset-0 bg-slate-900/45" />
        <div className="absolute inset-x-8 top-3 overflow-hidden rounded-xl bg-white shadow-xl">
          <div
            className={`relative bg-gradient-to-br ${tone.gradient} p-4 text-white`}
          >
            <span className="absolute right-2 top-2 text-white/80">×</span>
            <TinyLabel tone="bg-white/20 text-white">24H ONLY</TinyLabel>
            <div className="mt-2 text-3xl font-black">30% OFF</div>
          </div>
          <div className="p-3">
            <Line className="w-4/5" />
            <div className="mt-2 flex h-8 rounded border border-slate-200" />
            <Action dark className="mt-2 w-full">
              Claim offer
            </Action>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "age-gate")) {
    return (
      <Frame className="relative h-44 bg-slate-900">
        <div className="absolute inset-x-10 top-7 rounded-xl bg-white p-4 text-center">
          <TextLine className="mx-auto w-32" />
          <div className="mt-3 text-3xl font-black text-slate-800">18+</div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Action dark>Yes</Action>
            <Action>No</Action>
          </div>
          <div className="mt-2 text-[8px] text-slate-400">
            verification may be required
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "paywall")) {
    return (
      <Frame className="relative h-44 bg-white">
        <div className="space-y-2 p-4 blur-[1px]">
          <Line />
          <Line />
          <Line className="w-2/3" />
          <div className="h-16 rounded bg-slate-100" />
        </div>
        <div className="absolute inset-x-8 bottom-4 rounded-xl border border-slate-200 bg-white/95 p-3 text-center shadow-xl">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>PREMIUM</TinyLabel>
          <TextLine className="mx-auto mt-2 w-32" />
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="text-xl font-black">¥980</span>
            <span className="text-[8px] text-slate-400">/mo</span>
          </div>
          <Action dark className="mt-2 w-full">
            Unlock
          </Action>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="relative h-44 bg-slate-200">
      <div className="absolute inset-0 bg-slate-900/45" />
      <div className="absolute inset-x-8 top-6 rounded-xl bg-white p-4 shadow-xl">
        <div className="flex">
          <MediaBlock className={`h-24 w-24 ${tone.soft}`} />
          <div className="ms-3 flex-1">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>LIMITED</TinyLabel>
            <TextLine className="mt-2 w-4/5" />
            <Line className="mt-1 w-2/3" />
            <div className="mt-2 h-7 rounded border border-slate-200" />
          </div>
        </div>
        <Action dark className="mt-3">
          Confirm
        </Action>
      </div>
    </Frame>
  );
}

function CarouselPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  const rows = has(spec, "integrations") || index % 2 ? 2 : 1;
  return (
    <Frame className="bg-white py-5">
      <style>{`@keyframes layout-expansion-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <TextLine className="mx-auto mb-4 w-32" />
      {Array.from({ length: rows }).map((_, row) => (
        <div
          key={row}
          className="mb-2 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]"
        >
          <div
            className="flex w-max shrink-0 gap-2 px-2"
            style={{
              animation: `layout-expansion-marquee ${row ? 15 : 12}s linear infinite${row ? " reverse" : ""}`,
            }}
          >
            {[0, 1].map((copy) =>
              ["ALPHA", "BETA", "GAMMA", "DELTA", "OMEGA"].map((x) => (
                <div
                  key={`${copy}-${x}`}
                  className="flex h-10 min-w-20 items-center justify-center rounded-lg border border-slate-200 px-3 text-[9px] font-bold text-slate-500"
                >
                  <span className={`me-1 h-2 w-2 rounded ${tone.solid}`} />
                  {x}
                </div>
              )),
            )}
          </div>
        </div>
      ))}
    </Frame>
  );
}

function MobilePreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "chat-showcase-iphone")) {
    return (
      <Frame className="bg-slate-50 p-4">
        <div className="mx-auto w-36 rounded-[26px] border-[6px] border-slate-900 bg-white p-2 shadow-xl">
          <div className="mx-auto mb-2 h-1.5 w-10 rounded bg-slate-900" />
          <div className="flex h-6 items-center border-b border-slate-100">
            <AvatarDot className={`h-4 w-4 ${tone.solid}`}>A</AvatarDot>
            <Line className="ms-1 w-12" />
          </div>
          <div className="space-y-1.5 py-2">
            <div className="w-4/5 rounded-xl bg-slate-100 p-1.5">
              <Line />
            </div>
            <div className={`ml-auto w-3/5 rounded-xl ${tone.solid} p-1.5`}>
              <Line className="bg-white/80" />
            </div>
            <div className="w-3/5 rounded-xl bg-slate-100 p-1.5">
              <Line />
            </div>
          </div>
          <div className="h-6 rounded-full border border-slate-200" />
        </div>
        <div className="mx-auto mt-3 w-28 rounded-full bg-slate-900 px-3 py-1 text-center text-[8px] font-bold text-white">
          Download
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="grid grid-cols-[1fr_100px] gap-3">
        <div className="flex flex-col justify-center gap-2">
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>APP</TinyLabel>
          <TextLine className="w-4/5" />
          <Line />
          <Line className="w-2/3" />
          <div className="flex gap-2">
            <Action dark>Open</Action>
            <Action>Demo</Action>
          </div>
        </div>
        <div className="rounded-[22px] border-4 border-slate-900 bg-slate-100 p-1.5">
          <div className="mx-auto mb-2 h-1 w-8 rounded bg-slate-900" />
          <div className="space-y-1.5">
            <div className="ml-auto w-4/5 rounded-lg bg-sky-500 p-1.5">
              <Line className="bg-white/80" />
            </div>
            <div className="w-4/5 rounded-lg bg-white p-1.5">
              <Line />
            </div>
            <div className="ml-auto w-3/5 rounded-lg bg-sky-500 p-1.5">
              <Line className="bg-white/80" />
            </div>
            <div className="h-8 rounded-lg bg-white" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

function ProfilePreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "biolink")) {
    return (
      <Frame className="bg-slate-50 p-4">
        <div className="text-center">
          <AvatarDot className={`mx-auto h-12 w-12 ${tone.solid}`}>P</AvatarDot>
          <TextLine className="mx-auto mt-2 w-24" />
          <Line className="mx-auto mt-1 w-20" />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {["Shop", "Video", "Note", "Contact"].map((x, i) => (
            <div
              key={x}
              className="flex items-center rounded-xl bg-white p-2 shadow-xs"
            >
              <IconTile
                className={`${ACCENTS[(i + index) % 5].soft} ${ACCENTS[(i + index) % 5].text}`}
              >
                {x[0]}
              </IconTile>
              <span className="ms-2 text-[9px] font-bold">{x}</span>
              <span className="ms-auto text-slate-400">›</span>
            </div>
          ))}
        </div>
        <Action dark className="mt-3 w-full">
          Latest work
        </Action>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white">
      <div className={`h-16 bg-gradient-to-r ${tone.gradient}`} />
      <div className="px-3 pb-3">
        <AvatarDot
          className={`-mt-5 h-12 w-12 border-4 border-white text-sm ${tone.solid}`}
        >
          P
        </AvatarDot>
        <TextLine className="mt-2 w-24" />
        <Line className="mt-1 w-32" />
        <div className="mt-2 flex gap-3">
          {["120", "4.2k", "380"].map((n) => (
            <div key={n}>
              <div className="text-[11px] font-bold">{n}</div>
              <div className="text-[7px] text-slate-500">posts</div>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="rounded-lg border border-slate-200 p-2">
              <Line className="w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

function ProsePreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "resume")) {
    return (
      <Frame className="bg-white p-4">
        <div className="border-b border-slate-200 pb-2">
          <TextLine className="w-32" />
          <div className="mt-1 flex gap-2">
            <Line className="w-16" />
            <Line className="w-12" />
          </div>
        </div>
        {["Experience", "Skills", "Education"].map((sec, si) => (
          <div key={sec} className="mt-3">
            <div
              className={`text-[8px] font-bold uppercase tracking-widest ${tone.text}`}
            >
              {sec}
            </div>
            {si === 0 ? (
              [0, 1].map((i) => (
                <div key={i} className="mt-2 flex gap-2">
                  <span className={`mt-1 h-2 w-2 rounded-full ${tone.solid}`} />
                  <div className="flex-1">
                    <Line className="w-4/5" />
                    <Line className="mt-1 w-2/3" />
                  </div>
                </div>
              ))
            ) : si === 1 ? (
              <div className="mt-2 flex gap-1">
                {["TS", "UI", "API"].map((x) => (
                  <TinyLabel key={x}>{x}</TinyLabel>
                ))}
              </div>
            ) : (
              <Line className="mt-2 w-3/4" />
            )}
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "blog-post-header")) {
    return (
      <Frame className="bg-white p-4">
        <TinyLabel tone={`${tone.soft} ${tone.text}`}>DESIGN</TinyLabel>
        <div className="mt-2 space-y-1">
          <div className="h-3 w-11/12 rounded bg-slate-300" />
          <div className="h-3 w-3/4 rounded bg-slate-300" />
        </div>
        <div className="mt-3 flex items-center">
          <div className="flex -space-x-1">
            {[0, 1, 2].map((i) => (
              <AvatarDot
                key={i}
                className={`${ACCENTS[i].solid} ring-2 ring-white`}
              >
                {i + 1}
              </AvatarDot>
            ))}
          </div>
          <span className="ms-2 text-[8px] text-slate-400">
            3 authors · 8 min
          </span>
          <span className={`ms-auto text-[9px] ${tone.text}`}>share ↗</span>
        </div>
      </Frame>
    );
  }
  if (has(spec, "blog-post-related")) {
    return (
      <Frame className="bg-white p-4">
        <div className="space-y-1.5">
          <Line />
          <Line />
          <Line className="w-5/6" />
        </div>
        <div className="mt-4 border-t border-slate-200 pt-2">
          <div className="text-[8px] font-bold uppercase text-slate-400">
            Related
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i}>
                <MediaBlock
                  className={`h-10 ${ACCENTS[(i + index) % 5].soft}`}
                />
                <Line className="mt-1 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "project-kickoff")) {
    return (
      <Frame className="bg-white p-4">
        <div className="rounded-lg border border-slate-200 p-3">
          <div className="flex">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>KICKOFF</TinyLabel>
            <TinyLabel
              className="ms-auto"
              tone="bg-emerald-100 text-emerald-700"
            >
              active
            </TinyLabel>
          </div>
          <TextLine className="mt-2 w-40" />
          <div className="mt-3 grid grid-cols-2 gap-2">
            {["Owner", "Due"].map((x) => (
              <div key={x} className="rounded bg-slate-50 p-1.5">
                <div className="text-[7px] uppercase text-slate-400">{x}</div>
                <Line className="mt-1 w-10" />
              </div>
            ))}
          </div>
          <div className="mt-3">
            {["Goals", "Scope", "Milestones"].map((x, i) => (
              <div
                key={x}
                className="flex items-center border-t border-slate-100 py-1.5"
              >
                <span
                  className={`h-3 w-3 rounded border ${i === 0 ? `${tone.border} ${tone.solid}` : "border-slate-300"}`}
                />
                <Line className="ms-2 w-24" />
              </div>
            ))}
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "rich-text-article")) {
    return (
      <Frame className="bg-white p-4">
        <TinyLabel tone={`${tone.soft} ${tone.text}`}>ESSAY</TinyLabel>
        <TextLine className="mt-2 w-4/5" />
        <div className="mt-3 space-y-1.5">
          <Line />
          <Line />
          <div className="my-2 border-l-2 border-slate-300 pl-2">
            <Line className="w-4/5" />
          </div>
          <div className="rounded bg-slate-50 p-2">
            <Line className="w-2/3" />
          </div>
          <div className="text-center text-[7px] text-slate-400">caption</div>
          <Line className="w-2/3" />
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-4">
      <div
        className={has(spec, "toc") ? "grid grid-cols-[1fr_56px] gap-3" : ""}
      >
        <div>
          <TinyLabel tone={`${tone.soft} ${tone.text}`}>GUIDE</TinyLabel>
          <TextLine className="mt-2 w-4/5" />
          <div className="mt-1 flex gap-2">
            <Line className="w-12" />
            <Line className="w-10" />
          </div>
          <div className="mt-3 space-y-1.5">
            <Line />
            <Line />
            <Line className="w-5/6" />
            <div className={`my-2 border-l-2 ${tone.border} ps-2`}>
              <Line className="w-4/5" />
            </div>
            <Line />
            <Line className="w-2/3" />
          </div>
        </div>
        {has(spec, "toc") && (
          <div className="space-y-2 border-l border-slate-200 ps-2">
            <Line className="w-full bg-sky-400" />
            <Line className="w-4/5" />
            <Line className="w-full" />
            <Line className="w-3/5" />
          </div>
        )}
      </div>
    </Frame>
  );
}

function KanbanPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "tracker-board")) {
    return (
      <Frame className="relative bg-slate-50 p-3">
        <div className="grid grid-cols-3 gap-2 pe-20">
          {["Todo", "Doing", "Done"].map((col, ci) => (
            <div key={col} className="rounded-lg bg-slate-100 p-1.5">
              <div className="mb-1 text-[8px] font-bold text-slate-500">
                {col}
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="mb-1.5 rounded-md bg-white p-1.5">
                  <Line className="w-4/5" />
                  <TinyLabel
                    className="mt-1"
                    tone={`${ACCENTS[(ci + i) % 5].soft} ${ACCENTS[(ci + i) % 5].text}`}
                  >
                    ISS
                  </TinyLabel>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-y-2 right-2 w-20 rounded-l-xl border border-slate-200 bg-white p-2 shadow-xl">
          <div className="flex">
            <Line className="w-8" />
            <span className="ms-auto">×</span>
          </div>
          <TinyLabel className="mt-2" tone={`${tone.soft} ${tone.text}`}>
            open
          </TinyLabel>
          <Line className="mt-2 w-full" />
          <Line className="mt-1 w-4/5" />
          <div className="mt-2 flex gap-1">
            <AvatarDot className="h-4 w-4 bg-slate-500" />
            <AvatarDot className={`h-4 w-4 ${tone.solid}`} />
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "roadmap-columns")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="grid grid-cols-3 gap-2">
          {["Now", "Next", "Later"].map((col, ci) => (
            <div key={col} className="rounded-lg bg-slate-100 p-1.5">
              <div className="mb-1 flex">
                <span className="text-[8px] font-bold text-slate-500">
                  {col}
                </span>
                <span className="ms-auto text-[7px] text-slate-400">
                  Q{ci + 1}
                </span>
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="mb-1.5 rounded-md bg-white p-1.5">
                  <TinyLabel
                    tone={`${ACCENTS[(ci + i) % 5].soft} ${ACCENTS[(ci + i) % 5].text}`}
                  >
                    outcome
                  </TinyLabel>
                  <Line className="mt-1 w-4/5" />
                  <div className={`mt-2 h-1 rounded ${tone.soft}`}>
                    <div
                      className={`h-1 rounded ${tone.solid}`}
                      style={{ width: `${70 - ci * 20 - i * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "projects-board")) {
    return (
      <Frame className="bg-slate-50 p-3">
        <div className="mb-2 flex gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>Active</TinyLabel>
          <TinyLabel>All</TinyLabel>
          <TinyLabel className="ms-auto">owner</TinyLabel>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["Proposal", "Active", "Complete"].map((col, ci) => (
            <div key={col} className="rounded-lg bg-slate-100 p-1.5">
              <div className="mb-1 text-[8px] font-bold text-slate-500">
                {col}
              </div>
              {[0, 1].map((i) => (
                <div key={i} className="mb-1.5 rounded-md bg-white p-1.5">
                  <Line className="w-4/5" />
                  <div className="mt-1 flex justify-between">
                    <span className="text-[7px] font-bold">
                      ¥{80 + i * 40}k
                    </span>
                    <AvatarDot className="h-4 w-4 bg-slate-500" />
                  </div>
                  <div className="mt-1 text-[7px] text-slate-400">
                    due {ci + i + 3}/12
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-slate-50 p-3">
      <div className="mb-2 flex gap-1">
        <TinyLabel tone={`${tone.solid} text-white`}>Active</TinyLabel>
        <TinyLabel>All</TinyLabel>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["Now", "Next", "Later"].map((col, ci) => (
          <div key={col} className="rounded-lg bg-slate-100 p-1.5">
            <div className="mb-1 text-[8px] font-bold text-slate-500">
              {col}
            </div>
            {[0, 1].map((i) => (
              <div
                key={i}
                className="mb-1.5 rounded-md bg-white p-1.5 shadow-xs"
              >
                <Line className="w-4/5" />
                <div className="mt-1 flex justify-between">
                  <TinyLabel
                    tone={`${ACCENTS[(ci + i) % 5].soft} ${ACCENTS[(ci + i) % 5].text}`}
                  >
                    P{i + 1}
                  </TinyLabel>
                  <AvatarDot className="h-4 w-4 bg-slate-500" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function CalendarPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "calendar-widget-week")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-20" />
          <TinyLabel className="ms-auto" tone={`${tone.soft} ${tone.text}`}>
            July
          </TinyLabel>
        </div>
        <div className="mb-2 grid grid-cols-7 gap-1">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <div
              key={`${d}-${i}`}
              className={`rounded-lg py-1.5 text-center ${i === 2 ? `${tone.solid} text-white` : "bg-slate-100 text-slate-500"}`}
            >
              <div className="text-[7px]">{d}</div>
              <div className="text-[10px] font-bold">{8 + i}</div>
            </div>
          ))}
        </div>
        {["Standup", "Design sync"].map((x, i) => (
          <div
            key={x}
            className="mb-1.5 flex items-center rounded-lg border border-slate-200 p-1.5"
          >
            <span
              className={`h-6 w-1 rounded ${ACCENTS[(i + index) % 5].solid}`}
            />
            <div className="ms-2 flex-1">
              <div className="text-[9px] font-bold">{x}</div>
              <div className="text-[7px] text-slate-400">{9 + i * 2}:00</div>
            </div>
            <AvatarDot
              className={`h-4 w-4 ${ACCENTS[(i + index) % 5].solid}`}
            />
          </div>
        ))}
      </Frame>
    );
  }
  if (has(spec, "scheduling-weekly", "calendar-widget-week")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-20" />
          <TinyLabel className="ms-auto" tone={`${tone.soft} ${tone.text}`}>
            week
          </TinyLabel>
        </div>
        <div className="grid grid-cols-[28px_repeat(5,1fr)] gap-1 text-[7px]">
          <div />
          {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
            <div key={d} className="text-center font-bold text-slate-500">
              {d}
            </div>
          ))}
          {[9, 10, 11].map((h, ri) => (
            <div key={h} className="contents">
              <div className="py-2 text-slate-400">{h}</div>
              {[0, 1, 2, 3, 4].map((c) => (
                <div key={c} className="relative h-8 rounded bg-slate-50">
                  {(ri + c) % 3 === 0 && (
                    <div
                      className={`absolute inset-x-1 rounded ${ACCENTS[(ri + c) % 5].solid} opacity-80`}
                      style={{ top: 2, height: 16 + (c % 2) * 8 }}
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-2 text-center text-[8px] text-slate-400">
          drag to paint availability
        </div>
      </Frame>
    );
  }
  if (has(spec, "tracker-calendar")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <TextLine className="w-24" />
          <TinyLabel className="ms-auto">sprint 24</TinyLabel>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 21 }).map((_, i) => (
            <div
              key={i}
              className="min-h-7 rounded border border-slate-100 p-0.5 text-[6px] text-slate-400"
            >
              {i + 1}
              {(i === 4 || i === 11 || i === 16) && (
                <div
                  className={`mt-1 truncate rounded px-0.5 text-white ${ACCENTS[(i + index) % 5].solid}`}
                >
                  ISS-{20 + i}
                </div>
              )}
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "availability-slot-picker")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[1fr_86px] gap-2">
          <div>
            <div className="grid grid-cols-5 gap-1">
              {Array.from({ length: 15 }).map((_, i) => (
                <span
                  key={i}
                  className={`rounded py-1 text-center text-[8px] ${i === 6 ? `${tone.solid} text-white` : "bg-slate-100"}`}
                >
                  {i + 3}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-1">
            {["09:00", "10:30", "14:00"].map((t, i) => (
              <div
                key={t}
                className={`rounded border py-1 text-center text-[8px] ${i === 1 ? `${tone.border} ${tone.soft}` : "border-slate-200"}`}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <Action dark className="mt-2 w-full">
          Continue
        </Action>
      </Frame>
    );
  }
  if (has(spec, "gantt")) {
    return (
      <Frame className="bg-white p-3">
        <div className="grid grid-cols-[52px_1fr] gap-1 text-[7px]">
          <div />
          <div className="grid grid-cols-6 text-center text-slate-400">
            {[9, 10, 11, 12, 13, 14].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          {["Room A", "Room B", "Room C"].map((r, ri) => (
            <div key={r} className="contents">
              <div className="py-2 font-semibold text-slate-500">{r}</div>
              <div className="relative h-8 rounded bg-slate-100">
                <div
                  className={`absolute top-1 h-6 rounded ${ACCENTS[(ri + 1) % 5].solid}`}
                  style={{ left: `${10 + ri * 18}%`, width: `${34 + ri * 4}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="mb-2 flex items-center justify-between">
        <TextLine className="w-20" />
        <TinyLabel tone={`${tone.soft} ${tone.text}`}>July</TinyLabel>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className={`flex aspect-square flex-col rounded border p-0.5 text-[7px] ${i === 10 ? `${tone.border} ${tone.soft}` : "border-slate-100"}`}
          >
            <span
              className={i === 10 ? `font-bold ${tone.text}` : "text-slate-500"}
            >
              {i + 1}
            </span>
            {i % 6 === 1 && (
              <span className={`mt-auto h-1 rounded ${tone.solid}`} />
            )}
            {has(spec, "pricing") && (
              <span className="mt-auto text-[6px] text-emerald-600">
                ${80 + i}
              </span>
            )}
          </div>
        ))}
      </div>
      {has(spec, "slot") && (
        <div className="mt-2 grid grid-cols-3 gap-1">
          {["10:00", "11:30", "14:00"].map((t) => (
            <div
              key={t}
              className="rounded border border-slate-200 py-1 text-center text-[8px] font-semibold"
            >
              {t}
            </div>
          ))}
        </div>
      )}
    </Frame>
  );
}

function ChartPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  if (has(spec, "chart-comparison")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <div>
            <Line className="w-16" />
            <div className={`text-lg font-black ${tone.text}`}>2 series</div>
          </div>
          <div className="ms-auto flex gap-2">
            <TinyLabel tone={`${tone.soft} ${tone.text}`}>A</TinyLabel>
            <TinyLabel>B</TinyLabel>
          </div>
        </div>
        <div className="flex h-24 items-end justify-around rounded-lg border border-slate-200 bg-slate-50 px-3 pb-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-end gap-1">
              <div
                className={`w-4 rounded-t ${tone.solid}`}
                style={{ height: `${24 + i * 8}px` }}
              />
              <div
                className="w-4 rounded-t bg-slate-400"
                style={{ height: `${58 - i * 5}px` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[7px] text-slate-400">
          <span>Q1</span>
          <span>Q2</span>
          <span>Q3</span>
          <span>Q4</span>
          <span>Q5</span>
        </div>
      </Frame>
    );
  }
  if (has(spec, "chart-metric")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex gap-1">
          <TinyLabel tone={`${tone.solid} text-white`}>Revenue</TinyLabel>
          <TinyLabel>Users</TinyLabel>
          <TinyLabel>Cost</TinyLabel>
        </div>
        <div className="rounded-lg border border-slate-200 p-3">
          <div className="flex items-end justify-between">
            <div className={`text-2xl font-black ${tone.text}`}>¥1.2m</div>
            <TinyLabel tone="bg-emerald-100 text-emerald-700">+18%</TinyLabel>
          </div>
          <svg viewBox="0 0 260 60" className="mt-2 h-14 w-full">
            <path
              d="M0 45 C35 40 45 18 80 25 C120 34 140 8 180 17 C210 24 230 20 260 8"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </Frame>
    );
  }
  if (has(spec, "metrics-traffic")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <div>
            <Line className="w-14" />
            <div className={`text-xl font-bold ${tone.text}`}>128k</div>
          </div>
          <TinyLabel className="ms-auto" tone="bg-emerald-100 text-emerald-700">
            +12%
          </TinyLabel>
        </div>
        <svg
          viewBox="0 0 300 80"
          className="h-20 w-full rounded-lg border border-slate-200 bg-slate-50"
        >
          <path
            d="M0 62 C40 58 45 30 80 38 C120 46 125 18 165 26 C205 34 220 48 300 18 L300 80 L0 80 Z"
            fill="rgba(14,165,233,.18)"
          />
          <path
            d="M0 62 C40 58 45 30 80 38 C120 46 125 18 165 26 C205 34 220 48 300 18"
            fill="none"
            stroke="#0ea5e9"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <div className="mt-2">
          <div className="h-1 rounded bg-slate-200">
            <div className={`h-1 w-2/3 rounded ${tone.solid}`} />
          </div>
          <div className="mt-1 flex justify-between text-[7px] text-slate-400">
            <span>Mar 1</span>
            <span>Mar 30</span>
          </div>
        </div>
      </Frame>
    );
  }
  if (has(spec, "maps-analytics")) {
    return (
      <Frame className="bg-white p-3">
        <div className="mb-2 flex">
          <div>
            <Line className="w-14" />
            <div className={`text-lg font-bold ${tone.text}`}>128k</div>
          </div>
          <TinyLabel className="ms-auto" tone="bg-emerald-100 text-emerald-700">
            live
          </TinyLabel>
        </div>
        <div className="relative h-24 rounded-lg border border-slate-200 bg-sky-50">
          <svg viewBox="0 0 300 100" className="h-full w-full">
            <path
              d="M38 34 Q82 6 135 30 T260 34"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="4"
            />
            <path
              d="M42 69 Q95 42 151 65 T267 58"
              fill="none"
              stroke="#818cf8"
              strokeWidth="2"
              strokeDasharray="4"
            />
          </svg>
          {[
            [38, 34],
            [135, 30],
            [260, 34],
            [42, 69],
            [151, 65],
          ].map(([x, y]) => (
            <span
              key={`${x}-${y}`}
              className={`absolute h-2 w-2 rounded-full ${tone.solid}`}
              style={{ left: `${x / 3}%`, top: `${y}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          {["JP", "US", "EU"].map((x) => (
            <TinyLabel key={x}>{x}</TinyLabel>
          ))}
        </div>
      </Frame>
    );
  }
  if (has(spec, "heatmap")) {
    return (
      <Frame className="bg-white p-3">
        <TextLine className="mb-2 w-28" />
        <div className="grid grid-cols-10 gap-1 rounded-lg bg-sky-50 p-3">
          {Array.from({ length: 60 }).map((_, i) => (
            <span
              key={i}
              className={`aspect-square rounded-full ${i % 7 === 0 ? "bg-rose-500" : i % 5 === 0 ? "bg-orange-400" : "bg-sky-200"}`}
            />
          ))}
        </div>
        <div className="mt-2 flex justify-end gap-1">
          <TinyLabel>low</TinyLabel>
          <TinyLabel tone="bg-rose-100 text-rose-700">high</TinyLabel>
        </div>
      </Frame>
    );
  }
  return (
    <Frame className="bg-white p-3">
      <div className="mb-2 flex items-end justify-between">
        <div>
          <Line className="mb-1 w-14" />
          <div className={`text-xl font-bold ${tone.text}`}>128k</div>
        </div>
        <TinyLabel tone="bg-emerald-100 text-emerald-700">+12%</TinyLabel>
      </div>
      <svg
        viewBox="0 0 300 90"
        className="h-24 w-full rounded-lg border border-slate-200 bg-slate-50"
      >
        <path
          d="M0 70 C40 65 45 35 80 42 C120 50 125 20 165 28 C205 36 220 55 300 20 L300 90 L0 90 Z"
          fill="rgba(14,165,233,.18)"
        />
        <path
          d="M0 70 C40 65 45 35 80 42 C120 50 125 20 165 28 C205 36 220 55 300 20"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <div className="mt-2 flex gap-1">
        <TinyLabel tone="bg-slate-900 text-white">30d</TinyLabel>
        <TinyLabel>90d</TinyLabel>
        <TinyLabel>1y</TinyLabel>
      </div>
    </Frame>
  );
}

function ChatPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  const tone = accent(index);
  return (
    <Frame className="flex h-44 flex-col bg-white">
      <div className="flex h-9 items-center gap-2 border-b border-slate-200 px-3">
        <AvatarDot className={tone.solid}>AI</AvatarDot>
        <Line className="w-20" />
        <span className={`ms-auto h-2 w-2 rounded-full ${tone.solid}`} />
      </div>
      <div className="flex-1 space-y-2 overflow-hidden p-3">
        <div className="w-4/5 rounded-lg bg-slate-100 p-2">
          <Line />
          <Line className="mt-1 w-2/3" />
        </div>
        <div className={`ms-auto w-3/5 rounded-lg ${tone.solid} p-2`}>
          <Line className="bg-white/75" />
        </div>
        {has(spec, "inbox") && (
          <div className="flex gap-1">
            <TinyLabel>summarize</TinyLabel>
            <TinyLabel>draft</TinyLabel>
          </div>
        )}
      </div>
      <div className="border-t border-slate-200 p-2">
        <div className="flex h-8 items-center rounded-full border border-slate-200 px-3">
          <Line className="w-2/3" />
          <span className={`ms-auto ${tone.text}`}>➤</span>
        </div>
      </div>
    </Frame>
  );
}

function LayoutExpansionPreview({
  spec,
  index,
}: {
  spec: LayoutExpansionSpec;
  index: number;
}) {
  switch (spec.layout) {
    case "hero":
      return <HeroPreview spec={spec} index={index} />;
    case "grid":
      return <GridPreview spec={spec} index={index} />;
    case "dashboard":
      return <DashboardPreview spec={spec} index={index} />;
    case "form":
      return <FormPreview spec={spec} index={index} />;
    case "table":
      return <TablePreview spec={spec} index={index} />;
    case "media":
      return <MediaPreview spec={spec} index={index} />;
    case "split":
      return <SplitPreview spec={spec} index={index} />;
    case "shell":
      return <ShellPreview spec={spec} index={index} />;
    case "auth":
      return <AuthPreview spec={spec} index={index} />;
    case "rows":
      return <RowsPreview spec={spec} index={index} />;
    case "comparison":
      return <ComparisonPreview spec={spec} index={index} />;
    case "timeline":
      return <TimelinePreview spec={spec} index={index} />;
    case "checkout":
      return <CheckoutPreview spec={spec} index={index} />;
    case "overlay":
      return <OverlayPreview spec={spec} index={index} />;
    case "carousel":
      return <CarouselPreview spec={spec} index={index} />;
    case "mobile":
      return <MobilePreview spec={spec} index={index} />;
    case "profile":
      return <ProfilePreview spec={spec} index={index} />;
    case "prose":
      return <ProsePreview spec={spec} index={index} />;
    case "kanban":
      return <KanbanPreview spec={spec} index={index} />;
    case "calendar":
      return <CalendarPreview spec={spec} index={index} />;
    case "chart":
      return <ChartPreview spec={spec} index={index} />;
    case "chat":
      return <ChatPreview spec={spec} index={index} />;
  }
}

export const LAYOUT_EXPANSION_PREVIEWS: Record<string, () => React.ReactNode> =
  Object.fromEntries(
    LAYOUT_EXPANSION_SPECS.map((spec, index) => [
      `nl2-${spec.slug}`,
      function LayoutExpansionQuestionPreview() {
        return <LayoutExpansionPreview spec={spec} index={index} />;
      },
    ]),
  );
