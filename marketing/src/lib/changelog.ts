import type { Locale } from './head'
import { bilingualHtml } from './strings'

export type ChangelogEntry = { slug: string; data: Record<string, unknown> }

function entryDate(entry: ChangelogEntry): Date {
  const value = entry.data.date
  const date = value instanceof Date ? value : new Date(String(value))
  if (Number.isNaN(date.getTime()))
    throw new Error(`changelog/${entry.slug}.md: invalid "date"`)
  return date
}

export function isoDate(entry: ChangelogEntry): string {
  return entryDate(entry).toISOString().slice(0, 10)
}

export function changelogDateLabel(
  entry: ChangelogEntry,
  locale: Locale,
): string {
  return new Intl.DateTimeFormat(locale === 'nl' ? 'nl-NL' : 'en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(entryDate(entry))
}

export function changelogDateHtml(entry: ChangelogEntry): string {
  return bilingualHtml({
    nl: changelogDateLabel(entry, 'nl'),
    en: changelogDateLabel(entry, 'en'),
  })
}

export function changelogDescription(
  entry: ChangelogEntry,
  locale: Locale,
): string {
  const description = entry.data.description as
    Partial<Record<Locale, string>> | undefined
  const text = description?.[locale]
  if (!text)
    throw new Error(
      `changelog/${entry.slug}.md: missing "description.${locale}"`,
    )
  return text
}
