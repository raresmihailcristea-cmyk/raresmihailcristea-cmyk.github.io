import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nativecraftapps.com',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
