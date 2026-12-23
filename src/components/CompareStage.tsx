import { MoveHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CompareViewMode, QuizQuestion } from '../types/quiz';
import { LazyDiffPreview } from './previews/LazyQuestionPreviews';

interface CompareStageProps {
  question: Pick<QuizQuestion, 'id' | 'collectionId'>;
  viewMode: CompareViewMode;
  onViewModeChange: (mode: CompareViewMode) => void;
  showAfter: boolean;
  onShowAfterChange: (val: boolean) => void;
}

export function CompareStage({
  question,
  viewMode,
  onViewModeChange,
  showAfter,
  onShowAfterChange,
}: CompareStageProps) {
  const [split, setSplit] = useState(50);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  useEffect(() => {
    setSplit(50);
  }, [question.id]);

  const updateSplitFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, ratio)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-3">
      {/* View mode segmented bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div
          role="group"
          aria-label="比較表示モード"
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200/80"
        >
          {(
            [
              { key: 'toggle', label: '切替', className: '' },
              { key: 'slider', label: 'スライダー', className: '' },
              { key: 'stacked', label: '上下', className: '' },
              { key: 'side-by-side', label: '並列', className: 'hidden md:inline-flex' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={viewMode === item.key}
              onClick={() => onViewModeChange(item.key)}
              className={`min-h-[44px] px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === item.key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              } ${item.className}`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {viewMode === 'toggle' && (
          <span className="text-[11px] text-slate-500 hidden sm:inline">Tキーでも切替可</span>
        )}
      </div>

      {/* Stage content */}
      {viewMode === 'toggle' && (
        <div className="space-y-2.5">
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-100 bg-slate-50/70">
              <span className="text-xs font-semibold text-slate-700">
                {showAfter ? 'After（修正後）' : 'Before（修正前）'}
              </span>
              <span className="text-[11px] text-slate-500">タップして比較</span>
            </div>
            <div className="relative">
              <div inert>
                <LazyDiffPreview question={question} variant={showAfter ? 'after' : 'before'} />
              </div>
              <button
                type="button"
                onClick={() => onShowAfterChange(!showAfter)}
                className="absolute inset-0 z-10 w-full cursor-pointer appearance-none rounded-b-xl border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-inset"
                aria-label="BeforeとAfterを切り替え"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onShowAfterChange(false)}
              aria-pressed={!showAfter}
              className={`min-h-[44px] rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                !showAfter
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Before を表示
            </button>
            <button
              type="button"
              onClick={() => onShowAfterChange(true)}
              aria-pressed={showAfter}
              className={`min-h-[44px] rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                showAfter
                  ? 'bg-sky-600 text-white border-sky-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              After を表示
            </button>
          </div>
        </div>
      )}

      {viewMode === 'slider' && (
        <div className="space-y-2">
          <div
            ref={trackRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative border border-slate-200 rounded-xl overflow-hidden bg-white select-none touch-pan-y cursor-ew-resize"
          >
            {/* Base layer: After */}
            <div aria-hidden="true">
              <LazyDiffPreview question={question} variant="after" />
            </div>
            {/* Clipped top layer: Before */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
              aria-hidden="true"
            >
              <LazyDiffPreview question={question} variant="before" />
            </div>
            {/* Corner labels */}
            <span className="pointer-events-none absolute top-2 left-2.5 text-[10px] font-semibold text-slate-700 bg-white/90 px-1.5 py-0.5 rounded border border-slate-200">
              Before
            </span>
            <span className="pointer-events-none absolute top-2 right-2.5 text-[10px] font-semibold text-sky-700 bg-white/90 px-1.5 py-0.5 rounded border border-sky-200">
              After
            </span>
            {/* Divider handle */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-sky-600"
              style={{ left: `${split}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white border-2 border-sky-600 shadow-md flex items-center justify-center text-sky-700">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(split)}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="BeforeとAfterの比較スライダー"
            className="w-full accent-sky-600 cursor-pointer h-11"
          />
        </div>
      )}

      {viewMode === 'stacked' && (
        <div className="space-y-3">
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="px-3.5 py-1.5 border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold text-slate-600">
              Before（修正前）
            </div>
            <LazyDiffPreview question={question} variant="before" />
          </div>
          <div className="border border-sky-200 rounded-xl overflow-hidden bg-white">
            <div className="px-3.5 py-1.5 border-b border-sky-100 bg-sky-50/60 text-[11px] font-semibold text-sky-800">
              After（修正後）
            </div>
            <LazyDiffPreview question={question} variant="after" />
          </div>
        </div>
      )}

      {viewMode === 'side-by-side' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <div className="px-3.5 py-1.5 border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold text-slate-600">
              Before（修正前）
            </div>
            <LazyDiffPreview question={question} variant="before" />
          </div>
          <div className="border border-sky-200 rounded-xl overflow-hidden bg-white">
            <div className="px-3.5 py-1.5 border-b border-sky-100 bg-sky-50/60 text-[11px] font-semibold text-sky-800">
              After（修正後）
            </div>
            <LazyDiffPreview question={question} variant="after" />
          </div>
        </div>
      )}
    </div>
  );
}
