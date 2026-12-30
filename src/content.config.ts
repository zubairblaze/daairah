import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const DISCIPLINES = ['Branding', 'Packaging', 'Campaigns', 'Social', 'Film & animation', 'Web', 'Performance'] as const;

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      client: z.string(),
      title: z.string(),
      summary: z.string(),
      tags: z.array(z.enum(DISCIPLINES)),
      services: z.array(z.string()).default([]),
      /** Leave out for a text-only case study: it gets a type-led cover instead. */
      cover: image().optional(),
      coverAlt: z.string().default(''),
      /** CSS object-position for crops of wide covers, e.g. "30% 50%". */
      coverPos: z.string().default('50% 50%'),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      bg: z.string(),
      fg: z.string(),
      order: z.number(),
      caseStudy: z.boolean().default(false),
      industry: z.string().optional(),
      market: z.string().optional(),
      year: z.string().optional(),
      result: z.string().optional(),
      quote: z.object({ text: z.string(), by: z.string() }).optional(),
      /** Set to feature the case study in the homepage hero circle: one short line, e.g. "Brand positioning and e-commerce launch". */
      heroLine: z.string().optional(),
      steps: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      /** Text-only case studies: headline, timeline, big figures, and strategy / results lists. */
      headline: z.string().optional(),
      timeline: z.string().optional(),
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      strategy: z.array(z.string()).default([]),
      outcomes: z.array(z.string()).default([]),
    }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      short: z.string(),
      lead: z.string(),
      order: z.number(),
      image: image(),
      imageAlt: z.string(),
      chips: z.array(z.string()),
      included: z.array(z.string()),
      related: z.array(z.enum(DISCIPLINES)),
    }),
});

export const collections = { work, services };
