#!/usr/bin/env node
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const outputPath = fileURLToPath(new URL('../docs/data/ui-quiz-source-snapshot.json', import.meta.url));
const initialCandidatesPath = fileURLToPath(new URL('../docs/data/initial-layout-candidates.json', import.meta.url));
const generatedAt = new Date().toISOString();

const endpoints = {
  componentGallery: 'https://component.gallery/components/',
  devlRegistry: 'https://devl.dev/r/registry.json',
  kiboRegistry: 'https://www.kibo-ui.com/r/registry.json',
  brokOpenRegistry: 'https://brokui.dev/r/open/registry.json',
  watermelonRegistry: 'https://raw.githubusercontent.com/WatermelonCorp/watermellon-registry/main/public/r/registry.json',
  screen2wordsCsv: 'https://raw.githubusercontent.com/google-research-datasets/screen2words/main/screen_summaries.csv',
  widgetCaptionCsv: 'https://raw.githubusercontent.com/google-research-datasets/widget-caption/main/widget_captions.csv',
};

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { 'user-agent': 'ui-lexicon-source-collector' },
  });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

async function fetchJson(url) {
  return JSON.parse(await fetchText(url));
}

function stripTags(value) {
  return value.replace(/<[^>]+>/g, '');
}

function decodeEntities(value) {
  return value
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();
}

function cleanHtml(value = '') {
  return decodeEntities(stripTags(value)).replace(/\s+/g, ' ').trim();
}

function parseComponentGallery(html) {
  return html
    .split('<li class="link-card')
    .slice(1)
    .map((card) => {
      const meta = card.match(/data-name="([^"]+)" data-example-count="(\d+)"/);
      const link = card.match(/<a href="(\/components\/[^"]+)"[^>]*>(.*?)<\/a>/s);
      const aliases = card.match(/<p class="[^"]*italic">(.*?)<\/p>/s);
      if (!meta || !link) return null;
      return {
        name: decodeEntities(meta[1]),
        exampleCount: Number(meta[2]),
        aliases: cleanHtml(aliases?.[1] ?? '')
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean),
        url: `https://component.gallery${link[1]}`,
      };
    })
    .filter(Boolean);
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
      continue;
    }
    if (char === '"') {
      quoted = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const headers = rows.shift() ?? [];
  return rows
    .filter((values) => values.some(Boolean))
    .map((values) => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ''])));
}

function rng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

function shuffleDeterministic(items, seed) {
  const random = rng(seed);
  return [...items]
    .map((item) => ({ item, key: random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item);
}

function sampleDeterministic(items, count, seed) {
  return shuffleDeterministic(items, seed).slice(0, count);
}

function normalizeTerm(value) {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/[/+&-]/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\bcontrol\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function readExistingAnswers() {
  const files = ['namingQuestions.ts', 'namingQuestionsExtra.ts'];
  const answers = [];
  for (const file of files) {
    const path = new URL(`../src/data/${file}`, import.meta.url);
    const source = await readFile(path, 'utf8');
    for (const match of source.matchAll(/\{ id: 'a',\s*ja: '([^']+)',\s*en: '([^']+)'/gs)) {
      answers.push({ en: match[2], ja: match[1], normalized: normalizeTerm(match[2]) });
    }
  }
  return answers;
}

function isCovered(term, aliases, existingAnswers) {
  const candidates = [term, ...aliases].map(normalizeTerm).filter(Boolean);
  return existingAnswers.some((answer) =>
    candidates.some((candidate) => {
      if (!candidate) return false;
      if (candidate === answer.normalized) return true;
      const candidateWords = new Set(candidate.split(' '));
      const answerWords = new Set(answer.normalized.split(' '));
      return [...candidateWords].every((word) => answerWords.has(word));
    }),
  );
}

function devlPath(item) {
  const group = item.categories?.[0];
  const section = group === 'screen' ? 'screens' : group === 'block' ? 'blocks' : 'components';
  return `https://devl.dev/${section}/${item.name}`;
}

function collectDevelItems(registry) {
  return registry.items
    .filter((item) => !['motion', 'illustration'].includes(item.categories?.[0]))
    .map((item) => ({
      id: `devl:${item.name}`,
      source: 'devl',
      name: item.name,
      title: item.title ?? item.name,
      type: item.type,
      group: item.categories?.[0],
      categories: item.categories ?? [],
      description: item.description ?? '',
      url: devlPath(item),
      registryItemUrl: `https://devl.dev/r/${item.name}.json`,
      fit: item.categories?.[0] === 'component' ? 'interaction-language' : 'screen-or-layout-description',
    }));
}

function collectKiboItems(registry) {
  return registry.items
    .filter((item) => item.type === 'registry:ui')
    .map((item) => ({
      id: `kibo:${item.name}`,
      source: 'kibo-ui',
      name: item.name,
      title: item.title ?? item.name,
      type: item.type,
      description: item.description ?? '',
      url: `https://www.kibo-ui.com/components/${item.name}`,
      registryItemUrl: `https://www.kibo-ui.com/r/${item.name}.json`,
      fit: 'canonical-or-composite-component',
    }));
}

function brokFamily(name) {
  return name.split('/')[1]?.split('-')[0] ?? name;
}

function collectBrokLayoutItems(registry) {
  return registry.items
    .filter((item) => ['registry:block', 'registry:page'].includes(item.type))
    .map((item) => ({
      id: `brok:${item.name}`,
      source: 'brok-ui-open',
      name: item.name,
      family: brokFamily(item.name),
      title: item.title ?? item.name,
      type: item.type,
      description: item.description ?? '',
      keywords: item.keywords ?? [],
      useWhen: item.useWhen ?? [],
      avoidWhen: item.avoidWhen ?? [],
      related: item.related ?? [],
      componentsUsed: item.componentsUsed ?? [],
      url: `https://brokui.dev/${item.name}`,
      registryItemUrl: `https://brokui.dev/r/open/${item.name}.json`,
      fit: item.type === 'registry:page' ? 'full-page-layout' : 'section-layout',
    }));
}

const watermelonLayoutFamilies = new Set([
  'announcement',
  'auth',
  'bento',
  'blog',
  'contact',
  'cta',
  'error',
  'faq',
  'feature',
  'footer',
  'hero',
  'navigation',
  'newsletter',
  'pricing',
  'stats',
  'team',
]);

function collectWatermelonLayoutItems(registry) {
  return registry.items
    .filter((item) => watermelonLayoutFamilies.has(item.name.split('-')[0]))
    .map((item) => {
      const primaryFile = item.files?.[0]?.path;
      return {
        id: `watermelon:${item.name}`,
        source: 'watermelon-ui',
        name: item.name,
        family: item.name.split('-')[0],
        type: item.type,
        dependencies: item.dependencies ?? [],
        registryDependencies: item.registryDependencies ?? [],
        primaryFile,
        sourceUrl: primaryFile ? `https://github.com/WatermelonCorp/watermellon-registry/blob/main/${primaryFile}` : null,
        registryItemUrl: `https://raw.githubusercontent.com/WatermelonCorp/watermellon-registry/main/public/r/${item.name}.json`,
        fit: 'react-tailwind-visual-variant-source',
      };
    });
}

function selectInitialLayoutCandidates(items, count = 200) {
  const groups = new Map();
  for (const item of items) {
    if (item.name.startsWith('blocks/og-image-')) continue;
    if (!groups.has(item.family)) groups.set(item.family, []);
    groups.get(item.family).push(item);
  }

  const grouped = [...groups.entries()].map(([family, familyItems]) => [
    family,
    shuffleDeterministic(familyItems, 20261223 + family.length),
  ]);
  const selected = [];
  for (let round = 0; selected.length < count; round += 1) {
    let added = false;
    const roundGroups = grouped
      .filter(([, familyItems]) => familyItems.length > round)
      .sort(([familyA, itemsA], [familyB, itemsB]) => itemsB.length - itemsA.length || familyA.localeCompare(familyB));
    for (const [, familyItems] of roundGroups) {
      selected.push(familyItems[round]);
      added = true;
      if (selected.length === count) break;
    }
    if (!added) break;
  }
  return selected;
}

function groupedScreenSummaries(rows) {
  const groups = new Map();
  for (const row of rows) {
    const words = row.summary.split(/\s+/);
    if (words.length < 5 || /license|advertisement|captcha/i.test(row.summary)) continue;
    if (!groups.has(row.screenId)) groups.set(row.screenId, []);
    groups.get(row.screenId).push(row.summary);
  }
  return [...groups.entries()]
    .map(([screenId, summaries]) => ({ screenId, summaries: [...new Set(summaries)] }))
    .filter((row) => row.summaries.length >= 3);
}

function groupedWidgetCaptions(rows) {
  const groups = [];
  for (const row of rows) {
    if (row.datasetId !== 'rc') continue;
    const captions = [...new Set(row.captions.split('|').map((value) => value.trim()).filter(Boolean))]
      .filter((caption) => caption.split(/\s+/).length >= 2 && !/advertisement|previous|captcha/i.test(caption));
    if (captions.length > 0) groups.push({ screenId: row.screenId, nodeId: row.nodeId, captions });
  }
  return groups;
}

const [componentHtml, devlRegistry, kiboRegistry, brokRegistry, watermelonRegistry, screenCsv, widgetCsv] = await Promise.all([
  fetchText(endpoints.componentGallery),
  fetchJson(endpoints.devlRegistry),
  fetchJson(endpoints.kiboRegistry),
  fetchJson(endpoints.brokOpenRegistry),
  fetchJson(endpoints.watermelonRegistry),
  fetchText(endpoints.screen2wordsCsv),
  fetchText(endpoints.widgetCaptionCsv),
]);

const existingAnswers = await readExistingAnswers();
const componentTaxonomy = parseComponentGallery(componentHtml).map((item) => ({
  ...item,
  coverageGuess: isCovered(item.name, item.aliases, existingAnswers) ? 'possibly-covered' : 'gap-or-needs-review',
}));

const screenRows = parseCsv(screenCsv);
const widgetRows = parseCsv(widgetCsv);
const screenSamples = sampleDeterministic(groupedScreenSummaries(screenRows), 40, 20261223);
const widgetSamples = sampleDeterministic(groupedWidgetCaptions(widgetRows), 80, 20261223);
const brokLayoutCandidates = collectBrokLayoutItems(brokRegistry);
const watermelonLayoutInventory = collectWatermelonLayoutItems(watermelonRegistry);
const initialLayoutCandidates = selectInitialLayoutCandidates(brokLayoutCandidates, 200);

const snapshot = {
  generatedAt,
  purpose: 'UI Lexiconの名前当て・Before/Afterクイズ作成に使う外部題材の正規化スナップショット。生成物は出題文そのものではなく、人手で日本語化・選別するための候補。',
  sources: [
    {
      id: 'component-gallery',
      name: 'The Component Gallery',
      url: endpoints.componentGallery,
      license: 'unspecified; use names, aliases, counts, and links as reference metadata rather than copying prose',
      role: 'canonical component inventory, aliases, and coverage gap discovery',
    },
    {
      id: 'devl',
      name: 'devl registry',
      url: endpoints.devlRegistry,
      license: 'MIT for devl itself; coss ui implementation dependencies are AGPL-3.0',
      attribution: 'devl by Sean Brydon — https://github.com/sean-brydon/devl.dev',
      role: 'rich English descriptions of composite components, screens, and interaction behavior',
    },
    {
      id: 'kibo-ui',
      name: 'Kibo UI registry',
      url: endpoints.kiboRegistry,
      license: 'MIT',
      attribution: 'Kibo UI — https://github.com/shadcnblocks/kibo',
      role: 'concise canonical/composite component names and descriptions',
    },
    {
      id: 'brok-ui-open',
      name: 'Brok UI open registry',
      url: endpoints.brokOpenRegistry,
      license: 'MIT for open-core items; every collected item has license=open',
      attribution: 'Brok UI open core — https://brokui.dev/license',
      role: 'primary corpus for 200 layout questions: 400 section blocks and 66 full pages with concise visual/layout descriptions',
    },
    {
      id: 'watermelon-ui',
      name: 'Watermelon UI registry',
      url: 'https://github.com/WatermelonCorp/watermellon-registry',
      license: 'MIT',
      attribution: 'Watermelon UI registry — https://github.com/WatermelonCorp/watermellon-registry',
      role: 'React/Tailwind implementation source for layout-family visual variants; useful when recreating live previews',
    },
    {
      id: 'screen2words',
      name: 'Google Screen2Words',
      url: 'https://github.com/google-research-datasets/screen2words',
      license: 'CC BY 4.0 annotations; RICO screenshots themselves may contain copyrighted app content',
      attribution: 'Screen2Words dataset by Google Research — https://github.com/google-research-datasets/screen2words',
      role: 'human-written English screen summaries for paraphrase and scene-description patterns',
    },
    {
      id: 'widget-caption',
      name: 'Google Widget Captioning',
      url: 'https://github.com/google-research-datasets/widget-caption',
      license: 'CC BY 4.0 annotations; only datasetId=rc rows have released RICO screens',
      attribution: 'Widget Captioning dataset by Google Research — https://github.com/google-research-datasets/widget-caption',
      role: 'short action-oriented English captions for UI elements and phrase generation',
    },
  ],
  counts: {
    existingNamingAnswers: existingAnswers.length,
    componentGalleryComponents: componentTaxonomy.length,
    devlCandidates: devlRegistry.items.filter((item) => !['motion', 'illustration'].includes(item.categories?.[0])).length,
    kiboUiComponents: kiboRegistry.items.filter((item) => item.type === 'registry:ui').length,
    brokLayoutCandidates: brokLayoutCandidates.length,
    watermelonLayoutInventory: watermelonLayoutInventory.length,
    initialLayoutCandidates: initialLayoutCandidates.length,
    screen2wordsRows: screenRows.length,
    screen2wordsUniqueScreens: new Set(screenRows.map((row) => row.screenId)).size,
    widgetCaptionRows: widgetRows.length,
    widgetCaptionUniqueCaptionsApprox: new Set(widgetRows.flatMap((row) => row.captions.split('|').map((caption) => caption.trim()))).size,
  },
  existingNamingAnswers: existingAnswers.map(({ en, ja }) => ({ en, ja })),
  componentTaxonomy,
  registryCandidates: [...collectKiboItems(kiboRegistry), ...collectDevelItems(devlRegistry)],
  brokLayoutCandidates,
  watermelonLayoutInventory,
  initialLayoutCandidateIds: initialLayoutCandidates.map((item) => item.id),
  screenLanguageSamples: screenSamples,
  widgetLanguageSamples: widgetSamples,
};

await mkdir(new URL('../docs/data/', import.meta.url), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`);
await writeFile(
  initialCandidatesPath,
  `${JSON.stringify(
    {
      generatedAt,
      purpose: '200問規模のレイアウト問題へ展開するための初期候補。Brok UI open registryからOG画像用カードを除き、familyごとの偏りを抑えて200件を選んだもの。',
      license: 'MIT (Brok UI open-core items; collected entries declare license=open)',
      attribution: 'Brok UI open core — https://brokui.dev/license',
      selection: {
        source: 'brok-ui-open',
        method: 'blocks/pagesをfamilyの先頭tokenでグループ化し、1周目は全familyから1件、2周目はvariantがあるfamilyから1件、残りはvariant数の多いfamilyから選ぶ deterministic round-robin。blocks/og-image-*はアプリ内UIではないため除外。',
        count: initialLayoutCandidates.length,
      },
      candidates: initialLayoutCandidates.map((item) => ({
        id: item.id,
        name: item.name,
        family: item.family,
        title: item.title,
        type: item.type,
        description: item.description,
        url: item.url,
        registryItemUrl: item.registryItemUrl,
        fit: item.fit,
      })),
    },
    null,
    2,
  )}\n`,
);
console.log(`wrote ${outputPath}`);
console.log(`wrote ${initialCandidatesPath}`);
console.log(JSON.stringify(snapshot.counts, null, 2));
