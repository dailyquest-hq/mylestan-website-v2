# mylestan-website-v2 — Claude Instructions

Next.js (App Router) marketing + ministry site for Myles Yeo Tan — https://mylesyeotan.com

## Content updates are the main job here

**Myles usually asks for content updates**, not feature work. The request almost always
arrives as a screenshot: an event poster, a Facebook post, an award photo, a media feature —
often with a one-line caption ("pwede paupdate for august, got invited to speak here").

**Before writing any of it, review the recent commits.** Every content batch follows the same
established shape, and `git log` is the spec:

```bash
git log --oneline -10
git show --stat <recent-content-commit>
git show <recent-content-commit> -- src/app/media-speaking/page.tsx
```

Recent reference commits: `96aab6b` (Alpha Intel + CCF Davao), `0d69178` (JCI Foundation Pin),
`aa01316` (JCI Foundation Pin blog post), `4f404c9` (The Asian Pearl feature).

**For any update from Myles, run the `content-update` skill** (`.claude/skills/content-update/`).
It gives the order of work; the surface lists are below.

## The content-batch pattern

A speaking engagement / media feature / recognition normally touches **three files plus an asset**:

| What | Where |
|---|---|
| Poster / photo asset | `src/assets/media-speaking/<slug>-<month>-<year>.jpg` |
| Card in the grid | `src/app/media-speaking/page.tsx` → `<VideoCard …>`, newest first |
| Speaking-history row | `src/app/media-speaking/page.tsx` → `<EventRow …>`, appended at the end |
| JSON-LD event schema | `src/app/media-speaking/layout.tsx` → `events[]` via `eventSchema({…})` |
| About-page timeline entry | `src/components/about/InteractiveTimeline.tsx` → `timelineData` year block, newest first |

Conventions that matter:

- **Asset naming**: kebab-case, descriptive, month + year suffix — e.g.
  `know-yourself-know-your-money-august-2026.jpg`. Import alias is `@/assets/...`.
- **Card `type`**: `UPCOMING TALK` (future dated), `ANNOUNCEMENT`, `WEBINAR RECAP`.
  An `UPCOMING TALK` whose date has passed is stale — flag it when you notice one.
- **Card `duration`**: `MMM DD · H:MM PM` for dated events, `MMM YYYY` for announcements.
- **`EventRow` `date`**: `MMM YYYY`. Rows are appended chronologically at the bottom.
- **Timeline `date`**: `MONTH DD` (or bare `MONTH`), newest at the top of the year block.
  Timeline `image` takes `.src` off the import, not the import itself.
- **Ordering**: cards and timeline entries are **newest first**; `EventRow`s and `eventSchema`
  entries are appended in the order they were added.
- **`startDate`** in `eventSchema` is ISO. Use a full offset timestamp
  (`2026-08-29T14:00:00+08:00`) when the exact start time is known, bare date otherwise.
- Blog posts, when Myles asks for one, are authored in `src/app/blogs/posts.tsx` (rendered by
  `src/app/blogs/[slug]/page.tsx`, listed by `src/app/blogs/page.tsx`) — see `aa01316`.
- A **role/title or affiliation change** is a wider batch than a speaking gig — see the
  identity-surface checklist below. A one-off talk does NOT need those files.

## Awards & media features — the full surface list

An award or a press feature is a **wider** batch than a speaking gig (see `fe64b83`,
`24a9fd0` + `fbcf767`):

- `src/app/media-speaking/page.tsx` — `AWARD` / `MEDIA FEATURE` card (newest first),
  `EventRow`, and a refreshed "Latest Recognition" hero (its two stats and footer line too)
- `src/components/about/InteractiveTimeline.tsx` — timeline entry
- `src/app/page.tsx` — Past Achievements milestone (`milestones` array, newest first; the first 6 show before "See more")
- `src/app/bio/page.tsx` — meta description, intro paragraph, Credentials & Roles list
- `src/lib/schemas.ts` Person `award`, and `src/app/api/person/route.ts` `awards`
- `src/app/faqs/page.tsx` — trustworthiness answer, **twice** (accordion + FAQPage schema)
- `public/llms.txt` (trustworthiness + awards answers) and `public/ai.txt` (`Awards:`)
- `src/app/jci-manila/page.tsx` when it is a JCI item

No `eventSchema` entry: awards and features are not Events (`6b840fc`). A blog post only when
Myles asks or sends full article copy.

**Date by the source, place by the date** (RFP, `feat: add the RFP Philippines Real Finance People`):
when the source page shows a date, that is the item's date on every surface, even when Myles
sends it months later (his "December 2026" heading is the batch label). Announcement-month
dating is only the fallback for an undated page (TradeFlock). Card, `EventRow`, timeline and
home (newest first) go in the date's position; bio list, `award` arrays and `ai.txt` `Awards:` are
chronological too, not append-only. If the hero then showcases an item that is not the newest
dated one, its label is `featured recognition`, not `latest recognition`. By default the hero stays
on the newest-dated item, matching the first card below it and every other surface; showcase an
older item there only when Myles or the owner asks for it.

**Grand Slam wording:** "2026 JCI Grand Slammer" (attended all four JCI Area Conferences) and
"Project Chairman, Grand Slam Mission for Clark 2026" (a campaign role) are different things.
Never merge them; Myles checks that search and AI answers keep them apart.

## Identity & credential changes — the full surface list

Job title, employer, certification, membership: these appear on **seven** surfaces, four of
which are invisible to normal browsing and feed Google's knowledge panel and AI crawlers.
Missing them is the standard failure here (it happened on the 2026-08-19 Ilyon change —
the first pass caught only three of seven).

| # | File | Why it matters |
|---|---|---|
| 1 | `src/lib/schemas.ts` | Person `worksFor` **and** the `description` field just above it — two separate spots, easy to fix one and miss the other |
| 2 | `src/app/api/person/route.ts` | `description`, `role`, `formerRole`, `organization` |
| 3 | `src/app/bio/page.tsx` | page `metadata.description`, the intro paragraph, and the Credentials & Roles `<li>` list |
| 4 | `src/app/faqs/page.tsx` | answers appear **twice** — the visible accordion and the FAQPage schema below it. `replace_all` is usually right |
| 5 | `public/llms.txt` | the LLM-discoverability file — highest-impact surface for AI search |
| 6 | `public/ai.txt` | `Role:` / `Former role:` lines |
| 7 | `public/.well-known/ai-plugin.json` | `description_for_model` (validate JSON after editing) |

**Always finish with this sweep** — it is what catches the stragglers:

```bash
grep -rn "<old value>" src/ public/ | grep -vi "former\|previously\|served as"
```

Everything it returns should be a **dated historical record** (a past appointment, a video
title, a timeline entry). Those must stay — rewriting them falsifies the history. Anything
phrased in the present tense needs fixing.
- Curly quotes (`“ ”`) inside JSX string props, escaped `\"` inside the timeline's TS strings.

## Verify before proposing the commit

```bash
npx tsc --noEmit
npm run build     # catches missing assets / bad imports
```

Then propose the commit (specific files by name, never `git add .`) and wait for the go-ahead.
Commit messages follow `feat: <what was added>` with a bulleted body naming each surface touched.

## Design constraints

See `.impeccable.md` for the full design context. Non-negotiables: accent `#ed5128`,
dark sections `#0f100a`, `rounded-none` everywhere, Darker Grotesque display / Inter body /
Poppins labels. No pastels, no soft shadows, no gradient-startup look.

## Gotchas

- `next.config.mjs` conditionally adds `unsafe-eval` to the CSP for `NODE_ENV=development` —
  without it React hydration breaks in dev. Don't remove it.
- `/api/contact` sends a notification + auto-reply through Resend from
  `noreply@mylesyeotan.com` (the verified sender). Myles replies personally from his own inbox.
- `next-env.d.ts` is gitignored (auto-generated).
