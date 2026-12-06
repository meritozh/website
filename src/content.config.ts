import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(["design", "development", "life"]),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    year: z.string(),
    role: z.string(),
    status: z.string(),
    stack: z.array(z.string()),
    cover: z.enum(["orbit", "type", "grid", "wave"]),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    liveUrl: z.url().optional(),
    sourceUrl: z.url().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ base: "./src/content/notes", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    tags: z.array(z.string()),
    mood: z.string().optional(),
  }),
});

const curatedCollections = defineCollection({
  loader: glob({ base: "./src/content/collections", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    category: z.string(),
    cover: z.enum(["blue", "gold", "paper"]),
    items: z.array(
      z.object({
        title: z.string(),
        creator: z.string(),
        note: z.string(),
        url: z.url().optional(),
      }),
    ),
  }),
});

export const collections = { posts, projects, notes, collections: curatedCollections };
