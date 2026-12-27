<script setup lang="ts">
import { faq } from '../data/content'
</script>

<template>
  <section id="faq" class="container-page py-20">
    <h2 class="text-[32px] leading-tight md:text-[52px]">{{ faq.title }}</h2>
    <div class="mt-10 space-y-3">
      <details v-for="item in faq.items" :key="item.question" class="group rounded-card border border-ink/15">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-lg">
          {{ item.question }}
          <span class="text-2xl text-brand transition-transform group-open:rotate-45" aria-hidden="true">+</span>
        </summary>
        <p class="px-6 pb-6 leading-relaxed text-ink-muted">{{ item.answer }}</p>
      </details>
    </div>
  </section>
</template>
