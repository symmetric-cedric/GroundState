// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCallouts from './src/plugins/rehype-callouts.mjs';

export default defineConfig({
  // Change this to your real address once you have a domain.
  site: 'https://ground-state.pages.dev',
  trailingSlash: 'ignore',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [[rehypeKatex, { strict: false }], rehypeCallouts],
  },
});
