'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Command as CommandIcon, Menu, X } from 'lucide-react'
import { SECTION_IDS, type SectionId } from '@/lib/data'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/en'
import CommandPalette from '@/components/command-palette'

export default function Header({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<SectionId | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const other: Locale = locale === 'ar' ? 'en' : 'ar'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }

    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <header className={`site-header no-print ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label={dict.person.name}>
            <span className="logo-mark" dir="ltr">
              MN
            </span>
            <span className="hidden font-semibold text-white sm:inline">{dict.person.name}</span>
          </a>

          <nav aria-label={dict.ui.mainNav} className="hidden lg:block">
            <ul className="nav-pill">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="nav-item" data-active={active === id} aria-current={active === id ? 'location' : undefined}>
                    {dict.ui.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" className="kbd-btn" onClick={() => setPaletteOpen(true)} aria-label={dict.ui.search}>
              <CommandIcon size={14} aria-hidden="true" />
              <span className="hidden sm:inline" dir="ltr">
                K
              </span>
            </button>
            <Link href={`/${other}`} hrefLang={other} lang={other} className="ghost-btn" aria-label={dict.ui.switchLabel}>
              {other === 'ar' ? 'ع' : 'EN'}
            </Link>
            <a href="#contact" className="cta-btn hidden sm:inline-flex">
              {dict.ui.hireMe}
            </a>
            <button
              type="button"
              className="ghost-btn lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? dict.ui.closeMenu : dict.ui.openMenu}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label={dict.ui.mainNav} className="mobile-menu lg:hidden">
            <ul>
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={() => setMenuOpen(false)}>
                    {dict.ui.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="cta-btn mt-4 w-full justify-center">
              {dict.ui.hireMe}
            </a>
          </nav>
        )}
      </header>
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} dict={dict} locale={locale} />
    </>
  )
}
