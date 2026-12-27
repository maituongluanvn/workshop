<script setup lang="ts">
import { steps } from '../data/content'

const fills = ['bg-lilac', 'bg-mint', 'bg-peach']
</script>

<template>
  <section id="how" class="bg-cream py-20">
    <div class="container-page">
      <h2 class="text-[32px] leading-tight md:text-[52px]">{{ steps.title }}</h2>
      <p class="mt-3 text-ink-muted">{{ steps.text }}</p>
      <ol class="mt-10 grid gap-6 md:grid-cols-3">
        <li v-for="(step, index) in steps.items" :key="step.title" class="rounded-panel p-7" :class="fills[index]">
          <span class="grid size-10 place-items-center rounded-full bg-brand font-bold text-white" aria-hidden="true">
            {{ index + 1 }}
          </span>
          <h3 class="mt-6 text-[28px] font-bold leading-tight">{{ step.title }}</h3>
          <p class="mt-3 leading-relaxed">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
