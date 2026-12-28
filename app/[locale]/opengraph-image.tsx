import { ImageResponse } from 'next/og'

// Latin-only text: the default OG font has no Arabic glyphs.
export const alt = 'Mohammed Al-Nahari — Full-stack developer and AI engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ar' }]
}

const glass = ['#2F5BD3', '#0E9F6E', '#D8A01E', '#B4233C', '#0E9F6E', '#2F5BD3']

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: '#0D1322',
          color: '#E6EAF3',
        }}
      >
        <div style={{ display: 'flex', gap: '10px' }}>
          {glass.map((color, i) => (
            <div key={i} style={{ width: 54, height: 54, borderRadius: '54px 54px 0 0', background: color }} />
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: '-0.02em' }}>Mohammed Al-Nahari</div>
          <div style={{ fontSize: 38, marginTop: 16, color: '#93A6FF' }}>Full-stack developer and AI engineer</div>
          <div style={{ fontSize: 28, marginTop: 28, color: '#9AA5BD' }}>
            Web, mobile and AI systems. Arabic LLMs, computer vision, SEO. Dhamar, Yemen.
          </div>
        </div>
      </div>
    ),
    size,
  )
}
