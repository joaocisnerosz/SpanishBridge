# SpanishBridge website

A new homepage design for **spanishbridge.net**: 1-on-1 online Spanish lessons with
certified teachers. Its goal is to get visitors to book the free first lesson.

- **New here?** Start with [GETTING-STARTED.md](GETTING-STARTED.md).
- **Changing the site:** ask your GitHub-connected assistant to read
  [CLAUDE.md](CLAUDE.md) first, then describe the change in your own words.
- **Public preview:** [SpanishBridge on GitHub Pages](https://joaocisnerosz.github.io/SpanishBridge/).
  Updates to `main` publish automatically. The preview uses sample booking times and
  requests that search engines skip it. The WordPress site remains separate.

## What's inside

| Path | What it is |
|---|---|
| `index.html` | The homepage: one self-contained page, no build step |
| `assets/img/` | Teacher and student photos, country flags, company logos, SpanishBridge shield |
| `.github/workflows/deploy.yml` | Publishes only the homepage and assets to GitHub Pages |
| `.github/check-preview.mjs` | Tests the page at 390 and 1440 pixels in a separate read-only job |
| `CLAUDE.md` | Project briefing, design system and decisions so far, for Claude |
| `GETTING-STARTED.md` | Step-by-step setup guide for the owner |

The owner confirmed the current offer and teaching statistics. The reviews
come from spanishbridge.net. See "Open items" in `CLAUDE.md` for details
to check before launch.
