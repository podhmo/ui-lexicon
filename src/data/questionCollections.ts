import type { QuizQuestionCollection } from '../types/quiz';
import { CORE_DIFF_QUESTIONS } from './diffQuestions';
import { DIFF_QUESTIONS_EXTRA } from './diffQuestionsExtra';
import { CORE_NAMING_QUESTIONS } from './namingQuestions';
import { NAMING_QUESTIONS_EXTRA } from './namingQuestionsExtra';
import { NAMING_LAYOUT_QUESTIONS } from './namingLayoutQuestions';

export const QUESTION_COLLECTIONS: QuizQuestionCollection[] = [
  {
    id: 'core-naming',
    title: '基礎命名問題',
    questions: CORE_NAMING_QUESTIONS,
  },
  {
    id: 'extra-naming',
    title: '追加命名問題',
    questions: NAMING_QUESTIONS_EXTRA,
  },
  {
    id: 'layout-first-batch',
    title: '初期レイアウト問題 第1バッチ',
    questions: NAMING_LAYOUT_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: 'license=openのitemsのlayout名・説明文・preview URLを題材にし、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'core-diff',
    title: '基礎Before/After問題',
    questions: CORE_DIFF_QUESTIONS,
  },
  {
    id: 'extra-diff',
    title: '追加Before/After問題',
    questions: DIFF_QUESTIONS_EXTRA,
  },
];

export const ENABLED_QUESTIONS = QUESTION_COLLECTIONS.flatMap((collection) => collection.questions);
export const ENABLED_NAMING_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'naming');
export const ENABLED_DIFF_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'diff');
