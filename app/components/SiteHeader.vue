<script setup lang="ts">
import { announcement, brand, nav } from '../data/content'

const open = ref(false)
const toggle = useTemplateRef('toggle')

function closeOnEscape() {
  if (!open.value) return
  open.value = false
  toggle.value?.focus()
}
</script>

<template>
  <a :href="announcement.href" class="block bg-banner px-5 py-2 text-center text-sm font-bold">
    {{ announcement.text }} <span aria-hidden="true">→</span>
  </a>

  <header class="sticky top-0 z-10 border-b border-ink/10 bg-canvas" @keydown.esc="closeOnEscape">
    <div class="container-page flex h-16 items-center justify-between gap-6">
      <a href="/" class="flex items-center gap-2 font-serif text-2xl text-brand">
        <span class="size-4 -rotate-12 rounded-[3px] bg-brand" aria-hidden="true" />
        {{ brand.name }}
      </a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
        <a v-for="item in nav" :key="item.href" :href="item.href" class="text-[15px] font-bold hover:text-brand">
          {{ item.label }}
        </a>
        <AskButton outline />
      </nav>

      <button
        ref="toggle"
        type="button"
        class="rounded-button border border-ink/20 px-4 py-2 text-sm font-bold md:hidden"
        :aria-expanded="open"
        aria-controls="phone-menu"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'Menu' }}
      </button>
    </div>

    <nav v-show="open" id="phone-menu" class="border-t border-ink/10 md:hidden" aria-label="Phone">
      <a
        v-for="item in nav"
        :key="item.href"
        :href="item.href"
        class="container-page block py-3 font-bold"
        @click="open = false"
      >
        {{ item.label }}
      </a>
      <div class="container-page py-3">
        <AskButton outline />
      </div>
    </nav>
  </header>
</template>
