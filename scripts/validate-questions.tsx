import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DiffPreview } from '../src/components/previews/DiffPreview';
import { NamingPreview } from '../src/components/previews/NamingPreview';
import { DIFF_QUESTIONS } from '../src/data/diffQuestions';
import { NAMING_QUESTIONS } from '../src/data/namingQuestions';
import type { QuizQuestion } from '../src/types/quiz';

interface Issue {
  id: string;
  severity: 'error' | 'warning';
  message: string;
}

const issues: Issue[] = [];
const allQuestions = [...NAMING_QUESTIONS, ...DIFF_QUESTIONS];
const dataDir = path.resolve('docs/data');
const candidateFiles = existsSync(dataDir)
  ? readdirSync(dataDir)
      .filter((file) => file.endsWith('.json') && file.includes('candidate'))
      .map((file) => path.join(dataDir, file))
  : [];
const candidateIds = new Map<string, string>();

for (const file of candidateFiles) {
  try {
    const pool = JSON.parse(readFileSync(file, 'utf8')) as { candidates?: Array<{ id?: unknown }> };
    for (const candidate of pool.candidates ?? []) {
      if (typeof candidate.id !== 'string' || !candidate.id) continue;
      const previous = candidateIds.get(candidate.id);
      if (previous) {
        issues.push({
          id: candidate.id,
          severity: 'error',
          message: `candidate id is duplicated in ${previous} and ${file}`,
        });
      } else {
        candidateIds.set(candidate.id, file);
      }
    }
  } catch (error) {
    issues.push({
      id: file,
      severity: 'error',
      message: `candidate pool is invalid JSON: ${error instanceof Error ? error.message : String(error)}`,
    });
  }
}

function issue(id: string, severity: 'error' | 'warning', message: string) {
  issues.push({ id, severity, message });
}

function stripTags(html: string) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeText(text: string) {
  return text.toLowerCase().replace(/[\s（）()・]/g, '');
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

  if (question.phrases.length < 2) {
    issue(question.id, 'error', 'has fewer than 2 phrases');
  }
  for (const phrase of question.phrases) {
    if (!phrase.ja.trim() || !phrase.en.trim()) {
      issue(question.id, 'error', 'has a phrase without ja/en text');
    }
  }
}

function renderNaming(id: string) {
  return renderToStaticMarkup(createElement(NamingPreview, { id }));
}

function renderDiff(id: string, variant: 'before' | 'after') {
  return renderToStaticMarkup(createElement(DiffPreview, { id, variant }));
}

function validatePreview(question: QuizQuestion) {
  try {
    if (question.kind === 'naming') {
      const html = renderNaming(question.id);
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
      const beforeHtml = renderDiff(question.id, 'before');
      const afterHtml = renderDiff(question.id, 'after');
      if (beforeHtml.length < 100) issue(question.id, 'error', `before preview is too small (${beforeHtml.length} chars)`);
      if (afterHtml.length < 100) issue(question.id, 'error', `after preview is too small (${afterHtml.length} chars)`);
      if (beforeHtml === afterHtml) issue(question.id, 'error', 'before and after previews are identical');
    }
  } catch (error) {
    issue(question.id, 'error', `preview render crashed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

const seenIds = new Set<string>();
const correctAnswers = new Map<string, string[]>();
for (const question of allQuestions) {
  if (seenIds.has(question.id)) issue(question.id, 'error', 'question id is duplicated');
  seenIds.add(question.id);
  if (question.sourceId && !candidateIds.has(question.sourceId)) {
    issue(question.id, 'error', `sourceId ${question.sourceId} does not exist in docs/data candidate pools`);
  }
  validateStructure(question);
  validatePreview(question);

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
    naming: NAMING_QUESTIONS.length,
    diff: DIFF_QUESTIONS.length,
    candidateFiles: candidateFiles.length,
    candidates: candidateIds.size,
    sourceLinkedQuestions: allQuestions.filter((question) => question.sourceId).length,
    errors: errors.length,
    warnings: warnings.length,
  },
  correctDistribution,
  issues,
}, null, 2));

if (errors.length > 0) process.exitCode = 1;
