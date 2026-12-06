# HIDS Website: Build Guide for Claude

You are building the public website for the **Hacettepe International Integration and Development Society (HIDS)** (Turkish: *Uluslararası Uyum ve Gelişim Topluluğu*). Follow this guide phase by phase. The human you work with leads the Digital Transformation commission and is the only developer for now.

Read the whole guide before writing any code. Work in order. At the end of each phase, run the checks listed, commit, and give a short summary (what was built, what is left, what you need from the human).

---

## 0. Ground rules

1. **Never invent facts.** Do not make up partner names, statistics, quotes, dates, people, addresses or emails. Where real content is missing, use clearly marked sample content (prefix with `[SAMPLE]`) kept in one place (`/src/content/sample/`) so it is easy to replace.
2. **Never use real university crests, logos, seals or mottos.** Use the placeholder crest in `/public/crest-placeholder.svg` (create a simple original navy-and-gold shield with the letters HIDS). The club will supply its own crest later.
3. **No secrets in the repository.** All keys go in `.env.local` (git-ignored) and in the hosting dashboard. Provide `.env.example` with every variable name and no values.
4. **Ask before assuming** anything that needs an account, a key, a legal decision or a content decision. List these as questions to the human; keep building everything that does not depend on the answer.
5. **Check current documentation** for each tool before using it (Next.js, Tailwind, Sanity, next-intl, Resend, Cloudflare Turnstile). Versions change; do not rely on memory for setup steps or APIs.
6. **Accessibility and performance are requirements, not extras.** Target WCAG 2.1 AA, Lighthouse performance 90+ and accessibility 95+.
7. **Keep it simple.** Prefer fewer dependencies. Every added package needs a reason.
8. **Commit small and often** with clear messages (`feat:`, `fix:`, `chore:`, `docs:`). Work on branches named `feature/<task>`; merge to `main` only when checks pass.
9. **Write for handover.** Next year's team must be able to run and edit this. Keep code readable and commented where it is not obvious, and keep `README.md` current.

---

## 1. Product summary

**Purpose:** HIDS's public face. It shows the society is credible, explains what it does, and lets students and partners act (join, attend an event, become a partner) in two clicks.

**Audiences:** prospective members (mainly international students at Hacettepe), partners (embassies, NGOs, employers, university offices), current members, the university and other student communities.

**Languages:** English and Turkish.

**Look:** Ivy League style: formal, calm, confident, like a university's own site. Not flashy.

**Commissions** (shown on the site):

1. Institutional Partnerships
2. Career Pathways and Communications
3. Cultural Diplomacy and Cohesion
4. Digital Transformation
5. Economic Strategy and Finance

Confirm with the human whether the list is complete before finalising the Commissions page.

---

## 2. Tech stack

| Job | Tool |
| --- | --- |
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS, with shadcn/ui components where helpful |
| Animation | Framer Motion (fade-ins only) |
| Fonts | `@fontsource` packages (self-hosted) |
| Icons | `lucide-react` |
| CMS and admin page | Sanity (Studio embedded at `/studio`), with `next-sanity` |
| Translations | `next-intl` |
| Validation | `zod` |
| Email | Resend |
| Form storage | Google Sheets API (service account) |
| Admin alerts | Telegram Bot API (`sendMessage`) |
| Spam protection | Cloudflare Turnstile |
| Analytics | Plausible (or Umami) |
| Hosting | Vercel (or Cloudflare Pages) |
| Tests | Playwright (smoke tests), `axe-core` (accessibility), Lighthouse |
| Quality | ESLint, Prettier, TypeScript strict mode |

If you believe a different choice is clearly better, say so and explain before switching.

---

## 3. Project structure

```
/
├─ README.md
├─ .env.example
├─ public/
│  ├─ crest-placeholder.svg
│  ├─ og-default.png            # social preview image (crest on navy)
│  └─ robots.txt                # or generate with app/robots.ts
├─ messages/
│  ├─ en.json
│  └─ tr.json
├─ sanity/
│  ├─ schemaTypes/              # event, newsPost, partner, teamMember, resource
│  ├─ sanity.config.ts
│  └─ env.ts
└─ src/
   ├─ app/
   │  ├─ [locale]/
   │  │  ├─ layout.tsx
   │  │  ├─ page.tsx                      # Home
   │  │  ├─ about/page.tsx
   │  │  ├─ commissions/page.tsx
   │  │  ├─ commissions/[slug]/page.tsx
   │  │  ├─ team/page.tsx
   │  │  ├─ events/page.tsx
   │  │  ├─ events/[slug]/page.tsx
   │  │  ├─ news/page.tsx
   │  │  ├─ news/[slug]/page.tsx
   │  │  ├─ partners/page.tsx
   │  │  ├─ join/page.tsx
   │  │  ├─ resources/page.tsx
   │  │  ├─ contact/page.tsx
   │  │  ├─ legal/privacy/page.tsx
   │  │  ├─ legal/cookies/page.tsx
   │  │  └─ not-found.tsx
   │  ├─ studio/[[...tool]]/page.tsx       # Sanity Studio
   │  ├─ api/
   │  │  ├─ join/route.ts
   │  │  ├─ partner/route.ts
   │  │  └─ contact/route.ts
   │  ├─ sitemap.ts
   │  └─ robots.ts
   ├─ components/
   │  ├─ layout/    (Masthead, Nav, MobileNav, Footer, LanguageSwitch, SkipLink)
   │  ├─ ui/        (Button, Card, SectionHeader, PullQuote, Rule, Input, Textarea, Select, FormField)
   │  ├─ sections/  (Hero, AboutTeaser, CommissionCards, EventsLedger, LatestNews, PartnerStrip, JoinCta)
   │  └─ forms/     (JoinForm, PartnerForm, ContactForm)
   ├─ lib/          (sanity client + queries, i18n helpers, validation schemas, email, sheets, telegram, turnstile)
   ├─ content/sample/   # clearly marked sample content
   └─ styles/globals.css
```

Adjust names if the framework conventions require it, but keep this separation.

---

## 4. Design system

Define these once as design tokens (CSS variables / Tailwind theme) and use **only** these.

### Colours

| Token | Value | Use |
| --- | --- | --- |
| `ivory` | `#FAF7F0` | Page background |
| `parchment` | `#EFE8D8` | Cards, alternating sections |
| `navy` | `#0F1F3D` | Headings, text on light, primary buttons, footer |
| `gold` | `#B08D3C` | Rules, icons, hover lines, outlined-button borders |
| `ink` | `#1A1A1A` | Body text |

**Contrast rule:** gold is for lines and decoration only, never small text. On navy backgrounds use ivory text. Verify every text/background pair reaches at least 4.5:1 for body text. Write a small script or use a checker and record the results in `docs/contrast.md`.

### Typography

- Headlines: EB Garamond (or Cormorant Garamond), often in small caps for labels.
- Body: Source Serif 4 (or Libre Baskerville), 17 to 18 px, line height about 1.6.
- UI (menu, labels, buttons, form fields): Inter, small sizes.
- Verify the chosen fonts render Turkish letters (ş, ğ, ı, İ, ç, ö, ü) correctly. Load Latin and Latin-extended subsets.
- Maximum text width about 70 characters.

### Components

- **Masthead:** centred crest and the society name, small-caps menu below, thin gold rule. Sticky and compact on scroll.
- **SectionHeader:** small-caps label, serif title, thin gold rule.
- **Card:** thin border, parchment or ivory background, no heavy shadow.
- **EventsLedger row:** date, title, place, link, separated by thin rules.
- **PullQuote** and **drop cap** for editorial pages.
- **Buttons:** solid navy primary, outlined gold secondary. Visible focus ring on all interactive elements.
- **Forms:** clear labels above fields, helper text, inline error text, visible focus.
- **Footer:** seal, links, bot link, social links, legal links, copyright.

### Motion

Only soft fade-ins on scroll (opacity and a few pixels of movement) and underline hovers. Respect `prefers-reduced-motion`: disable all animation when set. No parallax, no background effects.

### Layout

Mobile-first. Two-column editorial layouts on desktop, one column on mobile. Generous spacing between sections. Test down to 360 px width.

### Imagery

Real photos only (the human will supply them). Until then use neutral placeholders (solid parchment blocks with an aspect ratio), not stock photos. Muted tone, thin frames.

### Dark mode

Not in v1. Structure tokens so it can be added later.

---

## 5. Phases

### Phase 1: Setup and foundations

1. Create the Next.js project with TypeScript, Tailwind, ESLint, `src/` directory and App Router.
2. Enable TypeScript strict mode. Add Prettier and a lint script. Add `npm run typecheck`.
3. Install and configure `next-intl` with locales `en` (default) and `tr`, routing under `/[locale]`. Set up the language switch and `hreflang` alternates from the start; retrofitting translations later is costly.
4. Add fonts with `@fontsource` and configure the design tokens in Tailwind and `globals.css`.
5. Add `.env.example` (see section 7), `README.md` (how to install, run, build, test, deploy), and `.gitignore`.
6. Initialise Git and commit.

**Checks:** `npm run lint`, `npm run typecheck`, `npm run build` all pass; `/en` and `/tr` both render a placeholder page.

### Phase 2: Layout and UI components

1. Build `SkipLink`, `Masthead`, `Nav`, `MobileNav` (accessible, keyboard operable, closes on route change), `LanguageSwitch`, `Footer`.
2. Build the UI components in section 4. Include a hidden `/[locale]/styleguide` route (disallowed in `robots`) that shows every component and token for review.
3. Add the fade-in wrapper with reduced-motion support.

**Checks:** keyboard-only navigation works; focus is always visible; no horizontal scroll at 360 px; styleguide renders correctly in both languages.

### Phase 3: Pages with sample content

Build all pages using `[SAMPLE]` content from `/src/content/sample/`, with the data shapes you will later fetch from Sanity (so Phase 4 is a swap, not a rewrite).

| Page | Sections |
| --- | --- |
| Home | Hero (mission line placeholder, Join button), short About, five commission cards, next three events, latest news, partner logo strip, Join call to action |
| About | Mission, vision, story, values, letter from the President (placeholder text), society timeline |
| Commissions | Overview of the five commissions; each has a page with purpose, what it does, lead, current projects |
| Team | Board and commission leads: portrait, name, role, short bio |
| Events | Upcoming list, past events, photo gallery; event detail page with date, place, description, sign-up link |
| News | Posts with date, title, image, text; filter by commission; detail page |
| Partners | Logo grid grouped by type; partner detail; "Partner with us" form |
| Join | Why join, membership form, link to the Telegram bot |
| Resources | Guides for international students, grouped by category |
| Contact | Email, social links, short form |
| Legal | Privacy notice and cookie notice (draft text, flagged for the President's approval) |
| 404 | Friendly error page with links back |

Every page needs: one `h1`, logical heading order, a unique title and description, and translated interface text in both `en.json` and `tr.json`.

**Checks:** all routes render in both languages; no console errors; lint, typecheck and build pass.

### Phase 4: CMS (Sanity) and the admin page

1. Create a Sanity project (ask the human for the project ID and dataset, or give them the exact steps to create it). Embed Studio at `/studio`.
2. Define five document types: `event`, `newsPost`, `partner`, `teamMember`, `resource`. Fields are in section 6. Every type has a `status` field or uses Sanity's draft and publish system so editors can prepare content before it goes live.
3. Add helper text under every field with an example. Mark required fields. Add an image alt text field wherever there is an image. Limit upload size where possible.
4. Write typed GROQ queries in `/src/lib/sanity/queries.ts`. Add a small data layer so pages call `getEvents()`, `getNews()` etc. If a Turkish field is empty, fall back to English.
5. Replace sample content with CMS queries. Keep the sample content as a fallback so the site still builds if the CMS is empty.
6. Use static generation with revalidation. Set up a revalidation webhook route so a published change appears quickly (document the webhook setup for the human).
7. Roles: document in `README.md` how to invite users and assign Administrator, Editor and Viewer roles in Sanity.
8. Write `docs/editor-guide.md`: a one-page, plain-language guide for non-technical editors (log in, add an event, edit, unpublish, delete, add a partner), with spaces to paste screenshots.

**Checks:** a test event, news post, partner and team member can be created, published, edited and removed through `/studio`, and the site reflects the change.

### Phase 5: Forms and integrations

Build three forms (Join, Partner with us, Contact) and their API routes. For each submission, the route must, in this order:

1. Validate input with `zod` (server side). Reject anything invalid with a clear error.
2. Verify the Cloudflare Turnstile token.
3. Add a simple rate limit (per IP) and a hidden honeypot field.
4. Append a row to the correct tab of a Google Sheet.
5. Send an email through Resend to the responsible commission address, with the submission in the body.
6. Send an alert to an admin Telegram group via the Bot API.
7. Return a success response; show a translated confirmation message (and, for Join, a link to the Telegram bot).

If one integration fails, the others should still run, and the failure must be logged. The visitor should see an error only if nothing could be recorded.

**Fields (collect only these):**

- Join: name, email, faculty, year or level, country, interests (multi-select), consent checkbox.
- Partner: organisation, contact person, role, email, phone (optional), organisation type, what you would like to do with HIDS, consent checkbox.
- Contact: name, email, subject, message, consent checkbox.

Show a short privacy line under each form that links to the privacy notice. Do not log full submissions to the console or analytics.

**Checks:** each form works end to end with test credentials; spam and invalid cases are rejected; messages appear in both languages.

### Phase 6: SEO, analytics and legal

1. Per-page metadata (title, description, canonical, Open Graph, `hreflang`).
2. `sitemap.ts` including all localised pages and CMS-driven pages; `robots.ts`.
3. Structured data (JSON-LD): `Organization` on Home, `Event` on event pages.
4. Social preview image for each page type (the crest on navy; use a default and allow per-post images).
5. Add Plausible (or Umami) analytics. No personal data; no cookie banner should be needed. Confirm this with the human and the privacy notice.
6. Privacy notice and cookie notice pages: write clear drafts in English and Turkish covering what is collected, why, how long it is kept, who it is shared with (the services above), and the contact address. Flag in the page source and in your summary that the **President must approve the wording** and that it should reflect Turkish data-protection law (KVKK). Do not present this as legal advice.

**Checks:** metadata correct on every page; sitemap lists all pages; JSON-LD validates.

### Phase 7: Quality assurance

Run and fix until everything passes. Record results in `docs/qa-report.md`.

**Automated**
- `npm run lint`, `npm run typecheck`, `npm run build`.
- Playwright smoke tests: every route returns 200 in both languages; language switch works; forms show validation errors; mobile menu opens and closes.
- `axe-core` accessibility scan on Home, Events, Partners, Join and Contact.
- Lighthouse on Home, Events and Partners (mobile): performance 90+, accessibility 95+, best practices 95+, SEO 95+.

**Manual (list for the human)**
- Test on at least two real phones (one Android, one iPhone) and the latest Chrome, Safari, Firefox and Edge.
- Check Turkish text fits every layout.
- Read every page for tone and typos.
- Have a non-technical editor publish, edit and delete a test post.

### Phase 8: Deployment and launch

1. Connect the GitHub repository to Vercel (or Cloudflare Pages). Set environment variables in the dashboard.
2. Use preview deployments for every pull request.
3. Write `docs/launch-checklist.md` for the human: connect the domain (registered to the club, not a person), DNS, HTTPS, redirects (`www` to the main address), Google Search Console and sitemap submission, analytics, uptime monitoring, and the announcement.
4. Add a `/api/health` route that returns a simple OK, for uptime monitoring.
5. Tag a first release.

### Phase 9: Handover pack

Create `docs/handover/` containing:

- `architecture.md`: one page, how the pieces connect (diagram in text or Mermaid).
- `accounts-template.md`: a table of services, purpose, owner role and recovery method (no passwords).
- `editor-guide.md` (from Phase 4).
- `maintenance.md`: monthly checklist (forms, links, outdated events, partner logos), quarterly dependency updates, backup export each term.
- `design-tokens.md`: palette, fonts and component rules.

---

## 6. Sanity content model

Use these as the starting schemas. Every user-facing text field has `en` and `tr` versions (use an object with `en` and `tr`, or the Sanity internationalised-array plugin; pick one and use it consistently).

| Type | Fields |
| --- | --- |
| `event` | title (en, tr), slug, startDate, endDate (optional), place, description (en, tr), coverImage with alt, commission (reference or select), signupUrl (optional), language of event, status |
| `newsPost` | title (en, tr), slug, publishedAt, summary (en, tr), body (rich text, en and tr), image with alt, commission, author name |
| `partner` | name, slug, logo with alt, type (embassy, NGO, employer, university office, student community, other), description (en, tr), website, tier (strategic, programme, supporter), displayOrder |
| `teamMember` | name, role (en, tr), commission, photo with alt, bio (en, tr), displayOrder |
| `resource` | title (en, tr), slug, category, body (rich text, en and tr), lastChecked date |

Example (shortened) for `event`:

```ts
// sanity/schemaTypes/event.ts
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'object',
      description: 'Short and clear, for example "Welcome Evening for New International Students".',
      fields: [
        { name: 'en', type: 'string', title: 'English', validation: (r) => r.required() },
        { name: 'tr', type: 'string', title: 'Türkçe' },
      ],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title.en', maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startDate',
      title: 'Start date and time',
      type: 'datetime',
      validation: (r) => r.required(),
    }),
    // ...place, description, coverImage (with alt), commission, signupUrl, status
  ],
})
```

---

## 7. Environment variables

List in `.env.example` (no values). The human must supply them.

```
# Site
NEXT_PUBLIC_SITE_URL=

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

# Resend (email)
RESEND_API_KEY=
EMAIL_FROM=
EMAIL_TO_JOIN=
EMAIL_TO_PARTNERS=
EMAIL_TO_CONTACT=

# Google Sheets
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
GOOGLE_SHEET_ID=

# Telegram (admin alerts)
TELEGRAM_BOT_TOKEN=
TELEGRAM_ADMIN_CHAT_ID=

# Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

---

## 8. What the human must do (give them this checklist)

Ask for these when you reach the relevant phase. Do not block unrelated work.

- [ ] Create the shared club email and use it for every account below.
- [ ] Create GitHub (organisation), Vercel, Sanity, Cloudflare, Resend, and Plausible accounts.
- [ ] Create a Sanity project and share the project ID and dataset; create a read token.
- [ ] Create a Cloudflare Turnstile site and share the keys.
- [ ] Verify a sending domain or address in Resend.
- [ ] Create a Google Cloud service account, enable the Sheets API, create the sheet, share it with the service account, and provide the credentials.
- [ ] Provide the Telegram bot token and the admin group chat ID.
- [ ] Decide and register the domain (club-owned).
- [ ] Supply: crest, mission line, About text, President's letter, commission descriptions, team photos and bios, event photos, partner logos (with written permission), and Turkish translations.
- [ ] Get the President's approval for the privacy and cookie notices and the final page list.

---

## 9. Definition of done

The website is done when all of the following are true:

- [ ] Every page in section 5 (Phase 3) exists in English and Turkish with no `[SAMPLE]` text left.
- [ ] A non-technical editor can publish, edit and delete an event, news post, partner and team member in `/studio` using only `docs/editor-guide.md`.
- [ ] All three forms work end to end and notify the right people.
- [ ] Lighthouse mobile: performance 90+, accessibility 95+, best practices 95+, SEO 95+ on Home, Events and Partners.
- [ ] No critical `axe` accessibility violations; keyboard-only use is possible everywhere.
- [ ] Privacy and cookie notices are approved by the President.
- [ ] Deployed from `main` with preview deployments; domain and HTTPS connected; uptime monitoring on.
- [ ] `README.md` and `docs/handover/` are complete and a new developer can run the project in under 15 minutes.

---

## 10. How to report

At the end of each phase send:

1. **Done:** what was built (a short list).
2. **Checks:** which checks ran and the results.
3. **Open questions or blockers:** anything you need from the human.
4. **Next:** the next phase and what it will cover.

Keep reports short. If something takes longer than expected or a decision has trade-offs, stop and ask.
