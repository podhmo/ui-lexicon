import { ArrowRight } from 'lucide-react';
import { useId, useState } from 'react';
import type { QuizCount, QuizMode } from '../types/quiz';
import { PrimaryCtaHierarchyPreview } from './previews/PrimaryCtaHierarchyPreview';

interface StartScreenProps {
  mode: QuizMode;
  count: QuizCount;
  totalNaming: number;
  canonicalNamingOnly: boolean;
  totalCanonicalNaming: number;
  totalComposition: number;
  totalDiff: number;
  isStarting: boolean;
  startError: string | null;
  onModeChange: (mode: QuizMode) => void;
  onCountChange: (count: QuizCount) => void;
  onCanonicalNamingOnlyChange: (value: boolean) => void;
  onStart: () => void;
}

export function StartScreen({
  mode,
  count,
  totalNaming,
  canonicalNamingOnly,
  totalCanonicalNaming,
  totalComposition,
  totalDiff,
  isStarting,
  startError,
  onModeChange,
  onCountChange,
  onCanonicalNamingOnlyChange,
  onStart,
}: StartScreenProps) {
  const [demoAfter, setDemoAfter] = useState(true);
  const modeLabelId = useId();
  const countLabelId = useId();
  const effectiveTotalNaming = canonicalNamingOnly ? totalCanonicalNaming : totalNaming;
  const totalQuestions = effectiveTotalNaming + totalComposition + totalDiff;
  const poolSize =
    mode === 'naming'
      ? effectiveTotalNaming
      : mode === 'composition'
        ? totalComposition
        : mode === 'diff'
          ? totalDiff
          : totalQuestions;

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Copy + Controls */}
        <section className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500">
              UI語彙 · 構造理解 · 指示表現 · 全{totalQuestions}問
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
              このUIを、言葉で言い当てる4択クイズ
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-prose">
              ライブ描画されたUIコンポーネントの名前、複合UIの構造理解、Before/Afterの修正指示を日英の語彙セットでテンポよく確認できます。
            </p>
          </div>

          <div className="space-y-5 pt-2">
            {/* Mode selection */}
            <div className="space-y-2">
              <div id={modeLabelId} className="text-xs font-semibold text-slate-700">出題モード</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-labelledby={modeLabelId}>
                {(
                  [
                    { key: 'mixed', label: 'ミックス', sub: `${totalQuestions}問` },
                    { key: 'naming', label: '名前当て', sub: `${effectiveTotalNaming}問` },
                    { key: 'composition', label: '構造理解', sub: `${totalComposition}問` },
                    { key: 'diff', label: 'Before/After', sub: `${totalDiff}問` },
                  ] as const
                ).map((item) => {
                  const active = mode === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onModeChange(item.key)}
                      aria-pressed={active}
                      className={`min-w-0 min-h-[56px] px-2.5 py-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-50 border-sky-500 text-sky-900 ring-1 ring-sky-200'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-[11px] sm:text-sm font-semibold leading-tight text-balance">{item.label}</div>
                      <div className="text-[11px] text-slate-500 tabular-nums mt-0.5">{item.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Count selection */}
            <div className="space-y-2">
              <div id={countLabelId} className="text-xs font-semibold text-slate-700">問題数</div>
              <div className="grid grid-cols-3 gap-2" role="group" aria-labelledby={countLabelId}>
                {(
                  [
                    { key: 5, label: '5問' },
                    { key: 10, label: '10問' },
                    { key: 'all', label: `全${poolSize}問` },
                  ] as const
                ).map((item) => {
                  const active = count === item.key;
                  return (
                    <button
                      key={String(item.key)}
                      type="button"
                      onClick={() => onCountChange(item.key)}
                      aria-pressed={active}
                      className={`min-h-[48px] px-3 rounded-xl border text-sm font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Canonical naming filter */}
            <label className="flex min-h-[56px] items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-3 py-2.5 cursor-pointer transition-colors hover:bg-slate-50">
              <input
                type="checkbox"
                role="switch"
                checked={canonicalNamingOnly}
                onChange={(event) => onCanonicalNamingOnlyChange(event.target.checked)}
                className="peer sr-only"
              />
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-800">名前当ては定着したUI用語だけに絞る</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">
                  {canonicalNamingOnly
                    ? `${totalCanonicalNaming}問に絞り込み中（全${totalNaming}問）`
                    : `全${totalNaming}問を対象にする（定着語は${totalCanonicalNaming}問）`}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-slate-300 transition-colors after:absolute after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:bg-sky-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-sky-500 peer-focus-visible:ring-offset-2"
              />
            </label>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={onStart}
              disabled={isStarting}
              className="w-full min-h-12 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.99] disabled:cursor-wait disabled:bg-sky-400 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <span>{isStarting ? '問題を読み込み中…' : 'クイズを始める'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {startError && (
              <p role="alert" className="text-xs font-medium text-rose-700 leading-relaxed">
                {startError}
              </p>
            )}
          </div>
        </section>

        {/* Right: Interactive Sample Stage */}
        <section className="lg:col-span-6">
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                出題サンプル · 階層整理
              </span>
              <div className="inline-flex p-0.5 bg-slate-200/70 rounded-lg" role="group" aria-label="サンプル表示切替">
                <button
                  type="button"
                  onClick={() => setDemoAfter(false)}
                  aria-pressed={!demoAfter}
                  className={`min-h-[44px] px-3 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !demoAfter ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  Before
                </button>
                <button
                  type="button"
                  onClick={() => setDemoAfter(true)}
                  aria-pressed={demoAfter}
                  className={`min-h-[44px] px-3 py-1 text-[11px] font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    demoAfter ? 'bg-sky-600 text-white shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  After
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDemoAfter((v) => !v)}
              className="w-full text-left cursor-pointer"
              aria-label="サンプルのBeforeとAfterを切り替え"
            >
              <PrimaryCtaHierarchyPreview variant={demoAfter ? 'after' : 'before'} />
            </button>
            <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50 text-xs text-slate-600">
              {demoAfter
                ? '例：「ボタンの主従（階層）を整理して、Primaryを1つに絞る」'
                : 'タップして After（修正後）と見比べてみてください'}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
