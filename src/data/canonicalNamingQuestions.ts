// canonical判定の第2pass。UI/UX・デザインシステム・Web platformの文脈で
// 広く定着した名前だけを許可する保守的なallowlist。
// attestedでも、場面依存・新興語・俗称・labelの揺れが大きいものは
// borderline ledgerへ退避し、純粋なnamingの出題対象にはしない。
// compound/scene-variantの全件台帳は未完了なので、ここではcanonical判定に関係するIDだけを列挙する。
export const CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION: Record<string, readonly string[]> = {
  'core-naming': [
    'n-bento-grid',
    'n-masonry-grid',
    'n-holy-grail',
    'n-split-screen',
    'n-sticky-header',
    'n-master-detail',
    'n-breadcrumb',
    'n-segmented-control',
    'n-stepper',
    'n-bottom-nav',
    'n-pagination',
    'n-command-palette',
    'n-combobox',
    'n-toggle-switch',
    'n-range-slider',
    'n-filter-chips',
    'n-dropzone',
    'n-split-button',
    'n-date-range-picker',
    'n-toast',
    'n-skeleton',
    'n-empty-state',
    'n-drawer',
    'n-bottom-sheet',
    'n-popover',
    'n-accordion',
    'n-carousel',
    'n-timeline',
    'n-tooltip',
  ],
  'extra-naming': [
    'n-hero-section',
    'n-full-bleed',
    'n-kanban-board',
    'n-mega-menu',
    'n-fab',
    'n-hamburger-menu',
    'n-back-to-top',
    'n-top-app-bar',
    'n-number-stepper',
    'n-otp-input',
    'n-modal-dialog',
    'n-confirm-dialog',
    'n-alert-banner',
    'n-progress-bar',
    'n-progress-ring',
    'n-spinner',
    'n-sparkline',
    'n-context-menu',
  ],
  'generated200-layout': [
    'n-card-grid',
    'n-container-layout',
    'n-sticky-footer',
    'n-window-splitter',
    'n-media-object',
    'n-z-pattern-layout',
    'n-f-pattern-layout',
  ],
  'generated200-nav': [
    'n-scrollspy',
    'n-rail-navigation',
    'n-page-control-dots',
    'n-anchor-link',
    'n-toc-sidebar',
    'n-skip-link',
  ],
  'generated200-form': [
    'n-checkbox-group',
    'n-radio-group',
    'n-dropdown-list',
    'n-listbox',
    'n-tag-input',
    'n-date-picker',
    'n-wheel-picker',
    'n-time-field',
    'n-slider',
    'n-spinbutton',
    'n-inline-editor',
  ],
  'generated200-overlay': [
    'n-lightbox',
    'n-alert-dialog',
    'n-dropdown-menu',
    'n-menu-button',
    'n-submenu',
    'n-meatball-menu',
    'n-kebab-menu',
  ],
  'generated200-feedback': [
    'n-skeleton-screen',
    'n-inline-alert',
    'n-banner',
    'n-presence-indicator',
    'n-callout',
    'n-badge',
    'n-tag-chip',
    'n-placeholder',
    'n-helper-text',
    'n-password-strength-meter',
    'n-backdrop',
    'n-status-bar',
  ],
  'generated200-data': [
    'n-donut-chart',
    'n-meter',
    'n-pie-chart',
    'n-data-table',
    'n-treegrid',
    'n-tree-view',
    'n-disclosure',
    'n-avatar-group',
    'n-heatmap',
    'n-stacked-bar-chart',
    'n-treemap',
    'n-zebra-striping',
  ],
  'generated200-motion': [
    'n-marquee',
    'n-flip-clock',
    'n-typewriter',
    'n-parallax-scrolling',
    'n-spring-animation',
    'n-easing-curve',
  ],
  'generated200-ai': [
    'n-coach-marks',
    'n-hotspot',
    'n-chat-bubble',
    'n-autocomplete-search',
    'n-infinite-scroll',
    'n-load-more-button',
    'n-resize-handle',
    'n-drag-handle',
    'n-calendar-view',
  ],
};

export const BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION: Record<string, readonly string[]> = {
  'core-naming': [
    'n-avatar-stack',
  ],
  'extra-naming': [
    'n-sticky-sidebar',
    'n-anchor-nav',
    'n-color-swatch',
    'n-star-rating',
    'n-announcement-bar',
    'n-stat-card',
    'n-key-value-list',
  ],
  'layout-first-batch': [
    'n-link-in-bio-card',
  ],
  'layout-expansion-part1': [
    'nl2-banner-cookie',
  ],
  'layout-expansion-part3': [
    'nl2-status-page',
  ],
  'generated200-nav': [
    'n-waffle-menu',
    'n-account-menu',
    'n-fat-footer',
  ],
  'generated200-form': [
    'n-cascader',
    'n-transfer-list',
  ],
  'generated200-overlay': [
    'n-bubble-menu',
    'n-bulk-action-bar',
    'n-floating-toolbar',
  ],
  'generated200-feedback': [
    'n-autosave-indicator',
  ],
  'generated200-data': [
    'n-comparison-slider',
    'n-kpi-card',
    'n-activity-stream',
  ],
  'generated200-motion': [
    'n-odometer',
    'n-count-up',
    'n-text-shimmer',
    'n-text-scramble',
    'n-scroll-reveal',
    'n-hide-on-scroll-header',
  ],
  'generated200-ai': [
    'n-suggested-prompts',
    'n-source-citations',
    'n-feature-spotlight',
    'n-onboarding-checklist',
    'n-permission-priming',
    'n-streaming-response',
    'n-thinking-indicator',
    'n-spotlight-search',
  ],
};

export const CANONICAL_NAMING_QUESTION_COUNT = Object.values(
  CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION,
).reduce((total, ids) => total + ids.length, 0);

export const BORDERLINE_NAMING_QUESTION_COUNT = Object.values(
  BORDERLINE_NAMING_QUESTION_IDS_BY_COLLECTION,
).reduce((total, ids) => total + ids.length, 0);

export const CANONICAL_NAMING_QUESTION_ID_SET = new Set(
  Object.values(CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION).flat(),
);

export function canonicalNamingQuestionCountForCollection(collectionId: string): number {
  return CANONICAL_NAMING_QUESTION_IDS_BY_COLLECTION[collectionId]?.length ?? 0;
}

export function isCanonicalNamingQuestionId(questionId: string): boolean {
  return CANONICAL_NAMING_QUESTION_ID_SET.has(questionId);
}
