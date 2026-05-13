import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const metricSchema = z.object({
  value: z.string(),
  label: z.string(),
  trend: z.enum(['up', 'neutral']).optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    url: z.string(),
    description: z.string(),
    objective: z.string(),
    solution: z.string(),
    impact: z.string(),
    metrics: z.array(metricSchema),
    technologies: z.array(z.string()),
    tags: z.array(z.string()),
    image: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number(),
    date: z.date(),
  }),
});

const aiProjects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ai-projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    description: z.string(),
    architecture: z.array(z.string()),
    technologies: z.array(z.string()),
    metrics: z.array(metricSchema),
    tags: z.array(z.string()),
    order: z.number(),
  }),
});

export const collections = { projects, 'ai-projects': aiProjects };
