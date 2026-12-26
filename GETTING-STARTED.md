# Your new SpanishBridge website — getting started

Welcome! This folder holds a new homepage design for SpanishBridge. With these
steps you'll get it online at your own web address and keep improving it by
**chatting with Claude**, an AI assistant. You don't need to know any code.

Allow about **30–45 minutes** the first time. After that, changing the site is as
easy as sending a message.

---

## What you need

- **A GitHub account.** GitHub is a free website that stores your site's files
  safely and turns them into a real web page. Sign up at https://github.com/signup.
- **A Claude account with Claude Code.** Claude Code is the part of Claude that can
  work on websites. It needs a paid Claude plan; https://claude.ai/upgrade shows the
  options.
- **A computer** (not a phone) for the setup steps. You can view the website on any
  device afterwards.

---

## Step 1 — Unzip the folder

Double-click the zip file you were sent. You'll get a folder called
**spanishbridge-website** containing:

- `index.html` — your homepage
- `assets` — the photos, flags and logos
- `setup` — a small file that publishes the website
- `CLAUDE.md` — a briefing Claude reads automatically, so it knows your project
- `GETTING-STARTED.md` — this guide
- `README.md` — a short description of the project

## Step 2 — Create an empty "repository" on GitHub

A *repository* is simply a project folder that lives on GitHub.

1. Sign in to GitHub and go to https://github.com/new
2. **Repository name:** type `spanishbridge-website`
3. **Public or Private?** Choose **Public**. Free GitHub accounts can only publish a
   website from a public repository. The files are your website, which everyone
   will see anyway, so nothing private is exposed. (Private also works, but only
   with a paid GitHub Pro account.)
4. Leave everything else as it is. **Don't** tick "Add a README file".
5. Click **Create repository**.

## Step 3 — Upload the files

You'll now see a mostly empty page with some setup text.

1. Find the line "…or create a new file or **uploading an existing file**" and
   click **uploading an existing file**.
2. Open your unzipped **spanishbridge-website** folder on your computer.
3. Select **everything inside it**: `index.html`, `assets`, `setup`, `CLAUDE.md`,
   `GETTING-STARTED.md` and `README.md`. Drag them all into the GitHub page.
4. Wait until every file shows in the list. The photos can take a moment.
5. Scroll down and click the green **Commit changes** button. "Commit" just means
   "save".

## Step 4 — Switch on the website feature

1. At the top of your repository page, click **Settings** (the gear icon).
2. In the left-hand menu, click **Pages**.
3. Under **Build and deployment**, find **Source** and choose **GitHub Actions**.
4. That's all. There's nothing to save. Your site won't appear yet; Claude finishes
   it in Step 6.

## Step 5 — Connect Claude to GitHub

1. Go to https://claude.ai/code and sign in.
2. Go to https://claude.ai/connect-github and follow the prompts to connect your
   GitHub account.
3. When GitHub asks which repositories Claude may use, you can choose **Only select
   repositories** and pick **spanishbridge-website**. Then click **Install** (or
   **Save**).

## Step 6 — Start your first session with Claude

1. On https://claude.ai/code, start a new session and choose your
   **spanishbridge-website** repository.
2. For the environment, the **default** is fine. Your website needs **no
   environment variables, passwords, API keys or setup script**. Leave those empty.
3. Copy this message, paste it in and send it:

> Hi! This is my SpanishBridge website. Please read CLAUDE.md, then do the
> first-time setup: put the publishing file in place and publish the website. You
> have my permission to save your changes to the main branch so the website
> updates. When you're done, give me the link to my website.

Claude will set things up and reply with your web address. It will look like
**https://YOUR-GITHUB-NAME.github.io/spanishbridge-website/**. The first time can
take a few minutes. Open it on your computer and your phone. 🎉

---

## Changing your website

Just tell Claude what you'd like, in your own words, in a session on this
repository. For example:

- "Change the price from $32 to $30 everywhere."
- "Replace the photo in the hero with this one" (and attach the photo).
- "Add a review from Ana P. in Canada: '…her exact words…'"
- "The booking buttons should open https://spanishbridge.net/class-trial/"
- "On my phone, the teacher section looks crowded. Can you give it more space?"

**Tips**

- **Screenshots help a lot.** Take one, circle the part you mean, attach it and
  describe what you'd like.
- **One or two changes at a time** is easiest to check.
- Claude saves and publishes for you. Wait a minute or two, then refresh the page.
  If you still see the old version, do a hard refresh (Ctrl+Shift+R on Windows,
  Cmd+Shift+R on a Mac). On a phone, close the tab and open the link again.
- Changed your mind? Say "**Please undo that last change.**" Nothing is ever lost;
  GitHub keeps every saved version.
- Each new Claude session starts fresh but reads `CLAUDE.md` first, so it already
  knows your project and the decisions made so far. If you make an important
  decision ("always keep the logos in colour"), ask Claude to **add it to
  CLAUDE.md**.

## If something goes wrong

| What you see | What to do |
|---|---|
| Claude says it can't reach or save to your repository | Go to https://claude.ai/connect-github again and make sure **spanishbridge-website** is allowed, then start a new session. |
| Claude mentions "Pages" or "Create Pages site failed" | Do Step 4 again (Settings → Pages → Source: **GitHub Actions**), then tell Claude "Done, please try again." |
| Your web address shows "404 – There isn't a GitHub Pages site here" | Wait a few minutes after the first setup and refresh. If it's still there, tell Claude "My website link shows a 404." |
| The page looks wrong on your phone | Send Claude a screenshot from your phone and describe what bothers you. |

## Before you show the world

The design uses real information from today's spanishbridge.net, but a few things
need your decision first. Claude knows about these and can help you fix each one:

- **Price:** the old site shows both **$32** and **$30**. Which is right?
- **Free lesson length:** the old site says both **55** and **30 minutes**.
- **"14,000+ lessons" or "15,000+ hours"?** Choose one.
- **"[XX]%"** in the dark teal numbers band is a placeholder for a real figure, for
  example how many trial students continue. Remove it if you don't have one.
- **Students from Salesforce and France:** keep them only if they're real. It's
  also polite to ask students before showing their employer's name or logo.
- **Buttons:** "Book free lesson" and "Log in" don't go anywhere yet. Tell Claude
  where they should lead.
- **When you're ready to go live,** tell Claude: "We're launching, please let search
  engines find the site." Then decide with Claude whether this replaces your
  current homepage at spanishbridge.net.

## Words you might see

- **Repository (repo):** your project folder on GitHub.
- **Commit:** a saved version of your files.
- **Branch / main:** different working copies. *main* is the one your website is
  built from. Claude handles this for you.
- **Push / publish:** sending saved changes to GitHub so the website updates.
- **GitHub Pages:** GitHub's free service that turns your files into a website.
- **Session:** one conversation with Claude about your website.

¡Mucho éxito! 🌉
