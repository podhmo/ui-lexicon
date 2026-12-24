import { writeFileSync } from 'node:fs';
import { loadQuestionCollections } from '../src/data/questionCollections';

const collections = await loadQuestionCollections();
const questions = collections.flatMap((collection) => collection.questions);
const namingQuestions = questions.filter((question) => question.kind === 'naming');
const compositionQuestions = questions.filter((question) => question.kind === 'composition');

function correctAnswer(question: (typeof questions)[number]) {
  return question.options.find((option) => option.id === question.correctOptionId);
}

function englishWords(text: string) {
  return text.replace(/[()/]/g, ' ').trim().split(/\s+/).filter(Boolean).length;
}

function median(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted.length === 0 ? 0 : sorted[Math.floor((sorted.length - 1) / 2)];
}

function summarizeLengths(group: readonly typeof questions[number][]) {
  const corrects = group.map((question) => correctAnswer(question)).filter((option) => option !== undefined);
  return {
    questions: group.length,
    correctEnglishWordsMedian: median(corrects.map((option) => englishWords(option.en))),
    correctJapaneseCharsMedian: median(corrects.map((option) => [...option.ja].length)),
  };
}

const brokCollectionIds = new Set([
  'layout-first-batch',
  ...Array.from({ length: 6 }, (_, index) => `layout-expansion-part${index + 1}`),
]);
const baseCollectionIds = new Set(['core-naming', 'extra-naming']);

const namingGroups = {
  base: namingQuestions.filter((question) => baseCollectionIds.has(question.collectionId ?? '')),
  generated200: namingQuestions.filter((question) => question.collectionId?.startsWith('generated200-')),
  brokLayout: namingQuestions.filter((question) => brokCollectionIds.has(question.collectionId ?? '')),
};

function wordLengthStats(group: readonly typeof questions[number][]) {
  const counts = group.map((question) => englishWords(correctAnswer(question)?.en ?? ''));
  return {
    questions: group.length,
    englishWordsMedian: median(counts),
    threeOrMoreEnglishWords: counts.filter((count) => count >= 3).length,
    threeOrMoreEnglishWordsPct: group.length === 0 ? 0 : Number(((counts.filter((count) => count >= 3).length / group.length) * 100).toFixed(1)),
  };
}

const namingByPreviewId = new Map(namingQuestions.map((question) => [question.id, question]));
const compositionDetails = compositionQuestions.map((question) => {
  const correct = correctAnswer(question);
  const sourceNaming = question.previewQuestionId ? namingByPreviewId.get(question.previewQuestionId) : undefined;
  const sourceCorrect = sourceNaming ? correctAnswer(sourceNaming) : undefined;
  const lengths = question.options.map((option) => ({
    id: option.id,
    jaChars: [...option.ja].length,
    enWords: englishWords(option.en),
  }));
  const correctLength = correct ? [...correct.ja].length : 0;
  const longerOptions = lengths.filter((option) => option.jaChars > correctLength).length;
  const sameLengthOptions = lengths.filter((option) => option.id !== question.correctOptionId && option.jaChars === correctLength).length;

  return {
    id: question.id,
    category: question.category,
    previewQuestionId: question.previewQuestionId ?? null,
    previewCollectionId: question.previewCollectionId ?? null,
    correctJapaneseChars: correctLength,
    correctEnglishWords: correct ? englishWords(correct.en) : 0,
    correctIsStrictlyLongestOption: longerOptions === 0 && sameLengthOptions === 0,
    longerOptionCount: longerOptions,
    sameLengthOptionCount: sameLengthOptions,
    sourceNamingCorrectEn: sourceCorrect?.en ?? null,
    reusesSourceNamingLabel: Boolean(correct && sourceCorrect && correct.en === sourceCorrect.en),
  };
});

const analysis = {
  totals: {
    questions: questions.length,
    naming: namingQuestions.length,
    composition: compositionQuestions.length,
    diff: questions.filter((question) => question.kind === 'diff').length,
  },
  namingGroups: Object.fromEntries(
    Object.entries(namingGroups).map(([key, group]) => [key, wordLengthStats(group)]),
  ),
  composition: {
    ...summarizeLengths(compositionQuestions),
    byCategory: Object.fromEntries(
      [...new Set(compositionQuestions.map((question) => question.category))].map((category) => [
        category,
        compositionQuestions.filter((question) => question.category === category).length,
      ]),
    ),
    questionsWithReusedPreviewReference: compositionDetails.filter(
      (detail) => detail.previewQuestionId && detail.previewCollectionId,
    ).length,
    questionsReusingSourceNamingLabel: compositionDetails.filter((detail) => detail.reusesSourceNamingLabel).length,
    questionsWhereCorrectIsStrictlyLongestOption: compositionDetails.filter((detail) => detail.correctIsStrictlyLongestOption).length,
    details: compositionDetails,
  },
};

const outIndex = process.argv.indexOf('--out');
if (outIndex >= 0 && process.argv[outIndex + 1]) {
  writeFileSync(process.argv[outIndex + 1], `${JSON.stringify(analysis, null, 2)}\n`);
}

console.log(JSON.stringify(analysis, null, 2));
