// Working miniatures for the expertise grid and project cards. Pure SVG/CSS;
// only TokenStream is a client island. All data shown is illustrative.
import { TokenStream } from '@/components/motion-bits'
import type { ProjectSlug } from '@/lib/data'

const AR_PROMPT = 'تقع مدينة ذمار في '
const AR_TOKENS = ['قلب ', 'المرتفعات ', 'الوسطى ', 'من ', 'اليمن، ', 'وتشتهر ', 'بتاريخها ', 'العريق ', 'وأراضيها ', 'الزراعية.']

function Window({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`mini-window ${className}`} dir="ltr">
      <div className="mini-bar">
        <span className="dot bg-[#ff5f57]" />
        <span className="dot bg-[#febc2e]" />
        <span className="dot bg-[#28c840]" />
        <span className="mini-url">{title}</span>
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

function PanelLabel({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <p className="panel-label" dir="ltr">
      <span>{children}</span>
      {note && <span className="text-[#5f687d]">{note}</span>}
    </p>
  )
}

/* ================= LLM ================= */

const TOKENS = [
  { t: 'تقع', id: 4821 },
  { t: '▁مدينة', id: 1307 },
  { t: '▁ذ', id: 912 },
  { t: 'مار', id: 6650 },
  { t: '▁في', id: 38 },
  { t: '▁قلب', id: 2214 },
  { t: '▁الم', id: 157 },
  { t: 'رتفعات', id: 9083 },
]
const TOKEN_COLORS = ['tok-a', 'tok-b', 'tok-c', 'tok-d']

export function TokenizerVisual() {
  const next = [
    { w: 'قلب', p: 0.41 },
    { w: 'وسط', p: 0.23 },
    { w: 'جنوب', p: 0.14 },
    { w: 'شمال', p: 0.09 },
  ]
  return (
    <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
      <div className="panel">
        <PanelLabel note="BPE · illustrative">tokenizer</PanelLabel>
        <ul className="mt-3 flex flex-wrap gap-1.5" dir="rtl" lang="ar">
          {TOKENS.map((tok, i) => (
            <li key={tok.id} className={`tok ${TOKEN_COLORS[i % 4]}`}>
              <span>{tok.t}</span>
              <span className="tok-id" dir="ltr">
                {tok.id}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel">
        <PanelLabel note="top-k">next token</PanelLabel>
        <ul className="mt-3 space-y-2">
          {next.map((n, i) => (
            <li key={n.w} className="grid grid-cols-[3.2rem_1fr_2.4rem] items-center gap-2 text-xs" dir="ltr">
              <span className="text-end text-white" dir="rtl" lang="ar">
                {n.w}
              </span>
              <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="prob-bar block h-full rounded-full" style={{ width: `${n.p * 220}%`, animationDelay: `${i * 90}ms` }} />
              </span>
              <span className="font-mono text-[#8b93a7]">{n.p.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ================= Computer vision ================= */

export function VisionVisual() {
  const rows = [
    { id: '#17', cls: 'car', conf: '0.94', c: '#22d3ee' },
    { id: '#04', cls: 'truck', conf: '0.88', c: '#a78bfa' },
    { id: '#21', cls: 'bus', conf: '0.81', c: '#febc2e' },
  ]
  return (
    <div className="space-y-3">
      <svg viewBox="0 0 320 180" className="block h-auto w-full rounded-xl" role="img" aria-label="Vehicles detected and tracked with bounding boxes and motion trails">
        <defs>
          <linearGradient id="road" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#121a2d" />
            <stop offset="1" stopColor="#090d17" />
          </linearGradient>
        </defs>
        <rect width="320" height="180" fill="url(#road)" />
        <path d="M30 180 L138 36 L182 36 L290 180 Z" fill="#192239" />
        <path d="M30 180 L138 36" stroke="#2a3552" strokeWidth="2" />
        <path d="M290 180 L182 36" stroke="#2a3552" strokeWidth="2" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="157" y={48 + i * 34} width="6" height="16" rx="2" fill="#38446a" />
        ))}
        <path d="M124 176 C 122 160, 120 146, 122 128" stroke="#22d3ee" strokeWidth="2" strokeDasharray="3 4" fill="none" opacity="0.7" />
        <path d="M206 120 C 206 104, 204 90, 205 78" stroke="#a78bfa" strokeWidth="2" strokeDasharray="3 4" fill="none" opacity="0.7" />
        <g className="track-a">
          <rect x="98" y="108" width="52" height="32" rx="6" fill="#3e7bfa" opacity="0.35" />
          <rect x="92" y="102" width="64" height="44" rx="3" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
          <rect x="92" y="91" width="58" height="11" fill="#22d3ee" />
          <text x="96" y="99.5" fontSize="8" fontFamily="monospace" fill="#05070d">car #17 .94</text>
        </g>
        <g className="track-b">
          <rect x="188" y="62" width="36" height="22" rx="5" fill="#8b5cf6" opacity="0.4" />
          <rect x="183" y="57" width="46" height="32" rx="3" fill="none" stroke="#a78bfa" strokeWidth="1.5" />
          <rect x="183" y="46" width="60" height="11" fill="#a78bfa" />
          <text x="186" y="54.5" fontSize="8" fontFamily="monospace" fill="#05070d">truck #04 .88</text>
        </g>
        <g>
          <rect x="226" y="120" width="44" height="30" rx="3" fill="none" stroke="#febc2e" strokeWidth="1.5" />
          <rect x="226" y="109" width="50" height="11" fill="#febc2e" />
          <text x="229" y="117.5" fontSize="8" fontFamily="monospace" fill="#05070d">bus #21 .81</text>
        </g>
        <rect x="8" y="8" width="104" height="16" rx="4" fill="#05070d" opacity="0.75" />
        <text x="14" y="19" fontSize="8.5" fontFamily="monospace" fill="#aab3c7">cam01 · tracking 3</text>
        <circle cx="306" cy="16" r="4" fill="#ff5f57" className="blink" />
      </svg>
      <table className="mini-table" dir="ltr">
        <thead>
          <tr>
            <th>track</th>
            <th>class</th>
            <th>conf</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <td>
                <span className="me-1.5 inline-block h-2 w-2 rounded-sm" style={{ background: r.c }} />
                {r.id}
              </td>
              <td>{r.cls}</td>
              <td>{r.conf}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ================= Full stack ================= */

export function CodeVisual() {
  return (
    <div className="space-y-3" dir="ltr">
      <pre className="code-block" aria-label="Typed API endpoint written in FastAPI">
        <code>
          <span className="c-k">@router</span>.<span className="c-f">post</span>(<span className="c-s">&quot;/trips&quot;</span>, status_code=<span className="c-n">201</span>){'\n'}
          <span className="c-k">async def</span> <span className="c-f">create_trip</span>(req: <span className="c-t">TripRequest</span>) -&gt; <span className="c-t">TripOut</span>:{'\n'}
          {'    '}trip = <span className="c-k">await</span> scheduler.<span className="c-f">assign</span>(req){'\n'}
          {'    '}<span className="c-k">return</span> <span className="c-t">TripOut</span>.<span className="c-f">from_domain</span>(trip)
        </code>
      </pre>
      <div className="arch">
        {['Client', 'API', 'Domain', 'PostgreSQL'].map((n, i, arr) => (
          <span key={n} className="contents">
            <span className="arch-node">{n}</span>
            {i < arr.length - 1 && <span className="arch-link" aria-hidden="true" />}
          </span>
        ))}
      </div>
      <p className="flex items-center gap-2 font-mono text-[0.7rem] text-[#8b93a7]">
        <span className="rounded bg-[#28c840]/15 px-1.5 py-0.5 text-[#5ee38a]">201</span>
        {'{ "id": "trp_…", "stops": 4, "shared": true }'}
      </p>
    </div>
  )
}

/* ================= Mobile & desktop ================= */

export function PhoneVisual() {
  return (
    <div className="flex items-end justify-center gap-4" dir="ltr" aria-hidden="true">
      <div className="phone">
        <div className="phone-notch" />
        <svg viewBox="0 0 120 170" className="block w-full">
          <rect width="120" height="170" fill="#0f1526" />
          {[22, 50, 78, 106, 134].map((y) => (
            <line key={y} x1="0" x2="120" y1={y} y2={y} stroke="#1c2540" />
          ))}
          {[20, 50, 80, 110].map((x) => (
            <line key={x} y1="0" y2="170" x1={x} x2={x} stroke="#1c2540" />
          ))}
          <path d="M18 112 C 40 96, 50 70, 70 62 S 100 34, 104 26" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="4 4" className="dash" />
          <circle cx="18" cy="112" r="5" fill="#3e7bfa" />
          <circle cx="70" cy="62" r="3.5" fill="#28c840" />
          <circle cx="104" cy="26" r="5" fill="#8b5cf6" />
        </svg>
        <div className="phone-card">
          <span className="block text-[0.62rem] font-semibold text-white">Shared trip</span>
          <span className="block text-[0.55rem] text-[#9aa4b8]">3 riders · 2 parcels</span>
          <span className="mt-1.5 block rounded-md bg-gradient-to-r from-[#3e7bfa] to-[#8b5cf6] py-1 text-center text-[0.55rem] font-semibold text-white">
            Confirm
          </span>
        </div>
      </div>
      <div className="desk hidden sm:block">
        <div className="mini-bar !py-1.5">
          <span className="dot !h-2 !w-2 bg-[#ff5f57]" />
          <span className="dot !h-2 !w-2 bg-[#febc2e]" />
          <span className="dot !h-2 !w-2 bg-[#28c840]" />
          <span className="ms-2 text-[0.55rem] text-[#8b93a7]">ERP · C#</span>
        </div>
        <div className="grid grid-cols-[2.2rem_1fr] gap-1.5 p-2">
          <div className="space-y-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`block h-1.5 rounded ${i === 1 ? 'bg-[#3e7bfa]' : 'bg-white/10'}`} />
            ))}
          </div>
          <div className="space-y-1">
            {[90, 70, 80, 60, 75].map((w, i) => (
              <span key={i} className="flex gap-1">
                <span className="block h-1.5 rounded bg-white/15" style={{ width: `${w * 0.5}%` }} />
                <span className="block h-1.5 flex-1 rounded bg-white/5" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ================= Data ================= */

export function ChartVisual({ id = 'bars' }: { id?: string }) {
  const bars = [42, 68, 55, 80, 62, 92, 74]
  return (
    <svg viewBox="0 0 220 120" className="block h-auto w-full" role="img" aria-label="Sales by month chart">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3e7bfa" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {[30, 60, 90].map((y) => (
        <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="#1c2540" />
      ))}
      {bars.map((b, i) => (
        <rect key={i} x={8 + i * 30} y={110 - b} width="18" height={b} rx="4" fill={`url(#${id})`} className="bar" style={{ animationDelay: `${i * 70}ms` }} />
      ))}
      <polyline points={bars.map((b, i) => `${17 + i * 30},${104 - b * 0.9}`).join(' ')} fill="none" stroke="#22d3ee" strokeWidth="2" />
      {bars.map((b, i) => (
        <circle key={i} cx={17 + i * 30} cy={104 - b * 0.9} r="2.5" fill="#05070d" stroke="#22d3ee" strokeWidth="1.5" />
      ))}
    </svg>
  )
}

export function DataVisual() {
  return (
    <div className="space-y-3" dir="ltr">
      <div className="flex flex-wrap gap-1.5">
        {['Region: West', 'Product: Footwear', 'Channel: Online'].map((f, i) => (
          <span key={f} className={`filter-chip ${i === 0 ? 'is-on' : ''}`}>
            {f}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          ['Revenue', '+12%'],
          ['Units', '+8%'],
          ['Margin', '42%'],
        ].map(([k, v]) => (
          <div key={k} className="panel !p-2.5">
            <span className="block text-[0.62rem] text-[#8b93a7]">{k}</span>
            <span className="block text-sm font-semibold text-white">{v}</span>
          </div>
        ))}
      </div>
      <ChartVisual id="bars-bento" />
      <p className="text-[0.66rem] text-[#5f687d]">Illustrative values</p>
    </div>
  )
}

/* ================= SEO ================= */

export function SeoVisual() {
  const c = 2 * Math.PI * 22
  const vitals = [
    { k: 'LCP', v: '< 2.5 s', w: 82 },
    { k: 'INP', v: '< 200 ms', w: 88 },
    { k: 'CLS', v: '< 0.1', w: 94 },
  ]
  return (
    <div className="space-y-4" dir="ltr">
      <ul className="grid grid-cols-4 gap-2">
        {['Performance', 'Accessibility', 'Best practices', 'SEO'].map((label) => (
          <li key={label} className="flex flex-col items-center gap-1.5">
            <svg viewBox="0 0 56 56" className="w-full max-w-[58px]" aria-hidden="true">
              <circle cx="28" cy="28" r="22" fill="#0c2a1f" stroke="#12382a" strokeWidth="5" />
              <circle
                cx="28"
                cy="28"
                r="22"
                fill="none"
                stroke="#28c840"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={c}
                className="ring"
                style={{ ['--c' as string]: c }}
                transform="rotate(-90 28 28)"
              />
              <text x="28" y="33" textAnchor="middle" fontSize="15" fontWeight="600" fill="#5ee38a">
                100
              </text>
            </svg>
            <span className="text-center text-[0.66rem] leading-tight text-[#aab3c7]">{label}</span>
          </li>
        ))}
      </ul>
      <ul className="space-y-2">
        {vitals.map((v) => (
          <li key={v.k} className="grid grid-cols-[2.4rem_1fr_4rem] items-center gap-2 text-xs">
            <span className="font-mono font-semibold text-white">{v.k}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full rounded-full bg-[#28c840]" style={{ width: `${v.w}%` }} />
            </span>
            <span className="text-end font-mono text-[#8b93a7]">{v.v}</span>
          </li>
        ))}
      </ul>
      <p className="text-[0.66rem] text-[#5f687d]">Lighthouse and Core Web Vitals targets</p>
    </div>
  )
}

/* ================= DevOps ================= */

export function DevOpsVisual() {
  const steps = [
    { k: 'lint', t: '12s' },
    { k: 'test', t: '1m 04s' },
    { k: 'build', t: '48s' },
    { k: 'docker', t: '36s' },
    { k: 'deploy', t: '22s' },
  ]
  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]" dir="ltr">
      <div className="panel">
        <PanelLabel note="GitHub Actions · illustrative">ci.yml · main</PanelLabel>
        <ol className="mt-4 flex flex-wrap items-center gap-y-3">
          {steps.map((s, i) => (
            <li key={s.k} className="flex items-center">
              <span className="ci-step" style={{ animationDelay: `${i * 220}ms` }}>
                <span className="ci-check">✓</span>
                <span>
                  <span className="block text-xs font-semibold text-white">{s.k}</span>
                  <span className="block font-mono text-[0.6rem] text-[#8b93a7]">{s.t}</span>
                </span>
              </span>
              {i < steps.length - 1 && <span className="ci-link" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <div className="panel">
        <PanelLabel note="git flow">branches</PanelLabel>
        <svg viewBox="0 0 300 92" className="mt-2 block w-full" role="img" aria-label="Feature branches merged into main after review">
          <line x1="10" y1="22" x2="290" y2="22" stroke="#3e7bfa" strokeWidth="2.5" />
          <path d="M40 22 C 60 22, 60 52, 80 52 L 150 52 C 170 52, 170 22, 190 22" fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
          <path d="M120 22 C 140 22, 140 78, 160 78 L 220 78 C 240 78, 240 22, 260 22" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
          {[10, 40, 120, 190, 260, 290].map((x) => (
            <circle key={x} cx={x} cy="22" r="5" fill="#05070d" stroke="#3e7bfa" strokeWidth="2.5" />
          ))}
          {[80, 115, 150].map((x) => (
            <circle key={x} cx={x} cy="52" r="4.5" fill="#05070d" stroke="#8b5cf6" strokeWidth="2.5" />
          ))}
          {[160, 190, 220].map((x) => (
            <circle key={x} cx={x} cy="78" r="4.5" fill="#05070d" stroke="#22d3ee" strokeWidth="2.5" />
          ))}
          <text x="10" y="11" fontSize="9" fontFamily="monospace" fill="#8b93a7">main</text>
          <text x="84" y="44" fontSize="9" fontFamily="monospace" fill="#a78bfa">feat/scheduler</text>
          <text x="164" y="70" fontSize="9" fontFamily="monospace" fill="#22d3ee">feat/ocr</text>
        </svg>
        <p className="mt-1 flex items-center gap-2 text-[0.68rem] text-[#aab3c7]">
          <span className="rounded bg-[#8b5cf6]/20 px-1.5 py-0.5 font-mono text-[#c4b5fd]">PR #42</span>
          approved · checks passed · squash merged
        </p>
      </div>
    </div>
  )
}

/* ================= Project mockups ================= */

function MazalatMock() {
  return (
    <div className="grid gap-3">
      <Window title="mazalat-riyadh.com">
        <div dir="rtl" lang="ar" className="space-y-2 bg-gradient-to-br from-[#10203f] to-[#0b0f1a] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[0.65rem] font-bold text-white">مظلات الرياض</span>
            <span className="flex gap-2 text-[0.55rem] text-[#aab3c7]">
              <span>الخدمات</span>
              <span>أعمالنا</span>
              <span>تواصل</span>
            </span>
          </div>
          <p className="pt-2 text-base font-bold text-white">مظلات وسواتر الرياض</p>
          <p className="text-[0.7rem] text-[#aab3c7]">تركيب احترافي بضمان</p>
          <div className="flex gap-2 pt-1">
            <span className="rounded-md bg-[#3e7bfa] px-2.5 py-1 text-[0.65rem] font-semibold text-white">اتصل الآن</span>
            <span className="rounded-md bg-[#25d366] px-2.5 py-1 text-[0.65rem] font-semibold text-[#05270f]">واتساب</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-2">
            {['مظلات', 'سواتر', 'تركيب بضمان'].map((s) => (
              <span key={s} className="rounded bg-white/5 py-3 text-center text-[0.6rem] text-[#c7cede]">
                {s}
              </span>
            ))}
          </div>
        </div>
      </Window>
      <div className="serp" dir="rtl" lang="ar">
        <span className="flex items-center gap-2 text-[0.65rem] text-[#8b93a7]" dir="ltr">
          <span className="grid h-4 w-4 place-items-center rounded-full bg-[#3e7bfa] text-[0.5rem] font-bold text-white">م</span>
          https://mazalat-riyadh.com
        </span>
        <span className="text-sm text-[#8ab4f8]">مظلات و سواتر الرياض — تركيب احترافي بضمان</span>
        <span className="text-[0.65rem] text-[#aab3c7]">تركيب مظلات وسواتر في الرياض باحترافية وضمان…</span>
      </div>
    </div>
  )
}

function ArabicGptMock() {
  return (
    <Window title="localhost · Arabic GPT studio">
      <div className="grid grid-cols-[1fr_auto] gap-3 p-4">
        <div className="space-y-3">
          <div className="flex gap-1.5 text-[0.6rem]">
            {['Chat', 'Completion', 'Q&A'].map((m, i) => (
              <span key={m} className={`filter-chip ${i === 1 ? 'is-on' : ''}`}>
                {m}
              </span>
            ))}
          </div>
          <div className="rounded-lg bg-white/[0.04] p-3">
            <TokenStream prompt={AR_PROMPT} tokens={AR_TOKENS} />
          </div>
        </div>
        <ul className="space-y-2 font-mono text-[0.65rem] text-[#aab3c7]">
          {[
            ['temp', '0.8'],
            ['top-p', '0.95'],
            ['top-k', '50'],
            ['ctx', '1024'],
            ['device', 'cpu'],
          ].map(([k, v]) => (
            <li key={k} className="flex justify-between gap-3 rounded bg-white/[0.04] px-2 py-1">
              <span>{k}</span>
              <span className="text-[#22d3ee]">{v}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="px-4 pb-3 text-[0.65rem] text-[#6b7489]">Illustrative completion · 34.48M params · offline</p>
    </Window>
  )
}

function YemenVisionMock() {
  return (
    <div className="grid grid-cols-2 gap-3" dir="ltr">
      {['cam01', 'cam02'].map((cam, i) => (
        <div key={cam} className="mini-window">
          <svg viewBox="0 0 160 110" className="block w-full" role="img" aria-label={`${cam} detection with shared vehicle identity`}>
            <rect width="160" height="110" fill="#0f1526" />
            <path d={i ? 'M0 110 L60 20 L100 20 L160 110Z' : 'M20 110 L70 25 L95 25 L150 110Z'} fill="#1b2338" />
            <rect x={i ? 78 : 46} y={i ? 40 : 58} width={i ? 34 : 44} height={i ? 24 : 30} fill="none" stroke="#22d3ee" strokeWidth="1.5" />
            <rect x={i ? 78 : 46} y={i ? 31 : 49} width="40" height="9" fill="#22d3ee" />
            <text x={i ? 81 : 49} y={i ? 38 : 56} fontSize="7" fontFamily="monospace" fill="#05070d">
              ID 17
            </text>
            <rect x="6" y="5" width="34" height="11" rx="2" fill="#05070d" opacity="0.7" />
            <text x="9" y="13" fontSize="7.5" fontFamily="monospace" fill="#aab3c7">
              {cam}
            </text>
          </svg>
        </div>
      ))}
      <div className="col-span-2 grid gap-2 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 font-mono text-[0.68rem] text-[#aab3c7]">
          <span>ReID cam01 → cam02</span>
          <span className="text-[#28c840]">ID 17 ✔</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 font-mono text-[0.68rem] text-[#aab3c7]">
          <span>models</span>
          <span className="text-[#22d3ee]">sha256 verified</span>
        </div>
      </div>
    </div>
  )
}

function MedAiMock() {
  return (
    <Window title="MedAI · OSCE station">
      <div className="grid gap-3 p-4 sm:grid-cols-[1fr_9rem]">
        <div dir="rtl" lang="ar" className="space-y-2 text-[0.72rem]">
          <p className="w-fit max-w-[85%] rounded-lg rounded-tr-sm bg-white/[0.06] px-3 py-2 text-[#dfe4ef]">دكتور، عندي ألم في الصدر منذ يومين.</p>
          <p className="ms-auto w-fit max-w-[85%] rounded-lg rounded-tl-sm bg-[#3e7bfa]/25 px-3 py-2 text-[#dfe4ef]">هل يزداد الألم مع الجهد؟</p>
          <div className="flex items-start gap-2 rounded-lg border border-[#febc2e]/40 bg-[#febc2e]/10 px-3 py-2 text-[#ffd98a]">
            <span aria-hidden="true">⚠</span>
            <span>محرك السلامة الدوائية: تفاعل محتمل، الوصفة تحتاج مراجعة.</span>
          </div>
        </div>
        <ul className="space-y-1.5 font-mono text-[0.62rem]">
          {[
            ['patient', 'LoRA', '#3e7bfa'],
            ['examiner', 'rules', '#22d3ee'],
            ['pharmacist', 'DrugKB', '#febc2e'],
            ['leak guard', 'on', '#28c840'],
          ].map(([k, v, c]) => (
            <li key={k} className="flex items-center justify-between rounded bg-white/[0.04] px-2 py-1 text-[#aab3c7]">
              <span>{k}</span>
              <span style={{ color: c }}>{v}</span>
            </li>
          ))}
        </ul>
      </div>
    </Window>
  )
}

function WjhatiMock() {
  const clusters = [
    { c: '#3e7bfa', pts: [[40, 40], [52, 48], [46, 58], [58, 38]] },
    { c: '#8b5cf6', pts: [[150, 70], [162, 62], [158, 80], [170, 74]] },
    { c: '#22d3ee', pts: [[96, 120], [108, 112], [90, 130]] },
  ]
  return (
    <div className="mini-window" dir="ltr">
      <svg viewBox="0 0 220 150" className="block w-full" role="img" aria-label="Trip requests clustered into shared rides">
        <rect width="220" height="150" fill="#0f1526" />
        {[30, 60, 90, 120].map((y) => (
          <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="#1a2238" />
        ))}
        {[40, 80, 120, 160, 200].map((x) => (
          <line key={x} y1="0" y2="150" x1={x} x2={x} stroke="#1a2238" />
        ))}
        <path d="M48 48 C 90 50, 120 70, 160 72 S 120 110, 100 120" fill="none" stroke="#28c840" strokeWidth="2" strokeDasharray="5 4" className="dash" />
        {clusters.map((cl, i) => (
          <g key={i}>
            <circle cx={cl.pts[0][0] + 6} cy={cl.pts[0][1] + 6} r="22" fill={cl.c} opacity="0.1" stroke={cl.c} strokeOpacity="0.35" strokeDasharray="2 3" />
            {cl.pts.map(([x, y], j) => (
              <circle key={j} cx={x} cy={y} r="3.5" fill={cl.c} />
            ))}
          </g>
        ))}
        <g aria-label="driver">
          <circle cx="198" cy="28" r="9" fill="#febc2e" opacity="0.2" />
          <rect x="192" y="23" width="12" height="9" rx="2.5" fill="#febc2e" />
          <circle cx="195" cy="33" r="1.6" fill="#05070d" />
          <circle cx="201" cy="33" r="1.6" fill="#05070d" />
        </g>
        <rect x="8" y="8" width="104" height="16" rx="4" fill="#05070d" opacity="0.75" />
        <text x="14" y="19" fontSize="8" fontFamily="monospace" fill="#aab3c7">
          HDBSCAN · 3 clusters
        </text>
        <rect x="8" y="126" width="126" height="16" rx="4" fill="#05070d" opacity="0.75" />
        <text x="14" y="137" fontSize="8" fontFamily="monospace" fill="#aab3c7">
          next run in 20s · 4 stops
        </text>
      </svg>
    </div>
  )
}

function AdidasMock() {
  return (
    <Window title="Power BI · US sales">
      <div className="p-4">
        <DataVisual />
      </div>
    </Window>
  )
}

export function ProjectMock({ slug }: { slug: ProjectSlug }) {
  switch (slug) {
    case 'mazalat':
      return <MazalatMock />
    case 'arabicGpt':
      return <ArabicGptMock />
    case 'yemenVision':
      return <YemenVisionMock />
    case 'medai':
      return <MedAiMock />
    case 'wjhati':
      return <WjhatiMock />
    case 'adidas':
      return <AdidasMock />
  }
}
