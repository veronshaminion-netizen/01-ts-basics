import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '01-ts-basics',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
})
