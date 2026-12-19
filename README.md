# Aya Yasser — Portfolio

Personal portfolio for **Aya Yasser**, Frontend Developer in Cairo, Egypt.
It's a single-page site with a dark theme by default and a light/dark toggle, and it's fully static, so it deploys to Vercel as-is.

## Tech stack

- [Angular 22](https://angular.dev): standalone components and signals
- [Tailwind CSS v4](https://tailwindcss.com) through PostCSS
- TypeScript
- Fonts: Inter and Sora (Google Fonts)

## Getting started

```bash
npm install
npm start          # dev server on http://localhost:4200
```

## Build

```bash
npm run build      # output: dist/aya-portfolio/browser
```

## Editing content

All text content lives in one file:

**`src/app/data/portfolio.data.ts`** holds the profile, about text, experience, skills, projects, education and contact links.

### Replace "Project 5" or add a project

1. Put a screenshot in `public/assets/projects/`. Use a 1280×800 (16:10) JPEG at about 75% quality, e.g. `my-project.jpg`.
2. In `PROJECTS` (inside `portfolio.data.ts`), edit the `project-5` entry or add a new one:

   ```ts
   {
     id: 'my-project',
     title: 'My Project',
     description: 'Short description of what it does.',
     tech: ['Angular', 'TypeScript', 'Tailwind CSS'],
     image: 'assets/projects/my-project.jpg',
     github: 'https://github.com/AyaYasser01/my-project',
     live: 'https://my-project.vercel.app/',
   },
   ```

3. Delete `comingSoon: true` once the project is real.

### Replace the CV

Overwrite `public/assets/Aya-Yasser-CV.pdf` with the new file and keep the same name. Files under `/assets/*` are cached for one week (see `vercel.json`), so returning visitors may see the old CV for a few days. To avoid that, give the file a new name and update the path in `portfolio.data.ts`.

### Photo, icons and share image

- `public/assets/aya.jpg`: hero photo (preloaded in `src/index.html`)
- `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`: site icons
- `public/og-image.jpg`: 1200×630 preview image for LinkedIn, WhatsApp and X

## SEO notes

`src/index.html` contains the meta description, Open Graph/Twitter tags and JSON-LD `Person` data.
There's no domain yet, so `og:image` / `twitter:image` use the relative path `/og-image.jpg`. **Once the site has a final URL** (e.g. `https://aya-yasser.vercel.app`):

- change both image tags to the absolute URL (`https://<domain>/og-image.jpg`). Most social networks ignore relative image URLs.
- optionally add `<link rel="canonical" href="https://<domain>/">` and `<meta property="og:url" content="https://<domain>/">`.
- optionally add `"url": "https://<domain>/"` to the JSON-LD block.

## Deploying to Vercel

1. Push the project to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository.
3. Vercel reads `vercel.json` automatically:
   - Build command: `npm run build`
   - Output directory: `dist/aya-portfolio/browser`
4. Click **Deploy**. Every push to the main branch redeploys the site.

`vercel.json` also sets long-term caching for hashed JS/CSS bundles and a one-week cache for `/assets/*`.
