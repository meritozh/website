import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ base: "./content/posts", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(["design", "development", "life"]),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    excerpt: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: "./content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string().optional(),
    kind: z.enum(["应用", "工具", "组件库"]).default("应用"),
    icon: z.string().default("panels-top-left"),
    tint: z.string().regex(/^#[0-9a-f]{6}$/i).default("#EDF3FF"),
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
  loader: glob({ base: "./content/notes", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    tags: z.array(z.string()),
    mood: z.string().optional(),
    fragment: z.string().optional(),
    continuation: z.string().optional(),
  }),
});

const curatedCollections = defineCollection({
  loader: glob({ base: "./content/collections", pattern: "**/*.md" }),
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
        preview: z.string().optional(),
        note: z.string(),
        url: z.url().optional(),
      }),
    ),
  }),
});

export const collections = { posts, projects, notes, collections: curatedCollections };
