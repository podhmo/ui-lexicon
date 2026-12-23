import type { ReactNode } from 'react';
import {
  GENERATED200_DIFF_PREVIEWS,
  GENERATED200_NAMING_PREVIEWS,
} from './generated200';
import { LAYOUT_EXPANSION_PREVIEWS } from './LayoutExpansionPreview';
import { LAYOUT_NAMING_PREVIEWS } from './NamingLayoutPreview';

export type CustomNamingPreviewRenderer = () => ReactNode;
export type CustomDiffPreviewRenderer = (props: { variant: 'before' | 'after' }) => ReactNode;

export const CUSTOM_NAMING_PREVIEWS: Record<string, CustomNamingPreviewRenderer> = {
  ...LAYOUT_NAMING_PREVIEWS,
  ...GENERATED200_NAMING_PREVIEWS,
  ...LAYOUT_EXPANSION_PREVIEWS,
};
export const CUSTOM_DIFF_PREVIEWS: Record<string, CustomDiffPreviewRenderer> = {
  ...GENERATED200_DIFF_PREVIEWS,
};
