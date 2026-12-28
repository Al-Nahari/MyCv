import Header from '@/components/header'
import { Contact, Expertise, Hero, Journey, Process, Projects, Skills } from '@/components/sections'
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
      <Header dict={dict} locale={locale} />
      <main id="content">
        <Hero dict={dict} />
        <Expertise dict={dict} />
        <Projects dict={dict} />
        <Skills dict={dict} />
        <Process dict={dict} />
        <Journey dict={dict} />
        <Contact dict={dict} />
      </main>
    </>
  )
}
