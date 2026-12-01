# MarineCare Website

A modern Next.js and React web application for MarineCare, built with TypeScript and Tailwind CSS.

## Getting Started

First, install the dependencies (if not already installed):

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/` - Next.js App Router (pages, layout, styles)
- `public/` - Static assets (images, icons)
- `next.config.ts` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint configuration

## Content and layout

- Page introductions use `src/components/PageIntro` for a title and description.
- Sections lead with headings and supporting copy. Do not add eyebrow labels.
- Shared styles live in `src/theme/`. Update this knowledge base and relevant architecture documentation when changes affect them.
- The shared `Brand` uses the cropped original PNG. The footer uses a transparent light variant with white lettering and the original blue artwork.
- Footer logo-to-description spacing is controlled by `--footer-brand-gap` in the theme tokens.
- Desktop header navigation is evenly spaced within the content width; mobile navigation stacks vertically.

## Available Scripts

- `npm run dev` - Starts the development server.
- `npm run build` - Builds the application for production.
- `npm run start` - Runs the built production application.
- `npm run lint` - Runs ESLint to check for code issues.
