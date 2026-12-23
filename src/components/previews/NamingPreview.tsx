import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileText,
  Home,
  Inbox,
  Search,
  Settings,
  Share2,
  Upload,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { GENERATED_NAMING_ADDITION_PREVIEWS } from './generated';
import { NamingPreviewExtra } from './NamingPreviewExtra';

interface NamingPreviewProps {
  id: string;
}

function Frame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-[380px] mx-auto bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs ${className}`}>
      {children}
    </div>
  );
}

export function NamingPreview({ id }: NamingPreviewProps) {
  const [toggleOn, setToggleOn] = useState(true);
  const [accordionOpen, setAccordionOpen] = useState<number>(0);
  const [activeSeg, setActiveSeg] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [sliderVal, setSliderVal] = useState(62);
  const [chips, setChips] = useState<string[]>(['デザイン', 'モバイル']);
  const [slideIdx, setSlideIdx] = useState(0);

  switch (id) {
    case 'n-bento-grid':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="grid grid-cols-3 grid-rows-3 gap-2 h-[196px]">
            <div className="col-span-2 row-span-2 rounded-lg bg-slate-900 p-3 flex flex-col justify-between text-white">
              <div className="w-7 h-7 rounded-md bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-sm bg-sky-400" />
              </div>
              <div>
                <div className="h-2.5 w-20 bg-white/85 rounded mb-1.5" />
                <div className="h-2 w-28 bg-white/35 rounded" />
              </div>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 p-2.5 flex flex-col justify-between">
              <div className="text-[11px] font-semibold text-sky-600 tabular-nums">99.9%</div>
              <div className="h-1.5 w-10 bg-slate-200 rounded" />
            </div>
            <div className="rounded-lg bg-sky-50 border border-sky-100 p-2.5 flex items-end">
              <div className="flex items-end gap-1 w-full h-10">
                <div className="flex-1 bg-sky-300 rounded-t h-[40%]" />
                <div className="flex-1 bg-sky-400 rounded-t h-[75%]" />
                <div className="flex-1 bg-sky-600 rounded-t h-[100%]" />
              </div>
            </div>
            <div className="rounded-lg bg-white border border-slate-200 p-2.5 flex flex-col justify-center gap-1.5">
              <div className="h-2 w-8 bg-slate-300 rounded" />
              <div className="h-1.5 w-12 bg-slate-200 rounded" />
            </div>
            <div className="col-span-2 rounded-lg bg-white border border-slate-200 p-2.5 flex items-center justify-between gap-3">
              <div className="space-y-1.5 flex-1">
                <div className="h-2 w-24 bg-slate-700 rounded" />
                <div className="h-1.5 w-32 bg-slate-200 rounded" />
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-100 shrink-0" />
            </div>
          </div>
        </Frame>
      );

    case 'n-masonry-grid':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="grid grid-cols-3 gap-2 items-start">
            <div className="space-y-2">
              <div className="h-24 rounded-lg bg-sky-100 border border-sky-200/70 p-2 flex items-end">
                <div className="h-1.5 w-10 bg-sky-500/50 rounded" />
              </div>
              <div className="h-16 rounded-lg bg-white border border-slate-200 p-2 flex items-end">
                <div className="h-1.5 w-8 bg-slate-300 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-14 rounded-lg bg-white border border-slate-200 p-2 flex items-end">
                <div className="h-1.5 w-9 bg-slate-300 rounded" />
              </div>
              <div className="h-28 rounded-lg bg-slate-800 p-2 flex items-end">
                <div className="h-1.5 w-12 bg-white/40 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-20 rounded-lg bg-emerald-50 border border-emerald-200/70 p-2 flex items-end">
                <div className="h-1.5 w-10 bg-emerald-500/50 rounded" />
              </div>
              <div className="h-22 rounded-lg bg-white border border-slate-200 p-2 flex items-end">
                <div className="h-1.5 w-11 bg-slate-300 rounded" />
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-holy-grail':
      return (
        <Frame>
          <div className="flex flex-col h-[196px]">
            <div className="h-9 bg-slate-900 px-3 flex items-center justify-between text-[11px] text-white font-medium">
              <span>Brand</span>
              <div className="flex gap-2">
                <span className="h-1.5 w-6 bg-white/50 rounded" />
                <span className="h-1.5 w-6 bg-white/50 rounded" />
              </div>
            </div>
            <div className="flex-1 flex min-h-0">
              <div className="w-[22%] bg-slate-100 border-r border-slate-200 p-2 space-y-2">
                <div className="h-2 w-full bg-sky-500/70 rounded" />
                <div className="h-2 w-4/5 bg-slate-300 rounded" />
                <div className="h-2 w-3/4 bg-slate-300 rounded" />
              </div>
              <div className="flex-1 p-3 space-y-2 bg-white">
                <div className="h-2.5 w-24 bg-slate-800 rounded" />
                <div className="h-1.5 w-full bg-slate-200 rounded" />
                <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
                <div className="h-12 w-full bg-slate-50 border border-slate-200 rounded-md mt-2" />
              </div>
              <div className="w-[22%] bg-slate-50 border-l border-slate-200 p-2 space-y-2">
                <div className="h-1.5 w-4/5 bg-slate-300 rounded" />
                <div className="h-1.5 w-full bg-slate-200 rounded" />
                <div className="h-1.5 w-2/3 bg-slate-200 rounded" />
              </div>
            </div>
            <div className="h-7 bg-slate-100 border-t border-slate-200 px-3 flex items-center justify-center">
              <div className="h-1.5 w-20 bg-slate-300 rounded" />
            </div>
          </div>
        </Frame>
      );

    case 'n-split-screen':
      return (
        <Frame>
          <div className="grid grid-cols-2 h-[186px]">
            <div className="bg-slate-900 p-4 flex flex-col justify-between text-white">
              <div className="h-2 w-10 bg-sky-400 rounded" />
              <div className="space-y-1.5">
                <div className="h-2.5 w-24 bg-white/90 rounded" />
                <div className="h-2 w-20 bg-white/40 rounded" />
              </div>
            </div>
            <div className="bg-white p-4 flex flex-col justify-center gap-2.5">
              <div className="h-2.5 w-16 bg-slate-800 rounded" />
              <div className="h-7 rounded-md border border-slate-200 bg-slate-50" />
              <div className="h-7 rounded-md border border-slate-200 bg-slate-50" />
              <div className="h-7 rounded-md bg-sky-600" />
            </div>
          </div>
        </Frame>
      );

    case 'n-sticky-header':
      return (
        <Frame>
          <div className="h-[190px] overflow-hidden relative bg-slate-50">
            <div className="relative z-10 h-11 bg-white/90 backdrop-blur border-b border-slate-200 px-3 flex items-center justify-between shadow-2xs">
              <div className="text-[11px] font-semibold text-slate-900">App</div>
              <div className="flex items-center gap-2.5 text-[10px] text-slate-600">
                <span>製品</span>
                <span>料金</span>
                <span className="px-2 py-0.5 rounded bg-sky-600 text-white">開始</span>
              </div>
            </div>
            <div className="p-3 space-y-2.5 -mt-2 opacity-80">
              <div className="h-2 w-20 bg-slate-300 rounded" />
              <div className="h-14 rounded-lg bg-white border border-slate-200 p-2.5 space-y-1.5">
                <div className="h-2 w-32 bg-slate-700 rounded" />
                <div className="h-1.5 w-full bg-slate-200 rounded" />
              </div>
              <div className="h-14 rounded-lg bg-white border border-slate-200 p-2.5 space-y-1.5">
                <div className="h-2 w-28 bg-slate-700 rounded" />
                <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
              </div>
              <div className="h-14 rounded-lg bg-white border border-slate-200 p-2.5" />
            </div>
          </div>
        </Frame>
      );

    case 'n-sidebar-shell':
      return (
        <Frame>
          <div className="flex h-[188px]">
            <aside className="w-[34%] bg-slate-900 text-slate-300 p-2.5 flex flex-col gap-1.5 text-[10px]">
              <div className="text-white font-semibold px-1.5 pb-1.5 mb-1 border-b border-white/10">Studio</div>
              <div className="flex items-center gap-1.5 px-1.5 py-1.5 rounded bg-white/10 text-white">
                <Home className="w-3 h-3 shrink-0" />
                <span className="truncate">概要</span>
              </div>
              <div className="flex items-center gap-1.5 px-1.5 py-1.5 rounded">
                <Inbox className="w-3 h-3 shrink-0" />
                <span className="truncate">受信</span>
              </div>
              <div className="flex items-center gap-1.5 px-1.5 py-1.5 rounded">
                <FileText className="w-3 h-3 shrink-0" />
                <span className="truncate">文書</span>
              </div>
              <div className="flex items-center gap-1.5 px-1.5 py-1.5 rounded mt-auto">
                <Settings className="w-3 h-3 shrink-0" />
                <span className="truncate">設定</span>
              </div>
            </aside>
            <main className="flex-1 bg-slate-50 p-3 flex flex-col gap-2">
              <div className="h-3 w-20 bg-slate-800 rounded" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-14 rounded-lg bg-white border border-slate-200" />
                <div className="h-14 rounded-lg bg-white border border-slate-200" />
              </div>
              <div className="flex-1 rounded-lg bg-white border border-slate-200" />
            </main>
          </div>
        </Frame>
      );

    case 'n-master-detail':
      return (
        <Frame>
          <div className="flex h-[186px]">
            <div className="w-[42%] border-r border-slate-200 divide-y divide-slate-100">
              {[
                { name: 'デザイン確認', active: true },
                { name: '週次ミーティング', active: false },
                { name: '仕様書レビュー', active: false },
                { name: 'リリース手順', active: false },
              ].map((item) => (
                <div
                  key={item.name}
                  className={`p-2.5 text-[10px] ${item.active ? 'bg-sky-50 text-sky-900 font-semibold' : 'bg-white text-slate-600'}`}
                >
                  <div className="truncate">{item.name}</div>
                  <div className="h-1.5 w-14 bg-slate-200 rounded mt-1" />
                </div>
              ))}
            </div>
            <div className="flex-1 p-3 bg-white flex flex-col gap-2">
              <div className="text-[11px] font-semibold text-slate-900">デザイン確認</div>
              <div className="text-[9px] text-slate-400">10:24 · 田中</div>
              <div className="space-y-1.5 mt-1">
                <div className="h-1.5 w-full bg-slate-200 rounded" />
                <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
                <div className="h-1.5 w-3/4 bg-slate-200 rounded" />
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-breadcrumb':
      return (
        <Frame className="p-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <span className="hover:text-slate-900 underline decoration-slate-300 underline-offset-2">ホーム</span>
            <span className="text-slate-300">/</span>
            <span className="hover:text-slate-900 underline decoration-slate-300 underline-offset-2">設定</span>
            <span className="text-slate-300">/</span>
            <span className="hover:text-slate-900 underline decoration-slate-300 underline-offset-2">通知</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-900 font-medium">メール配信</span>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
            <div className="text-sm font-semibold text-slate-900">メール配信</div>
            <div className="h-2 w-4/5 bg-slate-200 rounded" />
            <div className="h-2 w-3/5 bg-slate-100 rounded" />
          </div>
        </Frame>
      );

    case 'n-segmented-control':
      return (
        <Frame className="p-5 flex flex-col items-center gap-4">
          <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/80">
            {['日別', '週別', '月別'].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveSeg(idx)}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap ${
                  activeSeg === idx ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="text-[11px] text-slate-400">タップして切替できます</div>
        </Frame>
      );

    case 'n-stepper':
      return (
        <Frame className="p-5">
          <div className="flex items-center justify-between gap-2">
            {[
              { num: 1, label: '入力', state: 'done' },
              { num: 2, label: '確認', state: 'current' },
              { num: 3, label: '完了', state: 'todo' },
            ].map((step, i) => (
              <div key={step.num} className="flex items-center flex-1 last:flex-none gap-2">
                <div className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                      step.state === 'done'
                        ? 'bg-emerald-600 text-white'
                        : step.state === 'current'
                          ? 'bg-sky-600 text-white ring-4 ring-sky-100'
                          : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}
                  >
                    {step.state === 'done' ? <Check className="w-3.5 h-3.5" /> : step.num}
                  </div>
                  <span
                    className={`text-[11px] whitespace-nowrap ${
                      step.state === 'current' ? 'text-slate-900 font-semibold' : 'text-slate-500'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`h-0.5 flex-1 -mt-5 rounded ${i === 0 ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                )}
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-bottom-nav':
      return (
        <Frame className="bg-slate-50 max-w-[260px]">
          <div className="h-32 p-3 space-y-2">
            <div className="h-2.5 w-20 bg-slate-300 rounded" />
            <div className="h-12 bg-white border border-slate-200 rounded-lg" />
            <div className="h-10 bg-white border border-slate-200 rounded-lg" />
          </div>
          <div className="grid grid-cols-4 h-14 bg-white border-t border-slate-200 text-[10px]">
            {[
              { icon: Home, label: 'ホーム', active: true },
              { icon: Search, label: '探す', active: false },
              { icon: Bell, label: '通知', active: false },
              { icon: User, label: 'マイ', active: false },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex flex-col items-center justify-center gap-0.5 ${
                  item.active ? 'text-sky-600 font-semibold' : 'text-slate-500'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-underline-tabs':
      return (
        <Frame className="p-4">
          <div className="flex items-center gap-5 border-b border-slate-200">
            {['概要', 'メンバー', '履歴'].map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`pb-2.5 text-xs font-medium -mb-px border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === idx
                    ? 'border-sky-600 text-sky-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="pt-4 space-y-2">
            <div className="h-2 w-2/3 bg-slate-200 rounded" />
            <div className="h-2 w-1/2 bg-slate-100 rounded" />
          </div>
        </Frame>
      );

    case 'n-pagination':
      return (
        <Frame className="p-5 flex items-center justify-center gap-1.5 tabular-nums">
          <span className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-400">
            <ChevronLeft className="w-4 h-4" />
          </span>
          <span className="w-8 h-8 rounded-md bg-sky-600 text-white text-xs font-semibold flex items-center justify-center">
            1
          </span>
          <span className="w-8 h-8 rounded-md text-slate-700 text-xs font-medium flex items-center justify-center">
            2
          </span>
          <span className="w-8 h-8 rounded-md text-slate-700 text-xs font-medium flex items-center justify-center">
            3
          </span>
          <span className="px-1 text-slate-400 text-xs">…</span>
          <span className="w-8 h-8 rounded-md text-slate-700 text-xs font-medium flex items-center justify-center">
            12
          </span>
          <span className="w-8 h-8 rounded-md border border-slate-200 flex items-center justify-center text-slate-600">
            <ChevronRight className="w-4 h-4" />
          </span>
        </Frame>
      );

    case 'n-command-palette':
      return (
        <Frame className="bg-slate-900/10 p-3">
          <div className="bg-white border border-slate-200 rounded-xl shadow-md overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100">
              <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="text-xs text-slate-400 flex-1">操作やページを検索…</span>
              <span className="font-mono text-[10px] text-slate-400">ESC</span>
            </div>
            <div className="p-1.5 space-y-0.5 text-xs">
              <div className="flex items-center justify-between px-2.5 py-2 rounded-md bg-sky-50 text-sky-900 font-medium">
                <span>新規ファイルを作成</span>
                <span className="font-mono text-[10px] text-sky-600">⌘N</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-2 rounded-md text-slate-700">
                <span>チーム設定を開く</span>
                <span className="font-mono text-[10px] text-slate-400">G S</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-2 rounded-md text-slate-700">
                <span>表示言語を切り替え</span>
                <span className="font-mono text-[10px] text-slate-400">⌘L</span>
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-combobox':
      return (
        <Frame className="p-4">
          <div className="text-[11px] font-medium text-slate-700 mb-1.5">都道府県</div>
          <div className="flex items-center gap-2 px-3 py-2 border border-sky-500 ring-2 ring-sky-100 rounded-lg bg-white text-xs">
            <span className="text-slate-900 flex-1">とう</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="mt-1.5 border border-slate-200 rounded-lg bg-white shadow-sm overflow-hidden text-xs">
            <div className="px-3 py-2 bg-sky-50 text-sky-900 font-medium flex items-center justify-between">
              <span>東京都</span>
              <Check className="w-3.5 h-3.5 text-sky-600" />
            </div>
            <div className="px-3 py-2 text-slate-600">徳島県</div>
            <div className="px-3 py-2 text-slate-600">栃木県</div>
          </div>
        </Frame>
      );

    case 'n-toggle-switch':
      return (
        <Frame className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-slate-900">デスクトップ通知</div>
              <div className="text-[11px] text-slate-500">{toggleOn ? 'オン（即時反映）' : 'オフ'}</div>
            </div>
            <button
              type="button"
              onClick={() => setToggleOn((v) => !v)}
              aria-pressed={toggleOn}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                toggleOn ? 'bg-sky-600 justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
            </button>
          </div>
        </Frame>
      );

    case 'n-range-slider':
      return (
        <Frame className="p-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">音量レベル</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">{sliderVal}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderVal}
            onChange={(e) => setSliderVal(Number(e.target.value))}
            aria-label="音量レベル"
            className="w-full accent-sky-600 cursor-pointer h-2"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono tabular-nums">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </Frame>
      );

    case 'n-filter-chips':
      return (
        <Frame className="p-4">
          <div className="flex flex-wrap gap-2">
            {['デザイン', 'モバイル', '設計', 'アクセシビリティ'].map((chip) => {
              const selected = chips.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() =>
                    setChips((prev) =>
                      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip],
                    )
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    selected
                      ? 'bg-sky-50 border-sky-300 text-sky-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{chip}</span>
                  {selected && <X className="w-3 h-3" />}
                </button>
              );
            })}
          </div>
        </Frame>
      );

    case 'n-dropzone':
      return (
        <Frame className="p-4">
          <div className="border-2 border-dashed border-slate-300 bg-slate-50 rounded-xl p-6 flex flex-col items-center text-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-sky-600">
              <Upload className="w-4 h-4" />
            </div>
            <div className="text-xs font-medium text-slate-800">
              ここにファイルをドロップ、または選択
            </div>
            <div className="text-[11px] text-slate-500">PNG / JPG / PDF · 最大 10MB</div>
          </div>
        </Frame>
      );

    case 'n-split-button':
      return (
        <Frame className="p-6 flex flex-col items-center gap-2">
          <div className="inline-flex rounded-lg overflow-hidden shadow-xs">
            <span className="px-4 py-2.5 bg-sky-600 text-white text-xs font-semibold">
              公開する
            </span>
            <span className="w-px bg-sky-500" />
            <span className="px-2.5 py-2.5 bg-sky-600 text-white flex items-center">
              <ChevronDown className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="mt-1 w-44 rounded-lg border border-slate-200 bg-white shadow-sm p-1 text-xs text-slate-700 space-y-0.5">
            <div className="px-2.5 py-1.5 rounded bg-slate-50">下書きとして保存</div>
            <div className="px-2.5 py-1.5 rounded flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>日時を指定して予約</span>
            </div>
          </div>
        </Frame>
      );

    case 'n-date-range-picker':
      return (
        <Frame className="p-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-800 mb-3">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              2026年 12月
            </span>
            <span className="text-[11px] font-mono text-sky-700 tabular-nums">12/8 – 12/12</span>
          </div>
          <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] tabular-nums">
            {['月', '火', '水', '木', '金', '土', '日'].map((d) => (
              <span key={d} className="text-slate-400 pb-1 text-[10px]">
                {d}
              </span>
            ))}
            {[7, 8, 9, 10, 11, 12, 13].map((day) => {
              const isEdge = day === 8 || day === 12;
              const inRange = day > 8 && day < 12;
              return (
                <span
                  key={day}
                  className={`py-1.5 font-medium ${
                    isEdge
                      ? `bg-sky-600 text-white ${day === 8 ? 'rounded-l-md' : 'rounded-r-md'}`
                      : inRange
                        ? 'bg-sky-100 text-sky-900'
                        : 'text-slate-600'
                  }`}
                >
                  {day}
                </span>
              );
            })}
          </div>
        </Frame>
      );

    case 'n-toast':
      return (
        <Frame className="bg-slate-50 h-[156px] relative p-3 flex flex-col justify-between">
          <div className="space-y-2 opacity-60">
            <div className="h-2.5 w-24 bg-slate-300 rounded" />
            <div className="h-8 bg-white border border-slate-200 rounded-md" />
          </div>
          <div className="ml-auto w-full max-w-[260px] bg-slate-900 text-white rounded-lg px-3.5 py-2.5 shadow-lg flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>リンクをコピーしました</span>
            </div>
            <span className="text-[11px] font-medium text-sky-300 whitespace-nowrap">戻す</span>
          </div>
        </Frame>
      );

    case 'n-skeleton':
      return (
        <Frame className="p-4 space-y-3">
          <div className="flex items-center gap-3 animate-pulse">
            <div className="w-11 h-11 rounded-full bg-slate-200 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/5 bg-slate-200 rounded" />
              <div className="h-2.5 w-3/4 bg-slate-100 rounded" />
            </div>
          </div>
          <div className="h-20 rounded-lg bg-slate-200/80 animate-pulse" />
          <div className="space-y-2 animate-pulse">
            <div className="h-2.5 w-full bg-slate-100 rounded" />
            <div className="h-2.5 w-4/5 bg-slate-100 rounded" />
          </div>
        </Frame>
      );

    case 'n-empty-state':
      return (
        <Frame className="p-6 flex flex-col items-center text-center gap-2.5">
          <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <Inbox className="w-5 h-5" />
          </div>
          <div className="text-sm font-semibold text-slate-900">まだメッセージがありません</div>
          <p className="text-xs text-slate-500 max-w-[240px]">
            新しい会話が始まるとここに表示されます。
          </p>
          <span className="mt-1 px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-medium">
            新規作成する
          </span>
        </Frame>
      );

    case 'n-drawer':
      return (
        <Frame className="relative h-[186px] bg-slate-100 overflow-hidden">
          <div className="p-3 space-y-2 opacity-40">
            <div className="h-3 w-20 bg-slate-400 rounded" />
            <div className="h-10 bg-white rounded border border-slate-200" />
            <div className="h-10 bg-white rounded border border-slate-200" />
          </div>
          <div className="absolute inset-0 bg-slate-900/25 flex justify-end">
            <div className="w-[62%] bg-white h-full shadow-xl border-l border-slate-200 p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-semibold text-slate-900">詳細設定</span>
                  <X className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="mt-3 space-y-2">
                  <div className="h-2 w-12 bg-slate-300 rounded" />
                  <div className="h-7 bg-slate-50 border border-slate-200 rounded" />
                  <div className="h-2 w-16 bg-slate-300 rounded mt-2" />
                  <div className="h-7 bg-slate-50 border border-slate-200 rounded" />
                </div>
              </div>
              <div className="h-7 rounded bg-sky-600 text-white text-[11px] font-medium flex items-center justify-center">
                適用する
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-bottom-sheet':
      return (
        <Frame className="relative h-[194px] max-w-[260px] bg-slate-100 overflow-hidden">
          <div className="p-3 space-y-2 opacity-40">
            <div className="h-3 w-20 bg-slate-400 rounded" />
            <div className="h-12 bg-white rounded-lg" />
          </div>
          <div className="absolute inset-0 bg-slate-900/30 flex items-end">
            <div className="w-full bg-white rounded-t-2xl px-4 pt-2 pb-4 shadow-xl space-y-2.5">
              <div className="w-9 h-1 rounded-full bg-slate-300 mx-auto" />
              <div className="text-xs font-semibold text-slate-900">並び替え</div>
              <div className="space-y-1.5 text-xs text-slate-700">
                <div className="py-1 flex items-center justify-between text-sky-700 font-medium">
                  <span>新しい順</span>
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div className="py-1">更新順</div>
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-popover':
      return (
        <Frame className="p-4 flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-800 shadow-2xs">
            <Share2 className="w-3.5 h-3.5 text-slate-500" />
            共有
          </span>
          <div className="w-2.5 h-2.5 bg-white border-l border-t border-slate-200 rotate-45 -mb-1.5 mt-1.5 z-10" />
          <div className="w-full max-w-[250px] bg-white border border-slate-200 rounded-xl shadow-md p-3 space-y-2">
            <div className="text-[11px] font-medium text-slate-700">共有リンク</div>
            <div className="flex items-center gap-1.5">
              <div className="flex-1 truncate text-[10px] font-mono bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-slate-600">
                https://example.app/p/8k2
              </div>
              <span className="p-1.5 rounded bg-sky-600 text-white">
                <Copy className="w-3 h-3" />
              </span>
            </div>
          </div>
        </Frame>
      );

    case 'n-accordion':
      return (
        <Frame className="divide-y divide-slate-200">
          {[
            { q: 'オフラインでも使えますか？', a: 'はい。すべての問題はアプリ内に同梱されているため通信不要で動作します。' },
            { q: 'ログインは必要ですか？', a: '不要です。開いた瞬間からすぐ始められます。' },
            { q: 'スマホに対応していますか？', a: '片手操作を前提にしたタップしやすい設計です。' },
          ].map((item, idx) => {
            const open = accordionOpen === idx;
            return (
              <button
                key={item.q}
                type="button"
                onClick={() => setAccordionOpen(open ? -1 : idx)}
                className="w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-900">
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
                  />
                </div>
                {open && <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{item.a}</p>}
              </button>
            );
          })}
        </Frame>
      );

    case 'n-carousel':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="relative flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 2) % 3)}
              aria-label="前のスライド"
              className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 shadow-2xs"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex-1 h-28 rounded-lg p-3.5 flex flex-col justify-between text-white transition-colors bg-slate-900">
              <div className="text-[10px] font-mono text-sky-300 tabular-nums">
                0{slideIdx + 1} / 03
              </div>
              <div className="text-sm font-semibold">
                {['シンプル設計', '高速レスポンシブ', '明確なコントラスト'][slideIdx]}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSlideIdx((i) => (i + 1) % 3)}
              aria-label="次のスライド"
              className="w-7 h-7 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 shrink-0 shadow-2xs"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={`h-1.5 rounded-full transition-all ${
                  dot === slideIdx ? 'w-5 bg-sky-600' : 'w-1.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </Frame>
      );

    case 'n-timeline':
      return (
        <Frame className="p-4">
          <div className="space-y-4">
            {[
              { time: '14:20', title: '発送完了', active: true },
              { time: '11:05', title: '梱包チェック完了', active: false },
              { time: '09:30', title: '注文を受付', active: false },
            ].map((ev, i) => (
              <div key={ev.time} className="relative flex items-start gap-3">
                {i < 2 && <span className="absolute left-[5px] top-3.5 bottom-[-20px] w-px bg-slate-200" />}
                <span
                  className={`mt-1 w-3 h-3 rounded-full shrink-0 border-2 ${
                    ev.active ? 'bg-sky-600 border-sky-200' : 'bg-white border-slate-300'
                  }`}
                />
                <div className="flex-1 flex items-baseline justify-between gap-2">
                  <span className={`text-xs ${ev.active ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
                    {ev.title}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 tabular-nums">{ev.time}</span>
                </div>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-avatar-stack':
      return (
        <Frame className="p-6 flex flex-col items-center gap-3">
          <div className="flex items-center -space-x-2.5">
            {[
              { label: 'YK', bg: 'bg-slate-800 text-white' },
              { label: 'SA', bg: 'bg-sky-600 text-white' },
              { label: 'MT', bg: 'bg-emerald-600 text-white' },
              { label: 'RH', bg: 'bg-amber-500 text-white' },
            ].map((av) => (
              <span
                key={av.label}
                className={`w-9 h-9 rounded-full ring-2 ring-white flex items-center justify-center text-[11px] font-semibold ${av.bg}`}
              >
                {av.label}
              </span>
            ))}
            <span className="w-9 h-9 rounded-full ring-2 ring-white bg-slate-100 text-slate-700 flex items-center justify-center text-[11px] font-semibold tabular-nums">
              +4
            </span>
          </div>
          <div className="text-xs text-slate-500">8人が編集中</div>
        </Frame>
      );

    case 'n-tooltip':
      return (
        <Frame className="p-6 flex flex-col items-center justify-center gap-2">
          <div className="relative flex flex-col items-center">
            <div className="px-2.5 py-1.5 rounded-md bg-slate-900 text-white text-[11px] shadow-md whitespace-nowrap">
              設定を開く（⌘,）
            </div>
            <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
          </div>
          <span className="mt-1 w-9 h-9 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-700 shadow-2xs">
            <Settings className="w-4 h-4" />
          </span>
        </Frame>
      );

    default: {
      const generatedPreview = GENERATED_NAMING_ADDITION_PREVIEWS[id];
      if (generatedPreview) return <>{generatedPreview()}</>;
      return <NamingPreviewExtra id={id} />;
    }
  }
}
