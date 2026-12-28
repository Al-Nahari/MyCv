// A Yemeni qamariya: the arched stained-glass window above traditional
// highland windows. Pure SVG, no JS — the glass lights up once on load (CSS).

const CX = 60
const CY = 62
const OUTER = 54
const INNER = 26
const CORE = 21
const SEGMENTS = 6
const GLASS = ['var(--g1)', 'var(--g2)', 'var(--g3)', 'var(--g4)', 'var(--g2)', 'var(--g1)']

function point(r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return `${(CX + r * Math.cos(a)).toFixed(2)} ${(CY - r * Math.sin(a)).toFixed(2)}`
}

function sector(a0: number, a1: number) {
  return [
    `M ${point(OUTER, a0)}`,
    `A ${OUTER} ${OUTER} 0 0 1 ${point(OUTER, a1)}`,
    `L ${point(INNER, a1)}`,
    `A ${INNER} ${INNER} 0 0 0 ${point(INNER, a0)}`,
    'Z',
  ].join(' ')
}

export default function Qamariya({ className = '' }: { className?: string }) {
  const step = 180 / SEGMENTS
  return (
    <svg viewBox="0 0 120 63" className={className} role="img" aria-hidden="true" focusable="false">
      <path d={`M ${CX - 58} ${CY} A 58 58 0 0 1 ${CX + 58} ${CY} Z`} fill="var(--frame)" />
      {Array.from({ length: SEGMENTS }, (_, i) => (
        <path
          key={i}
          d={sector(180 - i * step, 180 - (i + 1) * step)}
          fill={GLASS[i]}
          stroke="var(--frame)"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="glass"
          style={{ animationDelay: `${120 + i * 90}ms` }}
        />
      ))}
      <path
        d={`M ${CX - CORE} ${CY} A ${CORE} ${CORE} 0 0 1 ${CX + CORE} ${CY} Z`}
        fill="var(--g3)"
        className="glass"
        style={{ animationDelay: '700ms' }}
      />
      <path
        d={`M ${CX - 58} ${CY} A 58 58 0 0 1 ${CX + 58} ${CY}`}
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <line x1="0" y1={CY + 0.5} x2="120" y2={CY + 0.5} stroke="var(--ink)" strokeOpacity="0.18" strokeWidth="1" />
    </svg>
  )
}
