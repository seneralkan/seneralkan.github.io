import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    year: z.number(),
    repo: z.string().url().optional(),
    url: z.string().url().optional(),
    // Demo image from the repo, shown framed on the project page.
    image: z.string().url().optional(),
    imageAlt: z.string().optional(),
    // Display size in CSS px; sets the aspect ratio and caps the width.
    imageWidth: z.number().optional(),
    imageHeight: z.number().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

export const collections = { posts, projects };
