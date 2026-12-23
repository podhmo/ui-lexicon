import type { ReactNode } from 'react';

export type CustomNamingPreviewRenderer = () => ReactNode;
export type CustomDiffPreviewRenderer = (props: { variant: 'before' | 'after' }) => ReactNode;

export const CUSTOM_NAMING_PREVIEWS: Record<string, CustomNamingPreviewRenderer> = {};
export const CUSTOM_DIFF_PREVIEWS: Record<string, CustomDiffPreviewRenderer> = {};
