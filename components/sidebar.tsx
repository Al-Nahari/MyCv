import Link from 'next/link'
import { Github, Mail, MessageCircle, Send, Facebook, Instagram, MapPin } from 'lucide-react'
import Qamariya from '@/components/qamariya'
import SectionNav from '@/components/section-nav'
import PrintButton from '@/components/print-button'
import { profile } from '@/lib/data'
import type { Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n/en'

export default function Sidebar({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const other: Locale = locale === 'ar' ? 'en' : 'ar'
  const c = dict.contact.channels
  const socials = [
    { href: `mailto:${profile.email}`, label: c.email, Icon: Mail },
    { href: profile.whatsapp, label: c.whatsapp, Icon: MessageCircle },
    { href: profile.telegram, label: c.telegram, Icon: Send },
    { href: profile.github, label: c.github, Icon: Github },
    { href: profile.facebook, label: c.facebook, Icon: Facebook },
    { href: profile.instagram, label: c.instagram, Icon: Instagram },
  ]

  return (
    <header className="sidebar">
      <div>
        <Qamariya className="mb-8 w-24 sm:w-28" />
        <h1 className="display">{dict.person.name}</h1>
        <p className="mt-3 text-lg font-medium text-ink">{dict.person.role}</p>
        <p className="mt-4 max-w-[34ch] text-muted">{dict.person.tagline}</p>

        <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={15} aria-hidden="true" />
            {dict.person.location}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="status-dot" aria-hidden="true" />
            {dict.person.status}
          </span>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PrintButton label={dict.ui.printCv} />
          <Link href={`/${other}`} hrefLang={other} lang={other} className="btn btn-quiet no-print" aria-label={dict.ui.switchLabel}>
            {dict.ui.switchTo}
          </Link>
        </div>

        <div className="mt-14">
          <SectionNav labels={dict.ui.nav} ariaLabel={dict.ui.mainNav} />
        </div>
      </div>

      <nav aria-label={dict.ui.socialNav} className="no-print mt-10 lg:mt-0">
        <ul className="flex flex-wrap items-center gap-1">
          {socials.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer me"
                aria-label={label}
                title={label}
                className="icon-link"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
