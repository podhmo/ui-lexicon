import React from 'react';

export const BA_PART1_PREVIEWS: Record<
  string,
  (props: { variant: 'before' | 'after' }) => React.ReactNode
> = {
  'ba-button-hierarchy': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">記事の公開設定</div>
        <p className="mt-1 text-xs text-slate-500">
          内容を確認してから公開操作を選んでください。
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white"
          >
            公開する
          </button>
          <button
            type="button"
            className={
              isAfter
                ? 'rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700'
                : 'rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white'
            }
          >
            下書き保存
          </button>
          <button
            type="button"
            className={
              isAfter
                ? 'rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500'
                : 'rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white'
            }
          >
            キャンセル
          </button>
        </div>
      </div>
    );
  },

  'ba-destructive-weight': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">プロジェクト設定</div>
        <p className="mt-1 text-xs text-slate-500">変更を保存するか、不要な場合は削除できます。</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            className={
              isAfter
                ? 'rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600'
                : 'rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white'
            }
          >
            削除
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600"
            >
              戻る
            </button>
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              保存する
            </button>
          </div>
        </div>
      </div>
    );
  },

  'ba-ghost-tertiary': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">招待メールを送信</div>
        <div className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
          member@example.com
        </div>
        <div className="mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            className={
              isAfter
                ? 'rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500'
                : 'rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700'
            }
          >
            スキップ
          </button>
          <button
            type="button"
            className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            送信する
          </button>
        </div>
      </div>
    );
  },

  'ba-single-primary-cta': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">月次レポート</div>
        <p className="mt-1 text-xs text-slate-500">2026年12月分の集計が完了しました。</p>
        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            className="w-full rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white"
          >
            レポートを確定する
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              className={
                isAfter
                  ? 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700'
                  : 'rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white'
              }
            >
              共有リンク
            </button>
            <button
              type="button"
              className={
                isAfter
                  ? 'rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700'
                  : 'rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white'
              }
            >
              CSV出力
            </button>
          </div>
        </div>
      </div>
    );
  },

  'ba-deemphasize-secondary': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-bold text-slate-900">年間プランへの切り替え</div>
        <p
          className={
            isAfter
              ? 'mt-1.5 text-xs leading-relaxed text-slate-500'
              : 'mt-1.5 text-sm font-semibold leading-relaxed text-slate-900'
          }
        >
          いつでも月額プランへ戻すことができます。次回請求日から新料金が適用されます。
        </p>
        <p
          className={
            isAfter
              ? 'mt-2 text-[11px] text-slate-400'
              : 'mt-2 text-sm font-medium text-slate-900'
          }
        >
          ※ 表示金額はすべて税込です。
        </p>
      </div>
    );
  },

  'ba-label-value-contrast': ({ variant }) => {
    const isAfter = variant === 'after';
    const items = [
      { k: '契約プラン', v: 'Pro Business' },
      { k: 'ステータス', v: '稼働中' },
      { k: '次回更新日', v: '2027/01/15' },
    ];
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid grid-cols-1 gap-2.5">
          {items.map((item) => (
            <div key={item.k} className="flex items-baseline justify-between gap-4">
              <span
                className={
                  isAfter
                    ? 'text-[11px] font-medium text-slate-400'
                    : 'text-xs font-semibold text-slate-800'
                }
              >
                {item.k}
              </span>
              <span
                className={
                  isAfter
                    ? 'text-sm font-semibold text-slate-900'
                    : 'text-xs font-normal text-slate-700'
                }
              >
                {item.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'ba-muted-metadata': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">
          デザインシステムの更新まとめ
        </div>
        <div
          className={
            isAfter
              ? 'mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-slate-400'
              : 'mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-slate-900'
          }
        >
          <span>担当: 佐藤</span>
          <span>•</span>
          <span>2026/12/20 更新</span>
          <span>•</span>
          <span>12件のコメント</span>
        </div>
        <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
          ボタンや入力欄のトークンを整理し、各ページの視認性を揃えました。
        </p>
      </div>
    );
  },

  'ba-three-level-hierarchy': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div
          className={
            isAfter
              ? 'text-base font-bold tracking-tight text-slate-900'
              : 'text-xs font-normal text-slate-800'
          }
        >
          オンボーディング体験の見直し
        </div>
        <p
          className={
            isAfter
              ? 'mt-1.5 text-xs leading-relaxed text-slate-600'
              : 'mt-1.5 text-xs font-normal leading-relaxed text-slate-800'
          }
        >
          初回登録時の入力項目を整理し、設定完了までの離脱を減らす改善を実施しました。
        </p>
        <div
          className={
            isAfter
              ? 'mt-2 text-[11px] font-medium text-slate-400'
              : 'mt-2 text-xs font-normal text-slate-800'
          }
        >
          最終確認: 2026年12月22日
        </div>
      </div>
    );
  },

  'ba-size-vs-weight': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div
          className={
            isAfter
              ? 'text-lg font-semibold text-slate-900'
              : 'text-xl font-black uppercase tracking-wider text-rose-600 underline decoration-2'
          }
        >
          Release Notes
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-600">
          検索フィルターの応答速度を改善し、保存済みビューを共有できるようになりました。
        </p>
      </div>
    );
  },

  'ba-kpi-emphasis': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div
          className={
            isAfter ? 'text-xs font-medium text-slate-500' : 'text-sm font-semibold text-slate-900'
          }
        >
          今月のアクティブユーザー
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span
            className={
              isAfter
                ? 'text-3xl font-bold tracking-tight text-slate-900'
                : 'text-sm font-normal text-slate-800'
            }
          >
            24,860
          </span>
          <span
            className={
              isAfter
                ? 'rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700'
                : 'text-sm font-semibold text-slate-900'
            }
          >
            +12.4%
          </span>
        </div>
        <div className="mt-1 text-[11px] text-slate-400">前月比（過去30日）</div>
      </div>
    );
  },

  'ba-spacing-scale': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div
        className={
          isAfter
            ? 'w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm'
            : 'w-full max-w-[340px] rounded-xl border border-slate-200 bg-white pt-[7px] pr-[19px] pb-[13px] pl-[11px] shadow-sm'
        }
      >
        <div className="text-sm font-semibold text-slate-900">通知設定</div>
        <div className={isAfter ? 'mt-3 space-y-2' : 'mt-[17px] space-y-[5px]'}>
          <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
            メール通知を受け取る
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
            週次サマリーを送る
          </div>
        </div>
        <div className={isAfter ? 'mt-4 flex justify-end' : 'mt-[27px] flex justify-end'}>
          <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
            更新
          </span>
        </div>
      </div>
    );
  },

  'ba-proximity-grouping': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className={isAfter ? 'space-y-4' : 'space-y-2.5'}>
          <div className={isAfter ? 'space-y-1' : 'space-y-2.5'}>
            <div className="text-[11px] font-medium text-slate-500">氏名</div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800">
              山田 花子
            </div>
          </div>
          <div className={isAfter ? 'space-y-1' : 'space-y-2.5'}>
            <div className="text-[11px] font-medium text-slate-500">メールアドレス</div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-800">
              hanako@example.com
            </div>
          </div>
        </div>
      </div>
    );
  },

  'ba-generous-padding': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div
        className={
          isAfter
            ? 'w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-6 shadow-sm'
            : 'w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm'
        }
      >
        <div className="text-sm font-semibold text-slate-900">チーム招待が完了しました</div>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          3名のメンバーに招待リンクを送信しました。参加後に権限を変更できます。
        </p>
        <div className="mt-4">
          <span className="inline-block rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white">
            一覧を確認する
          </span>
        </div>
      </div>
    );
  },

  'ba-whitespace-isolation': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm text-center">
        <div className="text-xs font-medium text-slate-500">
          14日間の無料トライアルを開始できます
        </div>
        <div className={isAfter ? 'my-6' : 'my-1.5'}>
          <button
            type="button"
            className="rounded-lg bg-indigo-600 px-5 py-2 text-xs font-semibold text-white"
          >
            無料で試してみる
          </button>
        </div>
        <div className="text-[11px] text-slate-400">
          クレジットカードの登録は不要です
        </div>
      </div>
    );
  },

  'ba-heading-spacing': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs leading-relaxed text-slate-600">
          まずは基本のカラー設定から始めて、次にタイポグラフィを統一します。
        </p>
        <div
          className={
            isAfter
              ? 'mt-5 mb-1 text-sm font-semibold text-slate-900'
              : 'mt-2.5 mb-2.5 text-sm font-semibold text-slate-900'
          }
        >
          次のステップ
        </div>
        <p className="text-xs leading-relaxed text-slate-600">
          余白と階層のルールをコンポーネント全体へ段階的に展開しましょう。
        </p>
      </div>
    );
  },

  'ba-border-reduction': ({ variant }) => {
    const isAfter = variant === 'after';
    const rows = [
      { title: '要件定義レビュー', owner: '高橋' },
      { title: 'UIモック確認', owner: '田中' },
      { title: 'リリース前テスト', owner: '鈴木' },
    ];
    return (
      <div
        className={
          isAfter
            ? 'w-full max-w-[340px] rounded-xl bg-white p-4 shadow-sm'
            : 'w-full max-w-[340px] rounded-xl border-2 border-slate-400 bg-white p-3'
        }
      >
        <div
          className={
            isAfter
              ? 'space-y-1.5'
              : 'space-y-2 rounded-lg border border-slate-400 p-2'
          }
        >
          {rows.map((r) => (
            <div
              key={r.title}
              className={
                isAfter
                  ? 'flex items-center justify-between rounded-lg px-2 py-2 text-xs hover:bg-slate-50'
                  : 'flex items-center justify-between rounded border border-slate-400 px-2 py-2 text-xs'
              }
            >
              <span className="font-medium text-slate-800">{r.title}</span>
              <span className="text-slate-500">{r.owner}</span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  'ba-subtle-background-shift': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div
        className={
          isAfter
            ? 'w-full max-w-[340px] rounded-xl bg-slate-100 p-3'
            : 'w-full max-w-[340px] rounded-xl border border-slate-400 bg-white p-3'
        }
      >
        <div className="space-y-2">
          <div
            className={
              isAfter
                ? 'rounded-lg bg-white p-3'
                : 'rounded-lg border border-slate-400 bg-white p-3'
            }
          >
            <div className="text-xs font-semibold text-slate-900">ワークスペースA</div>
            <div className="mt-0.5 text-[11px] text-slate-500">メンバー 8名</div>
          </div>
          <div
            className={
              isAfter
                ? 'rounded-lg bg-white p-3'
                : 'rounded-lg border border-slate-400 bg-white p-3'
            }
          >
            <div className="text-xs font-semibold text-slate-900">ワークスペースB</div>
            <div className="mt-0.5 text-[11px] text-slate-500">メンバー 14名</div>
          </div>
        </div>
      </div>
    );
  },

  'ba-divider-soften': ({ variant }) => {
    const isAfter = variant === 'after';
    const items = ['プロフィール編集', 'セキュリティ設定', '請求履歴', 'ログアウト'];
    return (
      <div className="w-full max-w-[340px] rounded-xl border border-slate-200 bg-white px-4 py-1 shadow-sm">
        {items.map((label, idx) => (
          <div
            key={label}
            className={`py-2.5 text-xs font-medium text-slate-800 ${
              idx < items.length - 1
                ? isAfter
                  ? 'border-b border-slate-100'
                  : 'border-b border-slate-500'
                : ''
            }`}
          >
            {label}
          </div>
        ))}
      </div>
    );
  },

  'ba-card-elevation': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-xl bg-slate-50 p-5">
        <div
          className={
            isAfter
              ? 'rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_20px_rgba(15,23,42,0.08)]'
              : 'rounded-xl border border-slate-400 bg-white p-4 shadow-[6px_6px_0_rgba(15,23,42,0.35)]'
          }
        >
          <div className="text-sm font-semibold text-slate-900">共有ダイアログ</div>
          <p className="mt-1 text-xs text-slate-500">
            リンクを知っている人は閲覧できます。
          </p>
          <div className="mt-3 flex justify-end">
            <span className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white">
              コピー
            </span>
          </div>
        </div>
      </div>
    );
  },

  'ba-nested-radius': ({ variant }) => {
    const isAfter = variant === 'after';
    return (
      <div className="w-full max-w-[340px] rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
        <div
          className={
            isAfter
              ? 'rounded-xl bg-gradient-to-br from-indigo-100 via-sky-100 to-emerald-100 p-4'
              : 'rounded-3xl bg-gradient-to-br from-indigo-100 via-sky-100 to-emerald-100 p-4'
          }
        >
          <div className="text-xs font-semibold text-slate-900">メディアエリア</div>
          <div className="mt-1 text-[11px] text-slate-600">
            外枠と内枠のカーブを比較してください。
          </div>
        </div>
      </div>
    );
  },
};
