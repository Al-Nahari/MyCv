import type { ReactNode } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight, Brain, Code2, Database, Eye, Github, GraduationCap, LineChart, Mail, MapPin, MessageCircle,
  Search, Server, Smartphone, Sparkles, Wrench, Globe, Cpu, Briefcase, Send, Facebook, Instagram, GitBranch,
} from 'lucide-react'
import NeuralCanvas from '@/components/neural-canvas'
import PrintButton from '@/components/print-button'
import { CountUp, RoleRotator, Spotlight, Terminal } from '@/components/motion-bits'
import {
  CodeVisual, DataVisual, DevOpsVisual, PhoneVisual, ProjectMock, SeoVisual, TokenizerVisual, VisionVisual,
} from '@/components/visuals'
import { archive, featuredOrder, profile, projectLinks, skillGroups, type SectionId, type SkillKey } from '@/lib/data'
import type { Dictionary } from '@/lib/i18n/en'
import photo from '@/assets/mohammed.jpg'

function SectionHead({ id, eyebrow, title, body }: { id: SectionId; eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="h2">
        {title}
      </h2>
      {body && <p className="mt-4 text-lg text-[var(--muted)]">{body}</p>}
    </div>
  )
}

function Section({ id, children, className = '' }: { id: SectionId; children: ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  )
}

function Chips({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} dir="ltr">
      {items.map((item) => (
        <li key={item} className="chip">
          {item}
        </li>
      ))}
    </ul>
  )
}

/* ---------------- Hero ---------------- */

export function Hero({ dict }: { dict: Dictionary }) {
  const h = dict.home
  const floating = [
    { label: 'Arabic GPT', sub: '34.48M params', pos: 'float-a' },
    { label: 'YemenVision', sub: 'multi-camera ReID', pos: 'float-b' },
    { label: 'Next.js + SEO', sub: 'live in production', pos: 'float-c' },
  ]

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="grid-bg" />
        <NeuralCanvas className="hero-canvas" />
        <div className="glow glow-1" />
        <div className="glow glow-2" />
      </div>

      <div className="container-x relative grid items-center gap-14 pb-16 pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:pb-24 lg:pt-40">
        <div>
          <p className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            {dict.person.status}
          </p>
          <h1 id="hero-title" className="mt-7">
            <span className="block text-lg font-medium text-[var(--muted)] sm:text-xl">{h.greeting}</span>
            <span className="hero-name">{dict.person.fullName}</span>
          </h1>
          <p className="role-line">
            <span className="text-[var(--accent-3)]" aria-hidden="true" dir="ltr">
              {'>'}
            </span>
            <RoleRotator roles={h.roles} />
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)]">{dict.person.tagline}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="cta-btn cta-lg">
              {h.ctaWork}
              <ArrowUpRight size={18} aria-hidden="true" className="flip-rtl" />
            </a>
            <a href="#contact" className="outline-btn">
              {h.ctaContact}
            </a>
            <PrintButton label={dict.ui.printCv} />
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--muted)]">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} aria-hidden="true" />
              {dict.person.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-white" dir="ltr">
              <Mail size={15} aria-hidden="true" />
              {profile.email}
            </a>
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem]">
          <div className="portrait-card">
            <Image
              src={photo}
              alt={dict.person.fullName}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 352px, 80vw"
              className="h-full w-full object-cover"
            />
            <div className="portrait-shade" aria-hidden="true" />
            <div className="portrait-caption">
              <GraduationCap size={16} aria-hidden="true" />
              <span>{dict.education[1].org}</span>
            </div>
          </div>
          {floating.map((f) => (
            <div key={f.label} className={`float-chip ${f.pos}`} dir="ltr" aria-hidden="true">
              <Sparkles size={14} className="text-[var(--accent-3)]" />
              <span>
                <span className="block text-[0.8rem] font-semibold text-white">{f.label}</span>
                <span className="block text-[0.68rem] text-[#9aa4b8]">{f.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="container-x relative pb-20">
        <ul className="stats">
          {h.stats.map((s) => (
            <li key={s.label} className="stat">
              <span className="stat-value">
                <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
              </span>
              <span className="stat-label">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------- Expertise bento ---------------- */

function Card({ icon, title, body, children, className = '' }: { icon: ReactNode; title: string; body: string; children?: ReactNode; className?: string }) {
  return (
    <article className={`spot card ${className}`}>
      <div className="flex items-start gap-3">
        <span className="icon-badge">{icon}</span>
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-1 text-[0.95rem] text-[var(--muted)]">{body}</p>
        </div>
      </div>
      {children && <div className="mt-6">{children}</div>}
    </article>
  )
}

export function Expertise({ dict }: { dict: Dictionary }) {
  const b = dict.home.bento
  return (
    <Section id="expertise">
      <SectionHead id="expertise" eyebrow={dict.ui.nav.expertise} title={dict.home.expertiseTitle} body={dict.home.expertiseBody} />
      <Spotlight className="bento">
        <Card icon={<Brain size={18} />} title={b.llm.title} body={b.llm.body} className="md:col-span-2 lg:col-span-4 lg:row-span-2">
          <div className="space-y-4">
            <Terminal title={dict.home.terminalTitle} />
            <TokenizerVisual />
          </div>
        </Card>
        <Card icon={<Eye size={18} />} title={b.vision.title} body={b.vision.body} className="lg:col-span-2 lg:row-span-2">
          <VisionVisual />
        </Card>
        <Card icon={<Code2 size={18} />} title={b.fullstack.title} body={b.fullstack.body} className="lg:col-span-2">
          <CodeVisual />
        </Card>
        <Card icon={<Search size={18} />} title={b.seo.title} body={b.seo.body} className="lg:col-span-2">
          <SeoVisual />
        </Card>
        <Card icon={<LineChart size={18} />} title={b.data.title} body={b.data.body} className="lg:col-span-2">
          <DataVisual />
        </Card>
        <Card icon={<Smartphone size={18} />} title={b.mobile.title} body={b.mobile.body} className="lg:col-span-2">
          <PhoneVisual />
        </Card>
        <Card icon={<GitBranch size={18} />} title={b.devops.title} body={b.devops.body} className="md:col-span-2 lg:col-span-4">
          <DevOpsVisual />
        </Card>
      </Spotlight>
    </Section>
  )
}

/* ---------------- Projects ---------------- */

export function Projects({ dict }: { dict: Dictionary }) {
  return (
    <Section id="projects">
      <SectionHead id="projects" eyebrow={dict.ui.nav.projects} title={dict.ui.featuredTitle} />
      <Spotlight className="space-y-8">
        {featuredOrder.map((slug, i) => {
          const p = dict.projects[slug]
          const links = projectLinks[slug]
          return (
            <article key={slug} className="spot card project">
              <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div>
                  <p className="kind">{p.kind}</p>
                  <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">{p.name}</h3>
                  <p className="mt-4 text-[var(--text)]">{p.summary}</p>
                  <dl className="mt-6 space-y-4">
                    <div className="ps-4 [border-inline-start:2px_solid_#3e7bfa]">
                      <dt className="text-sm font-semibold text-white">{dict.ui.problem}</dt>
                      <dd className="mt-1 text-[0.95rem] text-[var(--muted)]">{p.problem}</dd>
                    </div>
                    <div className="ps-4 [border-inline-start:2px_solid_#22d3ee]">
                      <dt className="text-sm font-semibold text-white">{dict.ui.solution}</dt>
                      <dd className="mt-1 text-[0.95rem] text-[var(--muted)]">{p.solution}</dd>
                    </div>
                  </dl>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.facts.map((f) => (
                      <li key={f} className="fact">
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Chips items={links.stack} className="mt-5" />
                  <div className="mt-6 flex flex-wrap gap-3">
                    {links.live && (
                      <a href={links.live} target="_blank" rel="noopener noreferrer" className="cta-btn">
                        {dict.ui.liveSite}
                        <ArrowUpRight size={16} aria-hidden="true" className="flip-rtl" />
                      </a>
                    )}
                    {links.repo && (
                      <a href={links.repo} target="_blank" rel="noopener noreferrer" className="outline-btn">
                        <Github size={16} aria-hidden="true" />
                        {dict.ui.sourceCode}
                      </a>
                    )}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="mock-stage">
                    <ProjectMock slug={slug} />
                  </div>
                  <div className="flow-box">
                    <p className="text-xs font-semibold text-[var(--muted)]">{dict.ui.architecture}</p>
                    <ol className="flow" dir="ltr">
                      {links.flow.map((step, s) => (
                        <li key={step} className="flow-step">
                          <span className="flow-node" style={{ animationDelay: `${s * 140}ms` }}>
                            {step}
                          </span>
                          {s < links.flow.length - 1 && <span className="flow-arrow" aria-hidden="true" />}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </Spotlight>

      <div className="mt-16">
        <h3 className="text-xl font-semibold text-white">{dict.ui.archiveTitle}</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {archive.map((item) => (
            <li key={item.key}>
              <a href={`${profile.github}/${item.repo}`} target="_blank" rel="noopener noreferrer" className="repo-card">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-white">{dict.archive[item.key].name}</span>
                  <Github size={16} aria-hidden="true" className="shrink-0 text-[var(--muted)]" />
                </span>
                <span className="mt-1 block text-sm text-[var(--muted)]">{dict.archive[item.key].type}</span>
                <span className="mt-3 inline-flex items-center gap-2 text-xs text-[#aab3c7]" dir="ltr">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-3)]" aria-hidden="true" />
                  {item.lang}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="outline-btn mt-8">
          <Github size={16} aria-hidden="true" />
          {dict.ui.allOnGithub}
        </a>
      </div>
    </Section>
  )
}

/* ---------------- Stack ---------------- */

const skillIcons: Record<SkillKey, ReactNode> = {
  languages: <Code2 size={18} />,
  frontend: <Globe size={18} />,
  backend: <Server size={18} />,
  mobile: <Smartphone size={18} />,
  ai: <Cpu size={18} />,
  data: <Database size={18} />,
  devops: <Wrench size={18} />,
  seo: <Search size={18} />,
}

export function Skills({ dict }: { dict: Dictionary }) {
  const row1 = skillGroups.flatMap((g) => g.items).slice(0, 24)
  const row2 = skillGroups.flatMap((g) => g.items).slice(24)
  return (
    <Section id="skills">
      <SectionHead id="skills" eyebrow={dict.ui.nav.skills} title={dict.ui.stackTitle} />
      <div className="marquee" aria-hidden="true" dir="ltr">
        {[row1, row2].map((row, r) => (
          <div key={r} className={`marquee-track ${r ? 'reverse' : ''}`}>
            {[...row, ...row].map((t, i) => (
              <span key={i} className="marquee-item">
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
      <Spotlight className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((g) => (
          <article key={g.key} className="spot card">
            <div className="flex items-center gap-3">
              <span className="icon-badge">{skillIcons[g.key]}</span>
              <h3 className="flex-1 font-semibold text-white">{dict.skills[g.key]}</h3>
              <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-[var(--muted)]" dir="ltr">
                {g.items.length}
              </span>
            </div>
            <Chips items={g.items} className="mt-5" />
          </article>
        ))}
      </Spotlight>
    </Section>
  )
}

/* ---------------- Process ---------------- */

export function Process({ dict }: { dict: Dictionary }) {
  return (
    <Section id="process">
      <SectionHead id="process" eyebrow={dict.ui.nav.process} title={dict.home.processTitle} body={dict.home.processBody} />
      <ol className="pipeline">
        {dict.home.process.map((step, i) => (
          <li key={step.name} className="pipeline-step">
            <span className="pipeline-index" dir="ltr">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-4 font-semibold text-white">{step.name}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{step.detail}</p>
          </li>
        ))}
      </ol>
      <Spotlight className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dict.practices.map((p) => (
          <article key={p.name} className="spot card">
            <h3 className="font-semibold text-white">{p.name}</h3>
            <p className="mt-2 text-sm text-[var(--muted)]">{p.detail}</p>
          </article>
        ))}
      </Spotlight>
    </Section>
  )
}

/* ---------------- Journey ---------------- */

export function Journey({ dict }: { dict: Dictionary }) {
  return (
    <Section id="journey">
      <SectionHead id="journey" eyebrow={dict.ui.nav.journey} title={dict.ui.journeyTitle} />
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <div className="space-y-5 text-[1.05rem] text-[var(--text)]">
            {dict.about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="now-card">
            <Sparkles size={18} aria-hidden="true" className="mt-1 shrink-0 text-[var(--accent-3)]" />
            <span>{dict.about.now}</span>
          </p>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="timeline-title">
              <Briefcase size={18} aria-hidden="true" />
              {dict.ui.experienceTitle}
            </h3>
            <ol className="timeline">
              {dict.experience.map((e) => (
                <li key={e.role}>
                  <span className="timeline-period">{e.period}</span>
                  <h4 className="text-lg font-semibold text-white">{e.role}</h4>
                  <p className="text-sm text-[var(--muted)]">
                    {e.org}
                    <span aria-hidden="true"> — </span>
                    {e.place}
                  </p>
                  <p className="mt-3 text-[var(--text)]">{e.summary}</p>
                  <ul className="bullets mt-3">
                    {e.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Chips items={e.stack} className="mt-4" />
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="timeline-title">
              <GraduationCap size={18} aria-hidden="true" />
              {dict.ui.educationTitle}
            </h3>
            <ol className="timeline">
              {dict.education.map((e) => (
                <li key={e.title}>
                  <span className="timeline-period">{e.period}</span>
                  <h4 className="text-lg font-semibold text-white">{e.title}</h4>
                  <p className="text-sm text-[var(--muted)]">{e.org}</p>
                  <p className="text-sm text-[var(--muted)]">{e.place}</p>
                  <p className="mt-3 text-[var(--text)]">{e.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Contact ---------------- */

export function Contact({ dict }: { dict: Dictionary }) {
  const c = dict.contact.channels
  const channels = [
    { label: c.email, value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
    { label: c.whatsapp, value: profile.phoneDisplay, href: profile.whatsapp, Icon: MessageCircle },
    { label: c.telegram, value: '@m_ak_nahari', href: profile.telegram, Icon: Send },
    { label: c.github, value: 'Al-Nahari', href: profile.github, Icon: Github },
    { label: c.facebook, value: dict.person.fullName, href: profile.facebook, Icon: Facebook },
    { label: c.instagram, value: '@m_ak_nahari', href: profile.instagram, Icon: Instagram },
  ]
  return (
    <Section id="contact">
      <div className="contact-card">
        <div className="glow glow-contact" aria-hidden="true" />
        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">{dict.ui.nav.contact}</p>
            <h2 id="contact-title" className="h2">
              {dict.contact.heading}
            </h2>
            <p className="mt-4 text-lg text-[var(--text)]">{dict.contact.body}</p>
            <p className="mt-4 text-[var(--muted)]">{dict.contact.services}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="cta-btn cta-lg">
                <Mail size={18} aria-hidden="true" />
                {c.email}
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="outline-btn">
                <MessageCircle size={18} aria-hidden="true" />
                {c.whatsapp}
              </a>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer me" className="channel">
                  <span className="icon-badge">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-[var(--muted)]">{label}</span>
                    <bdi className="block truncate font-medium text-white">{value}</bdi>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-sm text-[var(--muted)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {dict.person.fullName}
        </p>
        <p>{dict.footer}</p>
      </footer>
    </Section>
  )
}
