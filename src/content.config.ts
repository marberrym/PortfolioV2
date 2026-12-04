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

const topic = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:[ -][a-z0-9]+)*$/i);

const blog = defineCollection({
  loader: glob({
    pattern: '*.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry,
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().trim().min(1),
        description: z.string().trim().min(1),
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        date: z.iso.date(),
        updated: z.iso.date().optional(),
        draft: z.boolean(),
        category: topic,
        tags: z.array(topic).min(1),
        cover: z
          .object({ image: image(), alt: z.string().trim().min(1) })
          .optional(),
        featured: z.boolean().default(false),
      })
      .refine(({ date, updated }) => !updated || updated >= date, {
        path: ['updated'],
        message: 'The update date must follow or match the publication date.',
      }),
});

export const collections = { caseStudies, blog };
