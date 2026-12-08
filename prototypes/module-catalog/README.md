# Module catalog (prototype)

> **Version 2, current thinking as of Dec 3, 2026, with Dec 8 additions** (help logs can say what didn't work first; the Thinking tab lists the Dec 8 decisions). A version to react to, not a finished design. It follows the PRD as it stood on Dec 3: cards recommend and never gate, related content replaces prerequisites, tags can emerge and then get approved, and each module has a feedback prompt that goes to a review queue. Version 1 was a quick first pass and carried little weight. The Thinking tab in the page lists what is decided, what is a working name, and what is only proposed.

A rough probe of the PRD "[A Bottom-Up Module Catalog for The Upskilling Labs](PRD.md)" (draft of Nov 14, 2026). Help given in one situation gets logged in a few lines. Modules form around the situations that keep coming back. Each module is one Markdown file with a standard structure and a review of the learning material. Keeping it current runs through an open queue that anyone with permission can pick items up from (schema draft, proposal 10), not through named maintainers. The catalog lists each module as a card.

**Mostly made-up data.** Four of the five modules and most help logs here are invented for the prototype (each page says so). The fifth, *Design thinking in ten steps*, is written from a real Cycle 3 guide in `research/c03-civics-elections/guides/` and says so; it is not from the Labs' design thinking workshops, whose materials are not in the repo. Every module's source is a Must field (`source`), and none has been reviewed. They're shaped like the situations in the PRD (the GitHub connector, "ask the AI," a mentor solving it for someone). Two situation logs (Nov 25) are drawn from a real interview ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)), told by the participant, with names taken out; each says so.

Open it at `/prototypes/module-catalog/` on the pod site, or open `index.html` straight from disk.

## What it tests

1. **Can someone find a module that helps, and related modules from it?** Give a tester a situation and the catalog. The tester says whether they found a module that helps and whether its related modules help too. There is no right card. How search or browsing works is Front Door's lane.
2. **Can a help log become a module?** The Help logs view shows tags that recur with no module yet. `team-formation` is one in the sample data.
3. **Does the learning material get reviewed?** Every card shows "Not yet reviewed" until someone fills in `reviewed_by`, and a module can't be marked `stable` without it.

## How the pieces fit

| Piece | Where | What it is |
| --- | --- | --- |
| Help log (the schema draft's name; the Nov 21 memo said "situation log") | `help-logs/<date>-<slug>.md` | What the problem was, what didn't work first (optional) and what worked. Role, never a name. Template: `help-logs/_template.md`. The "Write a help log" view writes one for you and can open it as a GitHub issue. |
| Module | `modules/<slug>.md` | The module: its metadata in the front matter (shown on its page under "About this module"), then an overview (the general-knowledge entry), exercises, notes for facilitators and resources. `formed_from` lists the situations it grew from. Template: `modules/_template.md`. |
| Card | The catalog list, and the OpenGraph image on each module page | A view of a module, the way an event has a card: title, summary, thumbnail and a few metadata fields. The card is how you find a module. It isn't part of how a module is built. |
| Taxonomy | `taxonomy.md` | A small starting set of tags and metadata values. Any tag can be used. The build lists the new ones and counts them so they can grow from use. |

## Schema draft

[`schema.md`](schema.md) drafts how modules, offerings, resources, help logs and tags could be stored in OLOS, using Front Door's National, Regional and Both scoping. It's for Scaffolding and Front Door to work through together.

## Build

No dependencies. From this folder:

```bash
node build.mjs
```

It validates every module and help log, then writes `catalog.js`, a page for each module in `m/<slug>/`, and a thumbnail for each in `thumbs/`. Commit what it writes: the site has no build step. `node build.mjs --check` validates only.

The build fails, and writes nothing, when a module:

- leaves a Must metadata field empty (kind, output, stage, scale, delivered by, learning outcome, title, summary, status, source)
- says `source: written-from` without a `source_note`
- uses a metadata field that would make it required or graded (`required`, `mandatory`, `grade`, `score`, `credential`)
- is marked `stable` with nobody in `reviewed_by`
- sets up an attempt before the explanation (`timing: before-attempt`) without a `private_way_in` and a `way_out` (#5)
- points `formed_from` at a help log that doesn't exist

Values outside the starting set are only warnings, because the taxonomy is meant to grow.

## Choices to check

- **The card is a view, not part of a module.** The metadata belongs to the module. The card shows a default set of fields plus the title, summary and thumbnail, and a row of checkboxes above the cards switches each field on or off, so testers can say which ones they would use. The defaults are a guess for testers to correct. Home is off by default because whether learners should see it is open.
- **Plain words, then standard terms.** Authors write plain words. Each module page shows a proposed mapping to LRMI (kind of learning, time) and O*NET (skills) for a maintainer to check. The pairings are a proposal, not a decision.
- **Working names.** "Before you start" (what is recommended first; "Recommended preparation" is another candidate), "Handing over" (a facilitator-notes heading) and "Home" can change.
- **Learner filter not shown yet.** Decided Dec 8: the catalog is filterable by learner stage, in plain words. The "Stage" filter here means before, during or after a Cycle, so the learner filter needs another name, and whether it is a new field or a filter on "Who it's for" is open. It goes in once those are settled.
- **Help logs can say what didn't work first** (Dec 8), an optional section, so a log records the alternate route.
- **Skills as technical or durable** tests a suggestion from issue #47. It is not decided.
- **Feedback prompt.** "Was this the right fit?" on each module page opens a prefilled GitHub issue as the review-queue item. It never edits a module.
- **"Recurring" means two or more help logs sharing a tag with no module.** That is a display rule, not a decision. When repeated help becomes a module, and who decides, is still open.
- **Help logs as GitHub issues.** The log form opens a prefilled `Help log:` issue. Where logs really live is Front Door's lane.
- **Thumbnails are SVG.** Most link previews need PNG or JPG for `og:image`, so a real release would render PNGs.
- **Never required?** The build blocks `required`. A builder questions this: The Labs may need the flexibility to make some things required. A Cycle already requires turning in a project ([Record #37](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/37)); the pilot required weekly in-person time; attendance was expected in later Cycles. Modules complement Build Cycles. The builder's view: some modules or exercises could be required, or at least recommended, as part of a Cycle. That would mean a Cycle can mark a module required or recommended, even if the module itself stays neutral. "Prerequisite" could be one term for this; the module template already has a `prerequisites` field, which links modules to each other rather than to a Cycle. A Cycle 2 participant asked for "some prerequisites... before you go to some of these sessions" ([#39](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/39)). Open: required for whom, and who decides.
- **`validated`** marks the small top-down core (GitHub training) with a sentence, not a flag, so nothing in the format reads as "required."

## Who saw it, and what we learned

A few people have looked at it so far; their roles are still to add below. The PRD's first test is to write three or four real past workshops as modules and show their cards to a participant, a workshop leader and an employer.

| Date | Who (role) | What they did | What we learned |
| --- | --- | --- | --- |
| | | | |
