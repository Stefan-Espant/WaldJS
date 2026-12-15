import { describe, it, expect } from 'vitest'
import { SafeHtml } from '@waldjs/runtime'
import { STRINGS, uiFor } from './strings'

describe('uiFor', () => {
  it('exposes every string as SafeHtml in the requested language', () => {
    expect(uiFor('nl').footer.explore).toBeInstanceOf(SafeHtml)
    expect(uiFor('nl').footer.explore.value).toBe('Verken')
    expect(uiFor('en').footer.explore.value).toBe('Explore')
  })

  it('keeps links inside Dutch strings on the Dutch site', () => {
    expect(uiFor('en').why.buildBody.value).toContain('href="/#benchmarks"')
    expect(uiFor('nl').why.buildBody.value).toContain('href="/nl#benchmarks"')
    expect(uiFor('nl').terms.softwareBody.value).toContain(
      'href="https://github.com/',
    )
  })

  it('has no empty translations', () => {
    for (const entries of Object.values(STRINGS)) {
      for (const pair of Object.values(entries) as {
        nl: string
        en: string
      }[]) {
        expect(pair.nl.trim()).not.toBe('')
        expect(pair.en.trim()).not.toBe('')
      }
    }
  })
})
