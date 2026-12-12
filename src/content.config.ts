import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per note in src/content/notes/. The file name is the note's id and URL.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    level: z.number().int().min(1).max(5),
    // Position within its level: 1, 2, 3 …
    order: z.number(),
    // Vibrational sublevel within the level. Worked out automatically; set it only to override.
    v: z.number().int().min(0).optional(),
    // ids (file names without .md) of the notes this one uses
    buildsOn: z.array(z.string()).default([]),
    // approximations this note introduces
    assumptions: z.array(z.string()).default([]),
    // "planned" notes show on the map and home page but get no page yet
    // who wrote the note (optional)
    author: z.string().optional(),
    status: z.enum(['written', 'planned']).default('written'),
    updated: z.coerce.date().optional(),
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
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { notes, topics };
