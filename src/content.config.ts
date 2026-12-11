import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";
import { desks, labels, neighborhoods } from "../site.config.mjs";

const deskSlugs = desks.map((desk) => desk.slug) as [string, ...string[]];
const labelSlugs = Object.keys(labels) as [string, ...string[]];
const placeSlugs = neighborhoods.map((place) => place.slug) as [string, ...string[]];

function asDateString(value: unknown) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (value == null) return "";
  return String(value).slice(0, 10);
}

const dateString = z.preprocess(asDateString, z.string());

const publicRecord = z
  .object({
    source_title: z.string().optional().default(""),
    source_id: z.string().optional().default(""),
    direct_link: z.string().optional().default(""),
    deadline_date: dateString.optional().default(""),
    deadline_time: z.string().optional().default(""),
    deadline_location: z.string().optional().default(""),
  })
  .optional();

const stories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/stories" }),
  schema: z.object({
    title: z.string(),
    dek: z.string().optional().default(""),
    date: dateString,
    updated: dateString.optional().default(""),
    author: z.string().optional().default(""),
    desk: z.enum(deskSlugs),
    tags: z.array(z.string()).optional().default([]),
    neighborhoods: z.array(z.enum(placeSlugs)).optional().default([]),
    label: z.enum(labelSlugs),
    image: z.string().optional().default(""),
    image_alt: z.string().optional().default(""),
    image_credit: z.string().optional().default(""),
    public_record: publicRecord,
    draft: z.boolean().optional().default(false),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/authors" }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional().default(""),
    bio: z.string().optional().default(""),
    email: z.string().optional().default(""),
    photo: z.string().optional().default(""),
  }),
});

const community = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/community" }),
  schema: z.object({
    title: z.string(),
    date: dateString,
    submitter: z.string().optional().default(""),
    tags: z.array(z.string()).optional().default([]),
    neighborhoods: z.array(z.enum(placeSlugs)).optional().default([]),
    draft: z.boolean().optional().default(false),
  }),
});

const records = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/records" }),
  schema: z.object({
    name: z.string(),
    status: z.string().optional().default(""),
    last_update: dateString.optional().default(""),
    source_url: z.string().optional().default(""),
    notes: z.string().optional().default(""),
  }),
});

export const collections = { stories, authors, community, records };
