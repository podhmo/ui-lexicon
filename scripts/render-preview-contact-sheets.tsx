import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { DiffPreview } from '../src/components/previews/DiffPreview';
import { NamingPreview } from '../src/components/previews/NamingPreview';
import { GENERATED_DIFF_QUESTIONS } from '../src/data/generatedQuestions';
import { GENERATED_NAMING_ADDITIONS } from '../src/data/namingQuestions';
import type { QuizQuestion } from '../src/types/quiz';

const outDir = process.argv[2] ?? '/tmp/ui-lexicon-contact-sheets';
mkdirSync(outDir, { recursive: true });

const assetsDir = path.join(process.cwd(), 'dist', 'assets');
const cssFile = readdirSync(assetsDir).find((file) => file.endsWith('.css'));
if (!cssFile) throw new Error('dist/assets/*.css not found; run npm run build first');
const css = readFileSync(path.join(assetsDir, cssFile), 'utf8');

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function page(title: string, body: string) {
  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(title)}</title>
<style>${css}</style>
<style>
body{margin:0;background:#f8fafc;color:#0f172a;font-family:ui-sans-serif,system-ui,sans-serif}
.sheet{max-width:1280px;margin:0 auto;padding:24px}
.sheet-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.card{background:white;border:1px solid #cbd5e1;border-radius:14px;padding:12px;min-width:0}
.card h2{font-size:13px;margin:0 0 4px}.card .meta{font:11px ui-monospace,monospace;color:#64748b;margin-bottom:10px}
.stage{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;justify-content:center;align-items:center;min-height:210px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pair .label{font-size:11px;font-weight:700;color:#475569;margin-bottom:4px}
</style>
</head>
<body><main class="sheet"><h1>${escapeHtml(title)}</h1>${body}</main></body>
</html>`;
}

function correctAnswer(question: QuizQuestion) {
  const correct = question.options.find((option) => option.id === question.correctOptionId);
  return correct ? `${correct.ja} / ${correct.en}` : question.correctOptionId;
}

function namingCard(question: QuizQuestion) {
  const preview = renderToStaticMarkup(createElement(NamingPreview, { id: question.id }));
  return `<section class="card"><h2>${escapeHtml(correctAnswer(question))}</h2><div class="meta">${escapeHtml(question.id)} · ${escapeHtml(question.category)}</div><div class="stage">${preview}</div></section>`;
}

function diffCard(question: QuizQuestion) {
  const before = renderToStaticMarkup(createElement(DiffPreview, { id: question.id, variant: 'before' }));
  const after = renderToStaticMarkup(createElement(DiffPreview, { id: question.id, variant: 'after' }));
  return `<section class="card"><h2>${escapeHtml(correctAnswer(question))}</h2><div class="meta">${escapeHtml(question.id)}</div><div class="pair"><div><div class="label">Before</div><div class="stage">${before}</div></div><div><div class="label">After</div><div class="stage">${after}</div></div></div></section>`;
}

const files: string[] = [];
const namingByCategory = new Map<string, QuizQuestion[]>();
for (const question of GENERATED_NAMING_ADDITIONS) {
  const questions = namingByCategory.get(question.category) ?? [];
  questions.push(question);
  namingByCategory.set(question.category, questions);
}
for (const [category, questions] of namingByCategory) {
  const slug = category.replace(/[^\p{L}\p{N}]+/gu, '-');
  const filename = `naming-${slug}.html`;
  writeFileSync(
    path.join(outDir, filename),
    page(`命名プレビュー: ${category} (${questions.length})`, `<div class="sheet-grid">${questions.map(namingCard).join('')}</div>`),
  );
  files.push(filename);
}

const chunkSize = 10;
for (let index = 0; index < GENERATED_DIFF_QUESTIONS.length; index += chunkSize) {
  const questions = GENERATED_DIFF_QUESTIONS.slice(index, index + chunkSize);
  const filename = `diff-${String(index / chunkSize + 1).padStart(2, '0')}.html`;
  writeFileSync(
    path.join(outDir, filename),
    page(`Before/Afterプレビュー ${index + 1}–${index + questions.length}`, `<div class="sheet-grid" style="grid-template-columns:1fr">${questions.map(diffCard).join('')}</div>`),
  );
  files.push(filename);
}

writeFileSync(
  path.join(outDir, 'index.html'),
  `<!doctype html><html lang="ja"><meta charset="utf-8"><body><h1>contact sheets</h1><ul>${files.map((file) => `<li><a href="./${file}">${file}</a></li>`).join('')}</ul></body></html>`,
);

console.log(JSON.stringify({ outDir, files }, null, 2));
