import { AlertTriangle, CheckCircle2, Inbox, Settings, Trash2 } from 'lucide-react';
import { DiffPreviewExtra } from './DiffPreviewExtra';
import { GENERATED_DIFF_PREVIEWS } from './generated';

interface DiffPreviewProps {
  id: string;
  variant: 'before' | 'after';
}

function CardShell({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full min-h-[192px] bg-white flex flex-col justify-center p-4 ${className}`}>
      {children}
    </div>
  );
}

export function DiffPreview({ id, variant }: DiffPreviewProps) {
  const after = variant === 'after';

  switch (id) {
    case 'd-primary-cta-hierarchy':
      return (
        <CardShell>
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
        </CardShell>
      );

    case 'd-font-weight-hierarchy':
      return (
        <CardShell>
          {!after ? (
            <div className="border border-slate-200 rounded-xl p-4 space-y-1.5">
              <div className="text-sm font-bold text-slate-900">今月のアクティブユーザー</div>
              <div className="text-sm font-bold text-slate-900 tabular-nums">12,840 人</div>
              <div className="text-sm font-bold text-slate-900">前月比 +14.2%</div>
            </div>
          ) : (
            <div className="border border-slate-200 rounded-xl p-4 space-y-1.5">
              <div className="text-[11px] font-medium text-slate-500">今月のアクティブユーザー</div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight tabular-nums">
                12,840<span className="text-xs font-normal text-slate-500 ml-1">人</span>
              </div>
              <div className="text-xs font-medium text-emerald-700 tabular-nums">前月比 +14.2%</div>
            </div>
          )}
        </CardShell>
      );

    case 'd-destructive-separation':
      return (
        <CardShell>
          <div className="border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-slate-900">プロジェクト設定</div>
              <div className="h-2 w-2/3 bg-slate-100 rounded" />
            </div>
            {!after ? (
              <div className="flex items-center justify-end gap-2">
                <span className="px-3.5 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold">削除</span>
                <span className="px-3.5 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">保存</span>
              </div>
            ) : (
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-medium text-rose-600">
                  <Trash2 className="w-3.5 h-3.5" />
                  削除
                </span>
                <span className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">保存</span>
              </div>
            )}
          </div>
        </CardShell>
      );

    case 'd-price-hierarchy':
      return (
        <CardShell>
          <div className="border border-slate-200 rounded-xl p-4">
            <div className="text-xs text-slate-600 mb-2">スタンダードプラン</div>
            {!after ? (
              <div className="text-base font-medium text-slate-900 tabular-nums">¥ 2,980 / 月</div>
            ) : (
              <div className="flex items-baseline gap-0.5 tabular-nums">
                <span className="text-sm font-medium text-slate-500 mr-0.5">¥</span>
                <span className="text-3xl font-bold text-slate-900 tracking-tight">2,980</span>
                <span className="text-xs text-slate-500 ml-1">/ 月</span>
              </div>
            )}
          </div>
        </CardShell>
      );

    case 'd-pill-reduction':
      return (
        <CardShell>
          <div className="border border-slate-200 rounded-xl p-4 space-y-2.5">
            {!after ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-medium">記事</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-medium">公開中</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-medium">4分</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-medium">12/20</span>
                </div>
                <div className="text-sm font-semibold text-slate-900">余白設計の基本ルール</div>
              </>
            ) : (
              <>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <span>記事</span>
                  <span aria-hidden="true">·</span>
                  <span>12/20</span>
                  <span aria-hidden="true">·</span>
                  <span>4分で読める</span>
                </div>
                <div className="text-sm font-semibold text-slate-900">余白設計の基本ルール</div>
              </>
            )}
          </div>
        </CardShell>
      );

    case 'd-single-focal-card':
      return (
        <CardShell>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: '無料', price: '¥0', rec: false },
              { name: '標準', price: '¥980', rec: true },
              { name: '法人', price: '¥4,800', rec: false },
            ].map((plan) => {
              if (!after) {
                const bg =
                  plan.name === '無料'
                    ? 'bg-emerald-600'
                    : plan.name === '標準'
                      ? 'bg-sky-600'
                      : 'bg-amber-600';
                return (
                  <div key={plan.name} className="border-2 border-slate-300 rounded-lg p-2.5 text-center space-y-2">
                    <div className="text-[10px] font-bold text-slate-900">{plan.name}</div>
                    <div className="text-xs font-bold tabular-nums">{plan.price}</div>
                    <div className={`py-1 rounded text-[10px] text-white font-semibold ${bg}`}>選ぶ</div>
                  </div>
                );
              }
              return (
                <div
                  key={plan.name}
                  className={`rounded-lg p-2.5 text-center space-y-2 border ${
                    plan.rec ? 'border-sky-500 bg-sky-50/40 ring-1 ring-sky-200' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className={`text-[10px] font-semibold ${plan.rec ? 'text-sky-700' : 'text-slate-600'}`}>
                    {plan.name}
                  </div>
                  <div className="text-xs font-bold text-slate-900 tabular-nums">{plan.price}</div>
                  <div
                    className={`py-1 rounded text-[10px] font-medium ${
                      plan.rec ? 'bg-sky-600 text-white' : 'border border-slate-200 text-slate-600'
                    }`}
                  >
                    選ぶ
                  </div>
                </div>
              );
            })}
          </div>
        </CardShell>
      );

    case 'd-proximity':
      return (
        <CardShell>
          {!after ? (
            <div className="flex flex-col gap-3 text-[11px]">
              <span className="font-medium text-slate-700">氏名</span>
              <div className="h-7 rounded border border-slate-300 bg-slate-50" />
              <span className="font-medium text-slate-700">メールアドレス</span>
              <div className="h-7 rounded border border-slate-300 bg-slate-50" />
            </div>
          ) : (
            <div className="flex flex-col gap-5 text-[11px]">
              <div className="flex flex-col gap-1">
                <span className="font-medium text-slate-700">氏名</span>
                <div className="h-7 rounded border border-slate-300 bg-slate-50" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium text-slate-700">メールアドレス</span>
                <div className="h-7 rounded border border-slate-300 bg-slate-50" />
              </div>
            </div>
          )}
        </CardShell>
      );

    case 'd-container-padding':
      return (
        <CardShell className="bg-slate-50">
          <div className={`bg-white border border-slate-200 rounded-xl ${after ? 'p-5 space-y-3' : 'p-1 space-y-3'}`}>
            <div className="text-xs font-semibold text-slate-900">通知の確認</div>
            <p className="text-[11px] text-slate-600">新着コメントが3件届いています。</p>
            <div className="inline-block px-3 py-1.5 rounded-md bg-sky-600 text-white text-[11px] font-medium">
              開く
            </div>
          </div>
        </CardShell>
      );

    case 'd-tabular-nums':
      return (
        <CardShell>
          <div className={`divide-y divide-slate-100 text-xs ${after ? 'font-mono tabular-nums' : 'font-sans'}`}>
            {[
              { label: '1月', value: '¥11,111' },
              { label: '2月', value: '¥88,888' },
              { label: '3月', value: '¥14,108' },
              { label: '4月', value: '¥98,024' },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2">
                <span className="font-sans text-slate-600">{row.label}</span>
                <span
                  className="text-slate-900 font-medium"
                  style={
                    !after
                      ? { fontVariantNumeric: 'proportional-nums', letterSpacing: row.label === '1月' ? '-0.06em' : '0.02em' }
                      : undefined
                  }
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </CardShell>
      );

    case 'd-column-alignment':
      return (
        <CardShell>
          <div className="w-full text-[11px]">
            <div className="grid grid-cols-3 pb-2 border-b border-slate-200 font-semibold text-slate-500">
              <span className={after ? 'text-left' : 'text-center'}>項目</span>
              <span className={after ? 'text-right' : 'text-center'}>件数</span>
              <span className={after ? 'text-right' : 'text-center'}>金額</span>
            </div>
            {[
              { item: 'ノート', qty: '12', price: '¥4,800' },
              { item: 'ペンセット', qty: '3', price: '¥12,400' },
              { item: 'ファイル', qty: '108', price: '¥980' },
            ].map((r) => (
              <div key={r.item} className="grid grid-cols-3 py-2 border-b border-slate-100 last:border-0 text-slate-800">
                <span className={after ? 'text-left' : 'text-center'}>{r.item}</span>
                <span className={`${after ? 'text-right tabular-nums' : 'text-center'}`}>{r.qty}</span>
                <span className={`${after ? 'text-right tabular-nums' : 'text-center'}`}>{r.price}</span>
              </div>
            ))}
          </div>
        </CardShell>
      );

    case 'd-de-nesting':
      return (
        <CardShell className="bg-slate-50">
          {!after ? (
            <div className="border-2 border-slate-300 rounded-xl p-2.5 bg-white space-y-2">
              <div className="border border-slate-300 rounded-lg p-2 bg-slate-50">
                <div className="border border-slate-300 rounded p-2 bg-white text-[11px] font-medium">
                  プロフィール設定
                </div>
              </div>
              <div className="border border-slate-300 rounded-lg p-2 bg-slate-50">
                <div className="border border-slate-300 rounded p-2 bg-white text-[11px] font-medium">
                  通知設定
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-slate-200 rounded-xl bg-white divide-y divide-slate-100">
              <div className="px-4 py-3.5 text-xs font-medium text-slate-900">プロフィール設定</div>
              <div className="px-4 py-3.5 text-xs font-medium text-slate-900">通知設定</div>
            </div>
          )}
        </CardShell>
      );

    case 'd-table-density':
      return (
        <CardShell>
          {!after ? (
            <div className="border border-slate-300 text-[11px]">
              {['デザイン確認', 'テスト実行', '本番反映'].map((t) => (
                <div key={t} className="grid grid-cols-2 border-b border-slate-300 last:border-0">
                  <span className="px-1.5 py-0.5 border-r border-slate-300">{t}</span>
                  <span className="px-1.5 py-0.5">完了</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {['デザイン確認', 'テスト実行', '本番反映'].map((t) => (
                <div key={t} className="flex items-center justify-between py-3">
                  <span className="font-medium text-slate-900">{t}</span>
                  <span className="text-slate-500">完了</span>
                </div>
              ))}
            </div>
          )}
        </CardShell>
      );

    case 'd-line-height-measure':
      return (
        <CardShell>
          <p
            className={
              !after
                ? 'text-[11px] leading-[1.15] text-slate-800'
                : 'text-xs leading-[1.75] text-slate-700 max-w-[270px]'
            }
          >
            良いUIは装飾の数ではなく、読み手が迷わずに次の情報を追える余白と行のリズムで決まります。適切な行間を取るだけで視線の負担が大きく下がります。
          </p>
        </CardShell>
      );

    case 'd-text-balance':
      return (
        <CardShell>
          {!after ? (
            <h3 className="text-[17px] font-bold text-slate-900 leading-snug max-w-[260px]">
              チームの会話がもっとスムーズになる新機能
            </h3>
          ) : (
            <h3
              className="text-[17px] font-bold text-slate-900 leading-snug max-w-[240px]"
              style={{ textWrap: 'balance' }}
            >
              チームの会話がもっとスムーズになる新機能
            </h3>
          )}
          <div className="mt-3 text-[11px] text-slate-500">
            {after ? '各行の長さが自然に整っている' : '2行目の末尾に短い語が残っている'}
          </div>
        </CardShell>
      );

    case 'd-truncation':
      return (
        <CardShell>
          <div className="grid grid-cols-2 gap-2.5 items-stretch">
            <div className="border border-slate-200 rounded-lg p-3 bg-white flex flex-col justify-between min-w-0">
              <div className={`text-xs font-semibold text-slate-900 ${after ? 'truncate' : 'break-words'}`}>
                2026年度第4四半期プロダクト改善レビュー資料
              </div>
              <div className="text-[10px] text-slate-400 mt-2">12/18</div>
            </div>
            <div className="border border-slate-200 rounded-lg p-3 bg-white flex flex-col justify-between min-w-0">
              <div className="text-xs font-semibold text-slate-900 truncate">定例メモ</div>
              <div className="text-[10px] text-slate-400 mt-2">12/20</div>
            </div>
          </div>
        </CardShell>
      );

    case 'd-scrim-contrast':
      return (
        <CardShell className="p-3">
          <div className="relative h-36 rounded-xl overflow-hidden bg-gradient-to-br from-sky-200 via-amber-100 to-rose-200 flex items-end p-4">
            <div className="absolute -top-6 -right-4 w-28 h-28 rounded-full bg-white/70" />
            <div className="absolute top-6 left-10 w-16 h-16 rounded-full bg-sky-300/60" />
            {after && (
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
            )}
            <div className="relative z-10">
              <div className="text-sm font-bold text-white">冬のデザイン特集</div>
              <div className="text-[11px] text-white/90">読みやすさを生む明暗差</div>
            </div>
          </div>
        </CardShell>
      );

    case 'd-label-placement':
      return (
        <CardShell>
          {!after ? (
            <div className="space-y-2.5">
              <div className="px-3 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-400">
                山田 太郎
              </div>
              <div className="px-3 py-2.5 rounded-lg border border-slate-300 text-xs text-slate-800">
                taro@example.jp
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-slate-700">氏名</div>
                <div className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-400">
                  例：山田 太郎
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-slate-700">メールアドレス</div>
                <div className="px-3 py-2 rounded-lg border border-slate-300 text-xs text-slate-900">
                  taro@example.jp
                </div>
              </div>
            </div>
          )}
        </CardShell>
      );

    case 'd-inline-validation':
      return (
        <CardShell>
          {!after ? (
            <div className="space-y-2.5">
              <div className="px-2.5 py-2 rounded-md bg-rose-50 text-rose-700 text-[10px]">
                入力内容にエラーがあります。確認してください。
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-700">ユーザー名</div>
                <div className="h-8 rounded-lg border border-slate-300 px-2.5 flex items-center text-xs">k</div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] text-slate-700">パスワード</div>
                <div className="h-8 rounded-lg border border-slate-300 px-2.5 flex items-center text-xs">••••</div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-slate-700">ユーザー名</div>
                <div className="h-8 rounded-lg border border-slate-300 px-2.5 flex items-center text-xs">kenji</div>
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-slate-700">パスワード</div>
                <div className="h-8 rounded-lg border border-rose-500 ring-2 ring-rose-100 px-2.5 flex items-center text-xs">
                  ••••
                </div>
                <p className="text-[10px] text-rose-600 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  8文字以上で入力してください
                </p>
              </div>
            </div>
          )}
        </CardShell>
      );

    case 'd-empty-state-cta':
      return (
        <CardShell>
          {!after ? (
            <div className="h-32 flex items-center justify-center text-xs text-slate-400">
              データなし
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-2 py-2">
              <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <Inbox className="w-4 h-4" />
              </div>
              <div className="text-xs font-semibold text-slate-900">一致する結果がありません</div>
              <span className="mt-1 px-3.5 py-1.5 rounded-lg border border-slate-300 text-[11px] font-medium text-slate-700">
                条件をリセット
              </span>
            </div>
          )}
        </CardShell>
      );

    case 'd-touch-target':
      return (
        <CardShell>
          <div className="flex flex-col items-center gap-3">
            {!after ? (
              <div className="flex items-center gap-1">
                <span className="w-5 h-5 rounded border border-dashed border-rose-400 bg-rose-50/60 flex items-center justify-center text-slate-600">
                  <Settings className="w-3 h-3" />
                </span>
                <span className="w-5 h-5 rounded border border-dashed border-rose-400 bg-rose-50/60 flex items-center justify-center text-slate-600">
                  <Trash2 className="w-3 h-3" />
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="w-11 h-11 rounded-lg border border-dashed border-sky-500 bg-sky-50/70 flex items-center justify-center text-slate-700">
                  <Settings className="w-4 h-4" />
                </span>
                <span className="w-11 h-11 rounded-lg border border-dashed border-sky-500 bg-sky-50/70 flex items-center justify-center text-slate-700">
                  <Trash2 className="w-4 h-4" />
                </span>
              </div>
            )}
            <span className="text-[11px] font-mono text-slate-500 tabular-nums">
              {after ? '44 × 44px' : '20 × 20px'}
            </span>
          </div>
        </CardShell>
      );

    case 'd-dual-coded-status':
      return (
        <CardShell>
          <div className="divide-y divide-slate-100 text-xs">
            {[
              { name: 'API サーバー', ok: true },
              { name: '画像配信', ok: false },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between py-2.5">
                <span className="text-slate-800 font-medium">{row.name}</span>
                {!after ? (
                  <span className={`w-2.5 h-2.5 rounded-full ${row.ok ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                ) : (
                  <span
                    className={`inline-flex items-center gap-1 font-medium text-[11px] ${
                      row.ok ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {row.ok ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {row.ok ? '正常稼働' : '要確認'}
                  </span>
                )}
              </div>
            ))}
          </div>
        </CardShell>
      );

    case 'd-skeleton-loading':
      return (
        <CardShell>
          {!after ? (
            <div className="h-32 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full border-2 border-slate-200 border-t-sky-600 animate-spin" />
            </div>
          ) : (
            <div className="space-y-3 animate-pulse">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-slate-200" />
                <div className="flex-1 space-y-1.5">
                  <div className="h-2.5 w-1/2 bg-slate-200 rounded" />
                  <div className="h-2 w-1/3 bg-slate-100 rounded" />
                </div>
              </div>
              <div className="h-14 rounded-lg bg-slate-200/80" />
            </div>
          )}
        </CardShell>
      );

    case 'd-focus-affordance':
      return (
        <CardShell>
          <div className="space-y-2.5">
            <div className="text-[11px] font-medium text-slate-700">メール</div>
            <div
              className={`px-3 py-2.5 rounded-lg border text-xs text-slate-900 ${
                after
                  ? 'border-sky-600 ring-2 ring-sky-200 ring-offset-2 bg-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              alex@example.jp
            </div>
            <div className="text-[10px] text-slate-500">
              {after ? 'キーボード選択中の位置が明確' : '選択中かどうかが見た目で分からない'}
            </div>
          </div>
        </CardShell>
      );

    case 'd-aspect-ratio':
      return (
        <CardShell>
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map((idx) => (
              <div key={idx} className="space-y-1.5">
                <div className={`rounded-lg overflow-hidden bg-slate-100 border border-slate-200 ${after ? 'aspect-[4/3]' : 'h-16'}`}>
                  <svg
                    viewBox="0 0 120 120"
                    preserveAspectRatio={after ? 'xMidYMid slice' : 'none'}
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    <rect width="120" height="120" fill={idx === 0 ? '#E0F2FE' : '#ECFDF5'} />
                    <circle cx="60" cy="48" r="22" fill={idx === 0 ? '#0284C7' : '#059669'} />
                    <path d="M18 112 C28 78, 92 78, 102 112 Z" fill={idx === 0 ? '#0369A1' : '#047857'} />
                  </svg>
                </div>
                <div className="h-2 w-12 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        </CardShell>
      );

    default: {
      const generatedPreview = GENERATED_DIFF_PREVIEWS[id];
      if (generatedPreview) return <>{generatedPreview({ variant })}</>;
      return <DiffPreviewExtra id={id} variant={variant} />;
    }
  }
}
