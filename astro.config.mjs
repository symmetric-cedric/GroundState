// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCallouts from './src/plugins/rehype-callouts.mjs';

export default defineConfig({
  // The site's public address. Change it when you add your own domain.
  site: 'https://ground-state-chemistry.cedricpoon310.workers.dev',
  trailingSlash: 'ignore',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { strict: false }], rehypeCallouts],
    }),
  },
});
