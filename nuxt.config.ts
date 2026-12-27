import tailwindcss from '@tailwindcss/vite'
import { brand } from './app/data/content'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-28',
  modules: ['@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  typescript: { strict: true },
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: `${brand.name}: ${brand.tagline}`,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: brand.description },
      ],
    },
  },
})
