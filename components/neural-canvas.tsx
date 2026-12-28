'use client'

import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; layer: number }
type Edge = { a: Node; b: Node }
type Pulse = { edge: Edge; t: number; speed: number; hue: number }

const LAYERS = [5, 7, 8, 7, 4]
const COLORS = [
  [62, 123, 250],
  [139, 92, 246],
  [34, 211, 238],
]

// A feed-forward network whose signals propagate layer to layer.
// Static edges are cached on an offscreen canvas; each frame only draws pulses and nodes.
export default function NeuralCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let edges: Edge[] = []
    let pulses: Pulse[] = []
    let raf = 0
    let visible = true
    let last = 0
    const pointer = { x: -9999, y: -9999 }
    const base = document.createElement('canvas')
    const bctx = base.getContext('2d')!

    function layout() {
      const rect = canvas!.getBoundingClientRect()
      w = rect.width
      h = rect.height
      for (const c of [canvas!, base]) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      }
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const compact = w < 640
      const layers = compact ? [4, 5, 5, 3] : LAYERS
      nodes = []
      edges = []
      const padX = w * 0.08
      const padY = h * 0.14
      layers.forEach((count, li) => {
        const x = padX + ((w - padX * 2) * li) / (layers.length - 1)
        for (let i = 0; i < count; i++) {
          const y = padY + ((h - padY * 2) * (i + 0.5)) / count + (li % 2 ? 6 : -6)
          nodes.push({ x, y, layer: li })
        }
      })
      for (const a of nodes) for (const b of nodes) if (b.layer === a.layer + 1) edges.push({ a, b })

      bctx.clearRect(0, 0, w, h)
      bctx.lineWidth = 1
      for (const e of edges) {
        const g = bctx.createLinearGradient(e.a.x, e.a.y, e.b.x, e.b.y)
        g.addColorStop(0, 'rgba(62,123,250,0.10)')
        g.addColorStop(1, 'rgba(139,92,246,0.10)')
        bctx.strokeStyle = g
        bctx.beginPath()
        bctx.moveTo(e.a.x, e.a.y)
        bctx.lineTo(e.b.x, e.b.y)
        bctx.stroke()
      }
      pulses = []
    }

    function spawn() {
      const firstLayer = edges.filter((e) => e.a.layer === 0)
      const edge = firstLayer[Math.floor(Math.random() * firstLayer.length)]
      if (edge) pulses.push({ edge, t: 0, speed: 0.5 + Math.random() * 0.5, hue: Math.floor(Math.random() * COLORS.length) })
    }

    function draw(now: number) {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx!.clearRect(0, 0, w, h)
      ctx!.drawImage(base, 0, 0, w, h)

      if (!reduced && pulses.length < (w < 640 ? 10 : 22) && Math.random() < 0.18) spawn()

      const next: Pulse[] = []
      for (const p of pulses) {
        p.t += dt * p.speed
        if (p.t >= 1) {
          const outs = edges.filter((e) => e.a === p.edge.b)
          if (outs.length && Math.random() < 0.85) next.push({ ...p, edge: outs[Math.floor(Math.random() * outs.length)], t: 0 })
          continue
        }
        const { a, b } = p.edge
        const x = a.x + (b.x - a.x) * p.t
        const y = a.y + (b.y - a.y) * p.t
        const [r, g, bl] = COLORS[p.hue]
        ctx!.strokeStyle = `rgba(${r},${g},${bl},0.55)`
        ctx!.lineWidth = 1.4
        ctx!.beginPath()
        const tail = Math.max(0, p.t - 0.18)
        ctx!.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail)
        ctx!.lineTo(x, y)
        ctx!.stroke()
        ctx!.fillStyle = `rgba(${r},${g},${bl},0.95)`
        ctx!.beginPath()
        ctx!.arc(x, y, 2, 0, Math.PI * 2)
        ctx!.fill()
        next.push(p)
      }
      pulses = next

      for (const n of nodes) {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y)
        const near = Math.max(0, 1 - d / 140)
        ctx!.fillStyle = `rgba(13,18,32,1)`
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, 4.5 + near * 2.5, 0, Math.PI * 2)
        ctx!.fill()
        ctx!.lineWidth = 1.5
        ctx!.strokeStyle = `rgba(${near > 0 ? '34,211,238' : '120,140,200'},${0.35 + near * 0.6})`
        ctx!.stroke()
      }

      if (visible && !reduced) raf = requestAnimationFrame(draw)
    }

    function start() {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(draw)
    }

    layout()
    if (reduced) draw(performance.now())
    else start()

    const ro = new ResizeObserver(() => {
      layout()
      if (reduced) draw(performance.now())
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden
      if (visible && !reduced) start()
    })
    io.observe(canvas)

    const onVisibility = () => {
      visible = !document.hidden
      if (visible && !reduced) start()
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
