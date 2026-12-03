# Ilham Suryana Portfolio

A single-page portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To generate the production static export, run `npm run build`. The export is written to `out/`. Set `NEXT_PUBLIC_BASE_PATH` at build time when hosting the export under a subdirectory, as the GitHub Pages workflow does.

Experience, projects, and blog placeholders are in `src/components/portfolio/content.ts`. Contact destinations are in `src/components/portfolio/SocialLinks.tsx`.

The visual style is based on the Venus template by [GetNextjsTemplates](https://getnextjstemplates.com/), distributed by [ThemeWagon](https://themewagon.com) under the MIT license.
