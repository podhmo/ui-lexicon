import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  loadDiffPreviewComponent,
  loadNamingPreviewComponent,
} from '../src/components/previews/previewRegistry';
import {
  BORDERLINE_NAMING_QUESTION_COUNT,
  BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION,
  CANONICAL_NAMING_QUESTION_COUNT,
  CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION,
  isCanonicalNamingQuestionId,
} from '../src/data/canonicalNamingQuestions';
import {
  loadQuestionsForCollections,
  loadQuestionCollections,
  questionCollectionsForMode,
} from '../src/data/questionCollections';
import type { QuizQuestion } from '../src/types/quiz';

const QUESTION_COLLECTIONS = await loadQuestionCollections();
const ENABLED_QUESTIONS = QUESTION_COLLECTIONS.flatMap((collection) => collection.questions);
const ENABLED_NAMING_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'naming');
const ENABLED_COMPOSITION_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'composition');
const ENABLED_DIFF_QUESTIONS = ENABLED_QUESTIONS.filter((question) => question.kind === 'diff');

interface Issue {
  id: string;
  severity: 'error' | 'warning';
  message: string;
}

const issues: Issue[] = [];
const allQuestions = ENABLED_QUESTIONS;

function issue(id: string, severity: 'error' | 'warning', message: string) {
  issues.push({ id, severity, message });
}

function stripTags(html: string) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeText(text: string) {
  return text.toLowerCase().replace(/[\s（）()・]/g, '');
}

function validateCollections() {
  const collectionIds = new Set<string>();
  for (const collection of QUESTION_COLLECTIONS) {
    if (!collection.id.trim()) issue('question-collections', 'error', 'collection id is empty');
    if (collectionIds.has(collection.id)) {
      issue(collection.id, 'error', 'collection id is duplicated');
    }
    collectionIds.add(collection.id);
    if (!collection.title.trim()) issue(collection.id, 'error', 'collection title is empty');
    if (collection.questions.length === 0) issue(collection.id, 'warning', 'collection has no questions');
    if (collection.questionCount !== collection.questions.length) {
      issue(
        collection.id,
        'error',
        `declared questionCount ${collection.questionCount} does not match loaded questions ${collection.questions.length}`,
      );
    }
  }
}

function validateNamingIdLedger(
  ledgerName: string,
  entriesByCollection: Record<string, readonly string[]>,
) {
  const questionById = new Map(ENABLED_QUESTIONS.map((question) => [question.id, question]));
  const seenIds = new Set<string>();

  for (const [collectionId, questionIds] of Object.entries(entriesByCollection)) {
    for (const questionId of questionIds) {
      if (seenIds.has(questionId)) {
        issue(questionId, 'error', `${ledgerName} question id is duplicated across collections`);
      }
      seenIds.add(questionId);

      const question = questionById.get(questionId);
      if (!question) {
        issue(questionId, 'error', `${ledgerName} question id does not exist`);
        continue;
      }
      if (question.kind !== 'naming') {
        issue(questionId, 'error', `${ledgerName} id points to a non-naming question`);
      }
      if (question.collectionId !== collectionId) {
        issue(
          questionId,
          'error',
          `${ledgerName} collection mismatch: expected ${collectionId}, actual ${question.collectionId}`,
        );
      }
    }
  }

  return seenIds;
}

function validateCanonicalNamingAllowlist() {
  const canonicalIds = validateNamingIdLedger('canonical naming', CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION);
  const borderlineIds = validateNamingIdLedger(
    'borderline naming',
    BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION,
  );
  for (const questionId of canonicalIds) {
    if (borderlineIds.has(questionId)) {
      issue(questionId, 'error', 'question id is both canonical and borderline');
    }
  }
}

async function validateCanonicalNamingSelection() {
  const collections = questionCollectionsForMode('naming', { canonicalNamingOnly: true });
  const declaredCount = collections.reduce((total, collection) => total + collection.questionCount, 0);
  if (declaredCount !== CANONICAL_NAMING_QUESTION_COUNT) {
    issue(
      'canonical-naming-selection',
      'error',
      `declared canonical collection count ${declaredCount} does not match allowlist ${CANONICAL_NAMING_QUESTION_COUNT}`,
    );
  }

  const questions = await loadQuestionsForCollections(collections, { canonicalNamingOnly: true });
  if (questions.length !== CANONICAL_NAMING_QUESTION_COUNT) {
    issue(
      'canonical-naming-selection',
      'error',
      `loaded canonical questions ${questions.length} does not match allowlist ${CANONICAL_NAMING_QUESTION_COUNT}`,
    );
  }
  for (const question of questions) {
    if (!isCanonicalNamingQuestionId(question.id)) {
      issue(question.id, 'error', 'non-canonical question leaked into canonical naming selection');
    }
  }
}

function validateStructure(question: QuizQuestion) {
  if (!question.prompt.trim()) issue(question.id, 'error', 'prompt is empty');
  if (!question.explanation.trim()) issue(question.id, 'error', 'explanation is empty');
  if (question.options.length !== 4) {
    issue(question.id, 'error', `has ${question.options.length} options`);
  }

  const optionIds = new Set(question.options.map((option) => option.id));
  if (optionIds.size !== question.options.length) {
    issue(question.id, 'error', 'option ids are duplicated');
  }
  if (!optionIds.has(question.correctOptionId)) {
    issue(question.id, 'error', `correctOptionId ${question.correctOptionId} is not in options`);
  }

  const normalizedLabels = new Map<string, string>();
  for (const option of question.options) {
    if (!option.ja.trim() || !option.en.trim()) {
      issue(question.id, 'error', `option ${option.id} lacks ja/en text`);
    }
    const normalized = normalizeText(`${option.ja}|${option.en}`);
    const previous = normalizedLabels.get(normalized);
    if (previous) {
      issue(question.id, 'error', `options ${previous} and ${option.id} have duplicate text`);
    }
    normalizedLabels.set(normalized, option.id);

    const isCorrect = option.id === question.correctOptionId;
    if (isCorrect && option.diffNote) {
      issue(question.id, 'error', 'correct option has diffNote');
    }
    if (!isCorrect && !option.diffNote) {
      issue(question.id, 'error', `incorrect option ${option.id} has no diffNote`);
    }
  }

  if (question.kind === 'composition') {
    const correctOption = question.options.find((option) => option.id === question.correctOptionId);
    if (correctOption) {
      const correctLength = [...correctOption.ja].length;
      const maxIncorrectLength = Math.max(
        ...question.options.filter((option) => option.id !== question.correctOptionId).map((option) => [...option.ja].length),
      );
      if (correctLength > maxIncorrectLength) {
        issue(question.id, 'warning', 'correct composition option is strictly the longest Japanese choice');
      }
    }
  }

  if (question.phrases.length < 2) {
    issue(question.id, 'error', 'has fewer than 2 phrases');
  }
  for (const phrase of question.phrases) {
    if (!phrase.ja.trim() || !phrase.en.trim()) {
      issue(question.id, 'error', 'has a phrase without ja/en text');
    }
  }
}

async function renderNaming(question: QuizQuestion) {
  const Preview = await loadNamingPreviewComponent(question);
  return renderToStaticMarkup(
    createElement(Preview, { id: question.previewQuestionId ?? question.id }),
  );
}

async function renderDiff(question: QuizQuestion, variant: 'before' | 'after') {
  const Preview = await loadDiffPreviewComponent(question);
  return renderToStaticMarkup(createElement(Preview, { id: question.id, variant }));
}

async function validatePreview(question: QuizQuestion) {
  try {
    if (question.kind !== 'diff') {
      const html = await renderNaming(question);
      if (html.length < 100) issue(question.id, 'error', `naming preview is too small (${html.length} chars)`);
      if (html.includes('>プレビュー<')) issue(question.id, 'error', 'naming preview falls back to placeholder');

      const correct = question.options.find((option) => option.id === question.correctOptionId);
      const visibleText = normalizeText(stripTags(html));
      if (correct) {
        const jaNeedle = normalizeText(correct.ja);
        const enNeedle = normalizeText(correct.en);
        if (jaNeedle.length >= 4 && visibleText.includes(jaNeedle)) {
          issue(question.id, 'warning', `correct Japanese term appears in preview: ${correct.ja}`);
        }
        if (enNeedle.length >= 4 && visibleText.includes(enNeedle)) {
          issue(question.id, 'warning', `correct English term appears in preview: ${correct.en}`);
        }
      }
    } else {
      const beforeHtml = await renderDiff(question, 'before');
      const afterHtml = await renderDiff(question, 'after');
      if (beforeHtml.length < 100) issue(question.id, 'error', `before preview is too small (${beforeHtml.length} chars)`);
      if (afterHtml.length < 100) issue(question.id, 'error', `after preview is too small (${afterHtml.length} chars)`);
      if (beforeHtml === afterHtml) issue(question.id, 'error', 'before and after previews are identical');
    }
  } catch (error) {
    issue(question.id, 'error', `preview render crashed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

validateCollections();
validateCanonicalNamingAllowlist();
await validateCanonicalNamingSelection();

const seenIds = new Set<string>();
const correctAnswers = new Map<string, string[]>();
for (const question of allQuestions) {
  if (seenIds.has(question.id)) issue(question.id, 'error', 'question id is duplicated');
  seenIds.add(question.id);
  validateStructure(question);
  await validatePreview(question);

  const correct = question.options.find((option) => option.id === question.correctOptionId);
  if (correct) {
    const key = normalizeText(`${correct.ja}|${correct.en}`);
    correctAnswers.set(key, [...(correctAnswers.get(key) ?? []), question.id]);
  }
}

for (const [answer, ids] of correctAnswers) {
  if (ids.length > 1) {
    issue(ids[0], 'warning', `correct answer is shared by multiple questions (${ids.join(', ')}): ${answer}`);
  }
}

const errors = issues.filter((item) => item.severity === 'error');
const warnings = issues.filter((item) => item.severity === 'warning');
const correctDistribution: Record<string, number> = {};
for (const question of allQuestions) {
  correctDistribution[question.correctOptionId] =
    (correctDistribution[question.correctOptionId] ?? 0) + 1;
}

console.log(JSON.stringify({
  totals: {
    questions: allQuestions.length,
    naming: ENABLED_NAMING_QUESTIONS.length,
    canonicalNaming: CANONICAL_NAMING_QUESTION_COUNT,
    borderlineNaming: BORDERLINE_NAMING_QUESTION_COUNT,
    composition: ENABLED_COMPOSITION_QUESTIONS.length,
    diff: ENABLED_DIFF_QUESTIONS.length,
    collections: QUESTION_COLLECTIONS.length,
    sourceTaggedQuestions: allQuestions.filter((question) => question.sourceId).length,
    errors: errors.length,
    warnings: warnings.length,
  },
  collections: QUESTION_COLLECTIONS.map((collection) => ({
    id: collection.id,
    title: collection.title,
    questions: collection.questions.length,
    naming: collection.questions.filter((question) => question.kind === 'naming').length,
    canonicalNaming: CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION[collection.id]?.length ?? 0,
    borderlineNaming: BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION[collection.id]?.length ?? 0,
    composition: collection.questions.filter((question) => question.kind === 'composition').length,
    diff: collection.questions.filter((question) => question.kind === 'diff').length,
    source: collection.source ?? null,
  })),
  correctDistribution,
  issues,
}, null, 2));

if (errors.length > 0) process.exitCode = 1;
