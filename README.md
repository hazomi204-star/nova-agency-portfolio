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


## NOVA contact form (EmailJS)

The contact page uses EmailJS so the recipient address is configured privately in the EmailJS dashboard and is not embedded in the public site. To enable sending:

1. Create an EmailJS account and connect the inbox you want to receive messages at.
2. Create an email template with `from_name`, `reply_to`, `subject`, and `message` variables. Set the recipient in the dashboard/template settings (not in frontend code).
3. Add these GitHub Actions repository secrets under Settings → Secrets and variables → Actions: `PUBLIC_EMAILJS_SERVICE_ID`, `PUBLIC_EMAILJS_TEMPLATE_ID`, and `PUBLIC_EMAILJS_PUBLIC_KEY`.
4. Re-run the Deploy Astro site to GitHub Pages workflow.

Until those settings are added, the contact form will display a setup message and will not claim a message was sent.
