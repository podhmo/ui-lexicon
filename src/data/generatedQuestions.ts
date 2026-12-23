import type { QuizOption, QuizQuestion } from '../types/quiz';
import { AI_QUESTIONS } from './generated/aiQuestions';
import { BA_PART1_QUESTIONS } from './generated/baPart1Questions';
import { BA_PART2_QUESTIONS } from './generated/baPart2Questions';
import { DATA_QUESTIONS } from './generated/dataQuestions';
import { FEEDBACK_QUESTIONS } from './generated/feedbackQuestions';
import { FORM_QUESTIONS } from './generated/formQuestions';
import type {
  GeneratedQuizOption,
  GeneratedQuizQuestion,
} from './generated/generatedTypes';
import { LAYOUT_QUESTIONS } from './generated/layoutQuestions';
import { MOTION_QUESTIONS } from './generated/motionQuestions';
import { NAV_QUESTIONS } from './generated/navQuestions';
import { OVERLAY_QUESTIONS } from './generated/overlayQuestions';

function normalizeOption(questionId: string, option: GeneratedQuizOption): QuizOption {
  const ja = option.ja ?? option.label ?? option.termJa ?? option.labelJa;
  const en = option.en ?? option.termEn ?? option.labelEn ?? option.enLabel ?? option.termId ?? option.refId;
  if (!ja || !en) {
    throw new Error(`generated question ${questionId} has an option without ja/en text`);
  }
  return {
    id: option.id,
    ja,
    en,
    ...(typeof option.diffNote === 'string' ? { diffNote: option.diffNote } : {}),
  };
}

function normalizeQuestion(question: GeneratedQuizQuestion): QuizQuestion {
  const options = question.options.map((option) => normalizeOption(question.id, option));
  const explanation = question.explanation ?? question.description;
  if (options.length !== 4) {
    throw new Error(`generated question ${question.id} has ${options.length} options`);
  }
  if (!explanation) {
    throw new Error(`generated question ${question.id} has no explanation`);
  }
  const prompt = question.prompt ?? `この${question.category}の名称はどれ？`;
  const category =
    question.category === 'input-form'
      ? '入力フォーム'
      : question.category === 'data'
        ? 'データ表示'
        : question.category === 'motion'
          ? 'モーション・動作'
          : question.category;

  return {
    id: question.id,
    kind: question.kind === 'before-after' ? 'diff' : (question.kind ?? 'naming'),
    category,
    prompt,
    ...(question.hint ? { hint: question.hint } : {}),
    correctOptionId: question.correctOptionId,
    options: options as [QuizOption, QuizOption, QuizOption, QuizOption],
    explanation,
    phrases: question.phrases ?? [],
  };
}

const GENERATED_NAMING_QUESTIONS: GeneratedQuizQuestion[] = [
  ...LAYOUT_QUESTIONS,
  ...NAV_QUESTIONS,
  ...FORM_QUESTIONS,
  ...OVERLAY_QUESTIONS,
  ...FEEDBACK_QUESTIONS,
  ...DATA_QUESTIONS,
  ...MOTION_QUESTIONS,
  ...AI_QUESTIONS,
];

export const NORMALIZED_GENERATED_NAMING_QUESTIONS: QuizQuestion[] =
  GENERATED_NAMING_QUESTIONS.map(normalizeQuestion);

export const GENERATED_DIFF_QUESTIONS: QuizQuestion[] = [
  ...BA_PART1_QUESTIONS,
  ...BA_PART2_QUESTIONS,
].map((question) => ({ ...normalizeQuestion(question), kind: 'diff' }));
