<script setup lang="ts">
import { ticker } from '../data/content'

const paused = ref(false)
</script>

<template>
  <div class="flex items-center border-y border-ink/10">
    <p class="sr-only">{{ ticker.join(', ') }}</p>
    <div class="flex-1 overflow-hidden py-3" aria-hidden="true">
      <!-- The list is repeated so that moving by half of the width loops without a gap. -->
      <div class="flex w-max animate-ticker motion-reduce:animate-none" :class="{ '[animation-play-state:paused]': paused }">
        <template v-for="copy in 4" :key="copy">
          <span v-for="phrase in ticker" :key="phrase" class="label whitespace-nowrap px-6 text-ink-muted">
            {{ phrase }} <span class="pl-10">·</span>
          </span>
        </template>
      </div>
    </div>
    <button
      type="button"
      class="label self-stretch border-l border-ink/10 px-4 motion-reduce:hidden"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      {{ paused ? 'Play' : 'Pause' }}
    </button>
  </div>
</template>
