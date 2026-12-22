import { defineConfig } from 'vite';
import { fileURLToPath } from 'url';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      'kokoro-js': fileURLToPath(
        new URL('./node_modules/kokoro-js/dist/kokoro.web.js', import.meta.url)
      )
    }
  }
});
