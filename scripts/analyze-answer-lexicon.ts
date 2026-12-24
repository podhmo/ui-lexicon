import { writeFile } from 'node:fs/promises';
import { loadQuestionCollections } from '../src/data/questionCollections';

type ProvisionalClass = 'canonical-candidate' | 'descriptive-composite-candidate' | 'needs-human-review';

interface AnswerRow {
  collectionId: string;
  questionId: string;
  category: string;
  ja: string;
  en: string;
  normalizedEn: string;
  externalEvidence: string[];
  seedEvidence: boolean;
  descriptiveSignals: string[];
  provisionalClass: ProvisionalClass;
}

interface DiffAnswerRow {
  collectionId: string;
  questionId: string;
  category: string;
  ja: string;
  en: string;
  wordCount: number;
  firstToken: string;
  surfaceForm: 'instruction-like' | 'principle-label-like';
}

const manualCanonicalTerms = [
  'accordion', 'account menu', 'activity stream', 'alert banner', 'alert dialog', 'anchor link',
  'announcement bar', 'app launcher', 'autocomplete', 'autocomplete search', 'autosave indicator',
  'avatar group', 'avatar stack', 'back to top button', 'backdrop', 'badge', 'banner', 'bento grid',
  'bottom navigation bar', 'bottom sheet', 'breadcrumb', 'bulk action bar', 'calendar view', 'callout',
  'card grid', 'carousel', 'cascader', 'centered container', 'chat bubble', 'chat launcher',
  'checkbox group', 'choice cards', 'circular progress ring', 'clock dial', 'coach marks', 'color swatch picker',
  'combobox', 'command palette', 'comparison slider', 'confirmation dialog', 'context menu', 'count up',
  'cursor spotlight', 'data table', 'date picker', 'date range picker', 'disclosure', 'donut chart',
  'drag handle', 'drawer', 'drill down menu', 'dropdown list', 'dropdown menu', 'empty state',
  'fat footer', 'feature spotlight', 'file dropzone', 'filter chips', 'flip clock', 'floating action button',
  'floating navbar', 'floating toolbar', 'full bleed section', 'hamburger menu', 'heatmap', 'helper text',
  'hero overlay', 'hero section', 'holy grail layout', 'hover highlight', 'hover lift', 'infinite scroll',
  'inline alert', 'inline editor', 'kanban board', 'kebab menu', 'key value list', 'keyboard key',
  'kpi card', 'lightbox', 'linear progress bar', 'link in bio card', 'list row', 'listbox', 'load more button',
  'logo marquee', 'marquee', 'masonry grid', 'master detail view', 'media object', 'mega menu', 'menu button',
  'meter', 'modal dialog', 'multi select chip field', 'navigation rail', 'number stepper', 'odometer',
  'onboarding checklist', 'otp input', 'page control', 'pagination', 'parallax scrolling', 'password strength meter',
  'password visibility toggle', 'path bar', 'pie chart', 'pin input', 'placeholder', 'popover', 'popup tip',
  'presence indicator', 'pricing table', 'product tour', 'progress bar', 'radio card', 'radio group',
  'range slider', 'resize handle', 'rotating words', 'rule editor', 'scroll edge fade', 'scroll reveal',
  'scrollspy', 'search input', 'segmented control', 'side sheet', 'skeleton loader', 'skeleton screen',
  'skip link', 'slider', 'snackbar', 'source citations', 'sparkline', 'spinner', 'split button', 'split screen',
  'spotlight search', 'spring animation', 'stacked bar chart', 'star rating', 'stat card', 'status bar',
  'status dot', 'stepper', 'sticky footer', 'sticky header', 'sticky sidebar', 'streaming response',
  'submenu', 'suggested prompts', 'table of contents', 'tabs', 'tag chip', 'tag input', 'testimonial card',
  'text scramble', 'text shimmer', 'thinking indicator', 'three column layout', 'timeline', 'toast notification',
  'toggle switch', 'tooltip', 'top app bar', 'top tab bar', 'transfer list', 'tree view', 'treegrid',
  'treemap', 'typewriter effect', 'virtual knob', 'waffle menu', 'wheel picker', 'window splitter',
  'z pattern layout', 'f pattern layout', 'single column layout', 'asymmetric layout', 'zebra striping',
];

const contextNouns = [
  'admin', 'app home', 'changelog', 'checkout', 'company', 'competitor', 'countdown', 'error',
  'financial', 'focus', 'gift', 'integration', 'iphone', 'maps', 'music', 'order', 'portfolio',
  'productivity', 'project', 'release', 'resource', 'review', 'roadmap', 'sale', 'server', 'shop',
  'shopping', 'social', 'sports', 'sprint', 'stock', 'store', 'subscription', 'team', 'traffic',
  'transactions', 'weather', 'wishlist',
];

const variantModifiers = [
  'alternating', 'blurred', 'carded', 'centered', 'circular', 'countdown', 'dark', 'filtered', 'flip',
  'horizontal', 'inline', 'large', 'live preview', 'long form', 'masked', 'minimal', 'monogram', 'oversized',
  'range selectable', 'sequential', 'slim', 'split', 'standard', 'tabular', 'tile', 'two column',
  'two series', 'vertical', 'weekly',
];

const statePatterns = [
  /\b\d{3}\b/,
  /\bno results\b/,
  /\bnow next later\b/,
  /\bwith\b/,
  /\bfor\b/,
  /\band\b/,
  /\bdriven\b/,
  /\bsetup\b/,
];

const instructionStarters = new Set([
  'add', 'align', 'anchor', 'apply', 'avoid', 'center', 'clearly', 'combine', 'constrain',
  'convert', 'create', 'darken', 'declutter', 'de-emphasize', 'differentiate', 'display',
  'eliminate', 'enable', 'establish', 'expand', 'explain', 'focus', 'format', 'hide', 'increase',
  'left-align', 'lock', 'make', 'mark', 'match', 'mute', 'prevent', 'provide', 'reduce',
  'replace', 'right-align', 'separate', 'shift', 'show', 'standardize', 'switch', 'tighten',
  'tone', 'truncate', 'use',
]);

function normalizeTerm(value: string) {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[/+&-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeLoose(value: string) {
  return normalizeTerm(value).replace(/\b(control|controls|layout|section|page|view)\b/g, '').replace(/\s+/g, ' ').trim();
}

function termVariants(value: string) {
  const base = value.replace(/\(([^)]*)\)/g, ' $1 ').replace(/\//g, ' / ');
  const withoutParents = normalizeTerm(value);
  const parenthetical = [...value.matchAll(/\(([^)]*)\)/g)].map((match) => normalizeTerm(match[1]));
  const slashParts = base.split('/').map((part) => normalizeTerm(part));
  return [...new Set([withoutParents, ...parenthetical, ...slashParts].filter(Boolean))];
}

async function fetchText(url: string) {
  const response = await fetch(url, { headers: { 'user-agent': 'ui-lexicon-answer-lexicon-spike' } });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

function decodeEntities(value: string) {
  return value
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

async function fetchExternalLexicon() {
  const entries = new Map<string, string[]>();
  const add = (term: string, source: string) => {
    const normalized = normalizeTerm(term);
    if (!normalized) return;
    entries.set(normalized, [...new Set([...(entries.get(normalized) ?? []), source])]);
  };

  const [componentGalleryHtml, ariaHtml, kiboRegistry, devlRegistry] = await Promise.all([
    fetchText('https://component.gallery/components/'),
    fetchText('https://www.w3.org/WAI/ARIA/apg/patterns/'),
    fetchText('https://www.kibo-ui.com/r/registry.json').then((text) => JSON.parse(text) as { items: { title?: string; name?: string }[] }),
    fetchText('https://devl.dev/r/registry.json').then((text) => JSON.parse(text) as { items: { title?: string; name?: string; categories?: string[] }[] }),
  ]);

  for (const match of componentGalleryHtml.matchAll(/data-name="([^"]+)"/g)) {
    add(decodeEntities(match[1]), 'component-gallery');
  }
  for (const match of ariaHtml.matchAll(/<span>([^<]+)<\/span>\s*<\/h2>/g)) {
    add(decodeEntities(match[1]), 'wai-aria-apg');
  }
  for (const item of kiboRegistry.items) {
    if (item.title) add(item.title, 'kibo-ui');
    if (item.name) add(item.name.replaceAll('-', ' '), 'kibo-ui');
  }
  for (const item of devlRegistry.items) {
    if (!item.categories?.includes('component')) continue;
    if (item.title) add(item.title, 'devl-component');
    if (item.name) add(item.name.replaceAll('-', ' '), 'devl-component');
  }
  return entries;
}

function detectDescriptiveSignals(en: string, collectionId: string) {
  const normalized = normalizeTerm(en);
  const words = new Set(normalized.split(' '));
  const signals: string[] = [];

  for (const noun of contextNouns) {
    const normalizedNoun = normalizeTerm(noun);
    const nounPattern = new RegExp(`\\b${normalizedNoun.replaceAll(' ', '\\s+')}\\b`);
    if (nounPattern.test(normalized)) {
      signals.push(`domain/context noun: ${noun}`);
    }
  }
  for (const modifier of variantModifiers) {
    const normalizedModifier = normalizeTerm(modifier);
    if (normalizedModifier.split(' ').every((word) => words.has(word))) {
      signals.push(`variant modifier: ${modifier}`);
    }
  }
  for (const pattern of statePatterns) {
    if (pattern.test(normalized)) signals.push(`state/composition connector: ${pattern.source}`);
  }
  if (collectionId === 'layout-first-batch' || collectionId.startsWith('layout-expansion-')) {
    signals.push('provenance: Brok layout variant batch');
  }
  return [...new Set(signals)];
}

function classify(row: Omit<AnswerRow, 'provisionalClass'>): ProvisionalClass {
  const hasLexiconEvidence = row.seedEvidence || row.externalEvidence.length > 0;
  const strongContextSignals = row.descriptiveSignals.filter((signal) =>
    signal.startsWith('domain/context noun:') || signal.startsWith('state/composition connector:'),
  );
  if (strongContextSignals.length > 0) return 'descriptive-composite-candidate';
  if (row.descriptiveSignals.some((signal) => signal.startsWith('provenance:'))) return 'descriptive-composite-candidate';
  if (hasLexiconEvidence) return 'canonical-candidate';
  return 'needs-human-review';
}

function matchesLexicon(variants: string[], lexicon: Map<string, string[]>) {
  const sources = new Set<string>();
  for (const variant of variants) {
    for (const source of lexicon.get(variant) ?? []) sources.add(source);
    const loose = normalizeLoose(variant);
    if (loose && loose !== variant) {
      for (const source of lexicon.get(loose) ?? []) sources.add(source);
    }
  }
  return [...sources];
}

function classifyDiffSurface(en: string): DiffAnswerRow['surfaceForm'] {
  const firstToken = en.split(/\s+/)[0]?.toLowerCase() ?? '';
  return instructionStarters.has(firstToken) ? 'instruction-like' : 'principle-label-like';
}

const args = new Set(process.argv.slice(2));
const outIndex = process.argv.indexOf('--out');
const outPath = outIndex >= 0 ? process.argv[outIndex + 1] : undefined;
const skipNetwork = args.has('--offline');

const canonicalSeeds = new Map(
  manualCanonicalTerms.map((term) => [normalizeTerm(term), ['manual-canonical-seed']]),
);
const externalLexicon = skipNetwork ? new Map<string, string[]>() : await fetchExternalLexicon();
const lexicon = new Map<string, string[]>();
for (const [term, sources] of [...canonicalSeeds, ...externalLexicon]) {
  lexicon.set(term, [...new Set([...(lexicon.get(term) ?? []), ...sources])]);
}

const collections = await loadQuestionCollections();
const rows: AnswerRow[] = [];
const diffRows: DiffAnswerRow[] = [];
for (const collection of collections) {
  for (const question of collection.questions) {
    const correct = question.options.find((option) => option.id === question.correctOptionId);
    if (!correct) continue;
    if (question.kind === 'diff') {
      const firstToken = correct.en.split(/\s+/)[0]?.toLowerCase() ?? '';
      diffRows.push({
        collectionId: collection.id,
        questionId: question.id,
        category: question.category,
        ja: correct.ja,
        en: correct.en,
        wordCount: correct.en.split(/\s+/).length,
        firstToken,
        surfaceForm: classifyDiffSurface(correct.en),
      });
      continue;
    }
    const variants = termVariants(correct.en);
    const externalEvidence = matchesLexicon(variants, externalLexicon);
    const seedEvidence = matchesLexicon(variants, canonicalSeeds).length > 0;
    const base = {
      collectionId: collection.id,
      questionId: question.id,
      category: question.category,
      ja: correct.ja,
      en: correct.en,
      normalizedEn: normalizeTerm(correct.en),
      externalEvidence,
      seedEvidence,
      descriptiveSignals: detectDescriptiveSignals(correct.en, collection.id),
    };
    rows.push({ ...base, provisionalClass: classify(base) });
  }
}

const byCollection = Object.fromEntries(
  collections.map((collection) => {
    const items = rows.filter((row) => row.collectionId === collection.id);
    return [
      collection.id,
      {
        total: items.length,
        canonicalCandidate: items.filter((row) => row.provisionalClass === 'canonical-candidate').length,
        descriptiveCompositeCandidate: items.filter((row) => row.provisionalClass === 'descriptive-composite-candidate').length,
        needsHumanReview: items.filter((row) => row.provisionalClass === 'needs-human-review').length,
      },
    ];
  }),
);

const diffByCollection = Object.fromEntries(
  collections.map((collection) => {
    const items = diffRows.filter((row) => row.collectionId === collection.id);
    return [
      collection.id,
      {
        total: items.length,
        instructionLike: items.filter((row) => row.surfaceForm === 'instruction-like').length,
        principleLabelLike: items.filter((row) => row.surfaceForm === 'principle-label-like').length,
      },
    ];
  }),
);

const summary = {
  generatedAt: new Date().toISOString(),
  method: {
    note: 'spike heuristic, not ground truth; external exact matches plus a manual canonical seed and context/variant/provenance signals. diff surface form uses only the first English token.',
    externalLexiconTerms: externalLexicon.size,
    manualCanonicalSeedTerms: canonicalSeeds.size,
    offline: skipNetwork,
  },
  totals: {
    namingQuestions: rows.length,
    canonicalCandidate: rows.filter((row) => row.provisionalClass === 'canonical-candidate').length,
    descriptiveCompositeCandidate: rows.filter((row) => row.provisionalClass === 'descriptive-composite-candidate').length,
    needsHumanReview: rows.filter((row) => row.provisionalClass === 'needs-human-review').length,
    diffQuestions: diffRows.length,
    diffInstructionLike: diffRows.filter((row) => row.surfaceForm === 'instruction-like').length,
    diffPrincipleLabelLike: diffRows.filter((row) => row.surfaceForm === 'principle-label-like').length,
  },
  byCollection,
  diffByCollection,
  rows,
  diffRows,
};

const json = `${JSON.stringify(summary, null, 2)}\n`;
if (outPath) await writeFile(outPath, json);
console.log(JSON.stringify({ totals: summary.totals, byCollection, diffByCollection }, null, 2));
