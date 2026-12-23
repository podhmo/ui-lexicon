import { loadQuestionCollections } from '../src/data/questionCollections';

const QUESTION_COLLECTIONS = await loadQuestionCollections();

function escapeCell(value: string) {
  return value.replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

const rows = QUESTION_COLLECTIONS.flatMap((collection) =>
  collection.questions.map((question) => {
    const correct = question.options.find((option) => option.id === question.correctOptionId);
    return {
      collection: collection.id,
      collectionTitle: collection.title,
      question: question.id,
      kind: question.kind,
      category: question.category,
      correct: correct ? `${correct.ja} / ${correct.en}` : 'missing',
      sourceId: question.sourceId ?? '',
      sourceLabel: collection.source?.label ?? '',
      sourceUrl: collection.source?.url ?? '',
      sourceLicense: collection.source?.license ?? '',
      sourceNote: collection.source?.note ?? '',
    };
  }),
);

if (process.argv.includes('--json')) {
  console.log(JSON.stringify(rows, null, 2));
} else {
  console.log('| collection | question | kind | category | correct | source |');
  console.log('| --- | --- | --- | --- | --- | --- |');
  for (const row of rows) {
    const sourceParts = [row.sourceId, row.sourceLabel, row.sourceUrl, row.sourceLicense, row.sourceNote].filter(Boolean);
    console.log(`| ${escapeCell(row.collection)} | ${escapeCell(row.question)} | ${row.kind} | ${escapeCell(row.category)} | ${escapeCell(row.correct)} | ${escapeCell(sourceParts.join(' / ') || '-')} |`);
  }
}
