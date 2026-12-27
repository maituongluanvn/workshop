<script setup lang="ts">
import { notFound } from './data/content'
</script>

<template>
  <SiteHeader />
  <main class="container-page py-24">
    <h1 class="text-[40px] leading-tight md:text-[52px]">{{ notFound.title }}</h1>
    <p class="mt-4 text-ink-muted">{{ notFound.text }}</p>
    <a href="/" class="mt-6 inline-block text-brand underline">{{ notFound.link }}</a>
  </main>
  <SiteFooter />
</template>
