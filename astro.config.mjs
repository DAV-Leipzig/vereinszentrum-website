import { defineConfig } from 'astro/config';

// Führende Domain. kletterkraftwerk-leipzig.de leitet per .htaccess hierher um.
export default defineConfig({
  site: 'https://vereinszentrum-leipzig.de',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
