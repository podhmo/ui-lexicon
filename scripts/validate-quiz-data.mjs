import { readFileSync } from 'node:fs';
import { createJiti } from 'jiti';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const jiti = createJiti(import.meta.url);
const { NAMING_QUESTIONS } = await jiti.import('../src/data/namingQuestions.ts');
const { DIFF_QUESTIONS } = await jiti.import('../src/data/diffQuestions.ts');

const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function readText(path) {
  return readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
}

function previewCases(paths) {
  const ids = new Set();
  for (const path of paths) {
    const source = readText(path);
    for (const match of source.matchAll(/case '([^']+)':/g)) {
      ids.add(match[1]);
    }
  }
  return ids;
}

const namingPreviewIds = previewCases([
  'src/components/previews/NamingPreview.tsx',
  'src/components/previews/NamingPreviewExtra.tsx',
  'src/components/previews/NamingLayoutPreview.tsx',
]);
const diffPreviewIds = previewCases([
  'src/components/previews/DiffPreview.tsx',
  'src/components/previews/DiffPreviewExtra.tsx',
]);

const allQuestions = [...NAMING_QUESTIONS, ...DIFF_QUESTIONS];
const questionIds = new Set();
const correctAnswers = new Map();

for (const question of allQuestions) {
  if (questionIds.has(question.id)) fail(`duplicate question id: ${question.id}`);
  questionIds.add(question.id);

  if (!question.prompt?.trim()) fail(`${question.id}: empty prompt`);
  if (!question.explanation?.trim()) fail(`${question.id}: empty explanation`);
  if (!Array.isArray(question.options) || question.options.length !== 4) {
    fail(`${question.id}: options length is not 4`);
    continue;
  }

  const optionIds = new Set(question.options.map((option) => option.id));
  if (optionIds.size !== 4) fail(`${question.id}: duplicate option ids`);
  if (!optionIds.has(question.correctOptionId)) fail(`${question.id}: correctOptionId is missing from options`);

  const answerKeys = new Set();
  for (const option of question.options) {
    const key = `${option.ja}|${option.en}`;
    if (answerKeys.has(key)) fail(`${question.id}: duplicate option label ${key}`);
    answerKeys.add(key);
    if (option.id !== question.correctOptionId && !option.diffNote?.trim()) {
      fail(`${question.id}: distractor ${option.id} has no diffNote`);
    }
  }

  const correct = question.options.find((option) => option.id === question.correctOptionId);
  if (correct) {
    const key = `${correct.ja}|${correct.en}`;
    if (!correctAnswers.has(key)) correctAnswers.set(key, []);
    correctAnswers.get(key).push(question.id);
  }

  if (!Array.isArray(question.phrases) || question.phrases.length < 2) {
    fail(`${question.id}: fewer than 2 phrase pairs`);
  } else {
    for (const phrase of question.phrases) {
      if (!phrase.ja?.trim() || !phrase.en?.trim()) fail(`${question.id}: empty phrase pair`);
    }
  }

  if (question.kind === 'naming' && !namingPreviewIds.has(question.id)) {
    fail(`${question.id}: no naming preview case`);
  }
  if (question.kind === 'diff' && !diffPreviewIds.has(question.id)) {
    fail(`${question.id}: no diff preview case`);
  }
}

for (const [answer, ids] of correctAnswers) {
  if (ids.length > 1) fail(`duplicate correct answer ${answer}: ${ids.join(', ')}`);
}

const candidatesPath = 'docs/data/initial-layout-candidates.json';
let candidateIds = new Set();
try {
  const candidates = JSON.parse(readText(candidatesPath)).candidates;
  candidateIds = new Set(candidates.map((candidate) => candidate.id));
} catch {
  warnings.push(`${candidatesPath} is not available; sourceId validation skipped`);
}

for (const question of NAMING_QUESTIONS) {
  if (!question.sourceId) continue;
  if (candidateIds.size > 0 && !candidateIds.has(question.sourceId)) {
    fail(`${question.id}: unknown sourceId ${question.sourceId}`);
  }
}

const layoutBatch = NAMING_QUESTIONS.filter((question) => question.sourceId);
if (layoutBatch.length !== 20) {
  fail(`layout question batch size is ${layoutBatch.length}, expected 20`);
}

let renderedNamingPreviews = 0;
let renderedDiffPreviewVariants = 0;
if (errors.length === 0) {
  const vite = await createServer({
    appType: 'custom',
    logLevel: 'silent',
    server: { middlewareMode: true },
  });
  try {
    const { NamingPreview } = await vite.ssrLoadModule('/src/components/previews/NamingPreview.tsx');
    const { DiffPreview } = await vite.ssrLoadModule('/src/components/previews/DiffPreview.tsx');

    for (const question of NAMING_QUESTIONS) {
      try {
        const html = renderToStaticMarkup(React.createElement(NamingPreview, { id: question.id }));
        if (html.length < 80) fail(`${question.id}: naming preview rendered empty output`);
        else renderedNamingPreviews += 1;
      } catch (error) {
        fail(`${question.id}: naming preview render failed: ${error.message}`);
      }
    }

    for (const question of DIFF_QUESTIONS) {
      for (const variant of ['before', 'after']) {
        try {
          const html = renderToStaticMarkup(React.createElement(DiffPreview, { id: question.id, variant }));
          if (html.length < 80) fail(`${question.id}: ${variant} diff preview rendered empty output`);
          else renderedDiffPreviewVariants += 1;
        } catch (error) {
          fail(`${question.id}: ${variant} diff preview render failed: ${error.message}`);
        }
      }
    }
  } finally {
    await vite.close();
  }
}

console.log(`naming questions: ${NAMING_QUESTIONS.length}`);
console.log(`diff questions: ${DIFF_QUESTIONS.length}`);
console.log(`layout source-linked questions: ${layoutBatch.length}`);
console.log(`naming previews: ${namingPreviewIds.size}`);
console.log(`diff previews: ${diffPreviewIds.size}`);
console.log(`rendered naming previews: ${renderedNamingPreviews}`);
console.log(`rendered diff preview variants: ${renderedDiffPreviewVariants}`);

for (const warning of warnings) console.warn(`warning: ${warning}`);

if (errors.length > 0) {
  console.error('\nquiz data validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('quiz data validation passed');
