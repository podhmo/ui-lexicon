import { writeFileSync } from 'node:fs';
import {
  BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION,
  CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION,
} from '../src/data/canonicalNamingQuestions';
import { LAYOUT_EXPANSION_SPECS } from '../src/data/layoutExpansionQuestions';
import { loadQuestionCollections } from '../src/data/questionCollections';

const FROZEN_SNAPSHOT_URL = 'https://raw.githubusercontent.com/podhmo/ui-lexicon/da4f3c6ac56c60201df128b42c38420767826ffa/docs/data/ui-quiz-source-snapshot.json';
const BROK_REGISTRY_URL = 'https://brokui.dev/r/open/registry.json';
const SHADCN_INDEX_URL = 'https://ui.shadcn.com/r/index.json';
const DEFAULT_OUT = 'docs/data/naming-canonicality-ledger.csv';

const outPath = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : DEFAULT_OUT;

type AnyRecord = Record<string, any>;

const strictCanonicalIds = new Set(Object.values(CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION).flat());
const borderlineIds = new Set(Object.values(BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION).flat());

const EFFECT_IDS = new Set([
  'n-odometer',
  'n-count-up',
  'n-hover-lift',
  'n-cursor-spotlight',
  'n-text-shimmer',
  'n-marquee',
  'n-flip-clock',
  'n-hover-highlight',
  'n-typewriter',
  'n-rotating-words',
  'n-text-scramble',
  'n-parallax-scrolling',
  'n-scroll-reveal',
  'n-hide-on-scroll-header',
  'n-spring-animation',
  'n-easing-curve',
  'n-scroll-edge-fade',
  'n-infinite-scroll',
]);

const FEATURE_OR_FLOW_IDS = new Set([
  'n-suggested-prompts',
  'n-source-citations',
  'n-capability-notice',
  'n-refinement-controls',
  'n-feature-spotlight',
  'n-onboarding-checklist',
  'n-permission-priming',
  'n-context-setup',
  'n-streaming-response',
  'n-thinking-indicator',
  'n-autosave-indicator',
]);

const SCENE_VARIANT_OVERRIDES = new Set([
  'n-pricing-table',
  'n-testimonial-card',
  'n-link-in-bio-card',
  'n-stat-card',
  'n-kpi-card',
  'n-activity-stream',
]);

const BROK_COMPOUND_IDS = new Set([
  'nl2-logo-cloud-marquee',
  'nl2-media-widget-radial',
  'nl2-image-text-row',
  'nl2-description-list-sections',
  'nl2-page-state-application',
  'nl2-process-vertical',
  'nl2-stats-grid',
  'nl2-dot-matrix-board',
  'nl2-flip-cards-grid',
  'nl2-hover-reveal-list-index',
  'nl2-select-card',
  'nl2-scroll-reveal',
  'nl2-sticky-content-gallery-split',
  'nl2-text-banner-statement',
  'nl2-features-bento-tiles',
  'nl2-hero-mockup',
  'nl2-header-drawer',
  'nl2-gallery-split',
  'nl2-logo-cloud-cards',
  'nl2-banner-announcement',
  'nl2-activity-feed-timeline',
  'nl2-calendar-widget-week',
  'nl2-chart-comparison',
  'nl2-image-text-band',
  'nl2-media-content-slider-alternating',
  'nl2-description-list-detail',
  'nl2-empty-state-no-results',
  'nl2-page-state-centered',
  'nl2-process-horizontal',
  'nl2-stats-split',
  'nl2-features-alternating',
  'nl2-app-navbar-default',
]);

function normalizeBase(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeKey(value: string): string {
  return normalizeBase(value)
    .split(' ')
    .filter(Boolean)
    .map((token) => (
      token.length > 3 && token.endsWith('s') && !token.endsWith('ss') && token !== 'progress' && token !== 'status'
        ? token.slice(0, -1)
        : token
    ))
    .join(' ');
}

function labelVariants(label: string): string[] {
  const variants: string[] = [];
  const base = label.replace(/\([^)]*\)/g, '').trim();
  if (base) variants.push(base);
  for (const match of label.matchAll(/\(([^)]*)\)/g)) {
    if (match[1]?.trim()) variants.push(match[1].trim());
  }
  for (const value of [...variants]) {
    if (value.includes('/')) {
      variants.push(...value.split('/').map((part) => part.trim()).filter(Boolean));
    }
  }
  return [...new Set(variants)];
}

function csvEscape(value: unknown): string {
  const text = value == null ? '' : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

async function fetchJson(url: string): Promise<any> {
  const response = await fetch(url, {
    headers: { 'user-agent': 'ui-lexicon-canonicality-ledger/1.0' },
  });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.json();
}

function taxonomyMatches(label: string, taxonomy: AnyRecord[]): Array<Record<string, string>> {
  const variants = labelVariants(label).map(normalizeKey).filter(Boolean);
  const baseKey = normalizeKey(label.replace(/\([^)]*\)/g, ''));
  const genericEmbedded = new Set(['card', 'list', 'header', 'footer', 'form', 'image', 'icon', 'link', 'table', 'button', 'navigation', 'file']);
  const matches: Array<Record<string, string>> = [];

  for (const item of taxonomy) {
    const names = [item.name, ...(item.aliases ?? [])].map((value: string) => normalizeKey(value));
    const canonicalName = normalizeKey(item.name);
    let matchType = '';
    if (names.some((name) => variants.includes(name))) {
      matchType = variants.includes(canonicalName) ? 'exact-name' : 'exact-alias';
    } else if (
      canonicalName &&
      !genericEmbedded.has(canonicalName) &&
      canonicalName.length > 3 &&
      (baseKey.includes(canonicalName) || canonicalName.includes(baseKey))
    ) {
      matchType = 'embedded-name';
    }
    if (matchType) {
      matches.push({
        name: item.name,
        matchType,
        url: item.url ?? '',
      });
    }
  }
  return matches.slice(0, 4);
}

function registryExactMatches(label: string, candidates: AnyRecord[]): Array<Record<string, string>> {
  const variants = labelVariants(label).map(normalizeKey).filter(Boolean);
  return candidates.flatMap((item) => {
    const names = [item.title, item.name].filter(Boolean).map((value: string) => normalizeKey(value));
    return names.some((name) => variants.includes(name))
      ? [{ source: item.source ?? '', name: item.name ?? '', title: item.title ?? '', url: item.url ?? item.registryItemUrl ?? '' }]
      : [];
  }).slice(0, 4);
}

function shadcnMatches(label: string, items: AnyRecord[]): Array<Record<string, string>> {
  const variants = labelVariants(label).map(normalizeKey).filter(Boolean);
  const baseKey = normalizeKey(label.replace(/\([^)]*\)/g, ''));
  const genericEmbedded = new Set(['card', 'form', 'input', 'button', 'table', 'item', 'field', 'label', 'empty', 'chart', 'message', 'bubble']);
  const matches: Array<Record<string, string>> = [];

  for (const item of items) {
    const key = normalizeKey(item.name ?? '');
    if (!key) continue;
    let matchType = '';
    if (variants.includes(key)) {
      matchType = 'exact';
    } else if (!genericEmbedded.has(key) && key.length > 3 && (baseKey.includes(key) || key.includes(baseKey))) {
      matchType = 'embedded';
    }
    if (matchType) {
      const links = item.meta?.links ?? {};
      const link = links.base?.docs ?? links.radix?.docs ?? links.aria?.docs ?? `https://ui.shadcn.com/docs/components/${item.name}`;
      matches.push({ name: item.name, matchType, url: link });
    }
  }
  return matches.slice(0, 4);
}

function apgPattern(label: string): { name: string; url: string } | null {
  const key = normalizeKey(label);
  const entries: Array<[RegExp, string, string]> = [
    [/\baccordion\b/, 'Accordion', 'accordion'],
    [/\balert dialog\b/, 'Alert Dialog', 'alertdialog'],
    [/\bbreadcrumb\b/, 'Breadcrumb', 'breadcrumb'],
    [/\bcarousel\b/, 'Carousel', 'carousel'],
    [/\bcombobox\b/, 'Combobox', 'combobox'],
    [/\bmodal dialog\b|\bconfirmation dialog\b|\bdialog\b/, 'Dialog (Modal)', 'dialog-modal'],
    [/\bdisclosure\b/, 'Disclosure', 'disclosure'],
    [/\blistbox\b/, 'Listbox', 'listbox'],
    [/\bmenu button\b/, 'Menu Button', 'menu-button'],
    [/\bdropdown menu\b|\bcontext menu\b|\bmenu\b/, 'Menu and Menubar', 'menubar'],
    [/\bmeter\b/, 'Meter', 'meter'],
    [/\bradio group\b|\bradio card\b|\bchoice card\b/, 'Radio Group', 'radio'],
    [/\bslider\b/, 'Slider', 'slider'],
    [/\bspinbutton\b|\bnumber stepper\b/, 'Spinbutton', 'spinbutton'],
    [/\btoggle switch\b|\bswitch\b/, 'Switch', 'switch'],
    [/\btable\b/, 'Table', 'table'],
    [/\btab\b|\btabs\b/, 'Tabs', 'tabs'],
    [/\btoolbar\b/, 'Toolbar', 'toolbar'],
    [/\btooltip\b/, 'Tooltip', 'tooltip'],
    [/\btreegrid\b/, 'Treegrid', 'treegrid'],
    [/\btree view\b/, 'Tree View', 'treeview'],
    [/\bwindow splitter\b/, 'Window Splitter', 'windowsplitter'],
  ];
  const hit = entries.find(([pattern]) => pattern.test(key));
  return hit ? { name: hit[1], url: `https://www.w3.org/WAI/ARIA/apg/patterns/${hit[2]}/` } : null;
}

function currentStatus(id: string): string {
  if (strictCanonicalIds.has(id)) return 'strict-canonical';
  if (borderlineIds.has(id)) return 'borderline';
  return 'unclassified';
}

function sourceGroup(collectionId: string): string {
  if (collectionId.startsWith('layout-')) return 'brok-layout';
  if (collectionId.startsWith('generated200-')) return 'generated200';
  return 'core-extra';
}

function classifyForm(id: string, collectionId: string): { form: string; confidence: string; memo: string } {
  if (EFFECT_IDS.has(id)) {
    return {
      form: 'effect-vocabulary',
      confidence: 'medium',
      memo: '物体名というよりmotion/visual effectの語彙として扱う第1pass。canonical性とは別に外部証拠を確認する。',
    };
  }
  if (FEATURE_OR_FLOW_IDS.has(id)) {
    return {
      form: 'feature-or-flow-vocabulary',
      confidence: 'medium',
      memo: '独立したUI物体名というよりfeature、flow、UX挙動を指す語として扱う第1pass。',
    };
  }
  if (strictCanonicalIds.has(id)) {
    return {
      form: 'established-or-lexicalized-term',
      confidence: 'medium',
      memo: '現行strict canonical ledgerに入る語。語形が複合でも固定語候補として扱い、最終判定は外部証拠列で再確認する。',
    };
  }
  if (SCENE_VARIANT_OVERRIDES.has(id)) {
    return {
      form: 'scene-variant',
      confidence: 'medium',
      memo: '用途・領域・画面種別が正解labelへ入っており、scene-variant候補とした第1pass。',
    };
  }
  if (BROK_COMPOUND_IDS.has(id)) {
    return {
      form: 'compound-description',
      confidence: 'low',
      memo: 'Brok由来だが、特定領域というより汎用要素の組合せ説明に見えるcompound候補。境界例なので再review前提。',
    };
  }
  if (sourceGroup(collectionId) === 'brok-layout') {
    return {
      form: 'scene-variant',
      confidence: 'medium',
      memo: '題材・用途・ページ種別・product contextを含むBrok pattern labelとしてscene-variant候補にした第1pass。',
    };
  }
  return {
    form: 'compound-description',
    confidence: borderlineIds.has(id) ? 'medium' : 'low',
    memo: '汎用UI要素や修飾語の組合せ説明に見えるcompound候補。strict canonicalではないため外部証拠での再判定が必要。',
  };
}

function granularity(label: string, form: string): string {
  const key = normalizeKey(label);
  if (form === 'effect-vocabulary') return 'motion/effect';
  if (form === 'feature-or-flow-vocabulary') return 'feature/flow';
  if (/\b(page|screen|checkout|dashboard|landing|auth|settings|profile|home|flow|wizard|onboarding|waitlist|resume)\b/.test(key)) return 'page/screen/flow';
  if (/\b(modal|dialog|drawer|sheet|popover|lightbox|tooltip|overlay|banner|menu|toast)\b/.test(key)) return 'overlay/navigation-chrome';
  if (/\b(input|field|picker|slider|switch|button|combobox|listbox|spinbutton|stepper|dropzone|chips|chip|knob|editor|rating|swatch)\b/.test(key)) return 'control/input';
  if (/\b(table|chart|heatmap|treemap|sparkline|stats|metric|leaderboard|list|feed|timeline|board|grid|card|badge)\b/.test(key)) return 'data-display/collection';
  if (/\b(hero|layout|section|shell|container|footer|header|sidebar|split|row|column|grid|nav|navbar|bar)\b/.test(key)) return 'layout/navigation';
  if (/\b(alert|progress|spinner|skeleton|empty state|status|badge|callout|placeholder|helper|backdrop)\b/.test(key)) return 'feedback/status';
  return 'unsorted';
}

function formatMatches(matches: Array<Record<string, string>>): string {
  return matches.map((match) => {
    const label = match.title && match.title !== match.name ? `${match.source}:${match.name} (${match.title})` : `${match.name}`;
    return `${label} [${match.matchType ?? 'exact'}] ${match.url}`;
  }).join('; ');
}

const collections = await loadQuestionCollections();
const [snapshot, brokRegistry, shadcnIndex] = await Promise.all([
  fetchJson(FROZEN_SNAPSHOT_URL),
  fetchJson(BROK_REGISTRY_URL),
  fetchJson(SHADCN_INDEX_URL),
]);

const frozenBrokByName = new Map<string, AnyRecord>(
  snapshot.brokLayoutCandidates.map((item: AnyRecord) => [item.name, item]),
);
const currentBrokByName = new Map<string, AnyRecord>(
  brokRegistry.items.map((item: AnyRecord) => [item.name, item]),
);
const expansionLayoutBySlug = new Map(LAYOUT_EXPANSION_SPECS.map((spec) => [spec.slug, spec.layout]));

const rows = collections.flatMap((collection) => collection.questions.flatMap((question) => {
  if (question.kind !== 'naming') return [];
  const correct = question.options.find((option) => option.id === question.correctOptionId);
  const correctEn = correct?.en ?? '';
  const correctJa = correct?.ja ?? '';
  const status = currentStatus(question.id);
  const formInfo = classifyForm(question.id, collection.id);
  const taxonomy = taxonomyMatches(correctEn, snapshot.componentTaxonomy);
  const registryMatches = registryExactMatches(correctEn, snapshot.registryCandidates);
  const shadcn = shadcnMatches(correctEn, shadcnIndex);
  const apg = apgPattern(correctEn);

  const sourceId = question.sourceId ?? '';
  const brokName = sourceId.startsWith('brok:') ? sourceId.slice('brok:'.length) : '';
  const currentBrok = brokName ? currentBrokByName.get(brokName) : undefined;
  const frozenBrok = brokName ? frozenBrokByName.get(brokName) : undefined;
  const registryEvidence = currentBrok ?? frozenBrok;
  const registryStatus = !brokName
    ? ''
    : currentBrok
      ? 'current-registry'
      : frozenBrok
        ? 'removed-from-current-registry; frozen-snapshot'
        : 'missing-from-both-registries';
  const registryLayer = currentBrok?.layer ?? (['registry:block', 'registry:page'].includes(frozenBrok?.type) ? 'pattern' : '');
  const registryLayerEvidence = currentBrok?.layer ? 'current-registry' : registryLayer ? 'inferred-from-registry-item-type' : '';
  const slug = brokName.replace(/^[^/]+\//, '');

  const taxonomyText = formatMatches(taxonomy);
  const registryMatchText = formatMatches(registryMatches);
  const shadcnText = formatMatches(shadcn);
  const directEvidence = [apg ? `WAI-ARIA APG:${apg.name} ${apg.url}` : '', taxonomyText, registryMatchText, shadcnText]
    .filter(Boolean)
    .join('; ');
  const strongEvidence = Boolean(apg)
    || taxonomy.some((match) => match.matchType === 'exact-name')
    || registryMatches.length > 0
    || shadcn.some((match) => match.matchType === 'exact');
  const weakEvidence = taxonomy.length > 0 || shadcn.length > 0;
  const evidenceStrength = strongEvidence
    ? 'platform-or-exact-name'
    : weakEvidence
      ? 'alias-or-embedded-only'
      : registryEvidence ? 'source-registry-only' : 'none';

  return [{
    question_id: question.id,
    collection_id: collection.id,
    source_group: sourceGroup(collection.id),
    current_status: status,
    correct_en: correctEn,
    correct_ja: correctJa,
    category: question.category,
    naming_form_pass1: formInfo.form,
    granularity_pass1: granularity(correctEn, formInfo.form),
    classification_confidence: formInfo.confidence,
    judgment_memo: formInfo.memo,
    source_id: sourceId,
    registry_status: registryStatus,
    registry_title: registryEvidence?.title ?? '',
    registry_layer: registryLayer,
    registry_layer_evidence: registryLayerEvidence,
    registry_type: registryEvidence?.type ?? '',
    local_layout_archetype: expansionLayoutBySlug.get(slug) ?? '',
    registry_components_used: (registryEvidence?.componentsUsed ?? registryEvidence?.registryDependencies ?? []).join('|'),
    registry_use_when: (registryEvidence?.useWhen ?? []).join(' | '),
    registry_description: registryEvidence?.description ?? '',
    component_gallery_matches: taxonomyText,
    registry_candidate_exact_matches: registryMatchText,
    shadcn_matches: shadcnText,
    apg_pattern: apg ? `${apg.name} ${apg.url}` : '',
    external_evidence_strength: evidenceStrength,
    external_evidence_note: directEvidence || (registryEvidence
      ? 'Brok registry metadata only; this proves source pattern existence, not canonical terminology.'
      : 'No direct evidence in the initial evidence bundle; this is a coverage gap, not a negative verdict.'),
  }];
}));

const headers = [
  'question_id',
  'collection_id',
  'source_group',
  'current_status',
  'correct_en',
  'correct_ja',
  'category',
  'naming_form_pass1',
  'granularity_pass1',
  'classification_confidence',
  'judgment_memo',
  'source_id',
  'registry_status',
  'registry_title',
  'registry_layer',
  'registry_layer_evidence',
  'registry_type',
  'local_layout_archetype',
  'registry_components_used',
  'registry_use_when',
  'registry_description',
  'component_gallery_matches',
  'registry_candidate_exact_matches',
  'shadcn_matches',
  'apg_pattern',
  'external_evidence_strength',
  'external_evidence_note',
];

const csv = [
  headers.join(','),
  ...rows.map((row) => headers.map((header) => csvEscape(row[header as keyof typeof row])).join(',')),
].join('\n') + '\n';
writeFileSync(outPath, csv);

const count = <T,>(values: T[]) => Object.fromEntries([...new Set(values)].sort().map((value) => [String(value), values.filter((item) => item === value).length]));
console.log(JSON.stringify({
  out: outPath,
  rows: rows.length,
  form: count(rows.map((row) => row.naming_form_pass1)),
  status: count(rows.map((row) => row.current_status)),
  evidence: count(rows.map((row) => row.external_evidence_strength)),
  brokRows: rows.filter((row) => row.source_group === 'brok-layout').length,
  brokCurrent: rows.filter((row) => row.registry_status === 'current-registry').length,
  brokRemoved: rows.filter((row) => row.registry_status?.startsWith('removed-from-current')).length,
}, null, 2));
