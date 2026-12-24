import { ArrowRight, Check, CheckCircle2, Copy, X, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { CompareViewMode, QuizQuestion } from '../types/quiz';
import { CompareStage } from './CompareStage';
import { LazyNamingPreview } from './previews/LazyQuestionPreviews';

interface QuizScreenProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedOptionId: string | null;
  compareViewMode: CompareViewMode;
  onCompareViewModeChange: (mode: CompareViewMode) => void;
  showAfter: boolean;
  onShowAfterChange: (val: boolean) => void;
  onSelectOption: (optionId: string) => void;
  onNext: () => void;
}

function quizKindLabel(kind: QuizQuestion['kind']) {
  if (kind === 'naming') return '名前当て';
  if (kind === 'composition') return '構造理解';
  return 'Before / After';
}

function quizCategoryLabel(question: QuizQuestion) {
  const prefix = `${quizKindLabel(question.kind)}・`;
  return question.category.startsWith(prefix)
    ? question.category.slice(prefix.length)
    : question.category;
}

export function QuizScreen({
  question,
  questionIndex,
  totalQuestions,
  selectedOptionId,
  compareViewMode,
  onCompareViewModeChange,
  showAfter,
  onShowAfterChange,
  onSelectOption,
  onNext,
}: QuizScreenProps) {
  const [copyFeedback, setCopyFeedback] = useState<{ idx: number; ok: boolean } | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const answered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === question.correctOptionId;
  const isLast = questionIndex + 1 === totalQuestions;
  const progressPct = ((questionIndex + (answered ? 1 : 0)) / totalQuestions) * 100;

  useEffect(() => {
    setCopyFeedback(null);
  }, [question.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const showCopyFeedback = (idx: number, ok: boolean) => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    setCopyFeedback({ idx, ok });
    copyTimerRef.current = window.setTimeout(() => setCopyFeedback(null), 2000);
  };

  const handleCopy = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      showCopyFeedback(idx, true);
    } catch {
      showCopyFeedback(idx, false);
    }
  };

  return (
    <main className={`max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 ${answered ? 'pb-28 lg:pb-10' : 'pb-10'}`}>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {answered ? (isCorrect ? '正解です' : '不正解です') : ''}
      </div>
      {/* Subtle progress line */}
      <div className="mb-4 sm:mb-6">
        <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
          <div className="flex items-center gap-1.5 truncate">
            <span className="font-medium text-slate-700">
              {quizKindLabel(question.kind)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{quizCategoryLabel(question)}</span>
          </div>
          <span className="font-mono font-medium text-slate-700 tabular-nums shrink-0">
            {questionIndex + 1} / {totalQuestions}
          </span>
        </div>
        <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-sky-600 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main layout: Mobile vertical stack -> Desktop 2-column split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* Live UI Stage */}
        <section className="lg:col-span-7 bg-slate-100/70 border border-slate-200 rounded-2xl p-4 sm:p-6 stage-grid-bg">
          {question.kind === 'diff' ? (
            <CompareStage
              question={question}
              viewMode={compareViewMode}
              onViewModeChange={onCompareViewModeChange}
              showAfter={showAfter}
              onShowAfterChange={onShowAfterChange}
            />
          ) : (
            <div className="py-2 sm:py-5">
              <LazyNamingPreview key={question.id} question={question} />
            </div>
          )}
        </section>

        {/* Question + Options + Explanation Deck */}
        <section className="lg:col-span-5 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
              {question.prompt}
            </h2>
            {question.hint && (
              <p className="text-xs text-slate-500">注目ポイント：{question.hint}</p>
            )}
          </div>

          {/* 4-Choice Buttons (>= 52px touch height) */}
          <div className="space-y-2.5" role="group" aria-label="4択の回答選択肢">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const isOptionCorrect = opt.id === question.correctOptionId;

              let styleClass =
                'bg-white border-slate-200 text-slate-900 hover:border-sky-400 hover:bg-sky-50/40 active:scale-[0.99]';
              if (answered) {
                if (isOptionCorrect) {
                  styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                } else if (isSelected && !isOptionCorrect) {
                  styleClass = 'bg-rose-50 border-rose-500 text-rose-950';
                } else {
                  styleClass = 'bg-white border-slate-200 text-slate-500 opacity-75';
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-disabled={answered}
                  aria-keyshortcuts={String(idx + 1)}
                  onClick={() => onSelectOption(opt.id)}
                  className={`w-full min-h-[56px] px-3.5 py-3 rounded-xl border text-left transition-all flex items-start gap-3 ${styleClass} ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-6 h-6 rounded-md text-xs font-mono font-semibold flex items-center justify-center shrink-0 tabular-nums ${
                      answered && isOptionCorrect
                        ? 'bg-emerald-600 text-white'
                        : answered && isSelected && !isOptionCorrect
                          ? 'bg-rose-600 text-white'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {answered && isOptionCorrect ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : answered && isSelected && !isOptionCorrect ? (
                      <X className="w-3.5 h-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold leading-snug">{opt.ja}</div>
                    {(question.kind !== 'composition' || answered) && (
                      <div className="text-xs font-mono text-slate-500 mt-0.5 leading-snug">
                        {opt.en}
                      </div>
                    )}
                    {answered && !isOptionCorrect && opt.diffNote && (
                      <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
                        違い：{opt.diffNote}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block text-[11px] text-slate-500">
            <kbd className="font-mono">1</kbd>–<kbd className="font-mono">4</kbd>で回答
            <span aria-hidden="true"> · </span>
            <kbd className="font-mono">Enter</kbd>で次へ
            {question.kind === 'diff' && (
              <>
                <span aria-hidden="true"> · </span>
                <kbd className="font-mono">T</kbd>でBefore/After切替
              </>
            )}
          </div>

          {/* Instant Answer Explanation */}
          {answered && (
            <div className="animate-reveal bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="text-sm font-bold text-emerald-800">正解</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span className="text-sm font-bold text-rose-800">不正解</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onNext}
                  className="hidden lg:flex min-h-12 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{isLast ? '結果を見る' : '次の問題へ'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {question.explanation}
              </p>

              {/* Copyable Japanese & English phrases */}
              <div className="space-y-2 pt-3 border-t border-slate-100">
                <div className="text-[11px] font-semibold text-slate-500">
                  会話・指示でそのまま使えるフレーズ
                </div>
                <div className="space-y-2">
                  {question.phrases.map((phrase, idx) => {
                    const feedback = copyFeedback?.idx === idx ? copyFeedback : null;
                    return (
                      <div
                        key={phrase.en}
                        className="flex items-start justify-between gap-2 bg-slate-50 border border-slate-200/80 rounded-lg p-2.5"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs text-slate-800 leading-relaxed">{phrase.ja}</div>
                          <div className="text-[11px] font-mono text-slate-500 leading-snug">
                            {phrase.en}
                          </div>
                        </div>
                        <div className="relative shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(`${phrase.ja}\n${phrase.en}`, idx)}
                            aria-label={`フレーズをコピー: ${phrase.ja}`}
                            className="min-w-[44px] min-h-[44px] rounded-md border border-slate-200 bg-white hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                          >
                            {feedback?.ok ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            ) : feedback && !feedback.ok ? (
                              <X className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                          <span
                            role="status"
                            aria-atomic="true"
                            className={`pointer-events-none absolute right-0 top-full z-10 mt-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[10px] font-semibold shadow-sm transition-opacity ${
                              feedback
                                ? feedback.ok
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700 opacity-100'
                                  : 'border-rose-200 bg-rose-50 text-rose-700 opacity-100'
                                : 'border-transparent bg-transparent text-transparent opacity-0'
                            }`}
                          >
                            {feedback ? (feedback.ok ? 'コピーしました' : 'コピーに失敗しました') : ''}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}
        </section>
      </div>

      {/* Mobile sticky thumb-zone CTA bar (shown only after answering) */}
      {answered && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-safe pt-2.5 pb-safe">
          <button
            type="button"
            onClick={onNext}
            className="w-full min-h-12 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <span>{isLast ? '結果を見る' : '次の問題へ'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </main>
  );
}
