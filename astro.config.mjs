import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://noahslens.com',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  image: {
    // Large source photographs are expected. Allow sharp enough pixels for 4K+ originals.
    service: { entrypoint: 'astro/assets/services/sharp', config: { limitInputPixels: false } },
  },
  devToolbar: { enabled: false },
});
