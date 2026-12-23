export interface GeneratedQuizOption {
  id: string;
  ja?: string;
  en?: string;
  label?: string;
  termJa?: string;
  termEn?: string;
  termId?: string;
  labelJa?: string;
  labelEn?: string;
  enLabel?: string;
  refId?: string;
  diffNote?: string;
  [key: string]: unknown;
}

export interface GeneratedQuizPhrase {
  ja: string;
  en: string;
  [key: string]: unknown;
}

export interface GeneratedQuizQuestion {
  id: string;
  kind?: 'naming' | 'diff' | 'before-after';
  category: string;
  prompt?: string;
  hint?: string;
  correctOptionId: string;
  options: GeneratedQuizOption[];
  explanation?: string;
  description?: string;
  phrases?: GeneratedQuizPhrase[];
  [key: string]: unknown;
}
