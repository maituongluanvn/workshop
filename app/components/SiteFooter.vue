<script setup lang="ts">
import { brand, footer, nav } from '../data/content'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-night py-14 text-white">
    <div class="container-page flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
      <div>
        <p class="font-serif text-2xl">{{ brand.name }}</p>
        <p class="mt-2 text-white/75">{{ footer.text }}</p>
      </div>
      <nav class="flex flex-wrap gap-6" aria-label="Footer">
        <a v-for="item in nav" :key="item.href" :href="item.href" class="hover:underline">{{ item.label }}</a>
      </nav>
    </div>
    <p class="container-page mt-10 text-sm text-white/60">© {{ year }} {{ brand.name }}</p>
  </footer>
</template>
