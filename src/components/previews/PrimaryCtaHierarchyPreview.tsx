interface PrimaryCtaHierarchyPreviewProps {
  variant: 'before' | 'after';
}

export function PrimaryCtaHierarchyPreview({ variant }: PrimaryCtaHierarchyPreviewProps) {
  const after = variant === 'after';

  return (
    <div className="w-full min-h-[192px] bg-white flex flex-col justify-center p-4">
      <div className="text-xs font-semibold text-slate-800 mb-1.5">記事の編集</div>
      <p className="text-[11px] text-slate-500 mb-5">変更内容を保存して公開できます。</p>
      {!after ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">公開</span>
          <span className="px-3 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">下書き</span>
          <span className="px-3 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">戻る</span>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">公開</span>
          <span className="px-3 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-medium">下書き</span>
          <span className="px-2.5 py-2 rounded-lg text-slate-500 text-xs font-medium">戻る</span>
        </div>
      )}
    </div>
  );
}
