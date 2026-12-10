# NOVA — Digital Studio Portfolio

A premium dark portfolio site for NOVA, built with Astro, React, and Tailwind CSS, based on the Dark Minimal template (MIT).

## Featured websites

- **Nova Store** — https://nova-store-import-production.up.railway.app
- **Adawat** — https://hazomi204-star.github.io/adawat.app/
- **Nova Cut** — https://hazomi204-star.github.io/nova-cut/

Each project card includes a live website link and its GitHub source repository.

## Add or edit projects — no component changes needed

Edit only **`src/data/projects.json`**. Add another object to the array using this shape:

```json
{
  "title": "Project name",
  "category": "Type · Technology",
  "description": "Short description of the project.",
  "preview": "https://your-live-site.example",
  "source": "https://github.com/your-account/your-repository",
  "accent": "#00F0FF",
  "symbol": "APP"
}
```

Save the file and rebuild/deploy. The projects section automatically renders every entry.

## Brand assets

- Custom NOVA emblem: **`public/nova-mark.svg`**
- Homepage brand and intro: **`src/components/home.astro`**
- Page title, SEO description, Open Graph and structured data: **`src/layouts/Layout.astro`**

## Run locally

Requires Node.js 20+ and pnpm/npm.

```bash
pnpm install
pnpm dev
```

Build and preview:

```bash
pnpm build
pnpm preview
```

Astro is configured for static output. Deploy the built `dist/` directory to a static host such as Cloudflare Pages, Vercel, or Netlify.

## Credits and license

The original Dark Minimal template is licensed under the MIT License. Its upstream project: https://github.com/Gothsec/dark-minimal
