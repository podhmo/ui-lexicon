import {
  Bell,
  Check,
  Clock,
  CreditCard,
  Github,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  User,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

interface NamingLayoutPreviewProps {
  id: string;
}

function Frame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`w-full max-w-[380px] mx-auto border border-slate-200 rounded-xl overflow-hidden shadow-xs ${className}`}>
      {children}
    </div>
  );
}

function Line({ className = '' }: { className?: string }) {
  return <div className={`h-1.5 rounded bg-slate-200 ${className}`} />;
}

function Pill({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <span className={`px-2 py-1 rounded-full text-[9px] font-medium ${active ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
      {children}
    </span>
  );
}

function FakeButton({ children, primary = false, className = '' }: { children: React.ReactNode; primary?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-[10px] font-semibold ${primary ? 'bg-sky-600 text-white' : 'border border-slate-200 bg-white text-slate-700'} ${className}`}>
      {children}
    </span>
  );
}

function Avatar({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span className={`w-8 h-8 rounded-full bg-slate-800 text-white text-[10px] font-semibold flex items-center justify-center shrink-0 ${className}`}>
      {label}
    </span>
  );
}

function LogoMarqueePreview() {
  const [running, setRunning] = useState(true);
  const logos = ['ACME', 'North', 'Kite', 'Mono', 'Orbit', 'Luma'];

  return (
    <Frame className="p-4 overflow-hidden bg-slate-50">
      <div className="text-center text-[10px] font-medium text-slate-500 mb-3">連携サービス</div>
      <div className="relative">
        <div className={`flex gap-2 w-max ${running ? 'animate-logo-marquee' : ''}`}>
          {[...logos, ...logos].map((n, i) => (
            <span key={`${n}-${i}`} aria-hidden={i >= logos.length} className="px-4 py-2 rounded-lg border border-slate-200 bg-white text-[10px] font-bold text-slate-500 whitespace-nowrap">{n}</span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-50 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none" />
      </div>
      <div className="mt-3 flex items-center justify-center gap-2">
        <span className="w-8 h-1 rounded bg-sky-500" />
        <button type="button" onClick={() => setRunning((value) => !value)} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[10px] font-semibold text-slate-700">
          {running ? '停止' : '再生'}
        </button>
        <span className="w-8 h-1 rounded bg-slate-200" />
      </div>
    </Frame>
  );
}

export function NamingLayoutPreview({ id }: NamingLayoutPreviewProps) {
  switch (id) {
    case 'n-product-gallery':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="grid grid-cols-[36px_1fr_112px] gap-2.5 h-[188px]">
            <div className="space-y-1.5">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`h-9 rounded-md border ${i === 0 ? 'border-sky-500 bg-sky-100' : 'border-slate-200 bg-white'}`} />
              ))}
            </div>
            <div className="rounded-lg bg-gradient-to-br from-slate-200 to-slate-100 border border-slate-200 relative">
              <div className="absolute inset-5 rounded-full bg-white/60" />
              <div className="absolute bottom-2 left-2 rounded-full bg-white px-2 py-1 text-[9px] font-semibold text-slate-700 shadow-2xs">拡大表示</div>
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-20 bg-slate-800 rounded" />
              <Line className="w-14" />
              <div className="flex gap-1">
                {['bg-sky-500', 'bg-emerald-500', 'bg-slate-800'].map((c) => <span key={c} className={`w-4 h-4 rounded-full border border-white ring-1 ring-slate-200 ${c}`} />)}
              </div>
              <div className="grid grid-cols-3 gap-1">
                {['S', 'M', 'L'].map((s, i) => <span key={s} className={`rounded border py-1 text-center text-[9px] ${i === 1 ? 'border-sky-500 text-sky-700 bg-sky-50' : 'border-slate-200 text-slate-500'}`}>{s}</span>)}
              </div>
              <div className="flex items-center gap-1">
                <span className="w-7 h-7 border border-slate-200 rounded text-center leading-7 text-[10px]">2</span>
                <span className="text-[9px] text-slate-400">個</span>
              </div>
              <FakeButton primary className="w-full">カートに追加</FakeButton>
            </div>
          </div>
        </Frame>
      );

    case 'n-sticky-feature-media':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="h-[190px] overflow-y-auto rounded-lg" tabIndex={0} aria-label="機能説明だけをスクロールできるプレビュー">
            <div className="grid grid-cols-2 gap-3 items-start p-1">
              <div className="sticky top-0 self-start rounded-xl bg-slate-900 text-white p-3 h-[132px] flex flex-col justify-between border-2 border-sky-400/60">
                <div className="h-2 w-14 bg-sky-300 rounded" />
                <div className="space-y-1.5">
                  <div className="h-2 w-20 bg-white/85 rounded" />
                  <div className="h-1.5 w-16 bg-white/35 rounded" />
                </div>
                <div className="text-[9px] text-sky-200">固定中</div>
              </div>
              <div className="space-y-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-1.5">
                    <div className="h-2 w-16 bg-slate-700 rounded" />
                    <Line className="w-full" />
                    <Line className="w-4/5" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-search-led-hero':
      return (
        <Frame className="p-5 bg-gradient-to-b from-sky-50 to-white text-center">
          <Pill active>新しい旅先を探す</Pill>
          <div className="mt-3 text-lg font-bold text-slate-900 leading-tight">次に行く場所を、ひとつの検索から。</div>
          <div className="mt-4 rounded-xl bg-white border border-sky-200 shadow-xs p-2 flex items-center gap-2 text-left">
            <Search className="w-4 h-4 text-sky-600 ml-1" />
            <span className="flex-1 text-[11px] text-slate-400">都市・ホテル・体験を検索</span>
            <FakeButton primary>検索</FakeButton>
          </div>
          <div className="mt-3 flex justify-center gap-1.5 flex-wrap">
            <Pill>東京</Pill>
            <Pill>温泉</Pill>
            <Pill active>週末</Pill>
            <Pill>個室</Pill>
          </div>
        </Frame>
      );

    case 'n-search-centered-app-bar':
      return (
        <Frame className="bg-white">
          <div className="h-12 px-3 flex items-center gap-2 border-b border-slate-200 bg-white">
            <span className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold">U</span>
            <div className="flex-1 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center px-2.5 gap-2">
              <Search className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[10px] text-slate-500 flex-1">検索またはコマンド</span>
              <kbd className="text-[9px] bg-white border border-slate-200 rounded px-1">⌘K</kbd>
            </div>
            <FakeButton primary>新規</FakeButton>
            <Bell className="w-4 h-4 text-slate-500" />
            <User className="w-4 h-4 text-slate-500" />
          </div>
          <div className="p-3 grid grid-cols-2 gap-2 bg-slate-50">
            <div className="h-24 rounded-lg bg-white border border-slate-200" />
            <div className="h-24 rounded-lg bg-white border border-slate-200" />
          </div>
        </Frame>
      );

    case 'n-split-faq':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="grid grid-cols-[112px_1fr] gap-3 h-[188px]">
            <div className="self-start rounded-xl bg-white border border-slate-200 p-3 sticky top-0">
              <div className="text-[9px] font-semibold text-sky-700">FAQ</div>
              <div className="mt-1.5 text-xs font-bold text-slate-900 leading-snug">よくある質問</div>
              <Line className="mt-2 w-full" />
              <Line className="mt-1 w-4/5" />
              <FakeButton className="mt-3 w-full">相談する</FakeButton>
            </div>
            <div className="space-y-1.5">
              {['料金はいくら？', '導入期間は？', '解約できる？', 'データ移行は？'].map((q, i) => (
                <div key={q} className="rounded-lg bg-white border border-slate-200 p-2.5">
                  <div className="flex justify-between items-center text-[10px] font-medium text-slate-800"><span>{q}</span><span>{i === 0 ? '−' : '+'}</span></div>
                  {i === 0 && <Line className="mt-2 w-full" />}
                </div>
              ))}
            </div>
          </div>
        </Frame>
      );

    case 'n-enterprise-pricing-card':
      return (
        <Frame className="p-4 bg-slate-50">
          <div className="rounded-xl border border-slate-200 bg-white p-4 grid grid-cols-[42%_1fr] gap-4">
            <div className="space-y-2">
              <Pill active>Enterprise</Pill>
              <div className="text-xl font-bold text-slate-900 tracking-tight">個別見積</div>
              <Line className="w-full" />
              <Line className="w-4/5" />
              <FakeButton primary className="mt-2">相談する</FakeButton>
            </div>
            <div className="space-y-2 border-l border-slate-100 pl-4">
              {['SSO / SCIM', '監査ログ', '専任サポート', 'SLA'].map((f) => (
                <div key={f} className="flex items-center gap-1.5 text-[10px] text-slate-700">
                  <Check className="w-3.5 h-3.5 text-emerald-600" />{f}
                </div>
              ))}
              <div className="pt-2 flex gap-1">
                {[1, 2, 3, 4].map((i) => <span key={i} className="h-4 w-9 rounded bg-slate-100 border border-slate-200" />)}
              </div>
            </div>
          </div>
        </Frame>
      );

    case 'n-integration-settings-list':
      return (
        <Frame className="bg-white">
          <div className="p-3 border-b border-slate-200 flex items-center gap-2 bg-slate-50">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <Line className="w-28" />
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { icon: Github, name: 'GitHub', ok: true },
              { icon: MessageCircle, name: 'Slack', ok: true },
              { icon: CreditCard, name: 'Stripe', ok: false },
            ].map((row) => (
              <div key={row.name} className="p-3 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center"><row.icon className="w-4 h-4 text-slate-700" /></span>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-semibold text-slate-900">{row.name}</div>
                  <Line className="mt-1 w-24" />
                </div>
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-medium ${row.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>{row.ok ? '接続済み' : '未接続'}</span>
                <FakeButton>{row.ok ? '解除' : '接続'}</FakeButton>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-contact-method-grid':
      return (
        <Frame className="p-4 bg-slate-50 text-center">
          <div className="text-sm font-bold text-slate-900">お問い合わせ方法を選択</div>
          <Line className="w-40 mx-auto mt-1.5" />
          <div className="mt-4 grid grid-cols-3 gap-2 text-left">
            {[
              { icon: Mail, name: 'メール' },
              { icon: MessageCircle, name: 'チャット' },
              { icon: Phone, name: '電話' },
            ].map((c) => (
              <div key={c.name} className="rounded-xl bg-white border border-slate-200 p-2.5 space-y-2">
                <span className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center"><c.icon className="w-4 h-4" /></span>
                <div className="text-[10px] font-semibold text-slate-900">{c.name}</div>
                <Line className="w-full" />
                <span className="text-[9px] font-medium text-sky-700">詳しく見る →</span>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-editorial-product-hero':
      return (
        <Frame className="bg-white">
          <div className="grid grid-cols-[44%_1fr] h-[190px]">
            <div className="p-4 flex flex-col justify-center bg-white">
              <Pill active>SALE</Pill>
              <div className="mt-2 text-sm font-bold text-slate-900 leading-snug">毎日持ちたくなる、軽い革鞄。</div>
              <Line className="mt-2 w-full" />
              <div className="mt-3 flex gap-1.5"><FakeButton primary>購入</FakeButton><FakeButton>詳細</FakeButton></div>
              <div className="mt-2 flex gap-1 text-amber-500"><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /><Star className="w-3 h-3 fill-current" /></div>
            </div>
            <div className="relative bg-gradient-to-br from-amber-100 to-slate-200">
              <div className="absolute inset-6 rounded-2xl bg-white/45 rotate-3" />
              <div className="absolute right-3 top-4 rounded-full bg-slate-900 text-white px-2.5 py-1 text-[10px] font-semibold">¥18,000</div>
              <div className="absolute bottom-3 right-3"><FakeButton primary>＋</FakeButton></div>
            </div>
          </div>
        </Frame>
      );

    case 'n-team-directory-rows':
      return (
        <Frame className="bg-white">
          {[
            ['YK', '山田 例子', 'CEO', true],
            ['SA', '佐藤 茜', 'Design', false],
            ['MT', '三浦 拓海', 'Engineer', false],
          ].map(([label, name, role, first]) => (
            <div key={String(label)} className={`p-3 flex items-center gap-3 ${first ? '' : 'border-t border-slate-100'}`}>
              <Avatar label={String(label)} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5"><span className="text-[11px] font-semibold text-slate-900">{String(name)}</span><Pill>{String(role)}</Pill></div>
                <Line className="mt-1.5 w-36" />
              </div>
              <div className="flex gap-1"><Globe className="w-3.5 h-3.5 text-slate-400" /><Mail className="w-3.5 h-3.5 text-slate-400" /></div>
            </div>
          ))}
        </Frame>
      );

    case 'n-centered-footer':
      return (
        <Frame className="p-5 text-center space-y-3 bg-white">
          <div className="text-xl font-black tracking-tight text-slate-900">BRAND</div>
          <div className="flex justify-center gap-3 text-[10px] text-slate-600"><span>製品</span><span>料金</span><span>事例</span><span>会社</span></div>
          <div className="flex justify-center gap-2"><Globe className="w-4 h-4 text-slate-400" /><Github className="w-4 h-4 text-slate-400" /><Mail className="w-4 h-4 text-slate-400" /></div>
          <div className="inline-flex items-center gap-1 text-[9px] text-emerald-700"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />全システム稼働中</div>
          <div className="pt-3 border-t border-slate-100 text-[9px] text-slate-400">© 2026 Brand Inc.</div>
        </Frame>
      );

    case 'n-logo-marquee':
      return <LogoMarqueePreview />;

    case 'n-inline-closing-cta':
      return (
        <Frame className="p-4 bg-slate-900 text-white">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-sm font-bold">設計レビューを始めませんか？</div>
              <div className="text-[10px] text-slate-300">5分で最初の画面を共有できます。</div>
            </div>
            <div className="flex gap-2 shrink-0"><FakeButton primary>無料開始</FakeButton><FakeButton>資料</FakeButton></div>
          </div>
        </Frame>
      );

    case 'n-competitor-comparison-table':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="grid grid-cols-[1.2fr_.8fr_.8fr] text-[9px] font-semibold border-b border-slate-200">
              <div className="p-2">機能</div><div className="p-2 bg-sky-50 text-sky-800">当社</div><div className="p-2 text-slate-500">競合A</div>
            </div>
            {['日本語対応', 'API連携', '監査ログ', 'オフライン'].map((f, i) => (
              <div key={f} className="grid grid-cols-[1.2fr_.8fr_.8fr] text-[10px] border-b border-slate-100 last:border-0">
                <div className="p-2 text-slate-700">{f}</div>
                <div className="p-2 bg-sky-50/60 text-emerald-700 font-semibold">{i < 3 ? '✓' : '—'}</div>
                <div className="p-2 text-slate-400">{i === 0 ? '✓' : '—'}</div>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-filtered-gallery':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="flex gap-1.5 mb-3"><Pill active>すべて</Pill><Pill>Web</Pill><Pill>Mobile</Pill><Pill>Print</Pill></div>
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`relative h-20 rounded-lg overflow-hidden border border-slate-200 ${i % 3 === 0 ? 'bg-sky-100' : i % 3 === 1 ? 'bg-emerald-100' : 'bg-slate-200'}`}>
                <div className="absolute left-1.5 bottom-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[8px] font-semibold text-slate-700">Web</div>
              </div>
            ))}
          </div>
        </Frame>
      );

    case 'n-channel-distribution-bars':
      return (
        <Frame className="p-4 space-y-3 bg-white">
          <div className="flex items-center justify-between"><span className="text-xs font-bold text-slate-900">流入チャネル</span><Pill>30日</Pill></div>
          {[
            ['検索', '42%', 'w-[86%]'],
            ['SNS', '27%', 'w-[58%]'],
            ['広告', '18%', 'w-[38%]'],
            ['直接', '13%', 'w-[28%]'],
          ].map(([name, pct, w]) => (
            <div key={name} className="space-y-1">
              <div className="flex justify-between text-[10px]"><span className="font-medium text-slate-700">{name}</span><span className="text-slate-500 tabular-nums">{pct}</span></div>
              <div className="h-2 rounded-full bg-slate-100"><div className={`h-full rounded-full bg-sky-500 ${w}`} /></div>
            </div>
          ))}
        </Frame>
      );

    case 'n-checkout-summary-layout':
      return (
        <Frame className="p-3 bg-slate-50">
          <div className="flex justify-center gap-1 mb-3 text-[8px] font-semibold text-slate-500">
            {['配送', '支払', '確認', '完了'].map((s, i) => <span key={s} className={`px-2 py-1 rounded-full ${i === 1 ? 'bg-sky-600 text-white' : 'bg-white border border-slate-200'}`}>{i + 1} {s}</span>)}
          </div>
          <div className="grid grid-cols-[1fr_104px] gap-3">
            <div className="space-y-2">
              <div className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-2"><Line className="w-20" /><div className="h-7 rounded border border-slate-200 bg-slate-50" /><div className="h-7 rounded border border-slate-200 bg-slate-50" /></div>
              <div className="rounded-lg bg-white border border-slate-200 p-2.5 space-y-2"><Line className="w-24" /><div className="h-7 rounded border border-slate-200 bg-slate-50" /></div>
            </div>
            <aside className="self-start rounded-lg bg-white border-2 border-sky-200 p-2.5 space-y-1.5 sticky top-0">
              <div className="text-[9px] font-semibold text-slate-700">注文概要</div>
              <Line className="w-full" /><Line className="w-4/5" />
              <div className="pt-1 flex justify-between text-[10px] font-bold"><span>合計</span><span>¥8,400</span></div>
            </aside>
          </div>
        </Frame>
      );

    case 'n-order-receipt-card':
      return (
        <Frame className="p-4 bg-white">
          <div className="flex justify-between items-start pb-3 border-b border-slate-200"><div><div className="text-xs font-bold text-slate-900">注文明細</div><div className="text-[9px] text-slate-500">#A-1204</div></div><ShieldCheck className="w-4 h-4 text-emerald-600" /></div>
          <div className="grid grid-cols-2 gap-2 py-2 text-[9px] text-slate-500"><div>請求先<Line className="mt-1 w-20" /></div><div>配送先<Line className="mt-1 w-20" /></div></div>
          <div className="border-y border-slate-200 divide-y divide-slate-100">
            {['商品A', '商品B'].map((x, i) => <div key={x} className="py-1.5 flex justify-between text-[10px]"><span>{x} × {i + 1}</span><span>¥{(i + 1) * 2400}</span></div>)}
          </div>
          <div className="pt-2 space-y-1 text-[10px]"><div className="flex justify-between text-slate-500"><span>送料</span><span>¥500</span></div><div className="flex justify-between font-bold text-slate-900"><span>合計</span><span>¥7,700</span></div></div>
        </Frame>
      );

    case 'n-grouped-activity-feed':
      return (
        <Frame className="p-3 space-y-3 bg-slate-50">
          {['今日', '昨日'].map((day, dayIdx) => (
            <div key={day}>
              <div className="text-[10px] font-bold text-slate-500 mb-1.5">{day}</div>
              <div className="rounded-xl bg-white border border-slate-200 divide-y divide-slate-100">
                {[0, 1].map((i) => (
                  <div key={i} className="p-2.5 flex items-center gap-2">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center ${i === 0 ? 'bg-sky-50 text-sky-700' : 'bg-emerald-50 text-emerald-700'}`}>{i === 0 ? <Zap className="w-3 h-3" /> : <Clock className="w-3 h-3" />}</span>
                    <div className="flex-1"><Line className="w-28" /><div className="mt-1 flex gap-1"><Pill>{dayIdx === 0 ? 'デザイン' : 'API'}</Pill></div></div>
                    <span className="text-[9px] font-mono text-slate-400">{14 - i}:20</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Frame>
      );

    case 'n-link-in-bio-card':
      return (
        <Frame className="max-w-[300px] bg-white">
          <div className="h-16 bg-gradient-to-r from-sky-400 to-indigo-500" />
          <div className="px-4 pb-4 -mt-6 text-center">
            <Avatar label="UI" className="mx-auto ring-4 ring-white w-12 h-12" />
            <div className="mt-2 text-xs font-bold text-slate-900">@uidesigner</div>
            <div className="mt-4 space-y-2">
              {['最新記事', 'テンプレート', '問い合わせ'].map((x) => <div key={x} className="rounded-xl border border-slate-200 bg-white py-2.5 text-[11px] font-semibold text-slate-800 shadow-2xs">{x}</div>)}
            </div>
            <div className="mt-4 flex justify-center gap-3 text-slate-500"><Globe className="w-4 h-4" /><Github className="w-4 h-4" /><Mail className="w-4 h-4" /></div>
          </div>
        </Frame>
      );

    default:
      return null;
  }
}

export const LAYOUT_NAMING_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-product-gallery': () => <NamingLayoutPreview id="n-product-gallery" />,
  'n-sticky-feature-media': () => <NamingLayoutPreview id="n-sticky-feature-media" />,
  'n-search-led-hero': () => <NamingLayoutPreview id="n-search-led-hero" />,
  'n-search-centered-app-bar': () => <NamingLayoutPreview id="n-search-centered-app-bar" />,
  'n-split-faq': () => <NamingLayoutPreview id="n-split-faq" />,
  'n-enterprise-pricing-card': () => <NamingLayoutPreview id="n-enterprise-pricing-card" />,
  'n-integration-settings-list': () => <NamingLayoutPreview id="n-integration-settings-list" />,
  'n-contact-method-grid': () => <NamingLayoutPreview id="n-contact-method-grid" />,
  'n-editorial-product-hero': () => <NamingLayoutPreview id="n-editorial-product-hero" />,
  'n-team-directory-rows': () => <NamingLayoutPreview id="n-team-directory-rows" />,
  'n-centered-footer': () => <NamingLayoutPreview id="n-centered-footer" />,
  'n-logo-marquee': () => <NamingLayoutPreview id="n-logo-marquee" />,
  'n-inline-closing-cta': () => <NamingLayoutPreview id="n-inline-closing-cta" />,
  'n-competitor-comparison-table': () => <NamingLayoutPreview id="n-competitor-comparison-table" />,
  'n-filtered-gallery': () => <NamingLayoutPreview id="n-filtered-gallery" />,
  'n-channel-distribution-bars': () => <NamingLayoutPreview id="n-channel-distribution-bars" />,
  'n-checkout-summary-layout': () => <NamingLayoutPreview id="n-checkout-summary-layout" />,
  'n-order-receipt-card': () => <NamingLayoutPreview id="n-order-receipt-card" />,
  'n-grouped-activity-feed': () => <NamingLayoutPreview id="n-grouped-activity-feed" />,
  'n-link-in-bio-card': () => <NamingLayoutPreview id="n-link-in-bio-card" />,
};
