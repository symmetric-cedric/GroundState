import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per note in src/content/notes/. The file name is the note's id and URL.
// A note with nothing written below its frontmatter yet shows as "not written yet".
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    level: z.number().int().min(1).max(5),
    // Position within its level: 1, 2, 3 …
    order: z.number(),
    // Vibrational sublevel within the level. Worked out automatically; set it only to override.
    v: z.number().int().min(0).optional(),
    // ids (file names without .md) of the notes a reader should know first
    prerequisites: z.array(z.string()).default([]),
  }),
});

// "Spectral lines": topic reads outside the derivation chain.
const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    title: z.string(),
    teaser: z.string(),
    // ids of the notes the topic draws on
    drawsOn: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notes, topics };
