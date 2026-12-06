# HIDS website

Public website of the **Hacettepe International Integration and Development Society (HIDS)**
(_Uluslararası Uyum ve Gelişim Topluluğu_), in English and Turkish.

> **Current state: preview / demo.** Every page exists in both languages and shows the final design
> and behaviour, but all content is clearly marked **sample** content, and features that are not
> built yet (editing page, form sending, Telegram bot, gallery) are marked **Under construction**.
> The preview asks search engines not to index it.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer (22 recommended, see `.nvmrc`).

```bash
npm install          # once
npm run dev          # http://localhost:3000 (redirects to /en)
```

| Command                     | What it does                                           |
| --------------------------- | ------------------------------------------------------ |
| `npm run dev`               | Development server with live reload                    |
| `npm run build`             | Production build (also type-checks)                    |
| `npm start`                 | Serve the production build                             |
| `npm run lint`              | ESLint                                                 |
| `npm run typecheck`         | TypeScript strict check                                |
| `npm run format`            | Format all files with Prettier                         |
| `node scripts/contrast.mjs` | Re-check colour contrast and update `docs/contrast.md` |

## Documentation

See [`docs/`](docs/README.md): the [build guide](docs/build-guide.md), the
[demo status and open questions](docs/demo-status.md) and the [contrast check](docs/contrast.md).

## Contributing

Work on a branch named `feature/<task>`, use commit messages starting with `feat:`, `fix:`,
`chore:` or `docs:`, and open a pull request into `main`. GitHub runs the checks
(formatting, lint, type check, contrast, build) on every pull request; merge only when they pass.

## Where things are

```
messages/en.json, tr.json   All interface text (menus, buttons, form labels, errors)
src/content/sample/         [SAMPLE] content: events, news, partners, team, resources, About text
src/content/legal.ts        DRAFT privacy and cookie notices (need the President's approval)
src/lib/content.ts          Data layer: pages call getEvents(), getNews()... (Sanity in Phase 4)
src/lib/types.ts            Content shapes, matching the planned Sanity schemas
src/app/[locale]/           One folder per page; /en and /tr are generated from the same files
src/components/             layout/ (header, footer...), ui/ (buttons, cards...), sections/, forms/
src/styles/globals.css      Design tokens (colours, fonts) and animations
public/                     crest-placeholder.svg, og-default.png (social preview image)
```

### Changing text

- **Menu, buttons, labels, messages:** edit `messages/en.json` and `messages/tr.json` (same keys in both).
- **Sample content:** edit the files in `src/content/sample/`. Anything starting with `[SAMPLE]` is shown
  with a small "Sample" tag. Remove the prefix when the text is real.
- **Search for leftovers:** `grep -rn "\[SAMPLE\]" src messages` lists every placeholder still on the site.

### Design rules

Only the colours and fonts defined in `src/styles/globals.css` are used: ivory, parchment, navy, gold,
ink (plus one red for form errors). **Gold is for lines and icons only, never text.** Fonts are
self-hosted with `@fontsource`: EB Garamond (headings), Source Serif 4 (body), Inter (interface).
See the hidden style guide at `/en/styleguide`.

### Motion

Soft fade-ins on scroll (Motion library, `src/components/ui/FadeIn.tsx`), a fade between pages, a
short first-load splash (pure CSS, can't get stuck) and a thin progress line while pages load. All
animation is switched off for visitors with "reduce motion" turned on.

## Deploy (Vercel)

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project**, import the repository, keep the default settings, **Deploy**.
3. Every push to `main` updates the site; every pull request gets its own preview link.
4. Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain`) under Settings → Environment Variables.

## Tech

Next.js 16 (App Router, TypeScript strict), Tailwind CSS 4, next-intl, Motion, lucide-react, zod.
Planned next: Sanity (editing page at `/studio`), Resend, Google Sheets, Telegram alerts,
Cloudflare Turnstile, Plausible. See the build guide for the full plan.
