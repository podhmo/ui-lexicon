import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import type { QuizQuestion } from '../../types/quiz';
import {
  loadDiffPreviewComponent,
  loadNamingPreviewComponent,
  type DiffPreviewComponentProps,
  type NamingPreviewComponentProps,
} from './previewRegistry';

type PreviewQuestion = Pick<
  QuizQuestion,
  'id' | 'collectionId' | 'previewQuestionId' | 'previewCollectionId'
>;

interface LazyNamingPreviewProps {
  question: PreviewQuestion;
}

interface LazyDiffPreviewProps {
  question: PreviewQuestion;
  variant: 'before' | 'after';
}

function PreviewLoading() {
  return (
    <div
      role="status"
      className="w-full min-h-[192px] rounded-xl border border-slate-200 bg-white/80 flex items-center justify-center text-xs text-slate-400 animate-pulse"
    >
      プレビューを読み込み中…
    </div>
  );
}

function PreviewLoadError() {
  return (
    <div
      role="alert"
      className="w-full min-h-[192px] rounded-xl border border-rose-200 bg-rose-50 flex items-center justify-center text-xs font-medium text-rose-700"
    >
      プレビューを読み込めませんでした
    </div>
  );
}

export function LazyNamingPreview({ question }: LazyNamingPreviewProps) {
  const [Preview, setPreview] = useState<ComponentType<NamingPreviewComponentProps> | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setPreview(null);
    setLoadFailed(false);
    loadNamingPreviewComponent(question)
      .then((component) => {
        if (active) setPreview(() => component);
      })
      .catch((error: unknown) => {
        console.error('failed to load naming preview', error);
        if (active) setLoadFailed(true);
      });
    return () => {
      active = false;
    };
  }, [question]);

  if (loadFailed) return <PreviewLoadError />;
  if (!Preview) return <PreviewLoading />;
  return <Preview id={question.previewQuestionId ?? question.id} />;
}

export function LazyDiffPreview({ question, variant }: LazyDiffPreviewProps) {
  const [Preview, setPreview] = useState<ComponentType<DiffPreviewComponentProps> | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let active = true;
    setPreview(null);
    setLoadFailed(false);
    loadDiffPreviewComponent(question)
      .then((component) => {
        if (active) setPreview(() => component);
      })
      .catch((error: unknown) => {
        console.error('failed to load diff preview', error);
        if (active) setLoadFailed(true);
      });
    return () => {
      active = false;
    };
  }, [question]);

  if (loadFailed) return <PreviewLoadError />;
  if (!Preview) return <PreviewLoading />;
  return <Preview id={question.id} variant={variant} />;
}
