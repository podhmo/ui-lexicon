import {
  ArrowUp,
  Bell,
  Check,
  ChevronLeft,
  Copy,
  Eye,
  EyeOff,
  Info,
  Menu,
  Minus,
  MoreHorizontal,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';

function Frame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-[380px] mx-auto bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs ${className}`}>
      {children}
    </div>
  );
}

export function NamingPreviewExtra({ id }: { id: string }) {
  const [qty, setQty] = useState(2);
  const [showPwd, setShowPwd] = useState(false);
  const [radioChoice, setRadioChoice] = useState<'standard' | 'express'>('standard');
  const [query, setQuery] = useState('デザイン');
  const [swatch, setSwatch] = useState(0);
  const [rating, setRating] = useState(4);

  switch (id) {
    case 'n-hero-section':
      return (
        <Frame className="p-5 text-center space-y-3 bg-gradient-to-b from-slate-50 to-white">
          <div className="text-[10px] font-medium text-slate-500">チームの設計を、もっと明快に</div>
          <div className="text-lg font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
            迷わないUIで、開発の速度を変える。
          </div>
          <div className="text-[11px] text-slate-600 max-w-[240px] mx-auto leading-relaxed">
            共通ルールをひと目で共有できるシンプルなデザイン基盤。
          </div>
          <div className="pt-1 flex justify-center">
            <span className="px-4 py-2 rounded-lg bg-sky-600 text-white text-xs font-semibold">
              無料で始める
            </span>
          </div>
        </Frame>
      );

    case 'n-sticky-sidebar':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="flex gap-3 h-[176px]">
            <div className="flex-1 space-y-2 overflow-hidden">
              <div className="h-3 w-24 bg-slate-800 rounded" />
              <div className="h-12 bg-white border border-slate-200 rounded-lg" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
              <div className="h-14 bg-white border border-slate-200 rounded-lg" />
            </div>
            <aside className="w-[36%] self-start sticky top-0 bg-white border border-sky-200 rounded-lg p-2.5 space-y-1.5 shadow-2xs">
              <div className="text-[10px] font-semibold text-sky-700">追従中</div>
              <div className="h-1.5 w-full bg-slate-200 rounded" />
              <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
              <div className="mt-2 h-6 rounded bg-sky-600" />
            </aside>
          </div>
        </Frame>
      );

    case 'n-full-bleed':
      return (
        <Frame className="bg-white">
          <div className="max-w-[220px] mx-auto px-3 py-4 space-y-1.5">
            <div className="h-2 w-20 bg-slate-300 rounded" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
          </div>
          <div className="w-full bg-slate-900 text-white py-5">
            <div className="max-w-[220px] mx-auto px-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold">端まで広がる帯</span>
              <span className="px-2.5 py-1 rounded bg-sky-500 text-[10px] font-semibold">開始</span>
            </div>
          </div>
          <div className="max-w-[220px] mx-auto px-3 py-4 space-y-1.5">
            <div className="h-1.5 w-4/5 bg-slate-200 rounded" />
            <div className="h-1.5 w-2/3 bg-slate-200 rounded" />
          </div>
        </Frame>
      );

    case 'n-pricing-table':
      return (
        <Frame className="p-3">
          <div className="grid grid-cols-3 gap-1.5 text-[10px]">
            {[
              { name: 'Free', price: '¥0', rec: false, f1: true, f2: false },
              { name: 'Pro', price: '¥980', rec: true, f1: true, f2: true },
              { name: 'Team', price: '¥2,400', rec: false, f1: true, f2: true },
            ].map((p) => (
              <div
                key={p.name}
                className={`rounded-lg border p-2 flex flex-col gap-2 ${
                  p.rec ? 'border-sky-500 bg-sky-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="font-semibold text-slate-900">{p.name}</div>
                <div className="font-bold text-xs tabular-nums">{p.price}</div>
                <div className="space-y-1 border-t border-slate-100 pt-1.5 text-slate-600">
                  <div className="flex items-center gap-1">
                    <Check className="w-2.5 h-2.5 text-emerald-600" />
                    <span>基本</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {p.f2 ? <Check className="w-2.5 h-2.5 text-emerald-600" /> : <span className="text-slate-300 w-2.5 text-center">−</span>}
                    <span className={p.f2 ? '' : 'text-slate-400'}>共有</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-footer-sitemap':
      return (
        <Frame className="bg-slate-900 text-slate-300 p-4 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-[10px]">
            {[
              { title: '製品', links: ['機能', '料金', '更新履歴'] },
              { title: '資料', links: ['ガイド', 'FAQ', '規約'] },
              { title: '会社', links: ['概要', '採用', '連絡'] },
            ].map((col) => (
              <div key={col.title} className="space-y-1.5">
                <div className="text-white font-semibold">{col.title}</div>
                {col.links.map((l) => (
                  <div key={l} className="text-slate-400">{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div className="pt-2.5 border-t border-white/10 text-[9px] text-slate-500">
            © 2026 Example Inc.
          </div>
        </Frame>
      );

    case 'n-kanban-board':
      return (
        <Frame className="p-2.5 bg-slate-50">
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            {[
              { label: '未着手', count: 2, cards: ['調査メモ', '文言案'] },
              { label: '進行中', count: 1, cards: ['UI実装'] },
              { label: '完了', count: 2, cards: ['要件整理', '配色決定'] },
            ].map((col) => (
              <div key={col.label} className="bg-slate-100/90 rounded-lg p-1.5 space-y-1.5">
                <div className="flex items-center justify-between px-1 font-semibold text-slate-700">
                  <span>{col.label}</span>
                  <span className="font-mono text-slate-400 tabular-nums">{col.count}</span>
                </div>
                {col.cards.map((c) => (
                  <div key={c} className="bg-white border border-slate-200 rounded-md p-2 text-slate-800 shadow-2xs">
                    {c}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-mega-menu':
      return (
        <Frame className="bg-slate-50">
          <div className="h-9 bg-white border-b border-slate-200 px-3 flex items-center gap-4 text-[11px]">
            <span className="font-bold text-slate-900">Brand</span>
            <span className="font-semibold text-sky-700">製品 ▾</span>
            <span className="text-slate-500">事例</span>
          </div>
          <div className="m-2 bg-white border border-slate-200 rounded-lg shadow-md p-3 grid grid-cols-3 gap-3 text-[10px]">
            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900">分析</div>
              <div className="text-slate-500">レポート</div>
              <div className="text-slate-500">計測基盤</div>
            </div>
            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900">連携</div>
              <div className="text-slate-500">API</div>
              <div className="text-slate-500">Webhook</div>
            </div>
            <div className="rounded-md bg-sky-50 border border-sky-100 p-2 flex flex-col justify-between">
              <div className="font-semibold text-sky-900">特集</div>
              <div className="text-[9px] text-sky-700">導入事例を見る →</div>
            </div>
          </div>
        </Frame>
      );

    case 'n-fab':
      return (
        <Frame className="relative h-[168px] bg-slate-50 p-3 space-y-2 max-w-[260px]">
          <div className="h-10 bg-white border border-slate-200 rounded-lg" />
          <div className="h-10 bg-white border border-slate-200 rounded-lg" />
          <div className="h-10 bg-white border border-slate-200 rounded-lg" />
          <span className="absolute bottom-3.5 right-3.5 w-12 h-12 rounded-full bg-sky-600 text-white shadow-lg flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </span>
        </Frame>
      );

    case 'n-hamburger-menu':
      return (
        <Frame className="max-w-[260px] bg-slate-50">
          <div className="h-12 bg-white border-b border-slate-200 px-3 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-900">Brand</span>
            <span className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700">
              <Menu className="w-4 h-4" />
            </span>
          </div>
          <div className="p-4 space-y-2">
            <div className="h-2.5 w-24 bg-slate-300 rounded" />
            <div className="h-12 bg-white border border-slate-200 rounded-lg" />
          </div>
        </Frame>
      );

    case 'n-anchor-nav':
      return (
        <Frame className="p-3.5 grid grid-cols-12 gap-3 text-[10px]">
          <div className="col-span-7 space-y-2">
            <div className="h-2.5 w-20 bg-slate-800 rounded" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
            <div className="h-1.5 w-5/6 bg-slate-200 rounded" />
            <div className="h-2.5 w-24 bg-slate-800 rounded mt-3" />
            <div className="h-1.5 w-full bg-slate-200 rounded" />
          </div>
          <aside className="col-span-5 border-l border-slate-200 pl-3 space-y-2">
            <div className="text-slate-400">1. はじめに</div>
            <div className="text-sky-700 font-semibold">2. 基本ルール</div>
            <div className="text-slate-400">3. 応用例</div>
            <div className="text-slate-400">4. まとめ</div>
          </aside>
        </Frame>
      );

    case 'n-back-to-top':
      return (
        <Frame className="relative h-[164px] bg-slate-50 p-3 space-y-2 max-w-[260px]">
          <div className="h-8 bg-white border border-slate-200 rounded-lg opacity-60" />
          <div className="h-8 bg-white border border-slate-200 rounded-lg opacity-75" />
          <div className="h-8 bg-white border border-slate-200 rounded-lg" />
          <span className="absolute bottom-3 right-3 px-2.5 py-2 rounded-full bg-white border border-slate-200 shadow-md text-slate-700 flex items-center gap-1 text-[10px] font-medium">
            <ArrowUp className="w-3.5 h-3.5" />
            <span>上へ</span>
          </span>
        </Frame>
      );

    case 'n-top-app-bar':
      return (
        <Frame className="max-w-[280px] bg-slate-50">
          <div className="h-13 bg-white border-b border-slate-200 px-2 flex items-center justify-between gap-2">
            <span className="w-9 h-9 flex items-center justify-center text-slate-700 shrink-0">
              <ChevronLeft className="w-4 h-4" />
            </span>
            <span className="text-xs font-semibold text-slate-900 truncate">プロフィール編集</span>
            <span className="px-2.5 py-1.5 text-xs font-semibold text-sky-700 shrink-0">保存</span>
          </div>
          <div className="p-4 space-y-2.5">
            <div className="h-2 w-14 bg-slate-300 rounded" />
            <div className="h-8 bg-white border border-slate-200 rounded-lg" />
          </div>
        </Frame>
      );

    case 'n-number-stepper':
      return (
        <Frame className="p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-slate-900">参加人数</div>
            <div className="text-[11px] text-slate-500">1〜10名</div>
          </div>
          <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={() => setQty((n) => Math.max(1, n - 1))}
              disabled={qty <= 1}
              aria-label="減らす"
              className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-700 disabled:text-slate-300 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-10 text-center text-sm font-mono font-semibold text-slate-900 tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((n) => Math.min(10, n + 1))}
              disabled={qty >= 10}
              aria-label="増やす"
              className="w-10 h-10 flex items-center justify-center bg-slate-50 text-slate-700 disabled:text-slate-300 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </Frame>
      );

    case 'n-otp-input':
      return (
        <Frame className="p-5 space-y-3 text-center">
          <div className="text-xs font-medium text-slate-700">6桁の確認コードを入力</div>
          <div className="flex items-center justify-center gap-1.5 font-mono tabular-nums">
            {['4', '8', '2', '', '', ''].map((digit, i) => (
              <span
                key={i}
                className={`w-9 h-11 rounded-lg border flex items-center justify-center text-base font-semibold ${
                  i === 3
                    ? 'border-sky-500 ring-2 ring-sky-100 bg-white text-slate-900'
                    : digit
                      ? 'border-slate-300 bg-white text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                {digit || (i === 3 ? '|' : '')}
              </span>
            ))}
          </div>
        </Frame>
      );

    case 'n-password-toggle':
      return (
        <Frame className="p-5 space-y-1.5">
          <div className="text-xs font-medium text-slate-700">パスワード</div>
          <div className="flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
            <span className="flex-1 px-3 py-2.5 text-sm font-mono text-slate-900">
              {showPwd ? 'k9mP2x7Q' : '••••••••'}
            </span>
            <button
              type="button"
              onClick={() => setShowPwd((v) => !v)}
              aria-label="表示切替"
              className="w-11 h-11 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </Frame>
      );

    case 'n-radio-card':
      return (
        <Frame className="p-4 space-y-2">
          {(
            [
              { key: 'standard', title: '通常配送', desc: '3〜5営業日', price: '無料' },
              { key: 'express', title: 'お急ぎ便', desc: '翌日お届け', price: '+¥500' },
            ] as const
          ).map((item) => {
            const active = radioChoice === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setRadioChoice(item.key)}
                className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  active ? 'border-sky-500 bg-sky-50/40' : 'border-slate-200 bg-white'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    active ? 'border-sky-600' : 'border-slate-300'
                  }`}
                >
                  {active && <span className="w-2 h-2 rounded-full bg-sky-600" />}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-slate-900">{item.title}</div>
                  <div className="text-[11px] text-slate-500">{item.desc}</div>
                </div>
                <span className="text-xs font-semibold text-slate-900 tabular-nums">{item.price}</span>
              </button>
            );
          })}
        </Frame>
      );

    case 'n-search-bar':
      return (
        <Frame className="p-5">
          <div className="flex items-center gap-2 border border-slate-300 rounded-xl bg-white px-3 h-11">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワードで検索"
              aria-label="検索"
              className="flex-1 min-w-0 text-xs text-slate-900 outline-none bg-transparent"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="クリア"
                className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </Frame>
      );

    case 'n-color-swatch': {
      const colors = [
        { name: 'スレート', cls: 'bg-slate-800' },
        { name: 'アズール', cls: 'bg-sky-600' },
        { name: 'エメラルド', cls: 'bg-emerald-600' },
        { name: 'アンバー', cls: 'bg-amber-500' },
      ];
      return (
        <Frame className="p-5 space-y-3">
          <div className="text-xs text-slate-600">
            カラー：<span className="font-semibold text-slate-900">{colors[swatch].name}</span>
          </div>
          <div className="flex items-center gap-3">
            {colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSwatch(idx)}
                aria-label={c.name}
                className={`w-8 h-8 rounded-full cursor-pointer transition-transform ${c.cls} ${
                  swatch === idx ? 'ring-2 ring-offset-2 ring-sky-600 scale-105' : ''
                }`}
              />
            ))}
          </div>
        </Frame>
      );
    }

    case 'n-star-rating':
      return (
        <Frame className="p-5 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                aria-label={`${n}点`}
                className="p-1 cursor-pointer"
              >
                <Star
                  className={`w-6 h-6 transition-colors ${
                    n <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <div className="text-xs font-mono text-slate-600 tabular-nums">{rating}.0 / 5.0</div>
        </Frame>
      );

    case 'n-modal-dialog':
      return (
        <Frame className="relative h-[180px] bg-slate-900/35 flex items-center justify-center p-4">
          <div className="w-full max-w-[260px] bg-white rounded-xl shadow-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-900">メンバーを招待</span>
              <X className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="h-8 rounded-lg border border-slate-200 bg-slate-50 px-2.5 flex items-center text-[11px] text-slate-400">
              name@example.jp
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <span className="px-3 py-1.5 text-[11px] text-slate-600">閉じる</span>
              <span className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-[11px] font-semibold">送信</span>
            </div>
          </div>
        </Frame>
      );

    case 'n-confirm-dialog':
      return (
        <Frame className="relative h-[176px] bg-slate-900/35 flex items-center justify-center p-4">
          <div className="w-full max-w-[260px] bg-white rounded-xl shadow-xl p-4 space-y-3">
            <div className="text-xs font-bold text-slate-900">この下書きを削除しますか？</div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              削除したデータは元に戻せません。
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <span className="px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-medium text-slate-700">
                キャンセル
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-[11px] font-semibold">
                削除する
              </span>
            </div>
          </div>
        </Frame>
      );

    case 'n-alert-banner':
      return (
        <Frame className="p-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-amber-950">メンテナンス予定</div>
              <p className="text-[11px] text-amber-900/80 leading-relaxed">
                12月24日 02:00〜03:00 に一時停止します。
              </p>
            </div>
          </div>
        </Frame>
      );

    case 'n-announcement-bar':
      return (
        <Frame>
          <div className="bg-slate-900 text-white px-3 py-2 flex items-center justify-between gap-2 text-[10px]">
            <span className="truncate">新機能：オフライン高速モードを公開しました</span>
            <X className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </div>
          <div className="h-11 bg-white border-b border-slate-200 px-3 flex items-center justify-between text-xs font-semibold text-slate-900">
            <span>Brand</span>
            <span className="text-slate-500 font-normal text-[11px]">ログイン</span>
          </div>
          <div className="p-4 bg-slate-50 h-20" />
        </Frame>
      );

    case 'n-progress-bar':
      return (
        <Frame className="p-5 space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">アップロード中</span>
            <span className="font-mono font-semibold text-sky-700 tabular-nums">68%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full w-[68%] rounded-full bg-sky-600" />
          </div>
          <div className="text-[11px] text-slate-500 font-mono tabular-nums">13.6 MB / 20.0 MB</div>
        </Frame>
      );

    case 'n-progress-ring': {
      const r = 34;
      const c = 2 * Math.PI * r;
      const pct = 75;
      return (
        <Frame className="p-5 flex items-center justify-center gap-5">
          <div className="relative w-22 h-22 flex items-center justify-center">
            <svg viewBox="0 0 84 84" className="w-full h-full -rotate-90">
              <circle cx="42" cy="42" r={r} fill="none" stroke="#E2E8F0" strokeWidth="7" />
              <circle
                cx="42"
                cy="42"
                r={r}
                fill="none"
                stroke="#0284C7"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - pct / 100)}
              />
            </svg>
            <span className="absolute text-sm font-mono font-bold text-slate-900 tabular-nums">
              {pct}%
            </span>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-900">今月の目標</div>
            <div className="text-[11px] text-slate-500 tabular-nums">15 / 20 完了</div>
          </div>
        </Frame>
      );
    }

    case 'n-spinner':
      return (
        <Frame className="p-7 flex flex-col items-center justify-center gap-3">
          <div className="w-8 h-8 rounded-full border-[3px] border-slate-200 border-t-sky-600 animate-spin" />
          <span className="text-xs text-slate-500">データを取得しています…</span>
        </Frame>
      );

    case 'n-stat-card':
      return (
        <Frame className="p-5 space-y-1.5 max-w-[260px]">
          <div className="text-xs font-medium text-slate-500">月間売上</div>
          <div className="text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
            ¥1,284,000
          </div>
          <div className="text-xs font-medium text-emerald-700 tabular-nums">
            ↑ +18.4% 前月比
          </div>
        </Frame>
      );

    case 'n-sparkline':
      return (
        <Frame className="p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] text-slate-500">週間訪問数</div>
            <div className="text-xl font-bold text-slate-900 tabular-nums">4,820</div>
          </div>
          <svg viewBox="0 0 120 36" className="w-28 h-9 shrink-0" aria-hidden="true">
            <polyline
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points="4,28 22,24 40,26 58,15 76,18 94,9 116,5"
            />
          </svg>
        </Frame>
      );

    case 'n-key-value-list':
      return (
        <Frame className="px-4 divide-y divide-slate-100 text-xs">
          {[
            { k: '注文番号', v: '#4821' },
            { k: 'お届け先', v: '東京都渋谷区' },
            { k: '決済方法', v: 'クレジットカード' },
            { k: '合計金額', v: '¥6,480' },
          ].map((row) => (
            <div key={row.k} className="py-3 flex items-center justify-between gap-3">
              <span className="text-slate-500">{row.k}</span>
              <span className="font-medium text-slate-900 tabular-nums">{row.v}</span>
            </div>
          ))}
        </Frame>
      );

    case 'n-kbd-shortcut':
      return (
        <Frame className="p-5 space-y-3 text-xs text-slate-700">
          <div className="flex items-center justify-between">
            <span>検索を開く</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-2 py-0.5 font-mono text-[11px] bg-slate-50 border border-slate-300 rounded shadow-[0_1px_0_#CBD5E1]">⌘</kbd>
              <kbd className="px-2 py-0.5 font-mono text-[11px] bg-slate-50 border border-slate-300 rounded shadow-[0_1px_0_#CBD5E1]">K</kbd>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span>変更を保存</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-2 py-0.5 font-mono text-[11px] bg-slate-50 border border-slate-300 rounded shadow-[0_1px_0_#CBD5E1]">Shift</kbd>
              <span className="text-slate-400">+</span>
              <kbd className="px-2 py-0.5 font-mono text-[11px] bg-slate-50 border border-slate-300 rounded shadow-[0_1px_0_#CBD5E1]">S</kbd>
            </span>
          </div>
        </Frame>
      );

    case 'n-context-menu':
      return (
        <Frame className="p-4 flex flex-col items-end bg-slate-50">
          <span className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 mb-1.5">
            <MoreHorizontal className="w-4 h-4" />
          </span>
          <div className="w-44 bg-white border border-slate-200 rounded-xl shadow-md p-1 text-xs">
            <div className="px-2.5 py-2 rounded-md text-slate-700 bg-slate-50">名前を変更</div>
            <div className="px-2.5 py-2 rounded-md text-slate-700 flex items-center gap-2">
              <Copy className="w-3.5 h-3.5 text-slate-400" />
              <span>複製する</span>
            </div>
            <div className="my-1 border-t border-slate-100" />
            <div className="px-2.5 py-2 rounded-md text-rose-600 flex items-center gap-2">
              <Trash2 className="w-3.5 h-3.5" />
              <span>削除する</span>
            </div>
          </div>
        </Frame>
      );

    case 'n-testimonial-card':
      return (
        <Frame className="p-5 space-y-3.5">
          <p className="text-xs sm:text-[13px] text-slate-800 leading-relaxed">
            「画面レビューの往復が半分以下になり、修正意図を言葉で伝えるストレスがなくなりました。」
          </p>
          <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
            <span className="w-8 h-8 rounded-full bg-slate-800 text-white text-[11px] font-semibold flex items-center justify-center shrink-0">
              SK
            </span>
            <div>
              <div className="text-xs font-semibold text-slate-900">佐藤 健</div>
              <div className="text-[10px] text-slate-500">プロダクトマネージャー · 株式会社サンプル</div>
            </div>
          </div>
        </Frame>
      );

    default:
      return (
        <Frame className="p-6 text-center text-xs text-slate-500">
          <Bell className="w-4 h-4 mx-auto mb-1 text-slate-400" />
          プレビュー
        </Frame>
      );
  }
}
