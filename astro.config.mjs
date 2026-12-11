import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// Project-repo Pages URL. If you add a custom domain (or rename the repo to
// `ximemira.github.io`), set `base: '/'` and update `site`.
export default defineConfig({
  site: 'https://ximemira.github.io',
  base: '/XM-Portfolio',
  trailingSlash: 'always',
  integrations: [react(), mdx()],
});
