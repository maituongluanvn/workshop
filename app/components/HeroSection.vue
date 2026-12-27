<script setup lang="ts">
import { hero } from '../data/content'

const tilts = ['-rotate-3', 'rotate-2 sm:translate-y-8', '-rotate-1']
</script>

<template>
  <section class="bg-cream">
    <div class="container-page grid items-center gap-14 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <p class="label inline-block -rotate-2 bg-tint px-3 py-1">{{ hero.label }}</p>
        <h1 class="mt-5 text-[40px] leading-[1.1] md:text-[68px]">
          {{ hero.before }}<span class="bg-linear-to-b from-transparent from-60% to-peach to-60%">{{ hero.highlight }}</span>
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{{ hero.text }}</p>
        <NuxtLink :to="hero.href" class="mt-8 inline-block rounded-button bg-brand px-[26px] py-[14px] text-white hover:bg-brand/90">
          {{ hero.button }}
        </NuxtLink>
      </div>

      <ul class="grid grid-cols-3 gap-3 sm:gap-5">
        <li
          v-for="(note, index) in hero.notes"
          :key="note.label"
          class="relative border border-ink/5 bg-canvas p-3 shadow-card sm:p-5"
          :class="tilts[index]"
        >
          <span class="absolute -top-3 left-1/2 h-6 w-14 -translate-x-1/2 bg-lilac" aria-hidden="true" />
          <p class="mt-2 font-mono text-[10px] uppercase tracking-widest text-ink-muted">{{ note.label }}</p>
          <p class="mt-6 font-serif text-3xl text-brand sm:text-5xl">{{ note.value }}</p>
          <p class="mt-2 text-sm">{{ note.caption }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
