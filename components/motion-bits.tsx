'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

function useInView<T extends Element>(once = true) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) io.disconnect()
        } else if (!once) setInView(false)
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [once])
  return [ref, inView] as const
}

function prefersReduced() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Cycles through role titles with a typing effect. */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(roles[0])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (prefersReduced()) return
    const full = roles[index]
    let delay = deleting ? 28 : 55
    if (!deleting && text === full) delay = 1900
    if (deleting && text === '') delay = 250
    const id = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setIndex((i) => (i + 1) % roles.length)
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1))
    }, delay)
    return () => window.clearTimeout(id)
  }, [text, deleting, index, roles])

  return (
    <span className="role-rotator">
      <span className="sr-only">{roles.join('، ')}</span>
      <span aria-hidden="true">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  )
}

/** Animates a number up from zero the first time it scrolls into view. */
export function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReduced()) return setN(value)
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1400, 1)
      setN(value * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

type Line = { kind: 'cmd' | 'ok' | 'run' | 'out'; label?: string; text: string }

const PIPELINE: Line[] = [
  { kind: 'cmd', text: 'arabic-gpt train --config configs/arabic-34m.yaml' },
  { kind: 'ok', label: 'ingest', text: 'Arabic corpus shards loaded' },
  { kind: 'ok', label: 'dedup', text: 'near-duplicate documents removed' },
  { kind: 'ok', label: 'tokenizer', text: 'SHA-256 fingerprint verified' },
  { kind: 'ok', label: 'pack', text: 'sequences packed, context 1024' },
  { kind: 'run', label: 'train', text: '34.48M params, ~500M tokens' },
  { kind: 'ok', label: 'evaluate', text: 'reports written to artifacts/' },
  { kind: 'ok', label: 'export', text: 'models/model_final_main.pt' },
  { kind: 'cmd', text: 'arabic-gpt serve --local' },
  { kind: 'out', text: 'Arabic chat studio running offline, streaming tokens' },
]

/** A training-pipeline terminal that plays once when it scrolls into view. */
export function Terminal({ title }: { title: string }) {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [shown, setShown] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReduced()) {
      setShown(PIPELINE.length)
      setProgress(100)
      return
    }
    if (shown >= PIPELINE.length) return
    const current = PIPELINE[shown - 1]
    if (current?.kind === 'run' && progress < 100) {
      const id = window.setTimeout(() => setProgress((p) => Math.min(100, p + 4)), 40)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : current?.kind === 'cmd' ? 650 : 380)
    return () => window.clearTimeout(id)
  }, [inView, shown, progress])

  return (
    <div ref={ref} className="terminal" dir="ltr">
      <div className="terminal-bar">
        <span className="dot bg-[#ff5f57]" />
        <span className="dot bg-[#febc2e]" />
        <span className="dot bg-[#28c840]" />
        <span className="ms-3 truncate text-xs text-[#8b93a7]">{title}</span>
      </div>
      <div className="terminal-body" aria-label={PIPELINE.map((l) => l.text).join('. ')} role="img">
        {PIPELINE.slice(0, shown).map((line, i) => (
          <div key={i} className="whitespace-pre-wrap">
            {line.kind === 'cmd' && (
              <>
                <span className="text-[#28c840]">➜</span> <span className="text-[#22d3ee]">~/arabic-gpt</span>{' '}
                <span className="text-[#eef2fb]">{line.text}</span>
              </>
            )}
            {line.kind === 'ok' && (
              <>
                <span className="text-[#28c840]">✔</span> <span className="inline-block w-20 text-[#a78bfa]">{line.label}</span>
                <span className="text-[#aab3c7]">{line.text}</span>
              </>
            )}
            {line.kind === 'run' && (
              <>
                <span className={progress >= 100 ? 'text-[#28c840]' : 'text-[#febc2e]'}>{progress >= 100 ? '✔' : '◐'}</span>{' '}
                <span className="inline-block w-20 text-[#a78bfa]">{line.label}</span>
                <span className="text-[#aab3c7]">{line.text}</span>
                <span className="mt-1.5 flex items-center gap-3">
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-gradient-to-r from-[#3e7bfa] via-[#8b5cf6] to-[#22d3ee]" style={{ width: `${progress}%` }} />
                  </span>
                  <span className="w-10 text-end text-xs text-[#8b93a7]">{progress}%</span>
                </span>
              </>
            )}
            {line.kind === 'out' && <span className="text-[#22d3ee]">  {line.text}</span>}
          </div>
        ))}
        {shown < PIPELINE.length && <span className="caret" />}
      </div>
    </div>
  )
}

/** Streams an Arabic completion token by token, like the Arabic GPT studio. */
export function TokenStream({ prompt, tokens }: { prompt: string; tokens: string[] }) {
  const [ref, inView] = useInView<HTMLDivElement>(false)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (prefersReduced()) return setCount(tokens.length)
    const id = window.setTimeout(() => setCount((c) => (c >= tokens.length + 12 ? 0 : c + 1)), count >= tokens.length ? 220 : 120)
    return () => window.clearTimeout(id)
  }, [inView, count, tokens.length])

  return (
    <div ref={ref} dir="rtl" lang="ar" className="text-[0.95rem] leading-8">
      <span className="text-[#eef2fb]">{prompt}</span>
      {tokens.slice(0, count).map((t, i) => (
        <span key={i} className="token">
          {t}
        </span>
      ))}
      {count < tokens.length && <span className="caret" />}
    </div>
  )
}

/** Tracks the pointer inside every `.spot` card for a soft spotlight border. */
export function Spotlight({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const root = ref.current
    if (!root || window.matchMedia('(hover: none)').matches) return
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.spot')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    root.addEventListener('pointermove', onMove, { passive: true })
    return () => root.removeEventListener('pointermove', onMove)
  }, [])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
