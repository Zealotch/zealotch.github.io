import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    tagline: z.string().min(1),
    story: z.string().min(1),
    problemSolved: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    version: z.string().min(1).optional(),
    repoUrl: z.url(),
    releaseUrl: z.url().optional(),
    media: z.string().startsWith('/media/').optional(),
    highlights: z.array(z.string().min(1)).min(1),
    order: z.number().int().min(1),
  }),
});

export const collections = { projects };
