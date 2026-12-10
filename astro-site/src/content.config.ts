import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    author: z.string().default('Teo Parashkevov'),
    heroImage: z.string().optional(),
    heroAlt: z.string().optional(),
    math: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const newsletter = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/newsletter' }),
  schema: z.object({
    date: z.coerce.date(),
    window_start: z.string().optional(),
    window_end: z.string().optional(),
    news_count: z.number().int().nonnegative().optional(),
    papers_count: z.number().int().nonnegative().optional(),
    status: z.string().optional(),
    coverage_notes: z.string().optional(),
  }),
});

export const collections = { blog, newsletter };
