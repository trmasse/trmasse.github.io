# Portfolio

A personal portfolio built with [Astro](https://astro.build), TypeScript, and Tailwind CSS,
showcasing two sections: **Learning Courses** and **Video Editing**.

Content lives in plain markdown files. You add or edit a course or video project by
creating/editing **one file** — you never need to touch layout or component code.

## Getting started

Requires [Node.js](https://nodejs.org) 18.17+.

```bash
npm install
npm run dev
```

The site runs at **http://localhost:4321**.

Other commands:

```bash
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run check     # type-check the project (content frontmatter included)
```

## Project structure

```
src/
  content/
    config.ts         # schema (required fields) for courses & videos
    courses/*.md       # one file per course
    videos/*.md         # one file per video project
  components/          # CourseCard, VideoCard, VideoEmbed, Header, Footer, etc.
  layouts/              # BaseLayout (site shell), DetailLayout (detail-page template)
  pages/
    index.astro         # home page (hero, About, Contact)
    courses/            # /courses grid + /courses/[slug] detail pages
    video-editing/       # /video-editing grid + /video-editing/[slug] detail pages
  styles/global.css     # design tokens (colors, radius, font) + dark mode
public/
  media/
    courses/            # course thumbnails
    videos/              # video project thumbnails
    site/                 # hero/about photos
  favicon.svg
```

## Adding a new course

1. Duplicate an existing file in `src/content/courses/`, e.g.:
   ```bash
   cp src/content/courses/example-intro-course.md src/content/courses/my-new-course.md
   ```
2. Add a thumbnail image to `public/media/courses/` (see **Asset dimensions** below for
   the required size). You can start with one of the existing placeholder SVGs and
   replace it later.
3. Edit the frontmatter at the top of `my-new-course.md`:

   | Field | Required | Notes |
   |---|---|---|
   | `title` | yes | Course title |
   | `description` | yes | One or two sentences shown on the course card |
   | `thumbnail` | yes | Path under `/media/courses/...` |
   | `tags` | no | List of short labels, e.g. `["Beginner", "Marketing"]` |
   | `level` | no | e.g. `"Beginner"`, `"Advanced"` — shown above the title |
   | `ctaLabel` | no | Button text, defaults to `"View Course"` |
   | `ctaUrl` | no | Set this to link straight to an external platform (Udemy, Teachable, etc.) instead of the built-in detail page |
   | `order` | no | Lower numbers appear first in the grid |
   | `draft` | no | Set to `true` to hide the course without deleting the file |

4. Write the full course description below the frontmatter (`---`) in Markdown — this
   becomes the course's detail page body.
5. Save. The course automatically appears on `/courses` and gets a detail page at
   `/courses/my-new-course`.

## Adding a new video project

Same pattern, in `src/content/videos/`:

1. Duplicate an example file:
   ```bash
   cp src/content/videos/example-short-film.md src/content/videos/my-new-project.md
   ```
2. Add a thumbnail to `public/media/videos/`.
3. Edit the frontmatter:

   | Field | Required | Notes |
   |---|---|---|
   | `title` | yes | Project title |
   | `description` | yes | One or two sentences shown on the project card |
   | `thumbnail` | yes | Path under `/media/videos/...` |
   | `role` | yes | Your role, e.g. `"Editor"`, `"Colorist"` |
   | `tags` | no | List of short labels, e.g. `["Documentary", "Color Grading"]` |
   | `embed.type` | no | `"placeholder"` (default), `"youtube"`, `"vimeo"`, or `"file"` |
   | `embed.url` | no | Required when `embed.type` isn't `"placeholder"` — see below |
   | `order` | no | Lower numbers appear first in the grid |
   | `draft` | no | Set to `true` to hide the project without deleting the file |

4. Write project notes below the frontmatter — this becomes the detail page body.
5. Save. The project appears on `/video-editing` and gets a detail page at
   `/video-editing/my-new-project`.

### Wiring up a real video

Until you add a real video, the detail page shows a labeled "video coming soon" box.
To embed the real thing, set two frontmatter fields:

- **YouTube:** `embed: { type: "youtube", url: "https://www.youtube.com/watch?v=XXXXXXXXXXX" }`
- **Vimeo:** `embed: { type: "vimeo", url: "https://vimeo.com/123456789" }`
- **Self-hosted file:** drop the video file in `public/media/videos/`, then
  `embed: { type: "file", url: "/media/videos/my-video.mp4" }`

## Replacing a placeholder asset

All placeholder images are SVGs with the required pixel dimensions printed on them, so
it's obvious what to replace and at what size. To swap one out, add your real image to
the same folder and update the `thumbnail` (or `<img src>`) path that points to it —
you don't need to keep the same filename.

### Asset dimensions

| Asset | Location | Size | Aspect ratio |
|---|---|---|---|
| Course thumbnail | `public/media/courses/` | 800 × 600 px | 4:3 |
| Video project thumbnail | `public/media/videos/` | 1280 × 720 px | 16:9 |
| Hero / About photo | `public/media/site/` | 480 × 480 px | 1:1 |
| Favicon | `public/favicon.svg` | 64 × 64 px | 1:1 |

Use `.jpg`/`.webp` for photos and `.svg` for simple graphics. Keep photos under ~300KB
where possible for fast page loads.

## Changing the design

All colors, corner radius, and font are defined once as CSS variables in
`src/styles/global.css` under the `@theme` block, plus a `.dark` override block for
dark mode. Change a value there and it updates everywhere on the site — no need to
hunt through components.
