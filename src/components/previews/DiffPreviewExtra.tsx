import { ArrowRight, Check, ChevronDown, ChevronRight, Lock, Mail, Settings } from 'lucide-react';

function CardShell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full min-h-[192px] bg-white flex flex-col justify-center p-4 ${className}`}>
      {children}
    </div>
  );
}

export function DiffPreviewExtra({ id, variant }: { id: string; variant: 'before' | 'after' }) {
  const after = variant === 'after';

  switch (id) {
    case 'd-sticky-cta-bottom':
      return (
        <CardShell className="p-0 bg-slate-50 overflow-hidden">
          <div className="relative h-[192px] flex flex-col">
            <div className="flex-1 p-3.5 space-y-2 overflow-hidden">
              <div className="h-2.5 w-24 bg-slate-800 rounded" />
              <div className="h-12 bg-white border border-slate-200 rounded-lg" />
              <div className="h-12 bg-white border border-slate-200 rounded-lg" />
              {!after && (
                <div className="text-[10px] text-slate-400 pt-1">↓ ボタンはこのずっと下…</div>
              )}
            </div>
            {after && (
              <div className="px-3.5 py-2.5 bg-white/95 border-t border-slate-200">
                <div className="h-10 rounded-xl bg-sky-600 text-white text-xs font-semibold flex items-center justify-center">
                  申し込みを完了する
                </div>
              </div>
            )}
          </div>
        </CardShell>
      );

    case 'd-border-radius-nesting':
      return (
        <CardShell className="bg-slate-50 items-center">
          <div className="w-full max-w-[240px] rounded-[24px] bg-white border border-slate-200 p-3">
            <div
              className={`h-24 bg-sky-100 border border-sky-200/80 flex items-center justify-center text-xs font-medium text-sky-900 ${
                after ? 'rounded-[12px]' : 'rounded-[24px]'
              }`}
            >
              {after ? 'outer 24 − pad 12 = 12' : 'outer 24 / inner 24'}
            </div>
          </div>
        </CardShell>
      );

    case 'd-card-shadow-vs-border':
      return (
        <CardShell className="bg-slate-50">
          <div
            className={`bg-white rounded-xl p-4 space-y-1.5 ${
              after
                ? 'border border-slate-200'
                : 'border-2 border-slate-400 shadow-[0_12px_28px_rgba(15,23,42,0.28)]'
            }`}
          >
            <div className="text-xs font-semibold text-slate-900">利用プランの確認</div>
            <p className="text-[11px] text-slate-500">次回請求日：2027年1月1日</p>
          </div>
        </CardShell>
      );

    case 'd-nav-active-state':
      return (
        <CardShell>
          <div className="flex items-center gap-5 border-b border-slate-200 text-xs">
            {['概要', '分析', '設定'].map((label, idx) => {
              const isCurrent = idx === 1;
              if (!after) {
                return (
                  <span key={label} className="pb-2.5 text-slate-500">
                    {label}
                  </span>
                );
              }
              return (
                <span
                  key={label}
                  className={`pb-2.5 -mb-px border-b-2 ${
                    isCurrent ? 'border-sky-600 text-sky-700 font-semibold' : 'border-transparent text-slate-500'
                  }`}
                >
                  {label}
                </span>
              );
            })}
          </div>
        </CardShell>
      );

    case 'd-hero-single-focus':
      return (
        <CardShell className="space-y-3 text-center">
          {!after ? (
            <>
              <div className="flex justify-center gap-1.5 text-[9px]">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full">限定</span>
                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full">新機能</span>
                <span className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded-full">無料</span>
              </div>
              <div className="text-sm font-bold text-slate-900">あらゆる業務をこれ一つで！</div>
              <div className="flex justify-center gap-1.5">
                <span className="px-2.5 py-1.5 rounded bg-sky-600 text-white text-[10px] font-semibold">始める</span>
                <span className="px-2.5 py-1.5 rounded bg-emerald-600 text-white text-[10px] font-semibold">資料</span>
                <span className="px-2.5 py-1.5 rounded bg-slate-900 text-white text-[10px] font-semibold">相談</span>
              </div>
            </>
          ) : (
            <>
              <div className="text-base font-bold text-slate-900 leading-tight [text-wrap:balance]">
                迷わず伝える、UIデザイン。
              </div>
              <p className="text-[11px] text-slate-600">画面と語彙をセットで整理できます。</p>
              <div className="pt-1 flex justify-center">
                <span className="px-5 py-2.5 rounded-lg bg-sky-600 text-white text-xs font-semibold">
                  無料で始める
                </span>
              </div>
            </>
          )}
        </CardShell>
      );

    case 'd-muted-secondary-icon':
      return (
        <CardShell>
          <div className="divide-y divide-slate-100 text-xs">
            {[
              { icon: Mail, label: '通知メール', color: 'text-rose-500' },
              { icon: Lock, label: 'セキュリティ', color: 'text-emerald-600' },
              { icon: Settings, label: '一般設定', color: 'text-sky-600' },
            ].map((row) => (
              <div key={row.label} className="py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <row.icon className={`w-4 h-4 ${after ? 'text-slate-400' : row.color}`} />
                  <span className="font-medium text-slate-900">{row.label}</span>
                </div>
                <ChevronRight className={`w-4 h-4 ${after ? 'text-slate-300' : 'text-slate-900'}`} />
              </div>
            ))}
          </div>
        </CardShell>
      );

    case 'd-baseline-alignment':
      return (
        <CardShell>
          <div className={`flex justify-center gap-1 tabular-nums ${after ? 'items-baseline' : 'items-center'}`}>
            <span className="text-4xl font-bold text-slate-900 tracking-tight">128</span>
            <span className="text-xs font-medium text-slate-500">件 / 月</span>
          </div>
          <div className="mt-4 w-full border-t border-dashed border-sky-300" />
        </CardShell>
      );

    case 'd-grid-gap-consistency':
      return (
        <CardShell className="bg-slate-50">
          {!after ? (
            <div className="grid grid-cols-2">
              <div className="h-14 bg-white border border-slate-200 rounded-lg mr-1 mb-5" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg ml-4 mb-1" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg mr-3" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg ml-1 mt-2" />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
            </div>
          )}
        </CardShell>
      );

    case 'd-icon-text-gap':
      return (
        <CardShell className="items-center">
          <span
            className={`px-5 py-3 rounded-xl bg-sky-600 text-white text-sm font-semibold inline-flex ${
              after ? 'items-center gap-2' : 'items-start gap-0'
            }`}
          >
            <span>次へ進む</span>
            <ArrowRight className={`w-4 h-4 ${after ? '' : '-mt-0.5'}`} />
          </span>
        </CardShell>
      );

    case 'd-section-spacing':
      return (
        <CardShell>
          {!after ? (
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-900">基本情報</div>
              <div className="h-5 rounded bg-slate-100" />
              <div className="h-5 rounded bg-slate-100" />
              <div className="text-[11px] font-bold text-slate-900">お支払い</div>
              <div className="h-5 rounded bg-slate-100" />
              <div className="h-5 rounded bg-slate-100" />
            </div>
          ) : (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-900">基本情報</div>
                <div className="h-5 rounded bg-slate-100" />
                <div className="h-5 rounded bg-slate-100" />
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold text-slate-900">お支払い</div>
                <div className="h-5 rounded bg-slate-100" />
                <div className="h-5 rounded bg-slate-100" />
              </div>
            </div>
          )}
        </CardShell>
      );

    case 'd-full-width-mobile-cta':
      return (
        <CardShell>
          <div className="max-w-[240px] mx-auto w-full border border-slate-200 rounded-xl p-3.5 space-y-3 bg-slate-50">
            <div className="h-2.5 w-24 bg-slate-800 rounded" />
            <div className="h-8 bg-white border border-slate-200 rounded-lg" />
            <div className={after ? 'w-full' : 'w-auto'}>
              <span
                className={`h-10 rounded-lg bg-sky-600 text-white text-xs font-semibold flex items-center justify-center ${
                  after ? 'w-full' : 'inline-flex px-3'
                }`}
              >
                登録する
              </span>
            </div>
          </div>
        </CardShell>
      );

    case 'd-vertical-rhythm':
      return (
        <CardShell className="text-[11px] text-slate-600">
          {!after ? (
            <div>
              <p>前の段落の説明文がここに続いています。</p>
              <div className="text-xs font-bold text-slate-900 my-2.5">次のセクション見出し</div>
              <p>この見出しに対応する本文の内容です。</p>
            </div>
          ) : (
            <div>
              <p>前の段落の説明文がここに続いています。</p>
              <div className="text-xs font-bold text-slate-900 mt-6 mb-1">次のセクション見出し</div>
              <p>この見出しに対応する本文の内容です。</p>
            </div>
          )}
        </CardShell>
      );

    case 'd-letter-spacing-heading':
      return (
        <CardShell>
          <div
            className={`text-2xl font-bold text-slate-900 leading-tight ${
              after ? 'tracking-[-0.03em]' : 'tracking-[0.14em]'
            }`}
          >
            Design System
          </div>
        </CardShell>
      );

    case 'd-avoid-all-caps':
      return (
        <CardShell className="space-y-1.5">
          <div
            className={`text-xs font-semibold text-slate-500 ${
              after ? 'tracking-normal' : 'uppercase tracking-[0.12em]'
            }`}
          >
            {after ? 'Account Notification Settings' : 'ACCOUNT NOTIFICATION SETTINGS'}
          </div>
          <div className="h-2 w-2/3 bg-slate-200 rounded" />
          <div className="h-2 w-1/2 bg-slate-100 rounded" />
        </CardShell>
      );

    case 'd-microcopy-clarity':
      return (
        <CardShell className="space-y-4">
          <p className="text-xs text-slate-700">編集内容を公開チームへ共有します。</p>
          <div className="flex justify-end gap-2">
            <span className="px-3 py-2 rounded-lg border border-slate-200 text-xs text-slate-600">
              {after ? 'あとにする' : 'いいえ'}
            </span>
            <span className="px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">
              {after ? 'チームに共有する' : 'OK'}
            </span>
          </div>
        </CardShell>
      );

    case 'd-monospace-code':
      return (
        <CardShell>
          <div className="border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
            <div className="text-slate-500 text-[11px]">確認コード / ID</div>
            <div className={after ? 'font-mono text-sm font-medium text-slate-900 tracking-wide' : 'font-sans text-sm text-slate-900'}>
              0O1l-I8B2-9Q
            </div>
          </div>
        </CardShell>
      );

    case 'd-contrast-ratio':
      return (
        <CardShell className="space-y-2">
          <div className="text-sm font-bold text-slate-900">利用ガイド</div>
          <p className={`text-xs leading-relaxed ${after ? 'text-slate-600' : 'text-slate-300'}`}>
            設定を変更したあと、右上の保存ボタンを押すとすぐにチーム全員へ反映されます。
          </p>
        </CardShell>
      );

    case 'd-left-align-body':
      return (
        <CardShell>
          <p className={`text-xs text-slate-700 leading-relaxed max-w-[260px] mx-auto ${after ? 'text-left' : 'text-center'}`}>
            UIの比較では余白・文字サイズ・コントラストの変化を順に見比べることで、改善ポイントを言語化しやすくなります。
          </p>
        </CardShell>
      );

    case 'd-disabled-reason':
      return (
        <CardShell className="space-y-2.5">
          <span className="w-full h-10 rounded-xl bg-slate-200 text-slate-500 text-xs font-semibold flex items-center justify-center">
            アカウントを作成
          </span>
          {after && (
            <p className="text-[11px] text-slate-600 text-center">
              利用規約にチェックを入れると押せるようになります
            </p>
          )}
        </CardShell>
      );

    case 'd-single-line-nav':
      return (
        <CardShell>
          <div className="max-w-[230px] mx-auto border border-slate-200 rounded-xl px-2.5 py-2.5 flex items-center justify-between gap-2 text-[11px]">
            <span className="font-bold text-slate-900 whitespace-nowrap">App</span>
            <span className={`text-slate-600 ${after ? 'whitespace-nowrap shrink-0' : 'w-12 leading-tight'}`}>
              {after ? '設定' : '詳細設定を開く'}
            </span>
            <span className={`px-2.5 py-1.5 rounded-lg bg-sky-600 text-white font-semibold ${after ? 'whitespace-nowrap shrink-0' : 'w-14 text-center leading-tight'}`}>
              {after ? '開始' : '今すぐ開始'}
            </span>
          </div>
        </CardShell>
      );

    case 'd-input-suffix-unit':
      return (
        <CardShell className="space-y-1.5">
          <div className="text-xs font-medium text-slate-700">月額予算</div>
          <div className="flex items-center border border-slate-300 rounded-lg bg-white px-3 h-10">
            <span className="flex-1 text-sm text-slate-900 tabular-nums text-right pr-2">15,000</span>
            {after && <span className="text-xs text-slate-500 border-l border-slate-200 pl-2">円</span>}
          </div>
        </CardShell>
      );

    case 'd-loading-button-state':
      return (
        <CardShell className="items-center">
          <span
            className={`w-44 h-11 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 ${
              after ? 'bg-sky-600/75 text-white' : 'bg-sky-600 text-white'
            }`}
          >
            {after ? (
              <>
                <span className="w-3.5 h-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                <span>保存中…</span>
              </>
            ) : (
              <span>保存する</span>
            )}
          </span>
        </CardShell>
      );

    case 'd-confirm-destructive':
      return (
        <CardShell>
          <div className="border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="text-xs font-bold text-slate-900">
              {after ? 'このプロジェクトを削除しますか？' : 'よろしいですか？'}
            </div>
            {after && <p className="text-[11px] text-slate-500">関連するデータは復元できません。</p>}
            <div className="flex justify-end gap-2">
              <span className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700">
                {after ? 'キャンセル' : 'いいえ'}
              </span>
              <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${after ? 'bg-rose-600' : 'bg-sky-600'}`}>
                {after ? '削除する' : 'はい'}
              </span>
            </div>
          </div>
        </CardShell>
      );

    case 'd-progressive-disclosure':
      return (
        <CardShell>
          <div className="space-y-2.5 text-[11px]">
            <div className="h-7 rounded border border-slate-200 bg-slate-50 px-2.5 flex items-center text-slate-700">
              タイトル
            </div>
            {!after ? (
              <>
                <div className="h-7 rounded border border-slate-200 bg-slate-50 px-2.5 flex items-center text-slate-500">
                  キャッシュ秒数
                </div>
                <div className="h-7 rounded border border-slate-200 bg-slate-50 px-2.5 flex items-center text-slate-500">
                  Webhook署名シークレット
                </div>
                <div className="h-7 rounded border border-slate-200 bg-slate-50 px-2.5 flex items-center text-slate-500">
                  カスタムHTTPヘッダー
                </div>
              </>
            ) : (
              <div className="pt-1 flex items-center gap-1 text-sky-700 font-medium">
                <ChevronDown className="w-3.5 h-3.5" />
                <span>詳細設定を開く（3項目）</span>
              </div>
            )}
          </div>
        </CardShell>
      );

    default:
      return (
        <CardShell className="text-center text-xs text-slate-500">
          <Check className="w-4 h-4 mx-auto" />
        </CardShell>
      );
  }
}
