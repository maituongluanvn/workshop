<script setup lang="ts">
import { assistant, brand, contact } from '../data/content'

useSeoMeta({ title: `${assistant.seoTitle}: ${brand.name}`, description: assistant.description })
</script>

<template>
  <div>
    <section class="bg-cream">
      <div class="container-page py-16 md:py-24">
        <p class="label">{{ assistant.label }}</p>
        <h1 class="mt-4 text-[40px] leading-[1.1] md:text-[68px]">{{ assistant.title }}</h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">{{ assistant.intro }}</p>
        <AskButton class="mt-8" />
      </div>
    </section>

    <div class="container-page max-w-3xl space-y-14 py-16">
      <section v-for="part in [assistant.problem, assistant.audience]" :key="part.title">
        <h2 class="text-[32px] leading-tight">{{ part.title }}</h2>
        <p class="mt-4 text-lg leading-relaxed">{{ part.text }}</p>
      </section>

      <section>
        <h2 class="text-[32px] leading-tight">{{ assistant.features.title }}</h2>
        <ul class="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
          <li v-for="item in assistant.features.items" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section>
        <h2 class="text-[32px] leading-tight">{{ assistant.needs.title }}</h2>
        <ul class="mt-4 space-y-3 text-lg leading-relaxed">
          <li v-for="item in assistant.needs.items" :key="item" class="flex gap-3">
            <span class="text-brand" aria-hidden="true">✓</span>{{ item }}
          </li>
        </ul>
        <p class="mt-6 text-ink-muted">{{ assistant.needs.costs }}</p>
        <ul class="mt-2 flex flex-wrap gap-6">
          <li v-for="link in assistant.needs.links" :key="link.href">
            <a :href="link.href" class="text-brand underline">{{ link.label }}</a>
          </li>
        </ul>
      </section>

      <section class="rounded-panel bg-tint p-7">
        <AskButton />
        <p class="mt-4">{{ contact.next }}</p>
        <p class="mt-2">{{ contact.orWrite }} <span class="font-bold break-all select-all">{{ contact.address }}</span></p>
      </section>
    </div>
  </div>
</template>
