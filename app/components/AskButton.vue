<script setup lang="ts">
import { contact } from '../data/content'

// "outline" is for the header, so it does not compete with a page's main button.
defineProps<{ outline?: boolean }>()
</script>

<template>
  <a
    :href="contact.href"
    class="inline-block rounded-button border border-brand text-center"
    :class="outline ? 'px-4 py-2 text-sm font-bold text-brand hover:bg-tint' : 'bg-brand px-[26px] py-[14px] text-white hover:bg-brand/90'"
  >
    {{ contact.label }}
  </a>
</template>
