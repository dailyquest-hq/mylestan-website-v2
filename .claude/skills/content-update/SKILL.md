---
name: content-update
description: Use when Myles sends a site update (screenshot, poster, Facebook post, article link, award, feature, talk, membership, job title) or the user says "updates from Myles", "update the website content". Covers reviewing past commits, sourcing facts, editing every surface, verifying, committing and checking the live site.
---

# Content update from Myles

Work directly in the main session. The surface lists live in the repo `CLAUDE.md`; this file is the order of work.

## 1. Classify each item

| Item | Surface list in `CLAUDE.md` | Reference commits |
|---|---|---|
| Talk / event | "The content-batch pattern" | `96aab6b` |
| Award or media feature | "Awards & media features" | `fe64b83` + `467d76e`, `24a9fd0` + `fbcf767`, `4f404c9`, `b25dee6` |
| Title, employer, certification, membership | "Identity & credential changes" | `be5d5b4` + `70b2744`, `ffe40d9` |
| Blog post (only if asked, or full article copy was sent) | Conventions bullet on blogs | `aa01316`, `a83420b` |

Inventory everything Myles sent: each message, image, link and closing line. In the report, say where
each one went, and which are unused and why. An official poster or certificate is the card image; pad
it rather than let the card crop its text. The "Latest Recognition" banner is two stats and a footer
line, never an image.

## 2. Read the past commits in full, before editing

File lists, commit messages and memory notes are not a review. Read the patches. Raw patches are
blocked by the secret guard, so mask them into a scratchpad file and **read the whole file, all pages**:

```bash
git log --oneline -10
git show <commit> <commit> | ~/.claude/bin/mask.sh | cut -c1-260 > <scratchpad>/prev.patch
```

Check later `fix:` commits too: they undo earlier patterns (`6b840fc` removed `eventSchema` for
anything that is not a real event). Also read the project memory notes for past batches.

## 3. Check the facts against the source

- Open every link Myles sends and read the **page text itself** (`curl` into a new scratchpad folder,
  parse with `python3 -I`). A helper agent's summary is a lead, not proof.
- Note the byline, the date, and which of Myles's words (award names, titles) the source does **not**
  use. Tell the user about those; do not invent official names, dates or counts.
- Link the specific article, without `utm_` parameters.
- Balita: read both the web article (`rcmanila.org/balita/<issue>/<slug>`) and the issue's printed PDF.
  Print can say more: in 4116 only print mentioned the Major Donor contribution.
- A recognition and a campaign role with similar names stay separate (see the Grand Slam wording rule).
- A picture whose main subject is someone else: say what it is in the card description.
- Never turn a dated historical entry into present tense.

## 4. Edit

Assets: `src/assets/media-speaking/<slug>-<month>-<year>.jpg`, mode 644. Then edit every surface on
the list. `grep -rn "<key term>" src/ public/` finds older wording that now reads as stale or
conflicts with the new item.

A new blog post also means editing the hand-written "featured post" block in
`src/app/blogs/page.tsx` and moving the previous featured post into the grid.

## 5. Verify

```bash
npx tsc --noEmit && npm test && npm run build
```

- Screenshot changed pages (memory note `reference_headless_screenshot_recipe`), server started and
  stopped with `~/.claude/bin/dev-server.sh`.
- Photos: the card (240px high, play button at its center) and the `/about` timeline (200px high)
  crop differently. Check in both that no face is cut off or covered.
- One fresh-context sonnet reviewer, read-only: every new claim against the sources, missed surfaces,
  ordering.
- If Myles gave search queries, run them **before** deploy and save the results as the baseline.

## 6. Commit, push, confirm live

Propose the commit (`feat: …`, files by name) and wait for the yes. Pushing to `main` deploys.
After the push, wait for the new text to appear on https://mylesyeotan.com and check each changed
page, `/llms.txt`, `/ai.txt` and `/api/person`. A successful push is not proof of a live site.

## 7. Report

Say what changed, what was checked and how, what was **not** checked, and what to relay to Myles.
Add a memory note only for what the repo does not record (open questions, baselines). If a new kind
of surface appeared, update the list in `CLAUDE.md` in the same commit.
