import React from 'react';

export const FORM_PREVIEWS: Record<string, () => React.ReactNode> = {
  'n-otp-input': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-1 text-xs font-semibold text-slate-800">確認コードを入力</div>
      <div className="mb-3 text-[11px] text-slate-500">SMSに届いた6桁の数字</div>
      <div className="flex items-center justify-between gap-1.5">
        {['4', '8', '2', '', '', ''].map((char, idx) => (
          <div
            key={idx}
            className={`flex h-11 w-9 items-center justify-center rounded-lg border text-base font-bold ${
              idx === 3
                ? 'border-indigo-500 bg-indigo-50/40 ring-2 ring-indigo-100 text-slate-900'
                : char
                  ? 'border-slate-300 bg-white text-slate-900'
                  : 'border-slate-200 bg-slate-50 text-slate-300'
            }`}
          >
            {char || (idx === 3 ? <span className="h-5 w-0.5 animate-pulse bg-indigo-500" /> : '')}
          </div>
        ))}
      </div>
      <div className="mt-3 text-[10px] text-slate-400">貼り付けで自動入力できます</div>
    </div>
  ),

  'n-choice-cards': () => (
    <div className="w-full max-w-xs space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3 shadow-sm">
      <div className="rounded-lg border border-slate-200 bg-white p-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-4 w-4 rounded-full border border-slate-300 bg-white" />
            <div>
              <div className="text-xs font-semibold text-slate-800">スタンダード</div>
              <div className="text-[10px] text-slate-500">3〜5営業日でお届け</div>
            </div>
          </div>
          <span className="text-xs font-semibold text-slate-700">¥0</span>
        </div>
      </div>
      <div className="rounded-lg border-2 border-indigo-500 bg-indigo-50/50 p-2.5 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-4 w-4 items-center justify-center rounded-full border-2 border-indigo-600 bg-white">
              <span className="h-2 w-2 rounded-full bg-indigo-600" />
            </span>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-950">
                お急ぎ便
                <span className="rounded bg-indigo-600 px-1 py-0.5 text-[9px] font-medium text-white">人気</span>
              </div>
              <div className="text-[10px] text-indigo-700">最短翌日にお届け</div>
            </div>
          </div>
          <span className="text-xs font-bold text-indigo-900">¥550</span>
        </div>
      </div>
    </div>
  ),

  'n-combobox': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-1 text-[11px] font-medium text-slate-600">都道府県</div>
      <div className="flex items-center justify-between rounded-lg border-2 border-indigo-500 bg-white px-2.5 py-1.5 text-xs text-slate-900">
        <span>
          東<span className="ml-px inline-block h-3.5 w-0.5 align-middle bg-indigo-500" />
        </span>
        <span className="text-[10px] text-slate-400">▾</span>
      </div>
      <div className="mt-1.5 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md">
        <div className="flex items-center justify-between bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-900">
          <span>
            <strong className="font-bold">東</strong>京都
          </span>
          <span className="text-[10px] text-indigo-600">✓</span>
        </div>
        <div className="px-2.5 py-1.5 text-xs text-slate-700">関東エリア（新規追加）</div>
        <div className="border-t border-slate-100 px-2.5 py-1 text-[10px] text-slate-400">
          自由入力または候補から選択
        </div>
      </div>
    </div>
  ),

  'n-checkbox-group': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2.5 text-xs font-semibold text-slate-800">受け取る通知</div>
      <div className="space-y-2.5">
        {[
          { label: 'コメント・返信', checked: true },
          { label: 'メンション', checked: true },
          { label: '週次ダイジェスト', checked: false },
          { label: '新機能のお知らせ', checked: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] font-bold ${
                item.checked
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-slate-300 bg-white text-transparent'
              }`}
            >
              ✓
            </span>
            <span className={`text-xs ${item.checked ? 'font-medium text-slate-900' : 'text-slate-600'}`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),

  'n-radio-group': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2.5 text-xs font-semibold text-slate-800">支払い方法</div>
      <div className="space-y-2.5">
        {[
          { label: 'クレジットカード', active: true },
          { label: '銀行振込', active: false },
          { label: 'コンビニ決済', active: false },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                item.active ? 'border-indigo-600' : 'border-slate-300'
              }`}
            >
              {item.active && <span className="h-2 w-2 rounded-full bg-indigo-600" />}
            </span>
            <span className={`text-xs ${item.active ? 'font-semibold text-slate-900' : 'text-slate-600'}`}>
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  ),

  'n-toggle-switch': () => (
    <div className="w-full max-w-xs divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white px-4 py-1 shadow-sm">
      <div className="flex items-center justify-between py-3">
        <div>
          <div className="text-xs font-semibold text-slate-800">自動バックアップ</div>
          <div className="text-[10px] text-slate-500">毎日深夜に保存</div>
        </div>
        <div className="flex h-6 w-11 items-center justify-end rounded-full bg-indigo-600 p-0.5">
          <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
        </div>
      </div>
      <div className="flex items-center justify-between py-3">
        <div>
          <div className="text-xs font-semibold text-slate-800">サウンド通知</div>
          <div className="text-[10px] text-slate-500">ミュート中</div>
        </div>
        <div className="flex h-6 w-11 items-center justify-start rounded-full bg-slate-200 p-0.5">
          <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
        </div>
      </div>
    </div>
  ),

  'n-dropdown-list': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-1 text-[11px] font-medium text-slate-600">並び順</div>
      <div className="flex items-center justify-between rounded-lg border border-indigo-500 bg-white px-3 py-2 text-xs font-medium text-slate-900">
        <span>新着順</span>
        <span className="text-[10px] text-slate-500">▴</span>
      </div>
      <div className="mt-1 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-md">
        <div className="flex items-center justify-between bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
          <span>新着順</span>
          <span>✓</span>
        </div>
        <div className="px-3 py-1.5 text-xs text-slate-700">人気順</div>
        <div className="px-3 py-1.5 text-xs text-slate-700">価格が安い順</div>
        <div className="px-3 py-1.5 text-xs text-slate-700">評価が高い順</div>
      </div>
    </div>
  ),

  'n-listbox': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-1.5 text-[11px] font-medium text-slate-600">タイムゾーン</div>
      <div className="flex overflow-hidden rounded-lg border border-slate-300 bg-white">
        <div className="flex-1 divide-y divide-slate-100 text-xs">
          <div className="px-2.5 py-1.5 text-slate-600">(UTC+00:00) London</div>
          <div className="px-2.5 py-1.5 text-slate-600">(UTC+08:00) Singapore</div>
          <div className="flex items-center justify-between bg-indigo-600 px-2.5 py-1.5 font-medium text-white">
            <span>(UTC+09:00) Tokyo</span>
            <span className="text-[10px]">✓</span>
          </div>
          <div className="px-2.5 py-1.5 text-slate-600">(UTC+10:00) Sydney</div>
        </div>
        <div className="flex w-2 flex-col items-center bg-slate-50 py-1">
          <span className="h-8 w-1 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  ),

  'n-cascader': () => (
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-1.5 flex items-center justify-between rounded-lg border border-indigo-500 px-2.5 py-1.5 text-[11px] text-slate-800">
        <span>家電 / キッチン / 抽出機器</span>
        <span className="text-slate-400">▾</span>
      </div>
      <div className="grid grid-cols-3 divide-x divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white text-[11px] shadow-sm">
        <div className="py-1">
          <div className="flex justify-between bg-indigo-50 px-2 py-1 font-semibold text-indigo-700">
            <span>家電</span>
            <span>›</span>
          </div>
          <div className="flex justify-between px-2 py-1 text-slate-600">
            <span>家具</span>
            <span>›</span>
          </div>
          <div className="flex justify-between px-2 py-1 text-slate-600">
            <span>文具</span>
            <span>›</span>
          </div>
        </div>
        <div className="py-1">
          <div className="flex justify-between bg-indigo-50 px-2 py-1 font-semibold text-indigo-700">
            <span>キッチン</span>
            <span>›</span>
          </div>
          <div className="flex justify-between px-2 py-1 text-slate-600">
            <span>空調</span>
            <span>›</span>
          </div>
          <div className="flex justify-between px-2 py-1 text-slate-600">
            <span>照明</span>
            <span>›</span>
          </div>
        </div>
        <div className="py-1">
          <div className="bg-indigo-600 px-2 py-1 font-semibold text-white">抽出機器</div>
          <div className="px-2 py-1 text-slate-600">トースター</div>
          <div className="px-2 py-1 text-slate-600">ケトル</div>
        </div>
      </div>
    </div>
  ),

  'n-transfer-list': () => (
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
            未割当 (3)
          </div>
          <div className="space-y-1 p-1.5 text-[11px] text-slate-700">
            <div className="rounded bg-indigo-50 px-1.5 py-0.5 font-medium text-indigo-700">☑ 出力</div>
            <div className="px-1.5 py-0.5">☐ 監査ログ</div>
            <div className="px-1.5 py-0.5">☐ API管理</div>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex h-6 w-6 items-center justify-center rounded border border-indigo-500 bg-indigo-600 text-[10px] font-bold text-white">
            »
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-slate-50 text-[10px] font-bold text-slate-400">
            «
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="border-b border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
            付与済み (2)
          </div>
          <div className="space-y-1 p-1.5 text-[11px] text-slate-700">
            <div className="px-1.5 py-0.5">☐ 閲覧</div>
            <div className="px-1.5 py-0.5">☐ 編集</div>
          </div>
        </div>
      </div>
    </div>
  ),

  'n-multi-select-chips': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-1 text-[11px] font-medium text-slate-600">担当者</div>
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border-2 border-indigo-500 bg-white p-1.5">
        {['佐藤', '田中'].map((name) => (
          <span
            key={name}
            className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-800"
          >
            {name}
            <span className="text-[10px] text-indigo-400">×</span>
          </span>
        ))}
        <span className="ml-auto pr-1 text-[10px] text-slate-400">▾</span>
      </div>
      <div className="mt-1.5 overflow-hidden rounded-lg border border-slate-200 py-1 text-xs shadow-sm">
        <div className="flex items-center justify-between bg-indigo-50/70 px-2.5 py-1 text-indigo-800">
          <span>☑ 佐藤</span>
        </div>
        <div className="flex items-center justify-between bg-indigo-50/70 px-2.5 py-1 text-indigo-800">
          <span>☑ 田中</span>
        </div>
        <div className="px-2.5 py-1 text-slate-600">☐ 高橋</div>
      </div>
    </div>
  ),

  'n-tag-input': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-1.5 text-[11px] font-medium text-slate-600">キーワード</div>
      <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2 py-1.5 focus-within:border-indigo-500">
        {['UI設計', 'アクセシビリティ', 'iOS'].map((item) => (
          <span
            key={item}
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
          >
            {item}
            <span className="text-[10px] text-slate-400">×</span>
          </span>
        ))}
        <span className="text-[11px] text-slate-400">
          追加…<span className="ml-px inline-block h-3.5 w-0.5 align-middle bg-indigo-500" />
        </span>
      </div>
      <div className="mt-2 text-[10px] text-slate-400">Enter またはカンマで確定</div>
    </div>
  ),

  'n-date-picker': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between rounded-lg border border-indigo-500 px-2.5 py-1.5 text-xs font-medium text-slate-800">
        <span>2026 / 04 / 15</span>
        <span className="text-[10px] text-slate-400">▦</span>
      </div>
      <div className="rounded-lg border border-slate-200 p-2">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-700">
          <span>‹</span>
          <span>2026年 4月</span>
          <span>›</span>
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] text-slate-400">
          {['日', '月', '火', '水', '木', '金', '土'].map((d) => (
            <div key={d} className="py-0.5 font-medium">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center text-[10px]">
          {[12, 13, 14, 15, 16, 17, 18].map((day) => (
            <div
              key={day}
              className={`rounded-full py-1 ${
                day === 15
                  ? 'bg-indigo-600 font-bold text-white'
                  : 'text-slate-700'
              }`}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  ),

  'n-date-range-picker': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between rounded-lg border border-indigo-500 px-2.5 py-1.5 text-[11px] font-medium text-slate-800">
        <span>04/13</span>
        <span className="text-slate-400">→</span>
        <span>04/17</span>
      </div>
      <div className="rounded-lg border border-slate-200 p-2">
        <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-700">
          <span>‹</span>
          <span>2026年 4月</span>
          <span>›</span>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[10px]">
          {[12, 13, 14, 15, 16, 17, 18].map((day) => {
            const isStart = day === 13;
            const isEnd = day === 17;
            const inSpan = day > 13 && day < 17;
            return (
              <div
                key={day}
                className={`py-1 ${
                  isStart
                    ? 'rounded-l-full bg-indigo-600 font-bold text-white'
                    : isEnd
                      ? 'rounded-r-full bg-indigo-600 font-bold text-white'
                      : inSpan
                        ? 'bg-indigo-100 font-medium text-indigo-800'
                        : 'text-slate-500'
                }`}
              >
                {day}
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex gap-1.5 border-t border-slate-100 pt-2">
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-600">過去7日</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] text-slate-600">今月</span>
        </div>
      </div>
    </div>
  ),

  'n-wheel-picker': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="relative overflow-hidden rounded-lg bg-slate-50 py-2">
        <div className="pointer-events-none absolute inset-x-2 top-1/2 h-8 -translate-y-1/2 rounded-md border border-indigo-200 bg-indigo-50/70" />
        <div className="relative grid grid-cols-3 text-center">
          <div className="space-y-1 text-xs">
            <div className="text-slate-300">2024</div>
            <div className="text-slate-400">2025</div>
            <div className="font-bold text-slate-900">2026</div>
            <div className="text-slate-400">2027</div>
            <div className="text-slate-300">2028</div>
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-slate-300">2月</div>
            <div className="text-slate-400">3月</div>
            <div className="font-bold text-slate-900">4月</div>
            <div className="text-slate-400">5月</div>
            <div className="text-slate-300">6月</div>
          </div>
          <div className="space-y-1 text-xs">
            <div className="text-slate-300">13日</div>
            <div className="text-slate-400">14日</div>
            <div className="font-bold text-slate-900">15日</div>
            <div className="text-slate-400">16日</div>
            <div className="text-slate-300">17日</div>
          </div>
        </div>
      </div>
    </div>
  ),

  'n-time-field': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-1.5 text-[11px] font-medium text-slate-600">開始時刻</div>
      <div className="flex items-center justify-between rounded-lg border-2 border-indigo-500 bg-white px-3 py-2">
        <div className="flex items-center gap-1 font-mono text-base font-semibold">
          <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-white">09</span>
          <span className="text-slate-400">:</span>
          <span className="rounded px-1.5 py-0.5 text-slate-800">30</span>
          <span className="ml-2 rounded bg-slate-100 px-1.5 py-0.5 font-sans text-xs font-medium text-slate-600">
            AM
          </span>
        </div>
        <span className="text-[10px] text-slate-400">24h切替</span>
      </div>
      <div className="mt-2 text-[10px] text-slate-400">数字キーまたは ↑↓ でセグメント単位に変更</div>
    </div>
  ),

  'n-clock-dial': () => (
    <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-3 flex items-center justify-center gap-1.5">
        <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-lg font-bold text-indigo-800">03</span>
        <span className="text-lg font-bold text-slate-400">:</span>
        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-lg font-bold text-slate-500">00</span>
      </div>
      <div className="relative mx-auto h-36 w-36 rounded-full bg-slate-100">
        <span className="absolute left-1/2 top-2 -translate-x-1/2 text-[11px] font-medium text-slate-600">12</span>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] font-medium text-slate-600">6</span>
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-slate-600">9</span>
        <span className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white shadow-sm">
          3
        </span>
        <span className="absolute left-1/2 top-1/2 h-0.5 w-12 -translate-y-1/2 origin-left bg-indigo-600" />
        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600" />
      </div>
    </div>
  ),

  'n-slider': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800">音量</span>
        <span className="font-mono font-bold text-indigo-600">64%</span>
      </div>
      <div className="relative flex h-5 items-center">
        <div className="h-2 w-full rounded-full bg-slate-200">
          <div className="h-2 w-[64%] rounded-full bg-indigo-600" />
        </div>
        <div className="absolute left-[64%] h-5 w-5 -translate-x-1/2 rounded-full border-2 border-indigo-600 bg-white shadow-md" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
    </div>
  ),

  'n-slider-multi-thumb': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800">価格帯</span>
        <span className="font-mono text-[11px] font-bold text-indigo-700">¥3,000 – ¥12,000</span>
      </div>
      <div className="relative flex h-5 items-center">
        <div className="h-2 w-full rounded-full bg-slate-200">
          <div className="absolute left-[22%] h-2 w-[48%] rounded-full bg-indigo-600" />
        </div>
        <div className="absolute left-[22%] h-5 w-5 -translate-x-1/2 rounded-full border-2 border-indigo-600 bg-white shadow-md" />
        <div className="absolute left-[70%] h-5 w-5 -translate-x-1/2 rounded-full border-2 border-indigo-600 bg-white shadow-md" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>¥0</span>
        <span>¥20,000</span>
      </div>
    </div>
  ),

  'n-spinbutton': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 text-xs font-semibold text-slate-800">数量</div>
      <div className="inline-flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white shadow-sm">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border-r border-slate-200 bg-slate-50 text-base font-bold text-slate-700"
        >
          −
        </button>
        <div className="flex h-10 w-16 items-center justify-center font-mono text-sm font-bold text-slate-900">
          3
        </div>
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border-l border-slate-200 bg-slate-50 text-base font-bold text-slate-700"
        >
          ＋
        </button>
      </div>
      <div className="mt-2 text-[10px] text-slate-400">上限 10 / 1個単位</div>
    </div>
  ),

  'n-virtual-knob': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-slate-900 p-4 text-center shadow-sm">
      <div className="flex items-center justify-center gap-6">
        {[
          { label: 'GAIN', val: '72', rot: 'rotate-45' },
          { label: 'TONE', val: '38', rot: '-rotate-45' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-2">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-slate-700 bg-slate-800 shadow-inner">
              <div className={`relative h-12 w-12 rounded-full bg-slate-600 shadow ${item.rot}`}>
                <span className="absolute left-1/2 top-1 h-3 w-1 -translate-x-1/2 rounded-full bg-indigo-400" />
              </div>
            </div>
            <div className="text-[10px] font-semibold tracking-wider text-slate-400">{item.label}</div>
            <div className="font-mono text-xs font-bold text-white">{item.val}</div>
          </div>
        ))}
      </div>
    </div>
  ),

  'n-rule-editor': () => (
    <div className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-1.5 text-[11px]">
        <span className="rounded bg-slate-100 px-1.5 py-1 font-semibold text-slate-600">WHERE</span>
        <span className="rounded border border-slate-300 px-2 py-1 text-slate-800">地域 ▾</span>
        <span className="rounded border border-slate-300 px-2 py-1 text-slate-800">一致 ▾</span>
        <span className="flex-1 rounded border border-indigo-300 bg-indigo-50/50 px-2 py-1 font-medium text-indigo-900">
          東京
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-[11px]">
        <span className="rounded bg-indigo-600 px-1.5 py-1 font-bold text-white">AND</span>
        <span className="rounded border border-slate-300 px-2 py-1 text-slate-800">購入額 ▾</span>
        <span className="rounded border border-slate-300 px-2 py-1 text-slate-800">以上 ▾</span>
        <span className="flex-1 rounded border border-slate-300 px-2 py-1 font-mono text-slate-800">
          10000
        </span>
      </div>
      <div className="pt-1 text-[10px] font-semibold text-indigo-600">＋ 条件を追加</div>
    </div>
  ),

  'n-dropzone': () => (
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-indigo-300 bg-indigo-50/40 px-4 py-6 text-center">
        <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-base font-bold text-indigo-600">
          ↑
        </div>
        <div className="text-xs font-semibold text-slate-800">ファイルをここに移動</div>
        <div className="mt-1 text-[10px] text-slate-500">またはクリックして端末から選択</div>
        <div className="mt-2 rounded bg-white px-2 py-0.5 text-[9px] font-medium text-slate-400 border border-slate-200">
          PDF / PNG / JPG（最大10MB）
        </div>
      </div>
    </div>
  ),

  'n-inline-editor': () => (
    <div className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <div className="mb-1 text-[10px] font-medium text-slate-400">通常時</div>
        <div className="text-sm font-bold text-slate-800">Q2 リリース計画</div>
      </div>
      <div className="border-t border-slate-100 pt-2.5">
        <div className="mb-1 text-[10px] font-medium text-indigo-600">編集中（その場）</div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 rounded-md border-2 border-indigo-500 bg-white px-2 py-1 text-sm font-bold text-slate-900">
            Q2 リリース計画v2<span className="ml-px inline-block h-4 w-0.5 align-middle bg-indigo-500" />
          </div>
          <div className="flex gap-1">
            <span className="rounded bg-indigo-600 px-1.5 py-1 text-[10px] font-bold text-white">✓</span>
            <span className="rounded bg-slate-100 px-1.5 py-1 text-[10px] font-bold text-slate-500">×</span>
          </div>
        </div>
      </div>
    </div>
  ),
};
