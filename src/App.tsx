/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { StartScreen } from './components/StartScreen';
import { CANONICAL_NAMING_QUESTION_COUNT } from './data/canonicalNamingQuestions';
import {
  ENABLED_COMPOSITION_QUESTION_COUNT,
  ENABLED_DIFF_QUESTION_COUNT,
  ENABLED_NAMING_QUESTION_COUNT,
  loadQuestionsForCollections,
  questionCollectionsForMode,
} from './data/questionCollections';
import type {
  CompareViewMode,
  QuizCount,
  QuizMode,
  QuizOption,
  QuizPreferences,
  QuizQuestion,
  QuizQuestionCollectionDefinition,
  SessionAnswer,
} from './types/quiz';

const PREFS_KEY = 'ui-lexicon-prefs-v1';

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface CollectionAllocation {
  collection: QuizQuestionCollectionDefinition;
  sampleCount: number;
}

function allocateCollections(
  collections: readonly QuizQuestionCollectionDefinition[],
  count: number,
): CollectionAllocation[] {
  const remaining = collections.map((collection) => ({
    collection,
    remainingCount: collection.questionCount,
  }));
  let remainingTotal = remaining.reduce((total, item) => total + item.remainingCount, 0);
  const allocations = new Map<string, CollectionAllocation>();

  for (let index = 0; index < count && remainingTotal > 0; index += 1) {
    let target = Math.random() * remainingTotal;
    for (let itemIndex = 0; itemIndex < remaining.length; itemIndex += 1) {
      const item = remaining[itemIndex];
      target -= item.remainingCount;
      if (target >= 0) continue;

      const allocation = allocations.get(item.collection.id) ?? {
        collection: item.collection,
        sampleCount: 0,
      };
      allocation.sampleCount += 1;
      allocations.set(item.collection.id, allocation);

      item.remainingCount -= 1;
      remainingTotal -= 1;
      if (item.remainingCount === 0) remaining.splice(itemIndex, 1);
      break;
    }
  }

  return [...allocations.values()];
}

async function loadSessionQuestions(
  mode: QuizMode,
  count: QuizCount,
  canonicalNamingOnly: boolean,
): Promise<QuizQuestion[]> {
  const options = { canonicalNamingOnly };
  const collections = questionCollectionsForMode(mode, options);
  if (count === 'all') return loadQuestionsForCollections(collections, options);

  const groups = await Promise.all(
    allocateCollections(collections, count).map(async ({ collection, sampleCount }) => {
      const questions = await loadQuestionsForCollections([collection], options);
      return shuffle(questions).slice(0, sampleCount);
    }),
  );
  return groups.flat();
}

function buildSessionQueue(questions: QuizQuestion[]): QuizQuestion[] {
  return shuffle(questions).map((q) => {
    const shuffledOptions = shuffle(q.options) as [QuizOption, QuizOption, QuizOption, QuizOption];
    return { ...q, options: shuffledOptions };
  });
}

function loadPreferences(): QuizPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return { mode: 'mixed', count: 10, canonicalNamingOnly: true };
    const parsed = JSON.parse(raw) as Partial<QuizPreferences>;
    const mode: QuizMode =
      parsed.mode === 'naming' ||
      parsed.mode === 'composition' ||
      parsed.mode === 'diff' ||
      parsed.mode === 'mixed'
        ? parsed.mode
        : 'mixed';
    const count: QuizCount =
      parsed.count === 5 || parsed.count === 10 || parsed.count === 'all' ? parsed.count : 10;
    const canonicalNamingOnly = parsed.canonicalNamingOnly !== false;
    return { mode, count, canonicalNamingOnly };
  } catch {
    return { mode: 'mixed', count: 10, canonicalNamingOnly: true };
  }
}

type Screen = 'start' | 'quiz' | 'result';

export default function App() {
  const initialPrefs = loadPreferences();
  const [screen, setScreen] = useState<Screen>('start');
  const [mode, setMode] = useState<QuizMode>(initialPrefs.mode);
  const [count, setCount] = useState<QuizCount>(initialPrefs.count);
  const [canonicalNamingOnly, setCanonicalNamingOnly] = useState(initialPrefs.canonicalNamingOnly);
  const [queue, setQueue] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<SessionAnswer[]>([]);
  const [compareViewMode, setCompareViewMode] = useState<CompareViewMode>('toggle');
  const [showAfter, setShowAfter] = useState(false);
  const [isStarting, setIsStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const startRequestRef = useRef(0);

  const currentQuestion = queue[currentIndex] ?? null;

  useEffect(() => {
    try {
      const prefs: QuizPreferences = { mode, count, canonicalNamingOnly };
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
  }, [mode, count, canonicalNamingOnly]);

  const startSession = useCallback(
    (
      targetMode: QuizMode = mode,
      targetCount: QuizCount = count,
      targetCanonicalNamingOnly = canonicalNamingOnly,
    ) => {
      if (isStarting) return;
      const requestId = startRequestRef.current + 1;
      startRequestRef.current = requestId;
      setIsStarting(true);
      setStartError(null);

      void loadSessionQuestions(targetMode, targetCount, targetCanonicalNamingOnly)
        .then((questions) => {
          if (startRequestRef.current !== requestId) return;
          const nextQueue = buildSessionQueue(questions);
          setQueue(nextQueue);
          setCurrentIndex(0);
          setSelectedOptionId(null);
          setAnswers([]);
          setShowAfter(false);
          setScreen('quiz');
          window.scrollTo({ top: 0, behavior: 'auto' });
        })
        .catch((error: unknown) => {
          if (startRequestRef.current !== requestId) return;
          console.error('failed to load quiz questions', error);
          setStartError('問題データを読み込めませんでした。通信状況を確認してもう一度試してください。');
        })
        .finally(() => {
          if (startRequestRef.current === requestId) setIsStarting(false);
        });
    },
    [mode, count, canonicalNamingOnly, isStarting],
  );

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!currentQuestion || selectedOptionId !== null) return;
      const isCorrect = optionId === currentQuestion.correctOptionId;
      setSelectedOptionId(optionId);
      setAnswers((prev) => [...prev, { question: currentQuestion, selectedOptionId: optionId, isCorrect }]);
    },
    [currentQuestion, selectedOptionId],
  );

  const handleNext = useCallback(() => {
    if (selectedOptionId === null) return;
    if (currentIndex + 1 >= queue.length) {
      setScreen('result');
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setShowAfter(false);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentIndex, queue.length, selectedOptionId]);

  const handleBackToStart = useCallback(() => {
    setScreen('start');
    setSelectedOptionId(null);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Desktop keyboard shortcuts
  useEffect(() => {
    if (screen !== 'quiz' || !currentQuestion) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();

      if (selectedOptionId === null && ['1', '2', '3', '4'].includes(key)) {
        const option = currentQuestion.options[Number(key) - 1];
        if (option) {
          e.preventDefault();
          handleSelectOption(option.id);
        }
      } else if (selectedOptionId !== null && (key === 'enter' || key === ' ')) {
        e.preventDefault();
        handleNext();
      } else if (key === 't' && currentQuestion.kind === 'diff') {
        e.preventDefault();
        setCompareViewMode('toggle');
        setShowAfter((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, currentQuestion, selectedOptionId, handleSelectOption, handleNext]);

  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const totalEnabledQuestions =
    (canonicalNamingOnly ? CANONICAL_NAMING_QUESTION_COUNT : ENABLED_NAMING_QUESTION_COUNT) +
    ENABLED_COMPOSITION_QUESTION_COUNT +
    ENABLED_DIFF_QUESTION_COUNT;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      {/* Compact sticky top bar */}
      <header className="sticky top-0 z-30 min-h-[52px] pt-[env(safe-area-inset-top)] bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-3 sm:gap-4">
        <button
          type="button"
          onClick={handleBackToStart}
          className="min-h-[44px] text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
        >
          UI Lexicon
        </button>

        {screen === 'quiz' && (
          <>
            <div className="text-xs font-mono text-slate-600 tabular-nums whitespace-nowrap">
              正解 {correctSoFar}
            </div>
            <button
              type="button"
              onClick={handleBackToStart}
              className="min-h-[44px] px-3 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              終了
            </button>
          </>
        )}

        {screen === 'result' && (
          <button
            type="button"
            onClick={handleBackToStart}
            className="min-h-[44px] px-3 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            トップへ
          </button>
        )}

        {screen === 'start' && (
          <span className="text-xs text-slate-500 whitespace-nowrap shrink-0 tabular-nums">
            全{totalEnabledQuestions}問
          </span>
        )}
      </header>

      {screen === 'start' && (
        <StartScreen
          mode={mode}
          count={count}
          totalNaming={ENABLED_NAMING_QUESTION_COUNT}
          canonicalNamingOnly={canonicalNamingOnly}
          totalCanonicalNaming={CANONICAL_NAMING_QUESTION_COUNT}
          totalComposition={ENABLED_COMPOSITION_QUESTION_COUNT}
          totalDiff={ENABLED_DIFF_QUESTION_COUNT}
          isStarting={isStarting}
          startError={startError}
          onModeChange={setMode}
          onCountChange={setCount}
          onCanonicalNamingOnlyChange={setCanonicalNamingOnly}
          onStart={() => startSession(mode, count)}
        />
      )}

      {screen === 'quiz' && currentQuestion && (
        <QuizScreen
          question={currentQuestion}
          questionIndex={currentIndex}
          totalQuestions={queue.length}
          selectedOptionId={selectedOptionId}
          compareViewMode={compareViewMode}
          onCompareViewModeChange={setCompareViewMode}
          showAfter={showAfter}
          onShowAfterChange={setShowAfter}
          onSelectOption={handleSelectOption}
          onNext={handleNext}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          answers={answers}
          onRetry={() => startSession(mode, count, canonicalNamingOnly)}
          onBackToStart={handleBackToStart}
        />
      )}
    </div>
  );
}
