// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeCallouts from './src/plugins/rehype-callouts.mjs';
import rehypeImageSize from './src/plugins/rehype-image-size.mjs';
import remarkDerivations from './src/plugins/remark-derivations.mjs';

export default defineConfig({
  // The site's public address. Change it when you add your own domain.
  site: 'https://ground-state-chemistry.cedricpoon310.workers.dev',
  trailingSlash: 'ignore',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkDerivations],
      rehypePlugins: [[rehypeKatex, { strict: false }], rehypeCallouts, rehypeImageSize],
    }),
  },
});
