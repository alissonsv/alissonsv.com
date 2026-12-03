import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import { unified } from '@astrojs/markdown-remark';
import vercel from '@astrojs/vercel';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://alissonsv.com',
  integrations: [mdx(), react(), keystatic(), icon(), sitemap({
    filter: (page) => !new URL(page).pathname.startsWith('/keystatic')
      && !new URL(page).pathname.startsWith('/api/keystatic'),
  })],
  markdown: {
    processor: unified({
      remarkRehype: {
        footnoteLabel: 'Referências:',
        footnoteBackLabel: 'Voltar',
      },
    }),
    shikiConfig: {
      theme: 'github-dark',
    },
  },
  // The injected Keystatic route lives in node_modules, outside Vite's page scan.
  vite: {
    optimizeDeps: {
      include: ['react', 'react-dom/client', 'react/jsx-runtime'],
    },
  },
  // vercel properties
  output: 'static',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});
