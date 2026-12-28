import Sidebar from '@/components/sidebar'
import { About, Contact, Education, Experience, Practices, Projects, Skills } from '@/components/sections'
import { locales, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/get-dictionary'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return (
    <>
      <a href="#content" className="skip-link">
        {dict.ui.skip}
      </a>
      <div className="page">
        <Sidebar dict={dict} locale={locale} />
        <main id="content" className="content">
          <About dict={dict} />
          <Experience dict={dict} />
          <Projects dict={dict} />
          <Skills dict={dict} />
          <Practices dict={dict} />
          <Education dict={dict} />
          <Contact dict={dict} />
          <footer className="mt-24 border-t border-line pt-6 text-sm text-muted">
            <p>{dict.footer}</p>
            <p className="mt-1">
              © {new Date().getFullYear()} {dict.person.fullName}
            </p>
          </footer>
        </main>
      </div>
    </>
  )
}
