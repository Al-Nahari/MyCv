import type { ReactNode } from 'react'
import { ArrowUpRight, Github } from 'lucide-react'
import { archive, featuredOrder, profile, projectLinks, skillGroups, type SectionId } from '@/lib/data'
import type { Dictionary } from '@/lib/i18n/en'

function Section({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section">
      <h2 id={`${id}-title`} className="section-title">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  )
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-link inline-flex items-center gap-1.5 text-sm font-medium">
      {children}
    </a>
  )
}

export function About({ dict }: { dict: Dictionary }) {
  return (
    <Section id="about" title={dict.ui.nav.about}>
      <div className="prose-block">
        {dict.about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>
      <p className="now">{dict.about.now}</p>
    </Section>
  )
}

export function Experience({ dict }: { dict: Dictionary }) {
  return (
    <Section id="experience" title={dict.ui.nav.experience}>
      <ol className="space-y-12">
        {dict.experience.map((item) => (
          <li key={item.role} className="entry">
            <p className="entry-period">{item.period}</p>
            <div>
              <h3 className="entry-title">{item.role}</h3>
              <p className="mt-1 text-muted">{item.org}</p>
              <p className="text-sm text-muted">{item.place}</p>
              <p className="mt-3">{item.summary}</p>
              <ul className="bullets mt-3">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={item.stack} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Projects({ dict }: { dict: Dictionary }) {
  return (
    <Section id="projects" title={dict.ui.nav.projects}>
      <div className="divide-y divide-line">
        {featuredOrder.map((slug) => {
          const p = dict.projects[slug]
          const links = projectLinks[slug]
          return (
            <article key={slug} className="project">
              <p className="text-sm font-medium text-accent">{p.kind}</p>
              <h3 className="mt-1 text-xl font-semibold text-ink">{p.name}</h3>
              <p className="mt-3">{p.summary}</p>

              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="dl-term">{dict.ui.problem}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-muted">{p.problem}</dd>
                </div>
                <div>
                  <dt className="dl-term">{dict.ui.solution}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-muted">{p.solution}</dd>
                </div>
              </dl>

              <ul className="facts mt-5">
                {p.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>

              <Chips items={links.stack} />

              {(links.live || links.repo) && (
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {links.live && (
                    <ExternalLink href={links.live}>
                      {dict.ui.liveSite}
                      <ArrowUpRight size={15} aria-hidden="true" className="flip-rtl" />
                    </ExternalLink>
                  )}
                  {links.repo && (
                    <ExternalLink href={links.repo}>
                      <Github size={15} aria-hidden="true" />
                      {dict.ui.sourceCode}
                    </ExternalLink>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>

      <h3 className="mt-16 text-lg font-semibold text-ink">{dict.ui.archiveTitle}</h3>
      <div className="mt-4 overflow-x-auto">
        <table className="archive">
          <thead>
            <tr>
              <th scope="col">{dict.ui.archiveCols.project}</th>
              <th scope="col">{dict.ui.archiveCols.type}</th>
              <th scope="col" className="hidden sm:table-cell">
                {dict.ui.archiveCols.lang}
              </th>
            </tr>
          </thead>
          <tbody>
            {archive.map((item) => (
              <tr key={item.key}>
                <td>
                  <a href={`${profile.github}/${item.repo}`} target="_blank" rel="noopener noreferrer" className="text-link font-medium">
                    {dict.archive[item.key].name}
                  </a>
                </td>
                <td className="text-muted">{dict.archive[item.key].type}</td>
                <td className="hidden text-muted sm:table-cell" dir="ltr">
                  {item.lang}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6">
        <ExternalLink href={profile.github}>
          <Github size={15} aria-hidden="true" />
          {dict.ui.allOnGithub}
        </ExternalLink>
      </p>
    </Section>
  )
}

export function Skills({ dict }: { dict: Dictionary }) {
  return (
    <Section id="skills" title={dict.ui.nav.skills}>
      <dl className="space-y-6">
        {skillGroups.map((group) => (
          <div key={group.key} className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="pt-1 font-medium text-ink">{dict.skills[group.key]}</dt>
            <dd>
              <ul className="flex flex-wrap gap-1.5" dir="ltr">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Practices({ dict }: { dict: Dictionary }) {
  return (
    <Section id="practices" title={dict.ui.nav.practices}>
      <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {dict.practices.map((item) => (
          <li key={item.name} className="practice">
            <h3 className="font-semibold text-ink">{item.name}</h3>
            <p className="mt-1 text-[0.9375rem] text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Education({ dict }: { dict: Dictionary }) {
  return (
    <Section id="education" title={dict.ui.nav.education}>
      <ol className="space-y-10">
        {dict.education.map((item) => (
          <li key={item.title} className="entry">
            <p className="entry-period">{item.period}</p>
            <div>
              <h3 className="entry-title">{item.title}</h3>
              <p className="mt-1 text-muted">{item.org}</p>
              <p className="text-sm text-muted">{item.place}</p>
              <p className="mt-3">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact.channels
  const channels = [
    { label: c.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: c.whatsapp, value: profile.phoneDisplay, href: profile.whatsapp },
    { label: c.telegram, value: '@m_ak_nahari', href: profile.telegram },
    { label: c.github, value: 'github.com/Al-Nahari', href: profile.github },
    { label: c.facebook, value: dict.person.fullName, href: profile.facebook },
    { label: c.instagram, value: '@m_ak_nahari', href: profile.instagram },
  ]

  return (
    <Section id="contact" title={dict.ui.nav.contact}>
      <p className="text-2xl font-semibold leading-snug text-ink sm:text-3xl">{dict.contact.heading}</p>
      <p className="mt-4 max-w-[60ch]">{dict.contact.body}</p>
      <a href={`mailto:${profile.email}`} className="email-link" dir="ltr">
        {profile.email}
      </a>

      <dl className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2">
        {channels.map((ch) => (
          <div key={ch.label} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">{ch.label}</dt>
            <dd>
              <a
                href={ch.href}
                target={ch.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="text-link font-medium"
                dir="auto"
              >
                <bdi>{ch.value}</bdi>
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 max-w-[60ch] text-muted">{dict.contact.services}</p>
    </Section>
  )
}
