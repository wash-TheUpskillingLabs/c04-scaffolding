# Taxonomy (starting set)

A small starting set. Tags can emerge from use, and the Labs doesn't dictate them up front. A tag that isn't listed here is **emerging**: it can be used straight away, and an admin then approves it as a term, merges it into an existing one or declines it (the schema draft's "emerging" tags, and a Dec 3 decision, so the list doesn't overrun with near-duplicates like `github`, `GitHub` and `git-hub`). Who approves, how fast, and how someone asks for a new term are open, and a discussion point for the final product. `node build.mjs` counts every tag in use and lists the emerging ones awaiting approval.

This file is Scaffolding's input to the taxonomy shared with Wayfinding and Front Door, not the final word.

## Set from the top

Things the Labs validates as needed to join the ecosystem. A module can say it is one of these with `validated:`. Nothing in the format marks a module as required.

- `github` — GitHub training, validated as needed to join the ecosystem (steering committee interview, #25)

## Optional tools

- `lovable`
- `claude`
- `vercel`
- `supabase`

## Starting tags

- `github`
- `git`
- `team-setup`
- `team-formation`
- `prototyping`
- `prompting`
- `helping` (for training modules on helping without taking over)
- `facilitation`
- `research`

## Metadata fields with starting values

These are starting points, not a fixed list. `build.mjs` warns, but does not fail, when a value is outside them.

| Metadata field | Starting values |
| --- | --- |
| `kind` | `upskilling`, `training` |
| `status` | `draft`, `stable` |
| `output_type` | `training` (no required output), `workshop` (has an output) |
| `stage` | `prep`, `during`, `after` |
| `scale` | `1:1`, `1:few`, `1:cohort/public` |
| `timing` | `before-attempt`, `when-stuck`, `after` |
| `scope` | `general`, `cohort-specific` |
| `form` | `reading`, `exercise`, `recording`, `live-workshop` (more than one allowed). Proposed to map to LRMI's interactivityType: expositive, active, mixed |
| `home` (working name) | `national`, `regional`, `both` |
| `relation` (for related content) | `prerequisite`, `background`, `go-deeper`, `related`, `other-format` |
| `skill_type` | `technical`, `durable` (a test of a suggestion in issue #47) |
| `source` | `invented`, `written-from` (then `source_note` says what from) |

## Plain-words fields

`who_its_for` and `recommended_experience` (shown as "Before you start", a working name) are plain sentences, not coded values. They are advice and never a gate. Grow's learner stages (dependent, interested, involved, self-directed) are a starting point for the words, not required.

Decided Dec 8: the catalog is filterable by learner stage, in plain words a newcomer would pick for themselves. `stage` above means before, during or after a Cycle, so the learner filter needs another name ("Starting point" is suggested). Its name, its values, and whether it is a new field or a filter on `who_its_for` are open (PRD, The card).

## Standards for portability (proposed)

The field-by-field mapping, with the skill vocabularies compared, is in [`crosswalk.md`](crosswalk.md). It is a draft for the pod maintainer to trim.

Authors write plain words. The build adds the standard term next to them on each module page, so a maintainer can check the mapping. LRMI (Dublin Core) is proposed for the kind of learning, time and alignment, and O*NET for skills. The O*NET skill names the build accepts are the ones on onetonline.org's skills list as read on Dec 3. Proposed, not decided.
