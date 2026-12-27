<script setup lang="ts">
import { projectsSection } from '../data/content'
import type { Project } from '../data/projects'

defineProps<{ project: Project }>()

const covers: Record<Project['cover'], string> = { plum: 'bg-plum', rust: 'bg-rust', teal: 'bg-teal' }
</script>

<template>
  <article class="flex w-full flex-col overflow-hidden rounded-card border border-ink/10 bg-canvas shadow-card">
    <div class="grain grid h-40 place-items-center px-6" :class="covers[project.cover]" aria-hidden="true">
      <span class="text-center font-serif text-4xl text-white">{{ project.name }}</span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <p class="label mb-2">{{ project.href ? projectsSection.realTag : projectsSection.exampleTag }}</p>
      <h3 class="font-serif text-[22px]">{{ project.name }}</h3>
      <p class="mt-2 leading-relaxed text-ink-muted">{{ project.summary }}</p>
      <ul class="mt-4 flex flex-wrap gap-2" aria-label="Built with">
        <li v-for="item in project.tech" :key="item" class="rounded-full bg-cream px-3 py-1 text-sm">{{ item }}</li>
      </ul>
      <div class="mt-auto pt-6">
        <NuxtLink
          v-if="project.href"
          :to="project.href"
          class="block rounded-button border border-brand py-3 text-center text-brand hover:bg-tint"
        >
          {{ projectsSection.more }}
        </NuxtLink>
        <button
          v-else
          type="button"
          disabled
          class="w-full cursor-not-allowed rounded-button border border-ink/20 py-3 text-ink-muted"
        >
          {{ projectsSection.button }}
        </button>
      </div>
    </div>

    <p v-if="project.price" class="flex items-stretch bg-tint">
      <span class="bg-brand px-5 py-4 text-2xl font-bold text-white">${{ project.price }}</span>
      <span class="self-center px-4 text-sm">{{ projectsSection.priceNote }}</span>
    </p>
  </article>
</template>
