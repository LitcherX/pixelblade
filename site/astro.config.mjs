import svelte from '@astrojs/svelte';
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [svelte()],
  trailingSlash: 'never',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
