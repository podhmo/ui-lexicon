import type React from 'react';
import { GENERATED200_AI_QUESTIONS } from '../../../data/generated200/aiQuestions';
import { GENERATED200_DATA_QUESTIONS } from '../../../data/generated200/dataQuestions';
import { GENERATED200_FEEDBACK_QUESTIONS } from '../../../data/generated200/feedbackQuestions';
import { GENERATED200_FORM_QUESTIONS } from '../../../data/generated200/formQuestions';
import { GENERATED200_LAYOUT_QUESTIONS } from '../../../data/generated200/layoutQuestions';
import { GENERATED200_MOTION_QUESTIONS } from '../../../data/generated200/motionQuestions';
import { GENERATED200_NAV_QUESTIONS } from '../../../data/generated200/navQuestions';
import { GENERATED200_OVERLAY_QUESTIONS } from '../../../data/generated200/overlayQuestions';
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

const GENERATED200_NAMING_IDS = new Set(
  [
    ...GENERATED200_LAYOUT_QUESTIONS,
    ...GENERATED200_NAV_QUESTIONS,
    ...GENERATED200_FORM_QUESTIONS,
    ...GENERATED200_OVERLAY_QUESTIONS,
    ...GENERATED200_FEEDBACK_QUESTIONS,
    ...GENERATED200_DATA_QUESTIONS,
    ...GENERATED200_MOTION_QUESTIONS,
    ...GENERATED200_AI_QUESTIONS,
  ].map((question) => question.id),
);

const ALL_GENERATED200_NAMING_PREVIEWS: Record<string, NamingPreviewRenderer> = {
  ...LAYOUT_PREVIEWS,
  ...NAV_PREVIEWS,
  ...FORM_PREVIEWS,
  ...OVERLAY_PREVIEWS,
  ...FEEDBACK_PREVIEWS,
  ...DATA_PREVIEWS,
  ...MOTION_PREVIEWS,
  ...AI_PREVIEWS,
};

export const GENERATED200_NAMING_PREVIEWS: Record<string, NamingPreviewRenderer> =
  Object.fromEntries(
    Object.entries(ALL_GENERATED200_NAMING_PREVIEWS).filter(([id]) =>
      GENERATED200_NAMING_IDS.has(id),
    ),
  );

export const GENERATED200_DIFF_PREVIEWS: Record<string, DiffPreviewRenderer> = {
  ...BA_PART1_PREVIEWS,
  ...BA_PART2_PREVIEWS,
};
