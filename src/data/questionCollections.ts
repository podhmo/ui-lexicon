import {
  canonicalNamingQuestionCountForCollection,
  isCanonicalNamingQuestionId,
} from './canonicalNamingQuestions';
import type {
  QuizMode,
  QuizQuestion,
  QuizQuestionCollection,
  QuizQuestionCollectionDefinition,
} from '../types/quiz';

const PR7_REVISION = '6bcdc33d9641ac281ec418af1ea58c61f2ab456d';

function pr7Source(fileName: string): NonNullable<QuizQuestionCollectionDefinition['source']> {
  return {
    label: 'ui_lexicon_200 dataset (PR #7)',
    url: `https://github.com/podhmo/ui-lexicon/blob/${PR7_REVISION}/src/data/generated/${fileName}`,
    note: 'PR #7の生成ドラフトを現行QuizQuestion schemaへ転記し、既存問題と重複する38件は除外しています。',
  };
}

const brokFirstBatchSource: NonNullable<QuizQuestionCollectionDefinition['source']> = {
  label: 'Brok UI open registry',
  url: 'https://brokui.dev/r/open/registry.json',
  license: 'MIT',
  note: 'license=openのitemsのlayout名・説明文・preview URLを題材にし、previewは主旨を残した簡略な自作HTML/Tailwindです。',
};

const brokExpansionSource: NonNullable<QuizQuestionCollectionDefinition['source']> = {
  label: 'Brok UI open registry',
  url: 'https://brokui.dev/r/open/registry.json',
  license: 'MIT',
  note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
};

export const QUESTION_COLLECTIONS: QuizQuestionCollectionDefinition[] = [
  {
    id: 'core-naming',
    title: '基礎命名問題',
    kind: 'naming',
    questionCount: 32,
    loadQuestions: async () => (await import('./namingQuestions')).CORE_NAMING_QUESTIONS,
  },
  {
    id: 'extra-naming',
    title: '追加命名問題',
    kind: 'naming',
    questionCount: 32,
    loadQuestions: async () => (await import('./namingQuestionsExtra')).NAMING_QUESTIONS_EXTRA,
  },
  {
    id: 'layout-first-batch',
    title: '初期レイアウト問題 第1バッチ',
    kind: 'naming',
    questionCount: 20,
    source: brokFirstBatchSource,
    loadQuestions: async () => (await import('./namingLayoutQuestions')).NAMING_LAYOUT_QUESTIONS,
  },
  {
    id: 'layout-expansion-part1',
    title: '初期レイアウト問題 拡張第1バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART1_QUESTIONS,
  },
  {
    id: 'layout-expansion-part2',
    title: '初期レイアウト問題 拡張第2バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART2_QUESTIONS,
  },
  {
    id: 'layout-expansion-part3',
    title: '初期レイアウト問題 拡張第3バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART3_QUESTIONS,
  },
  {
    id: 'layout-expansion-part4',
    title: '初期レイアウト問題 拡張第4バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART4_QUESTIONS,
  },
  {
    id: 'layout-expansion-part5',
    title: '初期レイアウト問題 拡張第5バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART5_QUESTIONS,
  },
  {
    id: 'layout-expansion-part6',
    title: '初期レイアウト問題 拡張第6バッチ',
    kind: 'naming',
    questionCount: 30,
    source: brokExpansionSource,
    loadQuestions: async () => (await import('./layoutExpansionQuestions')).LAYOUT_EXPANSION_PART6_QUESTIONS,
  },
  {
    id: 'composition-spike',
    title: '構造理解spike問題',
    kind: 'composition',
    questionCount: 8,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: 'Issue #18 spikeとして、既存のBrok由来layout previewを再利用し、正式名称ではなく構造説明を答える形式にした8件です。',
    },
    loadQuestions: async () => (await import('./compositionQuestions')).COMPOSITION_SPIKE_QUESTIONS,
  },
  {
    id: 'generated200-layout',
    title: 'PR #7 レイアウト命名問題',
    kind: 'naming',
    questionCount: 12,
    source: pr7Source('layoutQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/layoutQuestions')).GENERATED200_LAYOUT_QUESTIONS,
  },
  {
    id: 'generated200-nav',
    title: 'PR #7 ナビゲーション命名問題',
    kind: 'naming',
    questionCount: 12,
    source: pr7Source('navQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/navQuestions')).GENERATED200_NAV_QUESTIONS,
  },
  {
    id: 'generated200-form',
    title: 'PR #7 入力・フォーム命名問題',
    kind: 'naming',
    questionCount: 19,
    source: pr7Source('formQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/formQuestions')).GENERATED200_FORM_QUESTIONS,
  },
  {
    id: 'generated200-overlay',
    title: 'PR #7 モーダル・メニュー命名問題',
    kind: 'naming',
    questionCount: 12,
    source: pr7Source('overlayQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/overlayQuestions')).GENERATED200_OVERLAY_QUESTIONS,
  },
  {
    id: 'generated200-feedback',
    title: 'PR #7 通知・状態表示命名問題',
    kind: 'naming',
    questionCount: 15,
    source: pr7Source('feedbackQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/feedbackQuestions')).GENERATED200_FEEDBACK_QUESTIONS,
  },
  {
    id: 'generated200-data',
    title: 'PR #7 データ表示命名問題',
    kind: 'naming',
    questionCount: 16,
    source: pr7Source('dataQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/dataQuestions')).GENERATED200_DATA_QUESTIONS,
  },
  {
    id: 'generated200-motion',
    title: 'PR #7 モーション命名問題',
    kind: 'naming',
    questionCount: 16,
    source: pr7Source('motionQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/motionQuestions')).GENERATED200_MOTION_QUESTIONS,
  },
  {
    id: 'generated200-ai',
    title: 'PR #7 オンボーディング・AI UI命名問題',
    kind: 'naming',
    questionCount: 20,
    source: pr7Source('aiQuestions.ts'),
    loadQuestions: async () => (await import('./generated200/aiQuestions')).GENERATED200_AI_QUESTIONS,
  },
  {
    id: 'core-diff',
    title: '基礎Before/After問題',
    kind: 'diff',
    questionCount: 24,
    loadQuestions: async () => (await import('./diffQuestions')).CORE_DIFF_QUESTIONS,
  },
  {
    id: 'extra-diff',
    title: '追加Before/After問題',
    kind: 'diff',
    questionCount: 24,
    loadQuestions: async () => (await import('./diffQuestionsExtra')).DIFF_QUESTIONS_EXTRA,
  },
  {
    id: 'generated200-ba-part1',
    title: 'PR #7 Before/After問題 第1バッチ',
    kind: 'diff',
    questionCount: 20,
    source: pr7Source('baPart1Questions.ts'),
    loadQuestions: async () => (await import('./generated200/baPart1Questions')).GENERATED200_BA_PART1_QUESTIONS,
  },
  {
    id: 'generated200-ba-part2',
    title: 'PR #7 Before/After問題 第2バッチ',
    kind: 'diff',
    questionCount: 20,
    source: pr7Source('baPart2Questions.ts'),
    loadQuestions: async () => (await import('./generated200/baPart2Questions')).GENERATED200_BA_PART2_QUESTIONS,
  },
];

export const ENABLED_NAMING_QUESTION_COUNT = QUESTION_COLLECTIONS.filter(
  (collection) => collection.kind === 'naming',
).reduce((total, collection) => total + collection.questionCount, 0);
export const ENABLED_COMPOSITION_QUESTION_COUNT = QUESTION_COLLECTIONS.filter(
  (collection) => collection.kind === 'composition',
).reduce((total, collection) => total + collection.questionCount, 0);
export const ENABLED_DIFF_QUESTION_COUNT = QUESTION_COLLECTIONS.filter(
  (collection) => collection.kind === 'diff',
).reduce((total, collection) => total + collection.questionCount, 0);
export const ENABLED_QUESTION_COUNT =
  ENABLED_NAMING_QUESTION_COUNT + ENABLED_COMPOSITION_QUESTION_COUNT + ENABLED_DIFF_QUESTION_COUNT;

export interface QuestionSelectionOptions {
  canonicalNamingOnly?: boolean;
}

export function questionCollectionsForMode(
  mode: QuizMode,
  options: QuestionSelectionOptions = {},
): QuizQuestionCollectionDefinition[] {
  const collections = mode === 'mixed'
    ? QUESTION_COLLECTIONS
    : QUESTION_COLLECTIONS.filter((collection) => collection.kind === mode);

  if (!options.canonicalNamingOnly) return collections;

  return collections.flatMap((collection) => {
    if (collection.kind !== 'naming') return [collection];
    const questionCount = canonicalNamingQuestionCountForCollection(collection.id);
    return questionCount > 0 ? [{ ...collection, questionCount }] : [];
  });
}

async function loadCollectionQuestions(
  collection: QuizQuestionCollectionDefinition,
  options: QuestionSelectionOptions = {},
): Promise<QuizQuestion[]> {
  const questions = await collection.loadQuestions();
  const selectedQuestions = options.canonicalNamingOnly && collection.kind === 'naming'
    ? questions.filter((question) => isCanonicalNamingQuestionId(question.id))
    : questions;
  return selectedQuestions.map((question) => ({ ...question, collectionId: collection.id }));
}

export async function loadQuestionsForCollections(
  collections: readonly QuizQuestionCollectionDefinition[],
  options: QuestionSelectionOptions = {},
): Promise<QuizQuestion[]> {
  const groups = await Promise.all(
    collections.map((collection) => loadCollectionQuestions(collection, options)),
  );
  return groups.flat();
}

export async function loadEnabledQuestions(
  mode: QuizMode = 'mixed',
  options: QuestionSelectionOptions = {},
): Promise<QuizQuestion[]> {
  return loadQuestionsForCollections(questionCollectionsForMode(mode, options), options);
}

export async function loadQuestionCollections(): Promise<QuizQuestionCollection[]> {
  return Promise.all(
    QUESTION_COLLECTIONS.map(async (collection) => ({
      id: collection.id,
      title: collection.title,
      source: collection.source,
      questionCount: collection.questionCount,
      questions: await loadCollectionQuestions(collection),
    })),
  );
}
