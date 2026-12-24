export type QuizMode = 'mixed' | 'naming' | 'composition' | 'diff';
export type QuizCount = 5 | 10 | 'all';
export type CompareViewMode = 'toggle' | 'slider' | 'stacked' | 'side-by-side';

export interface QuizOption {
  id: string;
  ja: string;
  en: string;
  diffNote?: string;
}

export interface QuizPhrase {
  ja: string;
  en: string;
}

export interface QuizQuestion {
  id: string;
  kind: 'naming' | 'composition' | 'diff';
  collectionId?: string;
  category: string;
  prompt: string;
  hint?: string;
  correctOptionId: string;
  sourceId?: string;
  previewQuestionId?: string;
  previewCollectionId?: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
  explanation: string;
  phrases: QuizPhrase[];
}

export interface QuizCollectionSource {
  label?: string;
  url?: string;
  license?: string;
  note?: string;
}

export interface QuizQuestionCollection {
  id: string;
  title: string;
  questions: QuizQuestion[];
  questionCount?: number;
  source?: QuizCollectionSource;
}

export interface QuizQuestionCollectionDefinition {
  id: string;
  title: string;
  kind: QuizQuestion['kind'];
  questionCount: number;
  source?: QuizCollectionSource;
  loadQuestions: () => Promise<QuizQuestion[]>;
}

export interface SessionAnswer {
  question: QuizQuestion;
  selectedOptionId: string;
  isCorrect: boolean;
}

export interface QuizPreferences {
  mode: QuizMode;
  count: QuizCount;
  canonicalNamingOnly: boolean;
}
