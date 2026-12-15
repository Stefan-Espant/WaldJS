import { SITE_URL, type Locale } from './head'
import { sitePath } from './pages'
import { STRINGS } from './strings'

// schema.org structured data. The nodes refer to each other by @id, so search
// engines and AI crawlers read every page as part of one site and one product.

const REPOSITORY = 'https://github.com/Stefan-Espant/WaldJS'
const NPM_PACKAGE = 'https://www.npmjs.com/package/@waldjs/cli'
const LICENSE = 'https://opensource.org/license/mit'
const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
const SOFTWARE_ID = `${SITE_URL}/#software`

export type Crumb = { name: string; path: string }

const DESCRIPTION: Record<Locale, string> = {
  en: 'WaldJS is an open-source, content-first web framework for blazing-fast static websites. Write .wald files and WaldJS compiles them into a static site with zero JavaScript by default.',
  nl: 'WaldJS is een open-source, content-first webframework voor razendsnelle statische websites. Schrijf .wald-bestanden en WaldJS compileert ze tot een statische site, standaard zonder JavaScript.',
}

export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

export function homeJsonLd(lang: Locale, version: string) {
  const faq = STRINGS.faq
  const questions = [
    [faq.whyQ, faq.whyA],
    [faq.productionQ, faq.productionA],
    [faq.migrateQ, faq.migrateA],
    [faq.viteQ, faq.viteA],
  ]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'WaldJS',
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/favicon.svg`,
        sameAs: [REPOSITORY, NPM_PACKAGE],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'WaldJS',
        url: `${SITE_URL}/`,
        inLanguage: ['en', 'nl'],
        publisher: { '@id': ORGANIZATION_ID },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: 'WaldJS',
        description: DESCRIPTION[lang],
        url: `${SITE_URL}/`,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'Static site generator',
        operatingSystem: 'Cross-platform',
        softwareVersion: version,
        downloadUrl: NPM_PACKAGE,
        license: LICENSE,
        sameAs: [REPOSITORY, NPM_PACKAGE],
        author: { '@id': ORGANIZATION_ID },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'WaldJS',
        codeRepository: REPOSITORY,
        programmingLanguage: 'TypeScript',
        license: LICENSE,
        targetProduct: { '@id': SOFTWARE_ID },
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: questions.map(([question, answer]) => ({
          '@type': 'Question',
          name: plainText(question[lang]),
          acceptedAnswer: { '@type': 'Answer', text: plainText(answer[lang]) },
        })),
      },
    ],
  }
}

export function webPageJsonLd(page: {
  name: string
  description: string
  path: string
  lang: Locale
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.name,
    description: page.description,
    url: SITE_URL + page.path,
    inLanguage: page.lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': SOFTWARE_ID },
  }
}

export function breadcrumbJsonLd(crumbs: Crumb[], lang: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { name: 'WaldJS', path: sitePath(lang, '/') },
      ...crumbs,
    ].map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: SITE_URL + path,
    })),
  }
}
