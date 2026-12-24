import type { ComponentType, ReactNode } from 'react';
import type { QuizQuestion } from '../../types/quiz';

export interface NamingPreviewComponentProps {
  id: string;
}

export interface DiffPreviewComponentProps {
  id: string;
  variant: 'before' | 'after';
}

type NamingPreviewComponent = ComponentType<NamingPreviewComponentProps>;
type DiffPreviewComponent = ComponentType<DiffPreviewComponentProps>;
type NamingRenderer = () => ReactNode;
type DiffRenderer = (props: { variant: 'before' | 'after' }) => ReactNode;

type PreviewQuestion = Pick<
  QuizQuestion,
  'id' | 'collectionId' | 'previewQuestionId' | 'previewCollectionId'
>;

function MissingNamingPreview() {
  return (
    <div className="w-full min-h-[192px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-xs text-slate-500">
      プレビュー
    </div>
  );
}

function MissingDiffPreview() {
  return (
    <div className="w-full min-h-[192px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-xs text-slate-500">
      プレビュー
    </div>
  );
}

function namingComponentFromRenderer(renderer: NamingRenderer | undefined): NamingPreviewComponent {
  if (!renderer) return MissingNamingPreview;
  return function RegistryNamingPreview() {
    return <>{renderer()}</>;
  };
}

function diffComponentFromRenderer(renderer: DiffRenderer | undefined): DiffPreviewComponent {
  if (!renderer) return MissingDiffPreview;
  return function RegistryDiffPreview({ variant }: DiffPreviewComponentProps) {
    return <>{renderer({ variant })}</>;
  };
}

const generated200NamingLoaders: Record<string, () => Promise<Record<string, NamingRenderer>>> = {
  'generated200-layout': async () => (await import('./generated200/layoutPreviews')).LAYOUT_PREVIEWS,
  'generated200-nav': async () => (await import('./generated200/navPreviews')).NAV_PREVIEWS,
  'generated200-form': async () => (await import('./generated200/formPreviews')).FORM_PREVIEWS,
  'generated200-overlay': async () => (await import('./generated200/overlayPreviews')).OVERLAY_PREVIEWS,
  'generated200-feedback': async () => (await import('./generated200/feedbackPreviews')).FEEDBACK_PREVIEWS,
  'generated200-data': async () => (await import('./generated200/dataPreviews')).DATA_PREVIEWS,
  'generated200-motion': async () => (await import('./generated200/motionPreviews')).MOTION_PREVIEWS,
  'generated200-ai': async () => (await import('./generated200/aiPreviews')).AI_PREVIEWS,
};

const generated200DiffLoaders: Record<string, () => Promise<Record<string, DiffRenderer>>> = {
  'generated200-ba-part1': async () => (await import('./generated200/baPart1Previews')).BA_PART1_PREVIEWS,
  'generated200-ba-part2': async () => (await import('./generated200/baPart2Previews')).BA_PART2_PREVIEWS,
};

function isLayoutExpansionCollection(collectionId: string | undefined) {
  return collectionId?.startsWith('layout-expansion-part') ?? false;
}

export async function loadNamingPreviewComponent(question: PreviewQuestion): Promise<NamingPreviewComponent> {
  const previewId = question.previewQuestionId ?? question.id;
  const previewCollectionId = question.previewCollectionId ?? question.collectionId;

  switch (previewCollectionId) {
    case 'core-naming':
      return (await import('./NamingPreview')).NamingPreview;
    case 'extra-naming':
      return (await import('./NamingPreviewExtra')).NamingPreviewExtra;
    case 'layout-first-batch':
      return (await import('./NamingLayoutPreview')).NamingLayoutPreview;
    default:
      break;
  }

  if (isLayoutExpansionCollection(previewCollectionId)) {
    const previews = (await import('./LayoutExpansionPreview')).LAYOUT_EXPANSION_PREVIEWS;
    return namingComponentFromRenderer(previews[previewId]);
  }

  const loader = previewCollectionId ? generated200NamingLoaders[previewCollectionId] : undefined;
  if (loader) {
    const previews = await loader();
    return namingComponentFromRenderer(previews[previewId]);
  }

  return MissingNamingPreview;
}

export async function loadDiffPreviewComponent(question: PreviewQuestion): Promise<DiffPreviewComponent> {
  switch (question.collectionId) {
    case 'core-diff':
      return (await import('./DiffPreview')).DiffPreview;
    case 'extra-diff':
      return (await import('./DiffPreviewExtra')).DiffPreviewExtra;
    default:
      break;
  }

  const loader = question.collectionId ? generated200DiffLoaders[question.collectionId] : undefined;
  if (loader) {
    const previews = await loader();
    return diffComponentFromRenderer(previews[question.id]);
  }

  return MissingDiffPreview;
}
