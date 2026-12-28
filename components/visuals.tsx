// Working miniatures for the expertise grid and project cards. Pure SVG/CSS;
// only TokenStream is a client island.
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

/* ---------- Expertise grid visuals ---------- */

export function VisionVisual() {
  return (
    <svg viewBox="0 0 320 170" className="h-auto w-full" role="img" aria-label="Vehicles detected and tracked with bounding boxes">
      <defs>
        <linearGradient id="road" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#141b2e" />
          <stop offset="1" stopColor="#0b0f1a" />
        </linearGradient>
      </defs>
      <rect width="320" height="170" rx="10" fill="url(#road)" />
      <path d="M40 170 L140 40 L180 40 L280 170 Z" fill="#1b2338" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="157" y={52 + i * 30} width="6" height="14" rx="2" fill="#3b4663" />
      ))}
      <g className="track-a">
        <rect x="96" y="104" width="56" height="34" rx="6" fill="#3e7bfa" opacity="0.35" />
        <rect x="90" y="98" width="68" height="46" rx="3" fill="none" stroke="#22d3ee" strokeWidth="1.5" />
        <rect x="90" y="86" width="62" height="12" fill="#22d3ee" />
        <text x="94" y="95" fontSize="8" fontFamily="monospace" fill="#05070d">car #17 0.94</text>
      </g>
      <g className="track-b">
        <rect x="186" y="66" width="38" height="24" rx="5" fill="#8b5cf6" opacity="0.4" />
        <rect x="181" y="61" width="48" height="34" rx="3" fill="none" stroke="#a78bfa" strokeWidth="1.5" />
        <rect x="181" y="50" width="58" height="11" fill="#a78bfa" />
        <text x="184" y="58" fontSize="8" fontFamily="monospace" fill="#05070d">truck #04 0.88</text>
      </g>
      <text x="12" y="20" fontSize="9" fontFamily="monospace" fill="#8b93a7">cam01 · 25 fps</text>
      <circle cx="300" cy="17" r="4" fill="#ff5f57" className="blink" />
    </svg>
  )
}

export function CodeVisual() {
  return (
    <pre className="code-block" dir="ltr" aria-label="Example typed API endpoint">
      <code>
        <span className="c-k">@router</span>.<span className="c-f">post</span>(<span className="c-s">&quot;/trips&quot;</span>){'\n'}
        <span className="c-k">async def</span> <span className="c-f">create_trip</span>(req: <span className="c-t">TripRequest</span>){'\n'}
        {'    '}-&gt; <span className="c-t">TripOut</span>:{'\n'}
        {'    '}trip = <span className="c-k">await</span> scheduler.<span className="c-f">assign</span>(req){'\n'}
        {'    '}<span className="c-k">return</span> <span className="c-t">TripOut</span>.<span className="c-f">from_domain</span>(trip){'\n'}
        <span className="c-c"># 201 Created · 38 ms</span>
      </code>
    </pre>
  )
}

export function PhoneVisual() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-notch" />
      <svg viewBox="0 0 120 150" className="w-full">
        <rect width="120" height="150" fill="#0f1526" />
        {[20, 45, 70, 95, 120].map((y) => (
          <line key={y} x1="0" x2="120" y1={y} y2={y} stroke="#1c2540" />
        ))}
        {[20, 50, 80, 110].map((x) => (
          <line key={x} y1="0" y2="150" x1={x} x2={x} stroke="#1c2540" />
        ))}
        <path d="M18 120 C 40 100, 50 70, 70 62 S 100 30, 104 22" fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="4 4" className="dash" />
        <circle cx="18" cy="120" r="5" fill="#3e7bfa" />
        <circle cx="104" cy="22" r="5" fill="#8b5cf6" />
        <circle cx="70" cy="62" r="3.5" fill="#28c840" />
      </svg>
      <div className="phone-card">
        <span className="block h-1.5 w-12 rounded bg-white/40" />
        <span className="mt-1.5 block h-1.5 w-20 rounded bg-white/15" />
      </div>
    </div>
  )
}

export function ChartVisual() {
  const bars = [42, 68, 55, 80, 62, 92, 74]
  return (
    <svg viewBox="0 0 220 120" className="h-auto w-full" role="img" aria-label="Sales dashboard chart">
      {[30, 60, 90].map((y) => (
        <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="#1c2540" />
      ))}
      {bars.map((b, i) => (
        <rect key={i} x={8 + i * 30} y={110 - b} width="18" height={b} rx="4" fill="url(#bars)" className="bar" style={{ animationDelay: `${i * 70}ms` }} />
      ))}
      <polyline points={bars.map((b, i) => `${17 + i * 30},${104 - b * 0.9}`).join(' ')} fill="none" stroke="#22d3ee" strokeWidth="2" />
      <defs>
        <linearGradient id="bars" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3e7bfa" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function ScoreVisual({ labels }: { labels: string[] }) {
  const c = 2 * Math.PI * 22
  return (
    <ul className="grid grid-cols-4 gap-2" dir="ltr">
      {labels.map((label) => (
        <li key={label} className="flex flex-col items-center gap-1.5">
          <svg viewBox="0 0 56 56" className="w-full max-w-[64px]" aria-hidden="true">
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
          <span className="text-center text-[0.7rem] leading-tight text-[#aab3c7]">{label}</span>
        </li>
      ))}
    </ul>
  )
}

/* ---------- Project mockups ---------- */

function MazalatMock() {
  return (
    <div className="grid gap-3">
      <Window title="mazalat-riyadh.com">
        <div dir="rtl" lang="ar" className="space-y-2 bg-gradient-to-br from-[#10203f] to-[#0b0f1a] p-4">
          <p className="text-sm font-bold text-white">مظلات وسواتر الرياض</p>
          <p className="text-[0.7rem] text-[#aab3c7]">تركيب احترافي بضمان</p>
          <div className="flex gap-2 pt-1">
            <span className="rounded-md bg-[#3e7bfa] px-2.5 py-1 text-[0.65rem] font-semibold text-white">اتصل الآن</span>
            <span className="rounded-md border border-white/20 px-2.5 py-1 text-[0.65rem] text-white">واتساب</span>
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
        <span className="text-[0.65rem] text-[#8b93a7]" dir="ltr">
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
    <Window title="localhost — Arabic GPT studio">
      <div className="grid grid-cols-[1fr_auto] gap-3 p-4">
        <div className="rounded-lg bg-white/[0.04] p-3">
          <TokenStream prompt={AR_PROMPT} tokens={AR_TOKENS} />
        </div>
        <ul className="space-y-2 font-mono text-[0.65rem] text-[#aab3c7]">
          {[
            ['temp', '0.8'],
            ['top-p', '0.95'],
            ['top-k', '50'],
            ['ctx', '1024'],
          ].map(([k, v]) => (
            <li key={k} className="flex justify-between gap-3 rounded bg-white/[0.04] px-2 py-1">
              <span>{k}</span>
              <span className="text-[#22d3ee]">{v}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="px-4 pb-3 text-[0.65rem] text-[#6b7489]">Illustrative completion · 34.48M params · runs on CPU</p>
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
            <text x="6" y="12" fontSize="8" fontFamily="monospace" fill="#8b93a7">
              {cam}
            </text>
          </svg>
        </div>
      ))}
      <div className="col-span-2 flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 font-mono text-[0.68rem] text-[#aab3c7]">
        <span>ReID match cam01 → cam02</span>
        <span className="text-[#28c840]">ID 17 ✔ topology ok</span>
      </div>
    </div>
  )
}

function MedAiMock() {
  return (
    <Window title="MedAI — OSCE station">
      <div dir="rtl" lang="ar" className="space-y-2 p-4 text-[0.72rem]">
        <p className="w-fit max-w-[80%] rounded-lg rounded-tr-sm bg-white/[0.06] px-3 py-2 text-[#dfe4ef]">دكتور، عندي ألم في الصدر منذ يومين.</p>
        <p className="ms-auto w-fit max-w-[80%] rounded-lg rounded-tl-sm bg-[#3e7bfa]/25 px-3 py-2 text-[#dfe4ef]">هل يزداد الألم مع الجهد؟</p>
        <div className="flex items-start gap-2 rounded-lg border border-[#febc2e]/40 bg-[#febc2e]/10 px-3 py-2 text-[#ffd98a]">
          <span aria-hidden="true">⚠</span>
          <span>محرك السلامة الدوائية: تفاعل محتمل، الوصفة تحتاج مراجعة.</span>
        </div>
        <div className="flex items-center gap-2 pt-1" dir="ltr">
          <span className="font-mono text-[0.65rem] text-[#8b93a7]">OSCE</span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-[72%] rounded-full bg-gradient-to-r from-[#3e7bfa] to-[#22d3ee]" />
          </span>
          <span className="font-mono text-[0.65rem] text-[#8b93a7]">rules engine</span>
        </div>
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
            <circle cx={cl.pts[0][0] + 6} cy={cl.pts[0][1] + 6} r="22" fill={cl.c} opacity="0.1" />
            {cl.pts.map(([x, y], j) => (
              <circle key={j} cx={x} cy={y} r="3.5" fill={cl.c} />
            ))}
          </g>
        ))}
        <rect x="8" y="8" width="94" height="16" rx="4" fill="#05070d" opacity="0.7" />
        <text x="14" y="19" fontSize="8" fontFamily="monospace" fill="#aab3c7">
          HDBSCAN · 3 clusters
        </text>
      </svg>
    </div>
  )
}

function AdidasMock() {
  return (
    <Window title="Power BI — US sales">
      <div className="grid gap-3 p-4">
        <div className="grid grid-cols-3 gap-2">
          {['Revenue', 'Units', 'Margin'].map((k, i) => (
            <div key={k} className="rounded-lg bg-white/[0.04] px-2.5 py-2">
              <span className="block text-[0.6rem] text-[#8b93a7]">{k}</span>
              <span className="mt-1 block h-2 rounded bg-gradient-to-r from-[#3e7bfa] to-[#8b5cf6]" style={{ width: `${60 + i * 15}%` }} />
            </div>
          ))}
        </div>
        <ChartVisual />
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
