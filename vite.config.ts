import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // relative asset paths so it works under a GitHub Pages /repo/ subpath
  plugins: [svelte()],
  build: {
    rollupOptions: {
      input: { main: 'index.html', preview: 'preview.html' },
    },
  },
})
