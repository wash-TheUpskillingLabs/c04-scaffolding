# Module catalog and knowledge base: schema draft

Draft of Nov 19, 2026, for Scaffolding and Front Door to work through together. Existing OLOS tables are a starting point and can change where the catalog needs them to.

Second pass, after the pod lead's decisions of Nov 19: federated data, regional modules proposed to national, module types, approval before publishing, the database as the source of truth, and one `tags` table shared with participants.

## What this draws on

- The PRD "A Bottom-Up Module Catalog for The Upskilling Labs" (Nov 14) and the steering committee member's notes in it.
- This prototype's module metadata (`modules/_template.md`) and help logs (`help-logs/_template.md`), formerly called situation logs.
- Front Door's scoping of who owns what, National, Regional or Both ([`participants-scoping.md`](https://github.com/wash-TheUpskillingLabs/c04-frontdoor/blob/main/research/participant-scope/participants-scoping.md)), its [`participants` data dictionary](https://github.com/wash-TheUpskillingLabs/c04-frontdoor/blob/main/research/participant-scope/participants-data-dictionary.md), and the OLOS schema diagrams in [`research/olos-schema/`](https://github.com/wash-TheUpskillingLabs/c04-frontdoor/tree/main/research/olos-schema) (OLOS at `ca543cc`).
- Front Door's [dimensions mind map](https://github.com/wash-TheUpskillingLabs/c04-frontdoor/blob/main/research/Upskilling_Labs_dimensions_mindmap_rough-draft.pdf) (rough draft): its names for activities, participant roles, knowledge capture and location.

## Decided (Nov 19)

- **Both means federated.** A record lives in one place, national or a region, and can also appear in others as a listing.
- **National by default, with locations listed.** A regional lab can build its own module and propose it for the national catalog, so labs don't end up with many near duplicates.
- **Draft, then approve, then publish.** Nothing is posted externally until someone approves it. The same rules apply to outside hosts.
- **An admin turns an emerging tag into a term.** A new tag starts as "Other" with the person's own words.
- **The database is the source of truth.** The role of the Markdown files is open (see the end).
- **Participants' interests and expertise use the same `tags` table** as modules. Open to rethinking later.
- **The capture of help given is called a Help Log.** It records what didn't work and whether the person is still stuck, as well as what worked.
- **Participants can share to the Help Log from their Learning Log.** One yes/no question; the fields appear only on "yes," and the reflection stays private.
- **Permissions follow a record's home.** A help log tied to a location falls under that region's permissions and national's. A help log about national content, or from a virtual session, falls under national's.
- **No one approves their own work**, unless they're a super-admin or have been given that permission.
- **Geography decides what shows on a lab's page.** Sessions in other regions show on a lab's page when they're within a set distance. Participants choose to be notified for a whole region, or only for one or more specific locations (Washington, DC, but not Baltimore, MD).
- **When national accepts a regional module, national can take it and change it.** The lab can keep its original, or switch to the national version.

## Decided (Nov 25)

- **Access to content isn't tied to GitHub.** Being a GitHub maintainer, or having a GitHub account at all, is never what lets someone add, edit, link or approve content. Permissions come from OLOS roles (Front Door's roles and permissions work), and people work through the app. Roles that should be able to have content permissions include content authors and builders in residence, as well as module maintainers, organizers and others the pod names. The Markdown files in this prototype are not the gate (see the open question on their role). **GitHub stays.** The Labs keeps using it, and learning it stays part of the Cycle; the pod lead agrees with the organizer (#25) that it matters. This decision only means no one needs GitHub to add or keep catalog content. Why: a non-technical volunteer has to be able to keep the catalog (PRD), and GitHub was the barrier for a C03 participant ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)).
- **Anyone with permission can add links** between content (proposal 9).

## Home and listings: how federated data works

Every record that can be shared has a **home** and can have **listings**.

- **Home** is where the record lives and who looks after it: national, or one region (an OLOS `metros` row, a local lab).
- **Listings** are the other places it appears. Each listing is one region, or national.

Example: a GitHub workshop module lives at national. A session of it is held in Washington, DC, so the session lives in DC and shows on the DC page. A session in Baltimore lives in Baltimore, and also shows on the DC page because it's within the DC page's distance.

Listings come two ways:

- **By geography, for sessions.** A session shows on every lab page within that lab's listing distance. Nothing has to be added by hand. This needs a place for each session and a distance for each lab (see "Locations and distance").
- **By hand, for everything else.** A lab can list a national resource on its page, and a help log's visibility can name more than one region. Those are rows in `listings`.

The same two columns go on every shareable table:

| Column | Type | Notes |
|---|---|---|
| `home_scope` | text: `national`, `regional` | |
| `home_metro_id` | integer → `metros`, nullable | Set when `home_scope` is `regional` |

Listings sit in one table for all record types:

| `listings` column | Type | Notes |
|---|---|---|
| `record_type` | text: `module`, `session`, `resource`, `help-log` | |
| `record_id` | integer | |
| `metro_id` | integer → `metros`, nullable | Empty means the national listing |
| `listed_by_participant_id` | integer → `participants` | |
| `created_at` | timestamptz | |

A record always appears at its home, so its home needs no listing row.

| Record | Usual home | Usually listed |
|---|---|---|
| Module | National. Regional if a lab built it and hasn't proposed it, or national hasn't accepted it yet | Nowhere else needed: a national module shows everywhere. A regional module shows in its own lab |
| Session | The region where it's held. National if it's virtual | Every lab within its listing distance (Baltimore on the DC page), and national through its module. Virtual sessions show everywhere |
| Resource | National | Labs that want it on their page |
| Help log | The region where it was captured | Wherever its permissions allow (see `help_logs`) |

### Locations and distance

A region (`metros`) is bigger than a place. Greater Washington includes Washington, DC, and nearby cities; a participant may want DC sessions but not Baltimore ones. So places get their own table.

| `locations` column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `name` | text | "Washington, DC," "Baltimore, MD" |
| `metro_id` | integer → `metros` | The region it belongs to |
| `latitude`, `longitude` | numeric | For distance |

`metros` gets `latitude`, `longitude` and `listing_radius_miles`: how far away a session can be and still show on that lab's page. `sessions` (or its event) gets a `location_id`.

**Notifications.** A participant chooses what to hear about:

| `location_follows` column | Type | Notes |
|---|---|---|
| `participant_id` | integer → `participants` | |
| `metro_id` | integer → `metros`, nullable | A whole region: everything that shows on that lab's page |
| `location_id` | integer → `locations`, nullable | One place only. One of the two is set |
| `topics_only` | boolean | Only sessions matching their interest tags. Default false |
| `created_at` | timestamptz | |

OLOS already has follows for labs and pages (`auto_follows`, `page_follows_seeded` in Front Door's notes). This may fit there instead of a new table.

## Module types and what a module holds

A module has a **type**. How it's delivered (in person or virtual) belongs to each session, because the same GitHub workshop can run in person in DC and online the next month. The industry term for that is **delivery mode** (or modality: instructor-led in person, or virtual instructor-led).

| `modules.type` | What it is |
|---|---|
| `training` | Teaches a skill. No required output |
| `workshop` | Hands-on. People leave with an output |
| `hackathon` | A work day to build fast with others |
| `sensemaking` | A work day to explore a problem and find its paradox |
| `talk` | A presentation (the mind map's "Talks") |

`sessions.delivery_mode`: `in-person`, `virtual`, `hybrid`.

Each module also has a **category**, saying what kind of knowledge it is:

| `modules.category` | What it covers | Example |
|---|---|---|
| `lab-practice` | How we work at the Labs | How to use GitHub here, how to use Slack here |
| `methodology` | A method or practice from outside | Design thinking, Dorst's frame creation, agile |
| `tool` | A service or tool, and how to connect to it | Connecting to the Labs' GitHub, Vercel, Supabase, Claude |
| `skill` | A general skill | Prompting, user interviews |

The same words are also tag kinds (below), so a module can be tagged with more than one.

A module holds **activities**: the exercises people go through, worked back from the learning outcome. They're their own table so they can be listed, timed and reused.

**Module or resource?** (a builder's proposal, Nov 24) The test is whether it has a **learning outcome and exercises.** If it does, it's a module. If it's reference material, such as a setup guide for individuals and teams, it's a resource, even when a module or a Cycle step points to it. An example already in use: a Cycle 2 team's GitHub setup cheat sheet, written by a teammate after a one-on-one with a mentor ([#39](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/39)).

## The tables

```mermaid
erDiagram
    modules ||--o{ sessions : "is held as"
    metros ||--o{ sessions : "home of"
    events |o--o| sessions : "schedules"
    modules ||--o{ module_activities : "has"
    modules ||--o{ module_people : "kept by"
    sessions ||--o{ session_people : "taught by"
    participants ||--o{ module_people : ""
    participants ||--o{ session_people : ""
    modules ||--o{ module_prerequisites : "assumes"
    modules ||--o{ module_resources : "bundles"
    resources ||--o{ module_resources : ""
    help_logs ||--o{ help_log_resources : "points to"
    resources ||--o{ help_log_resources : ""
    modules |o--o{ help_logs : "formed from"
    tags ||--o{ taggings : ""
    participants ||--o{ participant_tags : ""
    tags ||--o{ participant_tags : ""
    sessions ||--o{ session_feedback : ""
    listings }o--|| metros : "listed in"
    reviews }o--|| participants : "by"
```

`participants`, `metros`, `events` and `resources` already exist in OLOS. The rest are new.

### `modules`

Home: national by default (see "Home and listings").

| Column | Type | Must or Should | Notes |
|---|---|---|---|
| `id` | serial | | |
| `slug` | varchar(100), unique | Must | |
| `title` | varchar(255) | Must | |
| `summary` | text | Must | The short description, shown on the card |
| `description` | text | Must | The long description: the general-knowledge entry |
| `type` | text (see above) | Must | |
| `category` | text (see above) | Must | |
| `kind` | text: `upskilling`, `training` | Must | Upskilling is for learners. A training module is for the people who deliver modules |
| `output` | text | Must for workshops | What people leave with |
| `learning_outcome` | text | Must | What the learner can do afterward |
| `level` | `ai_experience_level` | Must | Reuses the participant enum: `new`, `consumer`, `builder`, `shipper` |
| `preparation` | text | Should | Pre-reading or setup to do first |
| `stages` | text[]: `prep`, `during`, `after` | Must | Before, during or after a cycle |
| `scales` | text[]: `1:1`, `1:few`, `1:cohort/public` | Must | |
| `delivered_by_role` | text | Must | The role that usually runs it. Who taught each session is in `session_people` |
| `facilitator_notes` | text | Should | How to run it: what to ask instead of telling, and how to step back as people get more confident |
| `timings` | text[]: `before-attempt`, `when-stuck`, `after` | Should | |
| `learner_stages` | text[]: `dependent`, `interested`, `involved`, `self-directed` | Should | Dec 8: the catalog is filterable by learner stage, in plain words a newcomer would pick for themselves. The filter's name ("Starting point" suggested), its values, and whether it is this column or a filter on "Who it's for" are open. Not the same as `stages`, which is before, during or after a Cycle |
| `time_estimate` | text | Should | |
| `private_way_in`, `way_out` | text | Must if `before-attempt` | Planned struggle can read as public failure (#5) |
| `validated_note` | text | | For the small top-down core, such as GitHub training. A sentence, not a "required" flag |
| `cycle_id` | integer → `cycles`, nullable | | Set for a cohort-specific module |
| `contributed_by_org` | text, nullable | | An anonymized label for an outside contributor |
| `thumbnail_url` | text | Should | The card's Open Graph image |
| `home_scope`, `home_metro_id` | | | See "Home and listings" |
| `national_status` | text: `not-proposed`, `proposed`, `accepted`, `declined` | | For a regional module proposed to the national catalog |
| `derived_from_module_id` | integer → `modules`, nullable | | When national accepts a regional module, it makes a national copy it can change, pointing back to the original |
| `superseded_by_module_id` | integer → `modules`, nullable | | Set when a lab switches from its own module to the national version. Its original is retired and its page points to the national one |
| `status`, `version`, `published_version` | | | See "Approval and publishing" |
| `created_by_participant_id` | integer → `participants` | | |
| `proposed_to_national_at`, `national_decided_at` | timestamptz, nullable | | When a regional module was proposed, and when national accepted or declined it |
| `last_confirmed_at` | timestamptz, nullable | | When a maintainer last confirmed it's still current |
| `next_check_due` | date, nullable | | When it should be confirmed again (a year after the last check, as proposed under "Approval and publishing") |
| `retired_at` | timestamptz, nullable | | |
| `created_at`, `updated_at`, `published_at` | timestamptz | | |

Nothing marks a module as required or graded. No completions, scores or credentials (PRD non-goals).

### `module_activities`

| Column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `module_id` | integer → `modules` | |
| `position` | smallint | |
| `title` | text | |
| `instructions` | text | |
| `grouping` | text: `alone`, `pairs`, `group` | At least one alone and one with others is a good default (from a Poderator interview, #29) |
| `minutes` | smallint | |
| `created_at`, `updated_at` | timestamptz | |

### `module_people`

| Column | Type | Notes |
|---|---|---|
| `module_id` | integer → `modules` | |
| `participant_id` | integer → `participants` | |
| `role` | text: `maintainer`, `author`, `contributor` | The mind map's participant roles |
| `since`, `until` | timestamptz | |

Rule: a published module needs at least two current maintainers. *Proposed to be replaced by an open upkeep queue (proposal 10, Nov 25): permission says who can keep content current, and the queue shows who is.*

When national accepts a regional module, the national copy gets national maintainers. The lab's maintainers stay on their original for as long as the lab keeps it. If the lab switches to the national version, its maintainers can be added as contributors there. Public pages show roles, and names only where the person's profile allows it.

### `module_prerequisites`

| Column | Type | Notes |
|---|---|---|
| `module_id` | integer → `modules` | |
| `requires_module_id` | integer → `modules`, nullable | |
| `requires_tag_id` | integer → `tags`, nullable | A skill or tool with no module yet. One of the two is set |
| `created_at` | timestamptz | |

### `sessions`

A module held at a time and place. "Session" replaces the first draft's "offering."

| Column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `module_id` | integer → `modules` | |
| `event_id` | integer → `events`, nullable | Date, venue and RSVPs come from the event once it's scheduled |
| `delivery_mode` | text: `in-person`, `virtual`, `hybrid` | |
| `home_scope`, `home_metro_id` | | The region where it's held. National if virtual |
| `host_org` | text, nullable | An outside host |
| `status` | text: `proposed`, `scheduled`, `held`, `cancelled` | Shown externally only after approval |
| `proposed_start_at`, `proposed_end_at` | timestamptz, nullable | The dates a host proposes, before there's an event. Once `event_id` is set, the event's `start_at` and `end_at` are the real dates |
| `cancelled_at` | timestamptz, nullable | |
| `created_at`, `updated_at` | timestamptz | |

### `session_people`

| Column | Type | Notes |
|---|---|---|
| `session_id` | integer → `sessions` | |
| `participant_id` | integer → `participants` | |
| `role` | text: `teacher`, `co-teacher`, `host`, `mentor` | |
| `created_at` | timestamptz | |

### `session_feedback`

Feedback on the session, not on the learner.

| Column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `session_id` | integer → `sessions` | |
| `participant_id` | integer → `participants`, nullable | Empty for anonymous feedback |
| `useful` | smallint 1 to 5 | |
| `comment` | text | |
| `created_at` | timestamptz | |

### `resources` (existing)

OLOS's Library table. A module is a bundle of content, so its slides, guides, posts and recordings live here, and so does the rest of the knowledge base. Proposed changes:

- **File uploads.** `file_path` (Supabase Storage) next to the existing `url`, so a host can upload slides instead of linking them.
- **`content_type`** values to include `blog-post`, `guide`, `facilitation`, `recording`, `slide-deck`.
- **`audience`**: `learner` or `facilitator`.
- **Home and listings**, as above.
- **Tags** move from the jsonb `tags` column to `taggings`.
- **Approval**, the same as modules.

### `help_log_resources`

Links shared in a Help Log, from the Learning Log or anywhere else. Each one is a row in `resources`, so useful links reach the knowledge base, and a resource can show the problems it helped with.

| Column | Type | Notes |
|---|---|---|
| `help_log_id` | integer → `help_logs` | |
| `resource_id` | integer → `resources` | A new draft resource, or an existing one with the same URL |
| `created_at` | timestamptz | |

A resource made this way starts as a `draft` with the sharer as its author, and is published only after approval.

### `module_resources`

| Column | Type | Notes |
|---|---|---|
| `module_id` | integer → `modules` | |
| `resource_id` | integer → `resources` | |
| `purpose` | text: `learner`, `facilitator`, `preparation` | `preparation` is pre-reading |
| `position` | smallint | |
| `added_at` | timestamptz | |

### `help_logs`

A Help Log is the light capture of help given in one situation: what the problem was, what was tried, and how it ended. Anyone who helped can write one: a mentor, a Poderator, a peer or an organizer. The mind map files this under "Knowledge capture & Reuse." The first draft called these situation logs.

It's not the Learning Log. A Learning Log is a participant's weekly reflection on their own progress (`learning_logs` in OLOS). The participant, their Poderator and admins can see it. If the participant chooses `share_publicly`, OLOS copies only the reflection paragraph into `profile_updates`, which feeds the members-only updates feed (Front Door's notes on OLOS learning). A Help Log is about one problem and the help given, and is shared so modules can form from problems that keep coming back.

A log stays a few lines. Only the problem and the outcome are required.

| Column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `occurred_on` | date | Required. When the help happened, which can be days before it was logged |
| `problem` | text | Required. A few lines |
| `what_didnt_work` | text, nullable | Optional. What was tried first that didn't help, so the next person can skip it. With `what_worked`, this records an alternate route: the first fix didn't work, and this is what worked instead (Dec 8) |
| `what_worked` | text, nullable | Blank if nothing did |
| `outcome` | text: `resolved`, `partly-resolved`, `still-stuck` | Required |
| `help_needed` | text, nullable | When not resolved: what's still needed |
| `follow_up` | text: `none`, `requested`, `picked-up`, `done` | `requested` makes the log a request for help. It goes to whoever can act on the log's home (that region, or national), under the same permissions |
| `follow_up_by_participant_id` | integer → `participants`, nullable | Who picked it up |
| `follow_up_requested_at`, `follow_up_picked_up_at`, `follow_up_done_at` | timestamptz, nullable | Shows how long a request waited, and how long it took to resolve |
| `follow_up_log_id` | integer → `help_logs`, nullable | The log written when the follow-up happened, so a problem's history reads in order |
| `logged_by_participant_id` | integer → `participants` | Never shown outside the permissions below. Names are collected here (Dec 8); see "Names in help logs" below |
| `logged_by_role` | text | What others see: "a mentor," "a Poderator" |
| `scale` | text: `1:1`, `1:few`, `1:cohort/public` | |
| `source` | text: `learning-session`, `cohort`, `event`, `escalation`, `front-door`, `learning-log` | `escalation`: a team escalated in OLOS and a mentor accepted. `learning-log`: shared from the Learning Log by answering "yes" to "Anything from this week that might be useful to others?" |
| `learning_log_id` | integer → `learning_logs`, nullable | Set when it was shared from a Learning Log, as provenance. The entry itself isn't shared |
| `cycle_id` | integer → `cycles`, nullable | |
| `pod_id` | integer → `pods`, nullable | The pod it happened in |
| `project_id` | integer → `projects`, nullable | The project team it happened in. OLOS calls teams projects (`projects`, `project_memberships`). Kept separate from `pod_id` while OLOS has both; see the note on pods and teams below |
| `module_id` | integer → `modules`, nullable | Set when a module forms from it or it fits one |
| `home_scope`, `home_metro_id` | | Where it was captured |
| `visibility` | text: `support`, `regional`, `national` | Permission-based; see below. Default `support` |
| `visibility_changed_at`, `visibility_changed_by_participant_id` | | When it was last widened or narrowed, and by whom |
| `created_at`, `updated_at` | timestamptz | When it was logged and last edited |

**Still stuck is a signal.** When logs that share tags keep ending `still-stuck`, that's a module nobody has written yet. The catalog can count these next to the tags that recur without a module.

**Sharing from the Learning Log.** Decided Nov 19: shares go into the Help Log. How participants react is still to test.

The weekly Learning Log ends with one yes/no question, separate from the private reflection: "Anything from this week that might be useful to others?" The answer defaults to no. Only "yes" shows the fields below, so the Learning Log looks the same as now for anyone who doesn't want to share.

1. A participant writes their Learning Log as usual. They, their Poderator and admins can see it, and they can already share the reflection paragraph to the members-only updates feed.
2. They answer "yes" to "Anything from this week that might be useful to others?"
3. The Help Log fields appear, in plain words:
   - What were you stuck on? (`problem`)
   - What didn't work? (optional)
   - What helped? (`what_worked`)
   - Any links that helped? (optional; each becomes a draft resource, below)
   - Did it get solved? (`outcome`: yes, partly, still stuck)
   - If not, what would help? (`help_needed`, and an option to ask for follow-up)
   - Who helped, by role? ("a teammate," "a mentor")
4. They check it and take out names. Saving makes a Help Log with `source` set to `learning-log` and `learning_log_id` pointing back to the entry, its home in their lab, starting at `support` visibility. The usual permissions and approval decide where it goes from there.

Each link they add also goes to the knowledge base as a draft resource, linked back to the Help Log through `help_log_resources`. It goes through the usual approval before anyone else sees it. If the link is already in the knowledge base, the Help Log points to the existing resource instead of making a duplicate.

The reflection itself is never shared. Answering "no" is normal, and isn't tracked or counted in log health.

Why this shape:
- **Privacy and honesty.** The reflection stays where it is now, so people can keep writing it for themselves.
- **It follows a pattern OLOS already has.** `share_publicly` copies part of a Learning Log into a separate table, with the entry's ID as provenance. This does the same, into `help_logs`.
- **No pressure, no clutter.** One question, defaulting to no. The fields only appear on "yes."
- **It reaches help nobody logged.** Peers help each other far more often than mentors log it.
- **A still-stuck share is a request for help.** Asking for follow-up from here reaches someone who can act, beyond the people who read the Learning Log.

Questions to ask participants: Would you answer "yes" some weeks? What would make you answer "no"? Would you want to see where your share ended up?

**Who can see a help log.** At every visibility, the person who logged it, the people who support them and admins can see it:

| `visibility` | Who can see it |
|---|---|
| `support` (default) | The person who logged it; members of its pod and team (`pod_memberships`, `project_memberships`); Poderators in its home lab; organizers of its home lab; regional admins of its home lab; national admins |
| `regional` | All of the above, plus members of its home lab and of any labs in `listings` |
| `national` | All of the above, plus members of every lab |

"Organizers" means the lab's organizers (OLOS's `lab_leads`). Every Poderator in the home lab can see `support` logs, not only the pod's own, so Poderators can learn from each other's pods (decided Nov 19).

**A note on pods and teams.** At the Labs today, a pod is a group researching one problem area, and project teams form out of it later. In wider use, "pod" usually means a small cross-functional team that builds something together, which is closer to what the Labs calls a team. People at the Labs mix the two up already (organizer interview, #28). Whether to rename them is an open question (Nov 19). Two pairings have come up: **Pod** for the team with **Tribe** above it, or **Team** with **Track** or **Research Group** above it. Either way, the field for the team and the field for the larger group get those names (for example `pod_id` and `tribe_id`, or `team_id` and `track_id`). The proposal and where the terms come from are in the glossary. That's a change for OLOS and the Cycle, not only this schema, so it's listed as an open question.

**Names in help logs (Dec 8).** Names of the people involved are collected in the database. Upskillers see roles (`logged_by_role`, and roles in the text), not names. Poderators, and possibly other roles, will likely need names. Open: which roles see names; whether someone sees names on their own log; how people who are not members are recorded; what happens to names typed into free text; and opting out.

**Who can widen a help log.** Permissions follow the log's home:

- A help log tied to a location (`home_scope` regional) falls under that region's permissions and national's. People with the right permission in that lab, or nationally, can see it and widen it to other regions or to national.
- A help log about national content, or from a virtual session (`home_scope` national), falls under national's permissions only.

Whether identifying details must come out before a help log goes beyond its home is still open.

### `tags`, `taggings` and `participant_tags`

One taxonomy for modules, resources, help logs and people.

| `tags` column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `slug` | varchar(50), unique | |
| `label` | text | "GitHub," "Vibe coding," "Design thinking" |
| `kind` | text: `topic`, `lab-practice`, `methodology`, `tool`, `skill` | |
| `framework` | text, nullable | For methodology terms from Record #20's crosswalk: `dorst`, `double-diamond`, `ideo`, `agile`, `lean-startup` |
| `status` | text: `emerging`, `term`, `set-from-top` | |
| `proposed_by_participant_id` | integer → `participants`, nullable | |
| `approved_by_participant_id` | integer → `participants`, nullable | The admin who made it a term |
| `created_at`, `approved_at` | timestamptz | |

**Emerging tags.** When someone picks "Other" and writes their own, it becomes an `emerging` tag. It can be used straight away on their own record, and other people can pick it. An admin approves it as a `term`, merges it into an existing term, or declines it.

`taggings`: `tag_id`, `record_type` (`module`, `resource`, `help-log`, `session`), `record_id`, `created_at`.

`participant_tags`: `participant_id`, `tag_id`, `relation` (`interest`, `expertise`), `added_at`, `removed_at`. Keeping `removed_at` instead of deleting the row shows how someone's interests and expertise change over time, the mind map's "longitudinal view." This replaces the free-text `interest_areas` and `primary_expertise` that Front Door marked "New table." With the same tags on people and modules, the catalog can suggest modules from someone's interests, and find people with the expertise to teach or review a module.

## Dates

Every table records when a row was created, and most record when it was last changed. These dates carry meaning of their own:

| Date | Where | What it shows |
|---|---|---|
| When the help happened | `help_logs.occurred_on` | Can be days before it was logged (`created_at`) |
| How long a request for help waited | `help_logs.follow_up_requested_at`, `follow_up_picked_up_at`, `follow_up_done_at` | Whether still-stuck people get help in time |
| When a session happens | `events.start_at`, `end_at` once scheduled; `sessions.proposed_start_at` before then | |
| When something was published, and which version | `modules.published_at`, `reviews.reviewed_at` and `version` | |
| When a module was last confirmed as current | `modules.last_confirmed_at`, `next_check_due` | |
| How long review takes | `reviews.requested_at` to `reviewed_at` | Whether approval is slowing contributors down |
| When a regional module went national | `modules.proposed_to_national_at`, `national_decided_at` | |
| When a tag became a term | `tags.created_at`, `approved_at` | |
| How a person's interests and expertise change | `participant_tags.added_at`, `removed_at` | |
| Who kept a module, and when | `module_people.since`, `until` | |

Times are stored as `timestamptz`, in UTC. They're shown in the lab's time zone (`metros.timezone`). A date with no time, like `occurred_on`, is the lab's local date.

## Approval and publishing

Every module, session and resource goes through the same states. Nothing is shown externally before approval.

| `status` | Who sees it |
|---|---|
| `draft` | The author and the people on it |
| `in-review` | Plus reviewers |
| `approved` | Ready to publish |
| `published` | Everyone its home and listings allow |
| `retired` | Kept for the record, no longer listed |

**Reviews.** One table for all record types:

| `reviews` column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `record_type`, `record_id` | | |
| `version` | integer | The version reviewed |
| `reviewer_participant_id` | integer → `participants` | |
| `outcome` | text: `approved`, `changes-requested`, `declined` | |
| `checks` | jsonb | Which checks passed (below) |
| `notes` | text | |
| `self_approved` | boolean | True when the reviewer is also an author or maintainer. Only allowed with that permission |
| `requested_at` | timestamptz | When it was sent for review |
| `reviewed_at` | timestamptz | |

**Who can approve.** Not the author or a maintainer of the record, unless they're a super-admin or have been given permission to approve their own work. That permission belongs in Front Door's roles and permissions work. National approves national records. A lab approves its own records, and national can too.

**What a review checks (proposal).** From the PRD and the interviews:
- The learning outcome is stated, and the activities lead to it.
- The level and preparation are right for the audience.
- At least one activity to do alone and one with others.
- Facilitator notes say how to help without taking over.
- An attempt-first module has a private way in and a way out.
- No names, recordings of people, or identifying details. Outside content is anonymized where needed.
- Fit with the Labs (brand safety). Content is accurate and current.

**Content governance (agreed Dec 8).** The PRD adds a guideline for how often content is checked, by whom, and when it is retired. It is not written yet. The proposal below is a starting point for it, and the `retired` status above is where retired content goes.

**When it's reviewed again (proposal).** Editing a published module makes a new draft version. The published version stays up until the new one is approved, so nothing changes in front of learners without review. Beyond that, a maintainer confirms each module is current once a year, or a module is flagged when its feedback drops. How often is for the pod to set.

### An outside host shares their material

An outside host can upload their slides and fill in the metadata in one form. That creates a draft resource, a draft module (or a link to an existing one) and a proposed session, all of which go through approval.

| What the host enters | Stored as |
|---|---|
| The file (slides) | `resources.file_path` |
| Title | `modules.title` |
| Short description | `modules.summary` |
| Long description | `modules.description` |
| Type | `modules.type` |
| Topics: one or more, or "Other" with their own words | `taggings`. "Other" makes an emerging tag |
| Level | `modules.level` |
| Pre-reading or preparation | `modules.preparation`, and `module_resources` with purpose `preparation` |
| Where and when they're presenting | `sessions` and `events` |

## How people connect

| A person… | Through |
|---|---|
| keeps a module | `module_people` |
| reviews or approves something | `reviews`, `tags.approved_by_participant_id` |
| teaches or hosts a session | `session_people` |
| attends a session | the existing `event_rsvps`, through `sessions.event_id` |
| saves a module or resource | the existing `saved_items` |
| logs help they gave | `help_logs.logged_by_participant_id` |
| asks for more help, or picks up a request | `help_logs.follow_up`, `follow_up_by_participant_id` |
| gives feedback on a session | `session_feedback` |
| sees local sessions | their `metro_id` (Front Door's dictionary: the authoritative local lab), plus sessions within that lab's listing distance |
| gets notified about sessions | `location_follows`: a whole region, or specific places only |
| is matched to modules | `participant_tags` against module tags, and their level against `modules.level` |

`role_intents` (cycle, events, volunteer, mentor) could decide whether someone sees training modules by default.

## Changes this asks of OLOS

- **`events` has no region or coordinates.** It needs `home_metro_id` and a `location_id`, so a session's event shows on every lab page within distance.
- **`metros`** gets coordinates and a listing distance. A new `locations` table holds places within a region.
- **Permissions** for approving your own work, and for seeing and widening help logs, and picking up follow-ups, regionally and nationally.
- **`resources`** gets file uploads, an audience, home and listings, approval, and tags out of jsonb.
- **`participants.interest_areas` and `primary_expertise`** move to `participant_tags`.
- **`ai_experience_level` is defined but never set.** Modules use it as their level. Matching people to modules needs sign-up to ask it.
- **`saved_items` is keyed by slug.** Modules and resources need slugs that don't collide, or `saved_items` needs a type column.
- **Admin screens** for approving records and tags.

## Proposed from a C03 participant interview ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)), Nov 25

Not decided. For the pod to work through with the updated PRD. A C03 problem proposer described what she needed and couldn't find. Each proposal says what happened, what this draft already does, and what would change. The largest change is one way to say where content is used (proposals 2 to 4 and 6).

**On names.** New names avoid two words this draft already uses: `resources.content_type` is a format (guide, recording), and `modules.level` is experience (new to shipper). Column names are snake_case and values kebab-case, as elsewhere in this draft. The labels are what people would see.

### 1. Asking for help from the Learning Log

**What happened:** she wrote in her Learning Log that she was stuck, more than once, and no one followed up. She wanted someone to reach out to her and her team and help them get back on track.

**What the draft does:** a Learning Log turns into a request for help only if the participant says yes to "Anything from this week that might be useful to others?" and then asks for follow-up. That question is for offering help. She was asking for it.

**Proposal:** ask and offer become two separate questions.
- **Ask.** When the answer to "Are you stuck?" (#28) is yes, one more question: "Would you like someone to reach out?" A yes creates a Help Log with `source` `learning-log`, `outcome` `still-stuck` and `follow_up` `requested`, with the pod and team set. Only what they choose to write goes in `problem`; the reflection stays private. Whether this defaults to yes is open.
- **Offer.** Unchanged: "Anything from this week that might be useful to others?", default no.
- **Who receives it** depends on who can see Learning Logs (open question below). Today Poderators can't ([#39](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/39)). A request that reaches nobody fails the way hers did.

| New `help_logs` column | Type | Label | Notes |
|---|---|---|---|
| `reach_out_to` | text: `person`, `team` | "Who should someone reach out to?" | Just me, or my team too. Tells a Poderator whether to meet one person or the team |

### 2 to 4, 6. Where content is used

**What happened:** she wanted the recording of a session she couldn't attend, something to go back to after a session, something to read before one, and examples of past work to see what she'd be doing. A Cycle 1 participant (#29) found past decks useful the same way. And a builder asked for steps in a Cycle, like the hackathon, to point to modules and guides (open questions).

**What the draft does:** separate link tables, one per pair: `module_resources` (purposes `learner`, `facilitator`, `preparation`), `help_log_resources`, and `modules.cycle_id` (one module, one Cycle). Nothing links material to a single session, nothing says "after," and nothing points to a step in a Cycle.

**Proposal:** one `content_uses` table. Each row says *this item* (a module or resource) *is used here* (a module, session, event, Cycle step, Help Log or project), *when* (before, during, after), *for whom*, and *how strongly it's expected*. It follows the pattern this draft already uses for `listings`, `taggings` and `reviews`.

| `content_uses` column | Type | Label | Notes |
|---|---|---|---|
| `id` | serial | | |
| `item_type`, `item_id` | text: `module`, `resource`; integer | "What" | The module or resource |
| `used_in_type`, `used_in_id` | text: `module`, `session`, `event`, `cycle-step`, `help-log`, `project`; integer | "Where it's used" | |
| `timing` | text: `before`, `during`, `after`, `anytime` | "When to use it" | `before` replaces `preparation`. `after` is the follow-up she asked for |
| `for_role` | text: `learner`, `facilitator` | "For" | Default `learner` |
| `expectation` | text: `required`, `recommended`, `optional` | "Required, recommended or optional" | Default `optional`. `required` only from a Cycle step, so a module itself stays optional (PRD non-goals) |
| `position` | smallint | | Order on the page |
| `note` | text, nullable | "Why it's here" | One line: "Watch this if you missed the hackathon session" |
| `added_by_participant_id` | integer → `participants` | | |
| `created_at` | timestamptz | | |

What kind of thing an item is stays on the resource: `resources.content_type` gains `example` (past decks, past projects), next to `recording` and `guide`.

What it replaces and adds:

| Today | With `content_uses` |
|---|---|
| `module_resources` | used in a `module`, timing `before` or `during`, for a `learner` or `facilitator` |
| `help_log_resources` | used in a `help-log`, timing `anytime` |
| `modules.cycle_id` | used in any number of `cycle-step`s, in any Cycle |
| (nothing) | used in a `session`, timing `after`: that session's recording and slides |
| (nothing) | used in a `cycle-step`: examples of past work for that step |
| (nothing) | used in a `cycle-step`, `recommended`: the hackathon recommends GitHub setup; the step into project teams recommends team ground rules |
| (nothing) | used in a `project`: what a team was pointed to, so a Poderator can see it |

Prerequisites aren't a use; they move to `related_content` (proposal 9).

Trade-off: like `taggings`, the link can't use a foreign key, so the app checks that both ends exist. The gain is one place to ask "what goes with this?" from either side. A session's page lists its recording and follow-up; a resource's page lists every session, step and module that uses it; the catalog can find resources nothing uses.

**Steps in a Cycle**, so `content_uses` has something to point to:

| `cycle_steps` column | Type | Label | Notes |
|---|---|---|---|
| `id` | serial | | |
| `cycle_id` | integer → `cycles` | | |
| `position` | smallint | | |
| `name` | text | "Step" | "Pod formation," "Hackathon," "Project teams form," "Meet the Projects" |
| `stage` | text: `prep`, `during`, `after` | | Same values as `modules.stages` |
| `event_id` | integer → `events`, nullable | | When the step is an event |
| `starts_on`, `ends_on` | date, nullable | | |
| `what_to_expect` | text | "What to expect" | She didn't know what to expect at the hackathon, or what project teams would look like |

This is also where the participant guide's steps and Wayfinding's stops could meet. One set of steps reused by every Cycle, or steps set per Cycle, is open.

### 5. A day with several sessions

**What happened:** C03's hackathon split people into two rooms, by whether they'd come the Saturday before. She was in the room with three presenters, including the problem-solving workshop she still uses; the interviewer was in the other room and missed it. She wanted each presenter's topic listed ahead of time, so people could choose what fits what they're building.

**What the draft does:** one event, one session.

**Proposal:** one event can have many sessions (`sessions.event_id` already allows it; the diagram changes to one-to-many). New `sessions` columns:

| Column | Type | Label | Notes |
|---|---|---|---|
| `track` | text, nullable | "Room or track" | "Room A," "Newcomer track" |
| `starts_at`, `ends_at` | timestamptz, nullable | "Time" | Within the event |
| `who_its_for` | text, nullable | "Who it's for" | One line. The module's learning outcome and level say what it teaches; this says who should come today |
| `placement_rule` | text, nullable | "How people are placed in this room" | When people are sent to a room rather than choosing ("if you weren't here last Saturday"). Writing it down makes a split visible, so it can be questioned |

The day's agenda then lists every session with its topic and who it's for, and afterward, its recording. A second hackathon once teams form (the interviewer's idea, parked) would be one more Cycle step with its own event.

### 7. Pod and team

She said "pods" when she meant project teams, another example of the mix-up. Added to the open question below; no change beyond what that decides.

### 8. Feedback: helpful, right level, used it later

**What happened:** months later, she still remembered specific sessions, and still applies one to most of what she does. The PRD's problem statement is that participants have no good way to say what worked. Fit mattered as much as quality: one participant found sessions not matched to her level (#16), another found the timing off (#23), and she wanted to know who each session was for.

**What the draft does:** `session_feedback`, a 1-to-5 usefulness score and a comment, on sessions only. Someone who watches a recording or uses a guide later has nowhere to say it helped.

**Proposal:** three short questions, each optional, on sessions, resources and modules. They replace `session_feedback`.

| `feedback` column | Type | Label | Notes |
|---|---|---|---|
| `id` | serial | | |
| `about_type`, `about_id` | text: `session`, `resource`, `module`; integer | | What the feedback is about |
| `when_asked` | text: `right-after`, `weeks-later` | | |
| `helpful` | boolean, nullable | "Was this helpful?" | Asked right after |
| `right_level` | text: `too-basic`, `about-right`, `too-advanced`, nullable | "Was this the right level for you?" | Asked right after. Tests the module's level and the session's "who it's for" |
| `used_since` | boolean, nullable | "Have you used anything from this?" | Asked a few weeks later. Shows what lasts, which an answer on the day misses |
| `comment` | text, nullable | "Anything to add?" | What helped, what didn't, or what they used |
| `earlier_answer_id` | integer → `feedback`, nullable | | Links a later answer to the same person's first one, if they gave one |
| `participant_id` | integer → `participants`, nullable | | Empty for anonymous feedback |
| `created_at` | timestamptz | | |

Feedback is about the material, never the learner. The later question goes only to people who attended or opened the material, and only once.

### 9. Related content, and which way it goes

**What happened:** after a session she didn't know where to go to learn more. Others asked from both ends: one participant wanted learning in levels, with a pointer to what you're expected to know first, and more advanced workshops after the basics (#16); another pictured a newcomer who liked one workshop and wanted to know what else there was (#23).

**What the draft does:** `module_prerequisites` says what a module needs first. Shared tags show what's on the same topic, but not whether it's easier, harder or the same thing in another form.

**Proposal:** links between modules and resources that say the direction.

| `relation` | Label on the page | Example |
|---|---|---|
| `prerequisite` | "You'll need this first" | GitHub setup, before GitHub as a team |
| `background` | "New to this? Start here" | Intro to Claude in context, before Rapid prototyping |
| `go-deeper` | "Ready for more? Go further" | GitHub as a team, after GitHub setup |
| `related` | "Related, same level" | Team ground rules, next to GitHub as a team |
| `other-format` | "Same thing, another way" | A workshop's recording and its written guide |

| `related_content` column | Type | Notes |
|---|---|---|
| `id` | serial | |
| `from_type`, `from_id` | text: `module`, `resource`; integer | |
| `to_type`, `to_id` | text: `module`, `resource`, `tag`; integer | `tag` only for `prerequisite`: a skill or tool with no module yet |
| `relation` | text: `prerequisite`, `background`, `go-deeper`, `related`, `other-format` | `background` and `go-deeper` are each other's reverse, so one row shows on both pages. A prerequisite shows on the later item as "You'll need this first" and on the earlier one as "Leads to" |
| `note` | text, nullable | One line on why: "if you've never used a terminal" |
| `added_by_participant_id` | integer → `participants` | |
| `created_at` | timestamptz | |

- **Prerequisites move into this table (recommended, Nov 25).** A prerequisite is the same kind of link, only stronger: "you'll need this first," where background says "if this is new to you." One table lets a page show both together. It replaces `module_prerequisites`; its `requires_tag_id` becomes a link to a `tag`.
- **Who can add links (decided, Nov 25):** anyone with permission to. Which roles have it belongs in Front Door's roles and permissions work, like approving your own work.
- **Levels can suggest links; a person confirms them.** Two modules on the same tag at levels `new` and `builder` hint at a direction, but level alone doesn't show one leads to the other.
- **Feedback points to missing links** (proposal 8). Often "too advanced" suggests a `background` link; often "too basic," a `go-deeper` link.
- **`other-format`** is for people who'd rather read than watch, or the reverse, which she raised.

### 10. An open queue instead of two named maintainers

**What happened:** this draft requires two current maintainers before a module can be published, so one volunteer leaving doesn't orphan it. The number two is the pod's, not a source's (PRD, Parked ideas). Volunteers often commit hard for a few months and then step back (the Brigades case), and "maintainer" already means a GitHub role and a C04 pod role.

**Proposal:** keep two things separate.
- **Permission** says who *can* do upkeep: anyone with permission to edit content in the module's home (a lab, or national). Which roles have it is Front Door's roles and permissions work (Decided, Nov 25).
- **The queue** shows who *is* doing it. Work that needs doing goes into an open queue. Anyone with permission picks an item up, and everyone can see what's open, what's picked up and by whom, and what's done.

This replaces the two-maintainer rule. A module can be published with no named people. Its page credits its authors, and can show who's looking after it now, if anyone has said so. Nobody is required.

| `upkeep_queue` column | Type | Label | Notes |
|---|---|---|---|
| `id` | serial | | |
| `about_type`, `about_id` | text: `module`, `resource`; integer | "What" | |
| `reason` | text: `yearly-check`, `feedback`, `proposed-change`, `broken-link` | "Why it's here" | `yearly-check` when `next_check_due` arrives. `feedback` after a run of "not helpful" or "too advanced" (proposal 8). `proposed-change` when someone suggests an edit |
| `status` | text: `open`, `picked-up`, `done`, `put-back` | "Status" | Someone who can't finish puts it back, and it's open again |
| `picked_up_by_participant_id` | integer → `participants`, nullable | "Picked up by" | Shown by name only where their profile allows; otherwise by role |
| `opened_at`, `picked_up_at`, `done_at` | timestamptz | | Shows how long items wait, like help requests |
| `home_scope`, `home_metro_id` | | | Whose queue it's in: a lab's or national's. National can pick up a lab's items, so a lab with nobody active doesn't strand its content |
| `created_at`, `updated_at` | timestamptz | | |

- **It follows a pattern the draft already has.** A help request moves from requested to picked up to done, with who and when (`help_logs.follow_up`). Upkeep works the same way.
- **Visible to everyone** makes unclaimed work obvious, so it doesn't become everyone's job and no one's.
- **A picked-up item that sits too long** goes back to open, or its holder gets a nudge. How long is open.
- **It shows load.** The PRD asks for "some way to see when a few people carry most of the sessions." The queue shows who picks up most of the upkeep.
- **It's a first task.** The PRD suggests keeping the catalog current as a first task for a new volunteer. Open items are easy to find.
- **The orphan risk moves from the module to the role:** a lab where nobody holds the permission, or nobody checks the queue. Each home should have at least one person with the permission, and national is the backstop.
- **Help requests could share this queue later**, with a `kind` field. They have different people with permission, so they stay separate for now.

`module_people` stays for credit (`author`, `contributor`), and for anyone who chooses to say they're looking after a module now. The prototype's build no longer requires two maintainers (Nov 25).

### Not schema

- **Formats and where content lives** (reading or watching, YouTube, not wanting another app or portal): how content shows up. Front Door and Wayfinding.
- **Learning Log bugs** (entries erase if you leave; a week shown as overdue when it wasn't): OLOS's Learning Log form. In the confusion log ([#17](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/17)).
- **Team ground rules and best practices**, and **which tool to use when**: content (`lab-practice` and `tool` modules or resources), used in the step into project teams through `content_uses`.

## Open questions

- [ ] Must identifying details come out of a help log before it's seen beyond its home?
- [ ] Help log names (Dec 8): which roles see names, names on one's own log, non-members, names in free text, opting out. See "Names in help logs".
- [ ] Learner filter (Dec 8): its name, its values, and whether it uses `learner_stages` or `who_its_for`.
- [ ] Content governance (Dec 8): how often content is checked, by whom, and when it is retired. Who is the catalog content maintainer, a new role with nobody named?
- [ ] What does a review check, and how often is a module confirmed as current? Drafted above as a proposal.
- [ ] What's the default listing distance, and can each lab change its own?
- [ ] Do notifications fit OLOS's existing follows, or need `location_follows`?
- [ ] When national changes a module it took from a lab, is the lab told, and can it pull the changes into its original?
- [ ] "Maintainer" is a GitHub role, and in C04 a pod role. With the upkeep queue (proposal 10), content may not need the word: does a module show who's looking after it now at all, and if so, what is that called?
- [ ] Upkeep queue (proposal 10): how long can an item stay picked up before it goes back to open? Should help requests share the queue later?
- [ ] A content system (Nov 25): an existing one such as Sanity, which the pod lead says is free for volunteer-led organizations and works with Claude Code and GitHub, or a custom one a builder has offered to build. It would let volunteers edit without GitHub. Either way, it has to support reusable content components and a flexible content model (PRD, The module), and permissions that follow a record's home. Options are compared in [content-system-options.md](content-system-options.md). How would it relate to OLOS, which this draft treats as the source of truth: is the content system the source for module and resource text, with OLOS holding sessions, people and permissions, or does it sync into OLOS? Front Door's lane.
- [ ] What role do the Markdown files play now that the database is the source of truth? Options: drop them; keep them as seed data for OLOS; or export published modules to Markdown so they can be shared and sent upstream to OLOS as open source.
- [ ] Who gets notified when a help log asks for follow-up, and how fast should someone pick it up?
- [ ] How do participants react to the Learning Log's "useful to others" question? See "Sharing from the Learning Log" under `help_logs`.
- [ ] Which pairing: Pod with Tribe above it, or Team with Track or Research Group above it? Needs the other pods and organizers, and changes OLOS's `pods` and `projects`. Another example of the mix-up: a C03 participant said "pods" for project teams ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)).
- [ ] Should Cycles map to modules? A builder suggests some modules or exercises could be required, or at least recommended, as part of a Cycle, while others stand alone as complementary workshops. Today `modules.cycle_id` ties one module to one Cycle, and prerequisites link modules to each other, but a module like GitHub basics would serve many Cycles. The builder's example: the hackathon could recommend completing the GitHub modules and point participants to a setup guide for individuals and teams. So the link may need to attach to a step or event within a Cycle (such as the hackathon), not only the Cycle as a whole, and to point to resources (guides) as well as modules. Open: a link from a Cycle, or a step or event in it, to modules and resources, with a level (required, recommended), the module itself staying neutral. Background: a Cycle already requires turning in a project, and the pilot required weekly in-person time ([Record #37](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/37)). Evidence from a Cycle 2 participant ([#39](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/39)): "Here's some prerequisites... things that you should become familiar with, or already... have going, before you go to some of these sessions"; his team got set up on GitHub because a teammate wrote "a step-by-step document on how to set up a project in GitHub and connect it into Claude Code." A C03 participant ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)) supports linking from a step rather than the whole Cycle: a mentor set up GitHub for her, then for her team, and she wanted examples of past work and what to expect at each step. See `content_uses` and `cycle_steps`, proposed above.
- [ ] What do people call all of this learning content together: modules plus resources such as guides? The Labs' site uses "Learning Library" ("Learning Library · on-demand. Learn at your own pace," with three guides; see the glossary). This draft uses "knowledge base." OLOS calls the `resources` table the Library. Participants see the name, so one term would help.
- [ ] Asking for help from the Learning Log: should "Would you like someone to reach out?" default to yes? Who receives the request: the Poderator, the lab's organizers, or both? (Proposal 1 above.)
- [ ] One `content_uses` table, or keep separate link tables with foreign keys? (Proposals 2 to 4, 6.)
- [ ] Steps in a Cycle: one template reused by every Cycle, or steps set per Cycle?
- [ ] Related content (proposal 9): the recommendation is to move `module_prerequisites` into `related_content` as a `prerequisite` relation. Confirm. (Who can add links is decided: anyone with permission to.)
- [ ] "Was this helpful?" (proposal 8): who sees the answers? Presenters are volunteers, and public counts could put people off. With small groups, should comments come before counts? How many weeks before the follow-up, and through what (email, Slack, the dashboard)?
- [ ] Who can see Learning Logs? This draft says "the participant, their Poderator and admins can see it." A Cycle 3 Poderator "never saw any of that stuff... Nobody told me where it was," and Poderators had no access to the Learning Log in OLOS, confirmed by an organizer or developer ([#39](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/39); see the glossary). An organizer said the "Are you stuck" question "was supposed to be for the Poderators" (#28). Which is current, and should Poderators see it? A C03 participant reported being stuck in it and no one reached out ([#42](https://github.com/wash-TheUpskillingLabs/c04-scaffolding/issues/42)); proposal 1 above depends on the answer.
