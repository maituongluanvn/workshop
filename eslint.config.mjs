import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  // Saved reference pages live only on the owner's machine and are never linted.
  ignores: ['*_files/**', '*.html'],
})
