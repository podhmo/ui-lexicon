import type { QuizQuestionCollection } from '../types/quiz';
import { CORE_DIFF_QUESTIONS } from './diffQuestions';
import { DIFF_QUESTIONS_EXTRA } from './diffQuestionsExtra';
import { GENERATED200_AI_QUESTIONS } from './generated200/aiQuestions';
import { GENERATED200_BA_PART1_QUESTIONS } from './generated200/baPart1Questions';
import { GENERATED200_BA_PART2_QUESTIONS } from './generated200/baPart2Questions';
import { GENERATED200_DATA_QUESTIONS } from './generated200/dataQuestions';
import { GENERATED200_FEEDBACK_QUESTIONS } from './generated200/feedbackQuestions';
import { GENERATED200_FORM_QUESTIONS } from './generated200/formQuestions';
import { GENERATED200_LAYOUT_QUESTIONS } from './generated200/layoutQuestions';
import { GENERATED200_MOTION_QUESTIONS } from './generated200/motionQuestions';
import { GENERATED200_NAV_QUESTIONS } from './generated200/navQuestions';
import { GENERATED200_OVERLAY_QUESTIONS } from './generated200/overlayQuestions';
import {
  LAYOUT_EXPANSION_PART1_QUESTIONS,
  LAYOUT_EXPANSION_PART2_QUESTIONS,
  LAYOUT_EXPANSION_PART3_QUESTIONS,
  LAYOUT_EXPANSION_PART4_QUESTIONS,
  LAYOUT_EXPANSION_PART5_QUESTIONS,
  LAYOUT_EXPANSION_PART6_QUESTIONS,
} from './layoutExpansionQuestions';
import { CORE_NAMING_QUESTIONS } from './namingQuestions';
import { NAMING_QUESTIONS_EXTRA } from './namingQuestionsExtra';
import { NAMING_LAYOUT_QUESTIONS } from './namingLayoutQuestions';

const PR7_REVISION = '6bcdc33d9641ac281ec418af1ea58c61f2ab456d';

function pr7Source(fileName: string): NonNullable<QuizQuestionCollection['source']> {
  return {
    label: 'ui_lexicon_200 dataset (PR #7)',
    url: `https://github.com/podhmo/ui-lexicon/blob/${PR7_REVISION}/src/data/generated/${fileName}`,
    note: 'PR #7の生成ドラフトを現行QuizQuestion schemaへ転記し、既存問題と重複する38件は除外しています。',
  };
}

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
    id: 'layout-expansion-part1',
    title: '初期レイアウト問題 拡張第1バッチ',
    questions: LAYOUT_EXPANSION_PART1_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'layout-expansion-part2',
    title: '初期レイアウト問題 拡張第2バッチ',
    questions: LAYOUT_EXPANSION_PART2_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'layout-expansion-part3',
    title: '初期レイアウト問題 拡張第3バッチ',
    questions: LAYOUT_EXPANSION_PART3_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'layout-expansion-part4',
    title: '初期レイアウト問題 拡張第4バッチ',
    questions: LAYOUT_EXPANSION_PART4_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'layout-expansion-part5',
    title: '初期レイアウト問題 拡張第5バッチ',
    questions: LAYOUT_EXPANSION_PART5_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'layout-expansion-part6',
    title: '初期レイアウト問題 拡張第6バッチ',
    questions: LAYOUT_EXPANSION_PART6_QUESTIONS,
    source: {
      label: 'Brok UI open registry',
      url: 'https://brokui.dev/r/open/registry.json',
      license: 'MIT',
      note: '初期レイアウト候補200件の残りを領域ごと30件に分けて転記し、previewは主旨を残した簡略な自作HTML/Tailwindです。',
    },
  },
  {
    id: 'generated200-layout',
    title: 'PR #7 レイアウト命名問題',
    questions: GENERATED200_LAYOUT_QUESTIONS,
    source: pr7Source('layoutQuestions.ts'),
  },
  {
    id: 'generated200-nav',
    title: 'PR #7 ナビゲーション命名問題',
    questions: GENERATED200_NAV_QUESTIONS,
    source: pr7Source('navQuestions.ts'),
  },
  {
    id: 'generated200-form',
    title: 'PR #7 入力・フォーム命名問題',
    questions: GENERATED200_FORM_QUESTIONS,
    source: pr7Source('formQuestions.ts'),
  },
  {
    id: 'generated200-overlay',
    title: 'PR #7 モーダル・メニュー命名問題',
    questions: GENERATED200_OVERLAY_QUESTIONS,
    source: pr7Source('overlayQuestions.ts'),
  },
  {
    id: 'generated200-feedback',
    title: 'PR #7 通知・状態表示命名問題',
    questions: GENERATED200_FEEDBACK_QUESTIONS,
    source: pr7Source('feedbackQuestions.ts'),
  },
  {
    id: 'generated200-data',
    title: 'PR #7 データ表示命名問題',
    questions: GENERATED200_DATA_QUESTIONS,
    source: pr7Source('dataQuestions.ts'),
  },
  {
    id: 'generated200-motion',
    title: 'PR #7 モーション命名問題',
    questions: GENERATED200_MOTION_QUESTIONS,
    source: pr7Source('motionQuestions.ts'),
  },
  {
    id: 'generated200-ai',
    title: 'PR #7 オンボーディング・AI UI命名問題',
    questions: GENERATED200_AI_QUESTIONS,
    source: pr7Source('aiQuestions.ts'),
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
  {
    id: 'generated200-ba-part1',
    title: 'PR #7 Before/After問題 第1バッチ',
    questions: GENERATED200_BA_PART1_QUESTIONS,
    source: pr7Source('baPart1Questions.ts'),
  },
  {
    id: 'generated200-ba-part2',
    title: 'PR #7 Before/After問題 第2バッチ',
    questions: GENERATED200_BA_PART2_QUESTIONS,
    source: pr7Source('baPart2Questions.ts'),
  },
];

export const ENABLED_QUESTIONS = QUESTION_COLLECTIONS.flatMap((collection) => collection.questions);
export const ENABLED_NAMING_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'naming');
export const ENABLED_DIFF_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'diff');
