# Ilham Suryana Portfolio

A single-page portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To generate the production static export, run `npm run build`. The export is written to `out/`. Set `NEXT_PUBLIC_BASE_PATH` at build time when hosting the export under a subdirectory, as the GitHub Pages workflow does.

Experience and projects are in `src/components/portfolio/content.ts`. Contact destinations are in `src/components/portfolio/SocialLinks.tsx`.

## Blog

Add a file such as `markdown/Blog/my-article.md`. The filename becomes the article URL, so use lowercase words separated by hyphens. The blog lists posts by date, newest first.

```markdown
---
title: "My article"
date: "2026-12-04"
category: "Web Development"
excerpt: "A short description for the article list and search results."
image: "https://ik.imagekit.io/your-account/cover.webp"
---

## First section

Write the article in Markdown. Use second-level headings for the table of contents.

![Workshop dashboard](https://ik.imagekit.io/your-account/dashboard.webp)
```

Use HTTPS ImageKit links or root-relative paths such as `/images/blog/blog_4.jpg` for images. You can optionally set `contactLabel` and `inquiryTopic` for the WhatsApp banner. Rebuild and deploy after adding or editing a post because the site uses a static export.

The visual style is based on the Venus template by [GetNextjsTemplates](https://getnextjstemplates.com/), distributed by [ThemeWagon](https://themewagon.com) under the MIT license.
