import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const caseStudies = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    date: z.iso.date(),
    timeframe: z.string().trim().min(1).optional(),
    workPeriodEnd: z.string().regex(/^\d{4}(?:-(?:0[1-9]|1[0-2]))?$/),
    tags: z.array(z.string().trim().min(1)).min(1),
    status: z.enum(['draft', 'published']),
  }),
});

export const collections = { caseStudies };
