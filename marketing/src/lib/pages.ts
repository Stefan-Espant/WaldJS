import type { Locale, LocalePaths } from './head'
import type { Crumb } from './schema'

// Every page outside the blog exists in English (`/waarom`) and Dutch
// (`/nl/waarom`). Pages name themselves by their English path; everything that
// depends on the language is derived from it here. The blog keeps its own
// URLs (`/blog` is Dutch, `/en/blog` English), see lib/blog.ts.

export function sitePath(lang: Locale, path: string): string {
  if (lang === 'en') return path
  return path.startsWith('/#') || path === '/'
    ? `/nl${path.slice(1)}`
    : `/nl${path}`
}

export function sitePaths(path: string): LocalePaths {
  return { en: sitePath('en', path), nl: sitePath('nl', path) }
}

type Meta = { title: string; description: string; crumb?: string }

const PAGES = {
  '/': {
    en: {
      title: 'WaldJS — a fast, content-first static site generator',
      description:
        'WaldJS is an open-source, content-first web framework for blazing-fast static websites. Write .wald files (frontmatter plus an HTML template) and ship zero JavaScript by default.',
    },
    nl: {
      title: 'WaldJS — een snelle, content-first static site generator',
      description:
        'WaldJS is een open-source, content-first webframework voor razendsnelle statische websites. Schrijf .wald-bestanden en lever standaard nul JavaScript mee.',
    },
  },
  '/waarom': {
    en: {
      title: 'Why WaldJS? Fast builds, no framework lock-in, one file format',
      description:
        'WaldJS in short: build speed, no UI-framework lock-in for interactivity, and one small file format with no extra tooling.',
      crumb: 'Why WaldJS',
    },
    nl: {
      title: 'Waarom WaldJS? Snelle builds, geen lock-in, één bestandsformaat',
      description:
        'WaldJS in het kort: bouwsnelheid, geen lock-in op een UI-framework voor interactiviteit, en één klein bestandsformaat zonder extra tooling.',
      crumb: 'Waarom WaldJS',
    },
  },
  '/vs/astro': {
    en: {
      title: 'WaldJS vs Astro: which static site framework fits your project?',
      description:
        'An honest comparison of WaldJS and Astro: single-file components, content collections, partial hydration, and when to choose which.',
      crumb: 'WaldJS vs Astro',
    },
    nl: {
      title: 'WaldJS vs Astro: welk framework past bij jouw statische site?',
      description:
        'Een eerlijke vergelijking van WaldJS en Astro: single-file componenten, content collections, partial hydration, en wanneer je welke kiest.',
      crumb: 'WaldJS vs Astro',
    },
  },
  '/vs/eleventy': {
    en: {
      title:
        'WaldJS vs Eleventy: which static site generator fits your project?',
      description:
        'An honest comparison of WaldJS and Eleventy: single-file components, Vite integration, partial hydration, and when to choose which.',
      crumb: 'WaldJS vs Eleventy',
    },
    nl: {
      title: 'WaldJS vs Eleventy: welke static site generator past bij jou?',
      description:
        'Een eerlijke vergelijking van WaldJS en Eleventy: single-file componenten, Vite-integratie, partial hydration, en wanneer je welke kiest.',
      crumb: 'WaldJS vs Eleventy',
    },
  },
  '/voorwaarden': {
    en: {
      title: 'Terms & disclaimer — WaldJS',
      description:
        'Terms of use for waldjs.eu and the WaldJS software: provided as is under the MIT license, with no liability for the actions of others.',
      crumb: 'Terms & disclaimer',
    },
    nl: {
      title: 'Algemene voorwaarden & disclaimer — WaldJS',
      description:
        'Voorwaarden voor het gebruik van waldjs.eu en de WaldJS-software: geleverd zoals hij is onder de MIT-licentie, zonder aansprakelijkheid voor anderen.',
      crumb: 'Voorwaarden & disclaimer',
    },
  },
  '/changelog': {
    en: {
      title: 'Changelog — WaldJS',
      description:
        'All WaldJS milestones: compiler, CLI, content collections, components, partial hydration, the Vite pipeline and deployment adapters.',
      crumb: 'Changelog',
    },
    nl: {
      title: 'Changelog: alle mijlpalen van WaldJS',
      description:
        'Alle mijlpalen van WaldJS: compiler, CLI, content collections, componenten, partial hydration, de Vite-pipeline en deployment-adapters.',
      crumb: 'Changelog',
    },
  },
} satisfies Record<string, Record<Locale, Meta>>

export type SitePage = keyof typeof PAGES
export const SITE_PAGES = Object.keys(PAGES) as SitePage[]

export type PageMeta = {
  title: string
  description: string
  canonicalPath: string
  // hreflang versions of exactly this page.
  alternates?: LocalePaths
  crumbs?: Crumb[]
}

// The Layout props that follow from a page and a language.
export function pageMeta(lang: Locale, page: SitePage): PageMeta {
  const { title, description, crumb }: Meta = PAGES[page][lang]
  const canonicalPath = sitePath(lang, page)
  const crumbs: Crumb[] | undefined = crumb
    ? [{ name: crumb, path: canonicalPath }]
    : undefined
  return {
    title,
    description,
    canonicalPath,
    alternates: sitePaths(page),
    crumbs,
  }
}
