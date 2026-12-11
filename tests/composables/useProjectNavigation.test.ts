import { describe, it, expect } from 'vitest'
import type { Project } from '~/types/project'
import { hasProjectDetail, getProjectNavigation } from '~/composables/useProjectNavigation'

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  slug: 'test',
  title: { ca: 'Test', es: 'Test', en: 'Test' },
  description: { ca: 'Desc', es: 'Desc', en: 'Desc' },
  category: 'web',
  technologies: [],
  featured: false,
  order: 1,
  links: {},
  ...overrides
})

const withDetail = (fields: Partial<Project> = {}): Project =>
  makeProject({ features: { ca: ['F'], es: ['F'], en: ['F'] }, ...fields })

describe('hasProjectDetail', () => {
  it('returns true when only features is present', () => {
    expect(hasProjectDetail(makeProject({ features: { ca: ['F'], es: ['F'], en: ['F'] } }))).toBe(true)
  })
  it('returns true when only techStack is present', () => {
    expect(hasProjectDetail(makeProject({ techStack: [{ name: 'Nuxt', role: { ca: 'R', es: 'R', en: 'R' } }] }))).toBe(true)
  })
  it('returns true when only metrics is present', () => {
    expect(hasProjectDetail(makeProject({ metrics: [{ value: '1', label: { ca: 'L', es: 'L', en: 'L' } }] }))).toBe(true)
  })
  it('returns true when only diagram is present', () => {
    expect(hasProjectDetail(makeProject({ diagram: { src: '/img.png', alt: { ca: 'A', es: 'A', en: 'A' } } }))).toBe(true)
  })
  it('returns false when no detail fields are present', () => {
    expect(hasProjectDetail(makeProject())).toBe(false)
  })
})

describe('getProjectNavigation', () => {
  // 'a', 'x' and 'e' have no detail; 'x' sits between two projects with detail.
  const projects = [
    makeProject({ slug: 'a', order: 1 }),
    withDetail({ slug: 'b', order: 2 }),
    makeProject({ slug: 'x', order: 3 }),
    withDetail({ slug: 'c', order: 4 }),
    withDetail({ slug: 'd', order: 5 }),
    makeProject({ slug: 'e', order: 6 })
  ]

  it('returns null previous for the first project with detail', () => {
    const nav = getProjectNavigation(projects, 'b')
    expect(nav.current?.slug).toBe('b')
    expect(nav.previous).toBeNull()
    expect(nav.next?.slug).toBe('c')
  })

  it('returns both neighbours for a middle project', () => {
    const nav = getProjectNavigation(projects, 'c')
    expect(nav.current?.slug).toBe('c')
    expect(nav.previous?.slug).toBe('b')
    expect(nav.next?.slug).toBe('d')
  })

  it('returns null next for the last project with detail', () => {
    const nav = getProjectNavigation(projects, 'd')
    expect(nav.current?.slug).toBe('d')
    expect(nav.previous?.slug).toBe('c')
    expect(nav.next).toBeNull()
  })

  it('returns null for both neighbours when there is a single project with detail', () => {
    const nav = getProjectNavigation([makeProject({ slug: 'a' }), withDetail({ slug: 'only' })], 'only')
    expect(nav.current?.slug).toBe('only')
    expect(nav.previous).toBeNull()
    expect(nav.next).toBeNull()
  })

  it('returns all null for an unknown slug', () => {
    const nav = getProjectNavigation(projects, 'unknown')
    expect(nav.current).toBeNull()
    expect(nav.previous).toBeNull()
    expect(nav.next).toBeNull()
  })

  it('returns all null for a project without detail', () => {
    const nav = getProjectNavigation(projects, 'x')
    expect(nav.current).toBeNull()
    expect(nav.previous).toBeNull()
    expect(nav.next).toBeNull()
  })

  it('skips projects without detail as neighbours', () => {
    expect(getProjectNavigation(projects, 'b').next?.slug).toBe('c')
    expect(getProjectNavigation(projects, 'c').previous?.slug).toBe('b')
  })

  it('keeps the order of the given list', () => {
    const reversed = [...projects].reverse()
    const nav = getProjectNavigation(reversed, 'c')
    expect(nav.previous?.slug).toBe('d')
    expect(nav.next?.slug).toBe('b')
  })
})
