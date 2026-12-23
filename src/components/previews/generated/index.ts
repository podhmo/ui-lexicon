import type React from 'react';
import { GENERATED_NAMING_ADDITIONS } from '../../../data/namingQuestions';
import { AI_PREVIEWS } from './aiPreviews';
import { BA_PART1_PREVIEWS } from './baPart1Previews';
import { BA_PART2_PREVIEWS } from './baPart2Previews';
import { DATA_PREVIEWS } from './dataPreviews';
import { FEEDBACK_PREVIEWS } from './feedbackPreviews';
import { FORM_PREVIEWS } from './formPreviews';
import { LAYOUT_PREVIEWS } from './layoutPreviews';
import { MOTION_PREVIEWS } from './motionPreviews';
import { NAV_PREVIEWS } from './navPreviews';
import { OVERLAY_PREVIEWS } from './overlayPreviews';

type NamingPreviewRenderer = () => React.ReactNode;
type DiffPreviewRenderer = (props: { variant: 'before' | 'after' }) => React.ReactNode;

const GENERATED_NAMING_ADDITION_IDS = new Set(
  GENERATED_NAMING_ADDITIONS.map((question) => question.id),
);

const GENERATED_NAMING_PREVIEWS: Record<string, NamingPreviewRenderer> = {
  ...LAYOUT_PREVIEWS,
  ...NAV_PREVIEWS,
  ...FORM_PREVIEWS,
  ...OVERLAY_PREVIEWS,
  ...FEEDBACK_PREVIEWS,
  ...DATA_PREVIEWS,
  ...MOTION_PREVIEWS,
  ...AI_PREVIEWS,
};

export const GENERATED_NAMING_ADDITION_PREVIEWS: Record<string, NamingPreviewRenderer> =
  Object.fromEntries(
    Object.entries(GENERATED_NAMING_PREVIEWS).filter(([id]) =>
      GENERATED_NAMING_ADDITION_IDS.has(id),
    ),
  );

export const GENERATED_DIFF_PREVIEWS: Record<string, DiffPreviewRenderer> = {
  ...BA_PART1_PREVIEWS,
  ...BA_PART2_PREVIEWS,
};
