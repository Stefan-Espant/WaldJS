import { escapeHtml } from './html'

export type Locale = 'nl' | 'en'
export type LocalePaths = Partial<Record<Locale, string>>

export const SITE_URL = 'https://waldjs.eu'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-image.png`

// Only on the English homepage: sends Dutch visitors to /nl. A choice made with
// the NL/EN switch wins over the browser language. Deep links never redirect,
// and neither does navigation within the site, so crawlers and people who
// follow a link always get the language they asked for.
export const DUTCH_VISITOR_SCRIPT = `<script data-wald-no-hoist>(function(){var t=null;try{t=localStorage.getItem('wald-taal')}catch(e){}if(t!=='nl'&&t!=='en'){t=/^nl(-|$)/i.test(navigator.language||'')?'nl':'en'}if(t==='nl'&&document.referrer.indexOf(location.origin+'/')!==0){location.replace('/nl'+location.search+location.hash)}})()</script>`

export function jsonLdTag(data: unknown): string {
  // `<` is escaped so a value containing "</script>" can't end the tag early.
  const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}

export function alternateLinksHtml(
  alternates: LocalePaths | undefined,
): string {
  const entries = Object.entries(alternates ?? {}).filter(
    ([, path]) => path,
  ) as [Locale, string][]
  if (entries.length < 2) return ''
  const links = entries
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([locale, path]) =>
        `<link rel="alternate" hreflang="${locale}" href="${escapeHtml(SITE_URL + path)}">`,
    )
  const fallback = alternates?.en ?? entries[0][1]
  links.push(
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(SITE_URL + fallback)}">`,
  )
  return links.join('\n')
}

export function rssLinkHtml(path: string | undefined): string {
  if (!path) return ''
  return `<link rel="alternate" type="application/rss+xml" title="WaldJS Blog" href="${escapeHtml(path)}">`
}

export function langSwitchHtml(lang: Locale, links: LocalePaths): string {
  const link = (locale: Locale) => {
    const current = locale === lang ? ' class="active" aria-current="true"' : ''
    const href = escapeHtml(links[locale] ?? (locale === 'nl' ? '/nl' : '/'))
    return `<a id="btn-${locale}"${current} href="${href}" hreflang="${locale}" onclick="try{localStorage.setItem('wald-taal','${locale}')}catch(e){}">${locale.toUpperCase()}</a>`
  }
  return `<div class="lang-switch" role="group" aria-label="Taal / Language">${link('nl')}${link('en')}</div>`
}
