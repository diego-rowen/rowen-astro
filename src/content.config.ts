import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const image = z.object({
  src: z.string(),
  src800: z.string(),
  width: z.number(),
  height: z.number(),
  alt: z.string().default(""),
});

const proyectos = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/proyectos" }),
  schema: z.object({
    title: z.string(),
    year: z.string(),
    location: z.string(),
    tags: z.array(z.string()),
    subtitle: z.string(),
    description: z.array(z.string()),
    seoTitle: z.string(),
    seoDescription: z.string(),
    cover: image,
    gallery: z.array(z.array(image)),
    testimonial: z
      .object({ quote: z.string(), name: z.string(), role: z.string() })
      .nullable(),
    related: z.array(z.string()),
    /** Posición en el listado (la del CMS de Webflow). */
    order: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "*.json", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    category: z.string(),
    date: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    cover: image,
    intro: z.string(),
    bodyImage: image,
    caption: z.string(),
    body: z.string(),
    conclusion: z.string(),
    related: z.array(z.string()),
    relatedHeading: z.string(),
    relatedSub: z.string(),
  }),
});

export const collections = { proyectos, blog };
