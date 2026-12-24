import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { SessionAnswer } from '../types/quiz';

interface ResultScreenProps {
  answers: SessionAnswer[];
  onRetry: () => void;
  onBackToStart: () => void;
}

function quizKindLabel(kind: SessionAnswer['question']['kind']) {
  if (kind === 'naming') return '名前当て';
  if (kind === 'composition') return '構造理解';
  return 'Before / After';
}

export function ResultScreen({ answers, onRetry, onBackToStart }: ResultScreenProps) {
  const total = answers.length;
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const message =
    accuracy === 100
      ? '全問正解です。表現の解像度がかなり高いですね。'
      : accuracy >= 70
        ? 'いいペースです。間違えた表現の英語名だけ押さえておきましょう。'
        : 'UIの差や呼び方が少しずつ言語化できてきます。もう一周どうぞ。';

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      <section className="bg-white border border-slate-200 rounded-2xl p-6 text-center space-y-3">
        <p className="text-xs font-medium text-slate-500">今回の結果</p>
        <div className="flex items-baseline justify-center gap-1.5 tabular-nums">
          <span className="text-5xl font-bold tracking-tight text-slate-900">{correctCount}</span>
          <span className="text-xl text-slate-400 font-medium">/ {total}</span>
        </div>
        <p className="text-sm font-semibold text-sky-700 tabular-nums">正答率 {accuracy}%</p>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          {message}
        </p>

        <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onRetry}
            className="w-full min-h-12 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>同じ条件でもう一回</span>
          </button>
          <button
            type="button"
            onClick={onBackToStart}
            className="w-full min-h-12 py-3 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
          >
            モード選択に戻る
          </button>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-700">
          出題された問題一覧
        </div>
        <ul className="divide-y divide-slate-100">
          {answers.map((ans, idx) => {
            const correctOpt = ans.question.options.find(
              (o) => o.id === ans.question.correctOptionId,
            );
            return (
              <li key={`${ans.question.id}-${idx}`} className="px-4 py-3.5 flex items-start gap-3">
                {ans.isCorrect ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <span>{ans.isCorrect ? '正解' : '不正解'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{quizKindLabel(ans.question.kind)}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 mt-0.5 leading-snug">
                    {correctOpt?.ja}
                  </div>
                  <div className="text-xs font-mono text-slate-500 mt-0.5 leading-snug">
                    {correctOpt?.en}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
