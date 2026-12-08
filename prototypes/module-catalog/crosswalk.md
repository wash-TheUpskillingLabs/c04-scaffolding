# Crosswalk: module fields to LRMI and IEEE LOM

Draft of Dec 3, 2026. **A proposal for the pod maintainer to trim, not a decision.** The pod maintainer agreed that Form uses standard language (following #47) and said not every field may need a standard term. Some standard terms may be filled in after coaching: the author writes plain words, and a maintainer or coach maps them afterward. The last column is a proposal on who fills each one.

## How to read it

- **LRMI** is the Learning Resource Metadata Initiative, a Dublin Core community specification (version 1.1) that adds education properties to Schema.org.
- **LOM** is IEEE 1484.12.1, the Learning Object Metadata standard (latest revision 2020). It has about 76 elements in nine categories.
- **Fit:** *Direct* means the standard has a field that means the same thing. *Partial* means it covers part of it. *None found* means the pages read have nothing for it. It is our own field, and no mapping is needed.
- The mapping between LRMI and LOM is the Creative Commons wiki's, not mine.

## Fields that map

| Our field | PRD priority | LRMI (Schema.org) | LOM | Fit | Filled by, and when (proposal) |
| --- | --- | --- | --- | --- | --- |
| Title | Must | `name` | Title | Direct | Author, when writing |
| Form (reading, exercise, recording, live workshop) | Should | `learningResourceType`, plus `interactivityType` (active, expositive, mixed) | Learning Resource Type, Interactivity Type | Partial: see "Form values" below | Author picks in plain words; maintainer maps the standard term after coaching |
| Time | Should | `timeRequired` (ISO 8601 duration) | Typical Learning Time (5.9) | Direct | Author, when writing; the build writes the standard form |
| Who it's for | Should | `educationalRole` (role only) | Intended End User Role (teacher, author, learner, manager) | Partial: the standards hold a role, not "people new to GitHub" | Plain words by author or maintainer, confirmed by a reviewer; map the role only |
| Kind (upskilling or training) | Must | `educationalRole` | Intended End User Role | Partial: a training module is for people who deliver, close to "teacher" | Author, when writing |
| Situation, working name | Should | `educationalUse` ("the purpose of the work in the context of education") | `instructionalMethod`, per the CC mapping | Partial; unverified, see "Checks" | Maintainer, after coaching or from help logs |
| Maps to (a design thinking or agile step) | Should | `educationalAlignment` with `alignmentType`, `educationalFramework`, `targetName` | `conformsTo`, per the CC mapping | Partial: fits a framework node, not free text | Maintainer, after coaching |
| Skills (typed technical or durable) | Proposal | `educationalAlignment` to a skills framework (O\*NET, ESCO or Lightcast, see below) | `conformsTo`, per the CC mapping | Partial: the technical or durable type has no standard field | Maintainer maps the plain name to the chosen vocabulary after coaching |
| Tags | Must | `about` | subject | Direct | Author suggests; approved before they become terms |
| Written from a source (`source`, `source_note`) | Proposal | `isBasedOn` (LRMI: `isBasedOnUrl`) | isBasedOn | Direct | Author, when writing |
| Related content | Should | `isBasedOn` covers only "based on" | Relation category, per #47 | Partial: prerequisite, background and go-deeper not covered on the pages read | Author, with a maintainer checking |
| Reviewed by, reviewed on | Must | None on the pages read | Lifecycle category, per #47 | Not checked | Reviewer |
| Status (draft or stable) | Must | None on the pages read | Lifecycle category, per #47 | Not checked | Maintainer |
| Delivered by, Maintained by | Must | `author`, `publisher` cover credit only | Contribute | Partial: credit, not "the role that runs it" | Author, maintainer |
| Learning outcome | Must | `educationalAlignment` with `alignmentType` "teaches" points to a framework node | None found among the Educational elements read | Partial | Author, when writing |

## Skill vocabularies: O\*NET, ESCO, Lightcast

These are not metadata standards like LRMI and LOM. They are lists of skills that a module's `educationalAlignment` can point to. Read from each vocabulary's own page on Dec 3.

| | O\*NET | ESCO | Lightcast Skills Taxonomy |
| --- | --- | --- | --- |
| Run by | US Department of Labor | European Commission | Lightcast (a company) |
| Structure | Essential skills, with groups such as "Foundational Areas" (Reading Comprehension, Active Listening, Writing, Speaking, Mathematics, Science) and "Ways of Working" (Critical Thinking, Active Learning, Learning Strategies, Monitoring). Each has an element ID such as 2.A.1.b. The navigation also lists "Transferable Skills" (2.B), where names like Coordination and Instructing sit | Four sub-classifications: Knowledge, Language skills and knowledge, Skills, Transversal skills. Concepts are typed skill/competence or knowledge | A three-level hierarchy: Category, Subcategory, Skill |
| Size | 2.A and 2.B names are only the ones read; no total checked | The page shows "13939" near the download options, not labelled | "34,000+" in the page body, "35,000+" in its meta description |
| Languages | Not stated on the page read | 28 ESCO languages | Not stated on the page read |
| Licence or cost, as stated | The page footer says Creative Commons Attribution 4.0 | Licence not stated on the page read; it links to a copyright notice | Licence not stated. Nonprofits that register get full access free, and anyone can browse the skills free. API access by request |
| Fit with "technical or durable" | No technical or durable split on the pages read | "Transversal skills" is the nearest to durable | No such split stated |
| Fit with our plain skill name | Name match, which is what the prototype does today | Not tried | Not tried |

What I did not do: map the prototype's sample skills to ESCO or Lightcast entries one by one. The prototype maps each to an O\*NET skill name only. I also did not find ESCO's identifier format or its licence terms on the page read.

## Our own fields, no standard found

No mapping is needed unless someone wants one: **Output**, **Stage** (before, during or after a Cycle; not the learner stage filter decided Dec 8, whose name and field are open), **Scale** (1:1, 1:few, 1:cohort), **Home**, **Submitted by** (the presenter or someone on their behalf, proposed Dec 3), **Timing**, **Recommended experience** ("Before you start", working name; "Recommended preparation" is another candidate), **Cycle step**, **Thumbnail**, **help logs a module formed from** (`formed_from`), **private way in** and **way out**, **validated**.

Two of these may sit near a standard field. Timing (before an attempt, when stuck, after) resembles `educationalUse`. Recommended experience resembles "requires" relations in LOM Relation, which I did not read.

## Standard fields we do not have

Language (`inLanguage`; LOM Language), license or rights (`license`; LOM Rights 6.2), accessibility (`accessibilityFeature` and related; #47 suggests an accessibility criterion), typical age range, difficulty (LOM). Probably not needed for a first release, except possibly language and license.

## Form values

LOM's Learning Resource Type values are: exercise, simulation, questionnaire, diagram, figure, graph, index, slide, table, narrative text, exam, experiment, problem statement, self assessment, lecture. LRMI does not fix a value list in the spec page read; Dublin Core publishes separate LRMI vocabularies. Our values against LOM's:

| Our form | LOM Learning Resource Type | Interactivity type |
| --- | --- | --- |
| Exercise | exercise | active |
| Reading | narrative text | expositive |
| Recording | none obvious (lecture, if it is a talk) | expositive |
| Live workshop | none | mixed |

## Checks before relying on this

- The Creative Commons mapping page has an unclear cell layout in places. The `educationalUse` to `instructionalMethod` pairing and the `educationalAlignment` to `conformsTo` pairing should be checked against the page.
- I did not find an element named `instructionalMethod` in the LOM Educational elements I read, which came from a wiki page and not the standard's text. Read the standard, or a LOM application profile, before building on it.
- LOM elements outside the Educational category (Lifecycle, Relation, Classification, Rights, Contribute) are described only as #47 and the Creative Commons page mention them. I did not read their element lists or vocabularies.
- I did not read the LRMI Educational Use Vocabulary values.

## Sources, read Dec 3

- [LRMI Version 1.1, Dublin Core](https://www.dublincore.org/specifications/lrmi/1.1)
- [LRMI properties 1.1 with the LOM and Dublin Core mapping, Creative Commons wiki](https://wiki.creativecommons.org/LRMI/Properties/1.1)
- [Learning Object Metadata Standard, EduTech Wiki](https://edutechwiki.unige.ch/en/Learning_Object_Metadata_Standard)
- [IEEE 1484.12.1-2020, IEEE Standards Association](https://standards.ieee.org/ieee/43/7699/)
- [O\*NET essential skills](https://www.onetonline.org/find/descriptor/browse/2.A), [ESCO skills pillar](https://esco.ec.europa.eu/en/classification/skill_main), [Lightcast Skills Taxonomy](https://lightcast.io/open-skills)
- Issue #47, suggestion 6 (a metadata standard)
