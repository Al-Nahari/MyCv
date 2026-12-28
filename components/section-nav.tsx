'use client'

import { useEffect, useState } from 'react'
import { SECTION_IDS, type SectionId } from '@/lib/data'

export default function SectionNav({ labels, ariaLabel }: { labels: Record<SectionId, string>; ariaLabel: string }) {
  const [active, setActive] = useState<SectionId>('about')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label={ariaLabel} className="no-print hidden lg:block">
      <ul className="space-y-1">
        {SECTION_IDS.map((id) => {
          const isActive = id === active
          return (
            <li key={id}>
              <a href={`#${id}`} aria-current={isActive ? 'location' : undefined} className="nav-link group" data-active={isActive}>
                <span className="nav-line" aria-hidden="true" />
                {labels[id]}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
