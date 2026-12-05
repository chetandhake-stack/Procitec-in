import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const knowledge = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: "./src/content/knowledge" }),
  schema: z.object({
    title: z.string(), description: z.string(), category: z.string(),
    tags: z.array(z.string().trim().min(1)).optional(),
    related: z.object({ label: z.string(), href: z.string().startsWith("/") }),
  }),
});

export const collections = { knowledge };
