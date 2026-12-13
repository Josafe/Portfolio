<script setup lang="ts">
import type { Project } from '~/types/project'
import { useI18n } from '#imports'
import { useLocalized } from '~/composables/useLocalized'
import { useProjectNavigation } from '~/composables/useProjectNavigation'

const route = useRoute()
const slug = route.params.slug as string

const { t } = useI18n()
const localize = useLocalized()
const localePath = useLocalePath()

const { current, previous, next } = useProjectNavigation(slug)

if (!current) {
  throw createError({ statusCode: 404, fatal: true })
}

const project = current as Project

const statusClasses: Record<string, string> = {
  live: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
  'in-development': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  experimental: 'border-sky-400/30 bg-sky-400/10 text-sky-300'
}

const linkClasses =
  'inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition-colors duration-200 ease-out hover:border-slate-500 hover:text-white'
</script>

<template>
  <article class="mx-auto max-w-3xl">
    <NuxtLink
      :to="localePath('/projects')"
      class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-400 transition-colors duration-200 ease-out hover:text-white"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4 shrink-0" aria-hidden="true">
        <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
      </svg>
      {{ t('projectDetail.backToProjects') }}
    </NuxtLink>

    <header :style="{ viewTransitionName: `project-${slug}` }" class="mt-8 border-b border-slate-800 pb-10">
      <span
        v-if="project.status"
        :class="['inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium', statusClasses[project.status]]"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
        {{ t(`projects.status.${project.status}`) }}
      </span>
      <h1 class="mt-5 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
        {{ localize(project.title) }}
      </h1>
      <p class="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
        {{ localize(project.description) }}
      </p>
    </header>

    <section v-if="project.features" class="mt-12" aria-labelledby="features-heading">
      <h2 id="features-heading" class="text-sm font-semibold uppercase tracking-wider text-brand-300">
        {{ t('projectDetail.features') }}
      </h2>
      <ul class="mt-6 space-y-4">
        <li v-for="(feature, index) in localize(project.features)" :key="index" class="flex gap-4 leading-relaxed text-slate-300">
          <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
          <span>{{ feature }}</span>
        </li>
      </ul>
    </section>

    <section v-if="project.techStack" class="mt-14" aria-labelledby="technologies-heading">
      <h2 id="technologies-heading" class="text-sm font-semibold uppercase tracking-wider text-brand-300">
        {{ t('projectDetail.technologies') }}
      </h2>
      <dl class="mt-6 divide-y divide-slate-800 border-y border-slate-800">
        <div v-for="tech in project.techStack" :key="tech.name" class="group grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
          <dt class="font-medium text-white inline-block transition-transform duration-200 ease-out motion-reduce:transition-none motion-safe:group-hover:-translate-y-0.5">{{ tech.name }}</dt>
          <dd class="text-slate-400">{{ localize(tech.role) }}</dd>
        </div>
      </dl>
    </section>

    <section v-if="project.metrics" class="mt-14" aria-labelledby="metrics-heading">
      <h2 id="metrics-heading" class="text-sm font-semibold uppercase tracking-wider text-brand-300">
        {{ t('projectDetail.metrics') }}
      </h2>
      <dl class="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
        <div v-for="(metric, index) in project.metrics" :key="index" class="flex flex-col border-t border-slate-800 pt-4">
          <dt class="order-2 mt-2 text-sm leading-snug text-slate-400">{{ localize(metric.label) }}</dt>
          <dd class="order-1 text-4xl font-semibold tabular-nums tracking-tight text-white lg:text-5xl">{{ metric.value }}</dd>
        </div>
      </dl>
    </section>

    <figure v-if="project.diagram" class="mt-14">
      <img
        :src="project.diagram.src"
        :alt="localize(project.diagram.alt)"
        class="w-full rounded-xl border border-slate-800 bg-slate-900/40 object-contain"
        loading="lazy"
      />
    </figure>

    <div v-if="project.links.repository || project.links.live" class="mt-14 flex flex-wrap gap-3">
      <a
        v-if="project.links.repository"
        :href="project.links.repository"
        target="_blank"
        rel="noopener noreferrer"
        :class="linkClasses"
      >
        <svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0 fill-current" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.79.61-3.38-1.34-3.38-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.04 1.53 1.04.89 1.52 2.33 1.08 2.9.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.26.1-2.62 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8a9.56 9.56 0 0 1 2.5.34c1.91-1.3 2.75-1.02 2.75-1.02.55 1.36.2 2.37.1 2.62.64.7 1.03 1.6 1.03 2.68 0 3.86-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85 0 1.34-.01 2.43-.01 2.75 0 .27.18.59.69.49A10.02 10.02 0 0 0 22 12c0-5.52-4.48-10-10-10z" />
        </svg>
        {{ t('projectCard.repository') }}
      </a>
      <a
        v-if="project.links.live"
        :href="project.links.live"
        target="_blank"
        rel="noopener noreferrer"
        :class="linkClasses"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-4 w-4 shrink-0" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
        </svg>
        {{ t('projectCard.live') }}
      </a>
    </div>

    <nav
      v-if="previous || next"
      :aria-label="`${t('projectDetail.previous')} / ${t('projectDetail.next')}`"
      class="mt-16 grid gap-4 border-t border-slate-800 pt-8 sm:grid-cols-2"
    >
      <NuxtLink
        v-if="previous"
        :to="localePath(`/projects/${previous.slug}`)"
        class="group flex flex-col gap-1 rounded-lg py-2"
      >
        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">{{ t('projectDetail.previous') }}</span>
        <span class="font-medium text-slate-200 transition-colors duration-200 ease-out group-hover:text-white">{{ localize(previous.title) }}</span>
      </NuxtLink>
      <span v-else class="hidden sm:block" aria-hidden="true" />
      <NuxtLink
        v-if="next"
        :to="localePath(`/projects/${next.slug}`)"
        class="group flex flex-col gap-1 rounded-lg py-2 sm:items-end sm:text-right"
      >
        <span class="text-xs font-medium uppercase tracking-wider text-slate-500">{{ t('projectDetail.next') }}</span>
        <span class="font-medium text-slate-200 transition-colors duration-200 ease-out group-hover:text-white">{{ localize(next.title) }}</span>
      </NuxtLink>
    </nav>
  </article>
</template>
