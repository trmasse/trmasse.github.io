import { defineCollection, z } from 'astro:content';

// One file per course in src/content/courses/*.md.
// `body` (the markdown below the frontmatter) becomes the course detail page.
const courses = defineCollection({
  type: 'content',
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(), // short summary shown on the course card
      thumbnail: z.string(), // path under /media/courses, e.g. "/media/courses/my-course.jpg"
      tags: z.array(z.string()).default([]),
      level: z.string().optional(), // e.g. "Beginner", "Intermediate"
      ctaLabel: z.string().default('View Course'), // label for the external button on the detail page (only shown if ctaUrl is set)
      ctaUrl: z.string().url().optional(), // set to add an external link button on the detail page, e.g. to a live app
      order: z.number().default(0), // lower numbers appear first in the grid
      draft: z.boolean().default(false), // set true to hide from the site without deleting the file
    }),
});

// One file per project in src/content/videos/*.md.
// `body` (the markdown below the frontmatter) becomes the project detail page.
const videos = defineCollection({
  type: 'content',
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(), // short summary shown on the project card
      thumbnail: z.string(), // path under /media/videos, e.g. "/media/videos/my-project.jpg"
      role: z.string(), // e.g. "Editor", "Colorist", "Co-Host & Producer"
      tags: z.array(z.string()).default([]),
      embed: z
        .object({
          // "placeholder" renders a labeled "video coming soon" box — swap to
          // youtube/vimeo/file/audio and add a url once the real media is ready.
          // Use "audio" for podcast episodes (url points to an mp3 under /media).
          type: z.enum(['youtube', 'vimeo', 'file', 'audio', 'placeholder']).default('placeholder'),
          url: z.string().optional(),
        })
        .default({ type: 'placeholder' }),
      order: z.number().default(0), // lower numbers appear first in the grid
      draft: z.boolean().default(false), // set true to hide from the site without deleting the file
    }),
});

export const collections = { courses, videos };
