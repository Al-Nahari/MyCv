import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import '../globals.css'
import { locales, type Locale } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/get-dictionary'
import { profile, siteUrl } from '@/lib/data'
import photo from '@/assets/mohammed.jpg'

const display = Space_Grotesk({ subsets: ['latin'], variable: '--font-display', display: 'swap' })
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#05070d',
  colorScheme: 'dark',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const dict = await getDictionary(locale)

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    applicationName: 'Mohammed Al-Nahari',
    authors: [{ name: profile.nameEn, url: profile.github }],
    creator: profile.nameEn,
    keywords: [
      'Mohammed Al-Nahari', 'محمد النهاري', 'محمد عبدالكريم النهاري', 'Full-Stack Developer', 'AI Engineer',
      'Software Engineer', 'Freelance Developer', 'Next.js', 'Django', 'FastAPI', 'Flutter', 'PyTorch',
      'Computer Vision', 'Arabic NLP', 'SEO', 'Yemen', 'Dhamar', 'Thamar University', 'مطور برمجيات', 'اليمن', 'ذمار',
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', ar: '/ar', 'x-default': '/en' },
    },
    openGraph: {
      type: 'profile',
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      siteName: 'Mohammed Al-Nahari',
      locale: locale === 'ar' ? 'ar_YE' : 'en_US',
      alternateLocale: locale === 'ar' ? 'en_US' : 'ar_YE',
      firstName: locale === 'ar' ? 'محمد' : 'Mohammed',
      lastName: locale === 'ar' ? 'النهاري' : 'Al-Nahari',
    },
    twitter: { card: 'summary_large_image', title: dict.meta.title, description: dict.meta.description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    formatDetection: { telephone: false },
  }
}

function personJsonLd(locale: Locale, description: string) {
  const url = `${siteUrl}/${locale}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        inLanguage: locale,
        mainEntity: { '@id': `${siteUrl}#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}#person`,
        name: profile.nameEn,
        alternateName: [profile.nameAr, 'Mohammed Al-Nahari', 'محمد النهاري'],
        description,
        jobTitle: 'Full-Stack Developer and AI Engineer',
        image: `${siteUrl}${photo.src}`,
        url: siteUrl,
        email: `mailto:${profile.email}`,
        telephone: profile.phone,
        address: { '@type': 'PostalAddress', addressLocality: 'Dhamar', addressCountry: 'YE' },
        nationality: { '@type': 'Country', name: 'Yemen' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Thamar University', alternateName: 'جامعة ذمار' },
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'degree',
          name: 'Bachelor of Information Technology',
          recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Thamar University' },
        },
        knowsAbout: [
          'Full-stack web development', 'Artificial intelligence', 'Large language models', 'Computer vision',
          'Data analysis', 'Search engine optimization', 'Domain-driven design', 'Clean architecture', 'MLOps',
        ],
        knowsLanguage: ['ar', 'en'],
        sameAs: [profile.github, profile.facebook, profile.instagram, profile.telegram],
      },
    ],
  }
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}) {
  const { locale } = await params
  const dict = await getDictionary(locale)
  const dir = locale === 'ar' ? 'rtl' : 'ltr'

  return (
    <html lang={locale} dir={dir} className={`${display.variable} ${arabic.variable} ${mono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale, dict.meta.description)).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  )
}
