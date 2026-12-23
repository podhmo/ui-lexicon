#!/usr/bin/env node
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const dataDir = path.resolve('docs/data');
const cliFiles = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const files = cliFiles.length > 0
  ? cliFiles
  : existsSync(dataDir)
    ? readdirSync(dataDir)
        .filter((file) => file.endsWith('.json') && file.includes('candidate'))
        .map((file) => path.join(dataDir, file))
    : [];

const errors = [];
const warnings = [];
let candidateCount = 0;

function fail(file, message) {
  errors.push(`${file}: ${message}`);
}

function warn(file, message) {
  warnings.push(`${file}: ${message}`);
}

function isUrl(value) {
  return typeof value === 'string' && /^https:\/\/.+/.test(value);
}

for (const file of files) {
  let pool;
  try {
    pool = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    fail(file, `invalid JSON: ${error.message}`);
    continue;
  }

  if (!Array.isArray(pool.candidates)) {
    fail(file, 'candidates must be an array');
    continue;
  }
  candidateCount += pool.candidates.length;

  if (pool.candidates.length > 0 && !pool.license?.trim()) {
    fail(file, 'license is required when candidates exist');
  }
  if (pool.candidates.length > 0 && !pool.attribution?.trim()) {
    warn(file, 'attribution is empty');
  }

  const ids = new Set();
  pool.candidates.forEach((candidate, index) => {
    const label = `${file} candidate[${index}]`;
    if (!candidate || typeof candidate !== 'object') {
      fail(label, 'candidate must be an object');
      return;
    }
    for (const field of ['id', 'name', 'title', 'type', 'description', 'url']) {
      if (typeof candidate[field] !== 'string' || !candidate[field].trim()) {
        fail(label, `${field} is required`);
      }
    }
    if (candidate.id) {
      if (ids.has(candidate.id)) fail(label, `duplicate id ${candidate.id}`);
      ids.add(candidate.id);
    }
    if (candidate.url && !isUrl(candidate.url)) warn(label, `url is not an https URL: ${candidate.url}`);
    if (candidate.registryItemUrl && !isUrl(candidate.registryItemUrl)) {
      warn(label, `registryItemUrl is not an https URL: ${candidate.registryItemUrl}`);
    }
    if (candidate.description && candidate.description.trim().length < 40) {
      warn(label, `description is short (${candidate.description.trim().length} chars)`);
    }
  });
}

console.log(JSON.stringify({
  files: files.length,
  candidates: candidateCount,
  errors: errors.length,
  warnings: warnings.length,
}, null, 2));
for (const warning of warnings) console.warn(`warning: ${warning}`);

if (errors.length > 0) {
  console.error('question candidate validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
