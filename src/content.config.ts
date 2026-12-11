import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const desks = [
  'city-council',
  'public-safety',
  'schools',
  'growth-housing',
  'business',
  'transportation',
  'records',
  'opinion',
] as const;

const labels = ['original-reporting', 'press-release', 'community-submission', 'sponsor', 'sample'] as const;

const story = z.object({
  title: z.string(),
  dek: z.string(),
  date: z.coerce.date(),
  author: z.string(),
  desk: z.enum(desks),
  neighborhoods: z.array(z.string()).default([]),
  label: z.enum(labels),
  source_documents: z
    .array(
      z.object({
        title: z.string(),
        url: z.string(),
      }),
    )
    .default([]),
  image: z.string().optional(),
  draft: z.boolean().default(false),
  sample: z.boolean().default(false),
});

const author = z.object({
  name: z.string(),
  role: z.string(),
  bio: z.string(),
  email: z.string().optional().default(''),
  draft: z.boolean().default(false),
});

const community = z.object({
  title: z.string(),
  date: z.coerce.date(),
  kind: z.enum(['event', 'announcement', 'letter']).default('announcement'),
  draft: z.boolean().default(false),
});

export const collections = {
  stories: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/stories' }),
    schema: story,
  }),
  authors: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/authors' }),
    schema: author,
  }),
  community: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/community' }),
    schema: community,
  }),
};
