# Demo status

The site is currently a **preview**: it shows the final design and behaviour with clearly marked
sample content. It covers Phases 1 to 3 of the build guide, plus the SEO groundwork from Phase 6.

## Works now

- Every page in English and Turkish, with the language switch keeping you on the same page
- Masthead with compact sticky bar on scroll, accessible mobile menu, footer
- Loading screen on first visit (pure CSS, fades out by itself), progress line between pages,
  page fade-in, scroll fade-ins; all switched off with "reduce motion"
- Join, Partner and Contact forms: full validation and translated error messages; on success they
  say that nothing was sent
- News filter by commission
- Per-page titles, descriptions, canonical and hreflang links, social preview image, sitemap,
  JSON-LD (`Organization` on Home, `Event` on event pages)
- Hidden style guide at `/en/styleguide`

## Under construction (marked on the site)

| Feature                                                        | Needs                        |
| -------------------------------------------------------------- | ---------------------------- |
| Form sending (Sheets, email, Telegram alerts, spam protection) | Phase 5 accounts and keys    |
| Editing page for the team (`/studio`)                          | Phase 4: Sanity project      |
| Telegram bot link                                              | The bot's username           |
| Photo gallery, all photos                                      | Real photos                  |
| Event sign-up links                                            | Sign-up forms per event      |
| Email address and social media links                           | The club's addresses         |
| Resource guides (full text)                                    | Written and checked guides   |
| Partner websites and logos                                     | Partners' written permission |

## Preview mode

While `NEXT_PUBLIC_PREVIEW_MODE` is not `false`, every page tells search engines not to index it
and `robots.txt` disallows everything. Set it to `false` at launch.

## Open questions for the board

1. Is the list of five commissions complete?
2. Turkish text (interface and commission names) was drafted and needs a native speaker's check.
3. Join form: are the "interests" (the five commissions) and the "year or level" options right?
4. Privacy notice: retention period, contact address and final list of services.
5. One extra colour was added for form errors (dark red), as the palette has none. OK?

## Replacing sample content

Everything that is still a placeholder starts with `[SAMPLE]`:

```bash
grep -rn "\[SAMPLE\]" src messages
```
