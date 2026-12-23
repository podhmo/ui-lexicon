import React from 'react';

export const BA_PART2_PREVIEWS: Record<
  string,
  (props: { variant: 'before' | 'after' }) => React.ReactNode
> = {
  'ba-max-line-length': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3.5 text-slate-800">
        <div className={isAfter ? 'mx-auto max-w-[260px]' : 'w-full'}>
          <div className="mb-1.5 text-[11px] font-semibold text-slate-900">
            四半期レビューのまとめ
          </div>
          <p
            className={
              isAfter
                ? 'text-[10.5px] leading-[1.65] text-slate-600'
                : 'text-[9.5px] leading-[1.45] text-slate-600'
            }
          >
            先月のリリース以降、オンボーディング完了率は着実に改善しており、初回設定で離脱していたユーザーの多くが主要機能まで到達できるようになりました。今後は通知設定と権限管理の導線も段階的に整理し、チーム全体での定着率をさらに高めていく方針です。
          </p>
        </div>
      </div>
    );
  },

  'ba-line-height-adjust': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-4 text-slate-800">
        <div
          className={
            isAfter
              ? 'mb-2 text-[17px] font-bold leading-[1.18] tracking-tight text-slate-900'
              : 'mb-2 text-[17px] font-bold leading-[1.75] text-slate-900'
          }
        >
          デザインシステムの
          <br />
          運用ガイドライン
        </div>
        <p
          className={
            isAfter
              ? 'text-[10.5px] leading-[1.7] text-slate-600'
              : 'text-[10.5px] leading-[1.12] text-slate-600'
          }
        >
          見出しと本文では適した行送りが異なります。文字が大きいほど詰めて一体感を作り、小さいほど広げて視線の移動を滑らかに保ちます。
        </p>
      </div>
    );
  },

  'ba-tracking-adjust': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-4 text-slate-800">
        <div
          className={
            isAfter
              ? 'mb-1.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-slate-500'
              : 'mb-1.5 text-[9.5px] font-semibold uppercase tracking-[-0.04em] text-slate-500'
          }
        >
          RELEASE NOTES
        </div>
        <div
          className={
            isAfter
              ? 'mb-1 text-[20px] font-bold leading-tight tracking-[-0.03em] text-slate-900'
              : 'mb-1 text-[20px] font-bold leading-tight tracking-[0.09em] text-slate-900'
          }
        >
          Analytics 2.0
        </div>
        <div className="text-[10px] text-slate-500">
          集計スピードと共有ワークフローを刷新しました
        </div>
      </div>
    );
  },

  'ba-left-align-body': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-4 text-slate-800">
        <div className={isAfter ? 'text-left' : 'text-center'}>
          <div className="mb-1.5 text-[12px] font-semibold text-slate-900">
            自動バックアップについて
          </div>
          <p className="text-[10.5px] leading-[1.6] text-slate-600">
            変更履歴は毎日深夜に自動保存されます。過去のバージョンへ戻したい場合は、設定画面の履歴一覧から任意の日時を選択して復元できます。
          </p>
          <div
            className={
              isAfter
                ? 'mt-2.5 inline-block rounded bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-white'
                : 'mt-2.5 inline-block rounded bg-slate-900 px-2.5 py-1 text-[10px] font-medium text-white'
            }
          >
            詳細を見る
          </div>
        </div>
      </div>
    );
  },

  'ba-right-align-numbers': ({ variant }) => {
    const isAfter = variant === 'after';
    const rows = [
      { name: 'クラウド利用料', amount: '¥128,400', qty: '12' },
      { name: 'ストレージ追加', amount: '¥4,200', qty: '3' },
      { name: 'サポート契約', amount: '¥36,000', qty: '120' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="grid grid-cols-[1fr_80px_48px] border-b border-slate-200 bg-slate-50 px-3 py-1.5 text-[9.5px] font-semibold text-slate-500">
          <span>項目</span>
          <span className={isAfter ? 'text-right' : 'text-left'}>金額</span>
          <span className={isAfter ? 'text-right' : 'text-left'}>件数</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-[1fr_80px_48px] border-b border-slate-100 px-3 py-2 text-[10.5px] last:border-b-0"
          >
            <span className="text-slate-700">{r.name}</span>
            <span
              className={
                isAfter
                  ? 'text-right font-medium text-slate-900'
                  : 'text-left font-medium text-slate-900'
              }
            >
              {r.amount}
            </span>
            <span className={isAfter ? 'text-right text-slate-600' : 'text-left text-slate-600'}>
              {r.qty}
            </span>
          </div>
        ))}
      </div>
    );
  },

  'ba-tabular-nums': ({ variant }) => {
    const isAfter = variant === 'after';
    const values = ['11,111.10', '88,888.88', '10,118.14', '98,402.00'];
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3">
        <div className="mb-1.5 flex items-center justify-between text-[9.5px] font-medium text-slate-400">
          <span>セッション</span>
          <span>売上 (USD)</span>
        </div>
        <div className="space-y-1.5">
          {values.map((val, idx) => (
            <div
              key={val}
              className="flex items-center justify-between border-b border-slate-100 pb-1 last:border-b-0 last:pb-0"
            >
              <span className="text-[10px] text-slate-500">Q{idx + 1}</span>
              <span
                className={
                  isAfter
                    ? 'text-right text-[13px] font-semibold text-slate-900 tabular-nums'
                    : 'text-right text-[13px] font-semibold text-slate-900 proportional-nums'
                }
                style={{
                  fontFamily: isAfter
                    ? 'ui-sans-serif, system-ui, sans-serif'
                    : 'Georgia, "Times New Roman", serif',
                }}
              >
                {val}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'ba-table-header-mute': ({ variant }) => {
    const isAfter = variant === 'after';
    const rows = [
      { task: 'API認証の更新', owner: '佐藤', status: '進行中' },
      { task: '請求書PDF調整', owner: '高橋', status: '完了' },
      { task: '権限ログ検証', owner: '田中', status: '未着手' },
    ];
    return (
      <div className="w-full overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div
          className={
            isAfter
              ? 'grid grid-cols-[1fr_56px_56px] border-b border-slate-200 bg-transparent px-3 py-1.5 text-[9.5px] font-medium text-slate-400'
              : 'grid grid-cols-[1fr_56px_56px] bg-slate-800 px-3 py-2 text-[11px] font-bold text-white'
          }
        >
          <span>タスク名</span>
          <span>担当</span>
          <span>状態</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.task}
            className="grid grid-cols-[1fr_56px_56px] border-b border-slate-100 px-3 py-2 text-[10.5px] last:border-b-0"
          >
            <span className="font-medium text-slate-900">{r.task}</span>
            <span className="text-slate-600">{r.owner}</span>
            <span className="text-slate-600">{r.status}</span>
          </div>
        ))}
      </div>
    );
  },

  'ba-form-width-cap': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3">
        <div className={isAfter ? 'max-w-[200px] space-y-2' : 'w-full space-y-2'}>
          <div>
            <div className="mb-1 text-[9.5px] font-medium text-slate-700">郵便番号</div>
            <div className="h-7 rounded border border-slate-300 bg-white px-2 text-[10px] leading-7 text-slate-400">
              150-0001
            </div>
          </div>
          <div>
            <div className="mb-1 text-[9.5px] font-medium text-slate-700">お名前</div>
            <div className="h-7 rounded border border-slate-300 bg-white px-2 text-[10px] leading-7 text-slate-400">
              山田 太郎
            </div>
          </div>
        </div>
      </div>
    );
  },

  'ba-single-column-form': ({ variant }) => {
    const isAfter = variant === 'after';
    const fields = ['姓', '名', 'メールアドレス', '会社名'];
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3">
        <div className={isAfter ? 'flex flex-col gap-2' : 'grid grid-cols-2 gap-2'}>
          {fields.map((label) => (
            <div key={label}>
              <div className="mb-0.5 text-[9px] font-medium text-slate-600">{label}</div>
              <div className="h-6 rounded border border-slate-300 bg-slate-50" />
            </div>
          ))}
        </div>
      </div>
    );
  },

  'ba-label-above-field': ({ variant }) => {
    const isAfter = variant === 'after';
    const fields = [
      { label: '氏名', placeholder: '鈴木 花子' },
      { label: '通知用メールアドレス', placeholder: 'hanako@example.com' },
    ];
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3 space-y-2.5">
        {fields.map((f) =>
          isAfter ? (
            <div key={f.label} className="space-y-1">
              <div className="text-[9.5px] font-medium text-slate-700">{f.label}</div>
              <div className="h-7 rounded border border-slate-300 bg-slate-50 px-2 text-[10px] leading-7 text-slate-400">
                {f.placeholder}
              </div>
            </div>
          ) : (
            <div key={f.label} className="flex items-center gap-2">
              <div className="w-[76px] shrink-0 text-right text-[9px] font-medium text-slate-600 leading-tight">
                {f.label}
              </div>
              <div className="h-7 flex-1 rounded border border-slate-300 bg-slate-50 px-2 text-[10px] leading-7 text-slate-400">
                {f.placeholder}
              </div>
            </div>
          )
        )}
      </div>
    );
  },

  'ba-optional-marker': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3 space-y-2">
        <div>
          <div className="mb-0.5 flex items-center gap-1 text-[9.5px] font-medium text-slate-800">
            <span>氏名</span>
            {!isAfter && <span className="font-bold text-rose-600">*</span>}
          </div>
          <div className="h-6 rounded border border-slate-300 bg-slate-50" />
        </div>
        <div>
          <div className="mb-0.5 flex items-center gap-1 text-[9.5px] font-medium text-slate-800">
            <span>メールアドレス</span>
            {!isAfter && <span className="font-bold text-rose-600">*</span>}
          </div>
          <div className="h-6 rounded border border-slate-300 bg-slate-50" />
        </div>
        <div>
          <div className="mb-0.5 flex items-center gap-1 text-[9.5px] font-medium text-slate-800">
            <span>会社名</span>
            {isAfter && <span className="text-[8.5px] font-normal text-slate-400">（任意）</span>}
          </div>
          <div className="h-6 rounded border border-slate-300 bg-slate-50" />
        </div>
      </div>
    );
  },

  'ba-semantic-vs-weight': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3.5">
        <div className="mb-3 text-[11px] font-semibold text-slate-900">
          プロジェクト設定
        </div>
        <div className="flex items-center justify-end gap-2">
          <div
            className={
              isAfter
                ? 'rounded-md border border-rose-200 bg-transparent px-3 py-1.5 text-[10px] font-medium text-rose-600'
                : 'rounded-md bg-rose-600 px-3 py-1.5 text-[10px] font-semibold text-white'
            }
          >
            削除する
          </div>
          <div className="rounded-md bg-slate-900 px-3 py-1.5 text-[10px] font-semibold text-white">
            保存する
          </div>
        </div>
      </div>
    );
  },

  'ba-tinted-badge': ({ variant }) => {
    const isAfter = variant === 'after';
    const items = [
      {
        label: '稼働中',
        before: 'bg-emerald-600 text-white',
        after: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
      },
      {
        label: '確認待ち',
        before: 'bg-amber-500 text-white',
        after: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200',
      },
      {
        label: 'エラー',
        before: 'bg-rose-600 text-white',
        after: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200',
      },
    ];
    return (
      <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white p-4">
        {items.map((item) => (
          <span
            key={item.label}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
              isAfter ? item.after : item.before
            }`}
          >
            {item.label}
          </span>
        ))}
      </div>
    );
  },

  'ba-contrast-wcag': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-4">
        <div
          className={
            isAfter
              ? 'mb-1 text-[12px] font-semibold text-slate-900'
              : 'mb-1 text-[12px] font-semibold text-slate-400'
          }
        >
          請求先情報の確認
        </div>
        <p
          className={
            isAfter
              ? 'text-[10.5px] leading-[1.6] text-slate-700'
              : 'text-[10.5px] leading-[1.6] text-slate-300'
          }
        >
          次回のお支払い日までに登録カードを自動更新します。明細はメールでもお送りします。
        </p>
        <div
          className={
            isAfter
              ? 'mt-2 text-[9.5px] font-medium text-slate-500'
              : 'mt-2 text-[9.5px] font-medium text-slate-200'
          }
        >
          最終更新: 2026年12月
        </div>
      </div>
    );
  },

  'ba-scrim-over-image': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="relative h-[126px] w-full overflow-hidden rounded-lg border border-slate-200 bg-gradient-to-br from-sky-200 via-amber-100 to-emerald-200">
        <div className="absolute right-6 top-4 h-10 w-10 rounded-full bg-white/90" />
        <div className="absolute -bottom-6 left-0 h-20 w-2/3 rounded-tr-[100%] bg-emerald-400/70" />
        <div className="absolute -bottom-8 right-0 h-24 w-1/2 rounded-tl-[90%] bg-teal-500/60" />
        {isAfter && (
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/35 to-transparent" />
        )}
        <div className="absolute bottom-3 left-3.5 right-3.5">
          <div className="text-[12px] font-bold text-white drop-shadow-none">
            早朝トレイル特集
          </div>
          <div className="text-[9.5px] text-white/90">
            都心から60分で行ける絶景ルート5選
          </div>
        </div>
      </div>
    );
  },

  'ba-image-bleed-card': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div
        className={
          isAfter
            ? 'w-full overflow-hidden rounded-xl border border-slate-200 bg-white'
            : 'w-full rounded-xl border border-slate-200 bg-white p-3'
        }
      >
        <div
          className={
            isAfter
              ? 'relative h-[68px] w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400'
              : 'relative h-[64px] w-full rounded-md bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400'
          }
        >
          <div className="absolute bottom-0 right-4 h-10 w-14 rounded-t-full bg-white/25" />
          <div className="absolute left-4 top-3 h-5 w-5 rounded-full bg-amber-200/80" />
        </div>
        <div className={isAfter ? 'p-3' : 'pt-2.5'}>
          <div className="text-[11px] font-semibold text-slate-900">新機能ガイド</div>
          <div className="mt-0.5 text-[9.5px] text-slate-500">
            ワークスペースの共有手順をまとめました
          </div>
        </div>
      </div>
    );
  },

  'ba-image-aspect-crop': ({ variant }) => {
    const isAfter = variant === 'after';
    const cards = [
      { title: '記事 A', h: isAfter ? 'h-[52px]' : 'h-[72px]', grad: 'from-rose-400 to-orange-300' },
      { title: '記事 B', h: isAfter ? 'h-[52px]' : 'h-[36px]', grad: 'from-sky-400 to-indigo-400' },
      { title: '記事 C', h: isAfter ? 'h-[52px]' : 'h-[58px]', grad: 'from-emerald-400 to-teal-400' },
    ];
    return (
      <div className="grid w-full grid-cols-3 items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
        {cards.map((c) => (
          <div key={c.title} className="overflow-hidden rounded-md border border-slate-200 bg-white">
            <div className={`w-full bg-gradient-to-br ${c.grad} ${c.h}`} />
            <div className="px-2 py-1.5 text-[9.5px] font-medium text-slate-700">{c.title}</div>
          </div>
        ))}
      </div>
    );
  },

  'ba-icon-text-balance': ({ variant }) => {
    const isAfter = variant === 'after';
    const items = ['ダッシュボード', '通知設定', 'メンバー管理'];
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white p-3.5 space-y-2">
        {items.map((label) => (
          <div
            key={label}
            className={isAfter ? 'flex items-center gap-2.5' : 'flex items-center gap-0.5'}
          >
            <span
              className={
                isAfter
                  ? 'flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border-[1.5px] border-slate-400'
                  : 'flex h-6 w-6 shrink-0 items-center justify-center rounded border-[2.5px] border-slate-900 bg-slate-900'
              }
            >
              <span
                className={
                  isAfter
                    ? 'block h-1.5 w-1.5 rounded-full bg-slate-400'
                    : 'block h-2 w-2 rounded-full bg-white'
                }
              />
            </span>
            <span className="text-[11px] font-medium text-slate-800">{label}</span>
          </div>
        ))}
      </div>
    );
  },

  'ba-baseline-alignment': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full rounded-lg border border-slate-200 bg-white px-4 py-5">
        <div
          className={
            isAfter
              ? 'flex items-baseline justify-center gap-1'
              : 'flex items-center justify-center gap-1'
          }
        >
          <span className="text-[14px] font-semibold text-slate-500">¥</span>
          <span className="text-[32px] font-bold leading-none text-slate-900">2,980</span>
          <span className="text-[11px] font-medium text-slate-500">/ 月（税込）</span>
        </div>
      </div>
    );
  },

  'ba-focus-ring': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-slate-200 bg-white p-4">
        <div className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-[10.5px] font-medium text-slate-600">
          キャンセル
        </div>
        <div
          className={
            isAfter
              ? 'rounded-md bg-indigo-600 px-3 py-1.5 text-[10.5px] font-semibold text-white ring-2 ring-indigo-500 ring-offset-2'
              : 'rounded-md bg-indigo-600 px-3 py-1.5 text-[10.5px] font-semibold text-white'
          }
        >
          保存する
        </div>
      </div>
    );
  },
};
