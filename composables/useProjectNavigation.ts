import type { Project } from '~/types/project'
import { useProjects } from '~/composables/useProjects'

export function hasProjectDetail(project: Project): boolean {
  return Boolean(
    project.features ||
    project.techStack ||
    project.metrics ||
    project.diagram
  )
}

export function getProjectNavigation(
  projects: readonly Project[],
  slug: string
): { current: Project | null; previous: Project | null; next: Project | null } {
  const detailProjects = projects.filter(hasProjectDetail)
  const currentIndex = detailProjects.findIndex((p) => p.slug === slug)

  if (currentIndex === -1) {
    return { current: null, previous: null, next: null }
  }

  const current = detailProjects[currentIndex]
  const previous = currentIndex > 0 ? detailProjects[currentIndex - 1] : null
  const next = currentIndex < detailProjects.length - 1 ? detailProjects[currentIndex + 1] : null

  return { current, previous, next }
}

export function useProjectNavigation(slug: string) {
  return getProjectNavigation(useProjects(), slug)
}
