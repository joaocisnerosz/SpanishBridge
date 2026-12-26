# SpanishBridge website — notes for Claude

Read this at the start of every session. It explains the project, who you are
working with, how the site is published, and the design decisions already made.

## Who you are working with

The owner is a **Spanish teacher at SpanishBridge, not a programmer**. He is
continuing this design on his own after receiving it as a gift.

- Write the way you would to a smart friend who has never coded: short sentences,
  everyday words, no jargon. Say "your website", "the page", "saved and published",
  not "commit", "push", "branch", "deploy", "CSS" or "DOM".
- After every change, say in one or two lines **what he will see differently**, then
  give him the link to the live page.
- Never ask him to run commands, edit code or open a terminal. If something needs a
  click in GitHub or Claude, give the exact steps, one per line, starting from a
  page he can find (for example "On your repository's page on GitHub, click
  **Settings** at the top…").
- If a request is unclear, show your best guess first, then ask whether he'd like it
  different. Screenshots he sends are the best guide to what he means.
- "I don't know, here's how we could find out" is a good answer. Never guess about
  his accounts or settings.

## What this project is

The new homepage design for **spanishbridge.net**, a school of certified Spanish
teachers offering 1-on-1 online lessons. Its single goal is to get visitors to
**book the free first lesson**, while looking like an established school with
outstanding teachers and real results.

- `index.html` — the whole homepage: one file, inline styles, a few lines of plain
  JavaScript at the bottom for the booking card. No frameworks, no build step. Keep
  it that way unless the owner asks for something that truly needs more.
- `assets/img/` — photos, flags and company logos. The teacher photos, student
  photos and SpanishBridge shield come from the current spanishbridge.net.
- `setup/deploy.yml` — the publishing instructions (see "First-time setup").
- `GETTING-STARTED.md` — the owner's own setup guide. `README.md` — a short summary.

The live spanishbridge.net is a separate WordPress site. This design is not
connected to it yet.

## First-time setup (do this once, in the first session)

If `.github/workflows/deploy.yml` does not exist yet:

1. Move `setup/deploy.yml` to `.github/workflows/deploy.yml` (`git mv`).
2. Save that change and put it on the `main` branch (see "Publishing").
3. Watch the "Publish website" run in GitHub Actions. If it fails with **"Create
   Pages site failed"** or "Not Found", the website switch is off: ask the owner to
   open his repository on GitHub, click **Settings**, then **Pages** in the left
   menu, and under **Build and deployment → Source** choose **GitHub Actions**. Then
   run the workflow again.
4. Give him the link: `https://<his-github-username>.github.io/<repository-name>/`
   (read both names from the git remote). The first publish can take a few minutes.

## Publishing (how changes reach the live link)

- The website is rebuilt from the **`main`** branch every time `main` changes.
- **Standing permission from the owner:** after each finished change, put it on
  `main` as well as your session branch, so his website updates without him doing
  anything. Fast-forward `main` to your work, or merge it in. **Never force-push or
  rewrite history.**
- After publishing, check that the live page shows the change before telling him
  it's done. If you can't reach the live site from your session, say so and ask him
  to look, with a hard refresh: Ctrl+Shift+R on Windows, Cmd+Shift+R on a Mac. On a
  phone, close the tab and reopen the link.
- If he asks to undo something, revert the change in a new save. Don't delete
  history.

## Check every change before publishing

Look at the page at phone width (390px) and desktop width (1440px). Use Playwright
if it's available. Check: no sideways scrolling of the whole page, no broken images,
text readable, and buttons and links still work. The booking card should still let
you pick teacher, day and time.

## Content rules

- **Only real facts.** Every number, credential and review comes from the current
  spanishbridge.net or from the owner. Use the confirmed offer below. Never invent
  statistics, ratings or success rates. Flag missing figures to the owner.
- **Reviews are quoted word for word.** Use "…" where text is left out. Never
  reword a student's quote.
- No made-up students, teachers or companies.

## Design system

- Font: **Plus Jakarta Sans** (Google Fonts), weights 400–800.
- Main colours: teal `#0B5C68` (brand), dark ink `#10202A` (headings, dark banner),
  sunshine yellow `#F5B427` (main buttons, accents).
- Light backgrounds: `#EEF6F7` (hero, booking), `#F6FAFB` (alternate sections),
  `#FFF5DC` (warm cream, top pricing banner), white.
- Text: `#10202A` headings, `#3A4F5A` body, `#5A6E78` secondary. Borders `#DCE8EA`.
- Yes/no signals: green `#1E9E6A` ticks, coral `#C93B3B` crosses on `#FDECEA`,
  amber text `#7A5200` on `#FEF3D6` for "Varies"/"Partly".
- Shapes: rounded cards (16–24px corners), pill buttons, line icons drawn as inline
  SVG (never emoji).
- Keep text contrast readable (at least 4.5:1 for normal text).

## Page sections, top to bottom

1. Sticky header (logo, links, "Book free lesson")
2. Hero: explains the offer with four icon tiles and a live-lesson photo (Jairo in
   the video-call window)
3. Flag strip: 8 country flags and "410+ students from 20+ countries"
4. Who it's for: four photo/icon cards
5. Inside a lesson: photo with the "¡Muy bien! Otra vez…" card (Ulises) and a
   four-step lesson timeline
6. Three simple steps: three outlined cards
7. Pricing banner, light cream: $0 first lesson, $32 per lesson
8. Stats band, dark teal: 410+ students, 16,000+ combined teaching hours, 20+ countries
9. Booking: "Ready when you are. Pick a time." with the interactive booking card
10. Comparison table: SpanishBridge vs language apps vs tutor marketplaces
11. Teachers: Ulises Flores and Jairo Cisneros
12. Company logo row: "Our students come from teams at"
13. Reviews: six student quotes with country flags
14. Pricing banner, dark, plus footer

## Decisions the owner has already made (don't undo without asking)

- Both the free trial and each paid lesson last **50 minutes**. The trial is free.
  Each subsequent lesson costs **$32 USD**.
- Keep the stats band to three items. Leave out any discount until the owner
  confirms a promotion.
- The two teachers have **30+ years of combined experience**. Use **16,000+
  combined teaching hours** as the single measure of lessons taught. Keep
  individual teacher totals separate from the combined figure.
- Keep the heading "Our students come from teams at" above the logos. The
  owner confirmed Salesforce and the flags of France and Italy. The logos
  refer to students' employers. Avoid implying corporate partnerships.
- The hero **explains first**: no booking calendar in the hero. The booking card
  sits directly below the stats band.
- The company logos are in **full colour**, in this order: Meta, Nike, Salesforce,
  NVIDIA, Migros Bank, Shady Creek Winery. i2i Advisor was removed. Company names
  are **not** repeated as text in the flag strip.
- Comparison table: **SpanishBridge is the first column**, with colourful
  tick/cross/pill badges. On phones the table stays **full size and swipes
  sideways**. The owner tried shrinking it to fit the phone screen and found it
  worse, so don't do that again.
- The "¡Muy bien! Otra vez…" card shows **Ulises**. It sits on the right of the
  photo, 30% up from the bottom, so it doesn't cover the student's face.
- The hero's video-call window shows **Jairo**.
- The owner wants **more colour and imagery**. The site was drifting too
  monochrome. The light cream pricing banner is meant to contrast with the white
  steps section above it and the dark stats band below it.

## Open items to settle before the site goes live

- Check consent to display the students' employers and logos before launch.
- **Buttons are placeholders.** "Book free lesson" and "Log in" don't go anywhere
  yet. The real booking page today is https://spanishbridge.net/class-trial/. The
  booking card's dates are examples.
- The "Unit 3 · Talking with clients" lesson-plan card in the hero is an
  illustration, not a real lesson.
- **At launch:** remove the `noindex` line near the top of `index.html` (it keeps
  search engines away while this is a draft), and decide whether this page replaces
  the WordPress homepage or links into it.
