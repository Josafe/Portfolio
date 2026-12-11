import { describe, it } from 'vitest'
import { projects } from '~/data/projects'
import { PROJECT_CATEGORIES, PROJECT_STATUSES, PROJECT_CONTEXTS } from '~/types/project'

const LOCALES = ['ca', 'es', 'en'] as const

function checkNonEmptyString(val: unknown, path: string, slug: string): void {
  if (typeof val !== 'string' || val.trim() === '') {
    throw new Error(`${path}: empty or non-string in project "${slug}"`)
  }
}

describe('projects data validation', () => {
  it('slug is unique and URL-safe', () => {
    const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
    for (const p of projects) {
      if (!slugRegex.test(p.slug)) {
        throw new Error(`slug: "${p.slug}" does not match ^[a-z0-9]+(?:-[a-z0-9]+)*$`)
      }
    }
    const counts = new Map<string, number>()
    for (const p of projects) {
      counts.set(p.slug, (counts.get(p.slug) || 0) + 1)
    }
    const dups = [...counts.entries()].filter(([, c]) => c > 1).map(([s]) => s)
    if (dups.length > 0) {
      throw new Error(`slug: duplicate values ${dups.join(', ')}`)
    }
  })

  it('title has non-empty values for all locales', () => {
    for (const p of projects) {
      for (const loc of LOCALES) {
        const val = p.title[loc]
        if (typeof val !== 'string' || val.trim() === '') {
          throw new Error(`title.${loc}: empty or non-string in project "${p.slug}"`)
        }
      }
    }
  })

  it('description has non-empty values for all locales', () => {
    for (const p of projects) {
      for (const loc of LOCALES) {
        const val = p.description[loc]
        if (typeof val !== 'string' || val.trim() === '') {
          throw new Error(`description.${loc}: empty or non-string in project "${p.slug}"`)
        }
      }
    }
  })

  it('notes (when present) has non-empty arrays for all locales', () => {
    for (const p of projects) {
      if (p.notes === undefined) continue
      for (const loc of LOCALES) {
        const arr = p.notes[loc]
        if (!Array.isArray(arr) || arr.length === 0) {
          throw new Error(`notes.${loc}: missing or empty array in project "${p.slug}"`)
        }
        for (let i = 0; i < arr.length; i++) {
          const item = arr[i]
          if (typeof item !== 'string' || item.trim() === '') {
            throw new Error(`notes.${loc}[${i}]: empty or non-string in project "${p.slug}"`)
          }
        }
      }
    }
  })

  it('category, status, and context are valid', () => {
    for (const p of projects) {
      if (!PROJECT_CATEGORIES.includes(p.category)) {
        throw new Error(`category: "${p.category}" not in PROJECT_CATEGORIES for project "${p.slug}"`)
      }
      if (p.status !== undefined && !PROJECT_STATUSES.includes(p.status)) {
        throw new Error(`status: "${p.status}" not in PROJECT_STATUSES for project "${p.slug}"`)
      }
      if (p.context !== undefined && !PROJECT_CONTEXTS.includes(p.context)) {
        throw new Error(`context: "${p.context}" not in PROJECT_CONTEXTS for project "${p.slug}"`)
      }
    }
  })

  it('links are absolute https URLs', () => {
    for (const p of projects) {
      if (p.links.live !== undefined) {
        let url: URL
        try {
          url = new URL(p.links.live)
        } catch {
          throw new Error(`links.live: invalid URL in project "${p.slug}"`)
        }
        if (url.protocol !== 'https:') {
          throw new Error(`links.live: protocol is "${url.protocol}" instead of https: in project "${p.slug}"`)
        }
      }
      if (p.links.repository !== undefined) {
        let url: URL
        try {
          url = new URL(p.links.repository)
        } catch {
          throw new Error(`links.repository: invalid URL in project "${p.slug}"`)
        }
        if (url.protocol !== 'https:') {
          throw new Error(`links.repository: protocol is "${url.protocol}" instead of https: in project "${p.slug}"`)
        }
      }
    }
  })

  it('order is unique', () => {
    const slugsByOrder = new Map<number, string[]>()
    for (const p of projects) {
      slugsByOrder.set(p.order, [...(slugsByOrder.get(p.order) ?? []), p.slug])
    }
    const dups = [...slugsByOrder.entries()].filter(([, slugs]) => slugs.length > 1)
    if (dups.length > 0) {
      const detail = dups.map(([order, slugs]) => `${order} shared by ${slugs.map((s) => `"${s}"`).join(', ')}`)
      throw new Error(`order: duplicate values ${detail.join('; ')}`)
    }
  })

  it('features has valid arrays for all locales', () => {
    for (const p of projects) {
      if (!p.features) continue
      let caLen = 0
      for (const loc of LOCALES) {
        const arr = p.features[loc]
        if (!Array.isArray(arr)) {
          throw new Error(`features.${loc}: not an array in project "${p.slug}"`)
        }
        if (arr.length < 3 || arr.length > 6) {
          throw new Error(`features.${loc}: ${arr.length} items instead of 3 to 6 in project "${p.slug}"`)
        }
        for (let i = 0; i < arr.length; i++) {
          checkNonEmptyString(arr[i], `features.${loc}[${i}]`, p.slug)
        }
        if (loc !== 'ca') {
          if (arr.length !== caLen) {
            throw new Error(`features.${loc}: length ${arr.length} differs from ca (${caLen}) in project "${p.slug}"`)
          }
        } else {
          caLen = arr.length
        }
      }
    }
  })

  it('techStack has valid entries', () => {
    for (const p of projects) {
      if (!p.techStack) continue
      if (!Array.isArray(p.techStack) || p.techStack.length === 0) {
        throw new Error(`techStack: missing or empty array in project "${p.slug}"`)
      }
      for (let i = 0; i < p.techStack.length; i++) {
        const entry = p.techStack[i]
        checkNonEmptyString(entry.name, `techStack[${i}].name`, p.slug)
        for (const loc of LOCALES) {
          checkNonEmptyString(entry.role[loc], `techStack[${i}].role.${loc}`, p.slug)
        }
      }
    }
  })

  it('metrics has valid entries', () => {
    for (const p of projects) {
      if (!p.metrics) continue
      if (!Array.isArray(p.metrics) || p.metrics.length === 0) {
        throw new Error(`metrics: missing or empty array in project "${p.slug}"`)
      }
      for (let i = 0; i < p.metrics.length; i++) {
        const entry = p.metrics[i]
        checkNonEmptyString(entry.value, `metrics[${i}].value`, p.slug)
        for (const loc of LOCALES) {
          checkNonEmptyString(entry.label[loc], `metrics[${i}].label.${loc}`, p.slug)
        }
      }
    }
  })

  it('diagram has valid fields', () => {
    for (const p of projects) {
      if (!p.diagram) continue
      const d = p.diagram
      checkNonEmptyString(d.src, 'diagram.src', p.slug)
      if (!d.src.startsWith('/')) {
        throw new Error(`diagram.src: does not start with / in project "${p.slug}"`)
      }
      for (const loc of LOCALES) {
        checkNonEmptyString(d.alt[loc], `diagram.alt.${loc}`, p.slug)
      }
    }
  })
})
