<script setup lang="ts">
import { projectsSection } from './data/content'
import { projects } from './data/projects'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <PhraseTicker />

    <section id="projects" class="container-page py-20">
      <p class="label">{{ projectsSection.label }}</p>
      <h2 class="mt-3 text-[32px] leading-tight md:text-[52px]">{{ projectsSection.title }}</h2>
      <p class="mt-3 text-ink-muted">{{ projectsSection.note }}</p>
      <ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="project in projects" :key="project.name" class="flex">
          <ProjectCard :project="project" />
        </li>
      </ul>
    </section>

    <HowItWorks />
    <FaqList />
  </main>
  <SiteFooter />
</template>
