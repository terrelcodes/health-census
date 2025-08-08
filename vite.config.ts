import type { UserConfig } from 'vite'

export default {
  base: '/',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
  },
} satisfies UserConfig