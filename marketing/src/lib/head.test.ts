import { describe, it, expect } from 'vitest'
import {
  alternateLinksHtml,
  jsonLdTag,
  langSwitchHtml,
  rssLinkHtml,
  DUTCH_VISITOR_SCRIPT,
} from './head'

describe('jsonLdTag', () => {
  it('wraps JSON in an ld+json script and neutralises </script>', () => {
    const tag = jsonLdTag({ name: '</script><b>' })
    expect(tag.startsWith('<script type="application/ld+json">')).toBe(true)
    expect(tag).not.toContain('</script><b>')
    const json = tag.slice(
      '<script type="application/ld+json">'.length,
      -'</script>'.length,
    )
    expect(JSON.parse(json).name).toBe('</script><b>')
  })
})

describe('alternateLinksHtml', () => {
  it('renders hreflang links per locale plus x-default pointing at EN', () => {
    const html = alternateLinksHtml({ nl: '/blog/a', en: '/en/blog/a' })
    expect(html).toContain(
      '<link rel="alternate" hreflang="nl" href="https://waldjs.eu/blog/a">',
    )
    expect(html).toContain(
      '<link rel="alternate" hreflang="en" href="https://waldjs.eu/en/blog/a">',
    )
    expect(html).toContain(
      '<link rel="alternate" hreflang="x-default" href="https://waldjs.eu/en/blog/a">',
    )
  })

  it('renders nothing without at least two locales', () => {
    expect(alternateLinksHtml(undefined)).toBe('')
    expect(alternateLinksHtml({ en: '/en/blog/a' })).toBe('')
  })
})

describe('rssLinkHtml', () => {
  it('renders an RSS alternate link or nothing', () => {
    expect(rssLinkHtml('/en/blog/rss.xml')).toBe(
      '<link rel="alternate" type="application/rss+xml" title="WaldJS Blog" href="/en/blog/rss.xml">',
    )
    expect(rssLinkHtml(undefined)).toBe('')
  })
})

describe('langSwitchHtml', () => {
  it('renders links to the other language', () => {
    const html = langSwitchHtml('en', { nl: '/blog/a', en: '/en/blog/a' })
    expect(html).toContain('<a id="btn-nl" href="/blog/a" hreflang="nl"')
    expect(html).toContain(
      '<a id="btn-en" class="active" aria-current="true" href="/en/blog/a" hreflang="en"',
    )
    expect(html).toContain(`localStorage.setItem('wald-taal','nl')`)
    expect(html).not.toContain('<button')
  })
})

describe('DUTCH_VISITOR_SCRIPT', () => {
  // Runs the inline script against a fake browser and returns where it sends
  // the visitor, or null when they stay on the English homepage.
  function run({
    saved,
    browser,
    referrer = '',
    storageThrows = false,
  }: {
    saved?: string
    browser: string
    referrer?: string
    storageThrows?: boolean
  }) {
    let target: string | null = null
    const localStorage = {
      getItem: () => {
        if (storageThrows) throw new Error('blocked')
        return saved ?? null
      },
    }
    const location = {
      origin: 'https://waldjs.eu',
      search: '?a=1',
      hash: '#faq',
      replace: (url: string) => {
        target = url
      },
    }
    const body = DUTCH_VISITOR_SCRIPT.replace(/^<script[^>]*>/, '').replace(
      /<\/script>$/,
      '',
    )
    new Function('document', 'localStorage', 'navigator', 'location', body)(
      { referrer },
      localStorage,
      { language: browser },
      location,
    )
    return target
  }

  it('sends a Dutch browser to /nl, keeping query and hash', () => {
    expect(run({ browser: 'nl-NL' })).toBe('/nl?a=1#faq')
    expect(run({ browser: 'nl', storageThrows: true })).toBe('/nl?a=1#faq')
  })

  it('lets a stored choice win over the browser language', () => {
    expect(run({ saved: 'en', browser: 'nl-NL' })).toBeNull()
    expect(run({ saved: 'nl', browser: 'en-US' })).toBe('/nl?a=1#faq')
  })

  it('leaves other languages and navigation within the site alone', () => {
    expect(run({ browser: 'en-US' })).toBeNull()
    expect(run({ browser: 'de-DE' })).toBeNull()
    expect(
      run({ browser: 'nl-NL', referrer: 'https://waldjs.eu/waarom' }),
    ).toBeNull()
  })
})
