# Foundations: the shared list of "I can" statements

One list, read by the Foundations check-in (`index.html`), the module catalog (as `learning_outcome` and "Before you start"), and the working doc *Orientation: core skills (draft)*. Change a statement here first, then in `index.html`.

Draft wording. The builder decides every statement, area, priority and deadline. Decided Dec 6 unless marked.

## How to read it

- **Area:** A = Help, B = Platforms, C = Early work. Each area is one headline "I can" statement; the items under it are the questions.
- **Asked:** every item below is asked in the check-in (13 questions). Research and interviewing are asked separately as an experience question, not as gaps.
- **Priority:** the order unchecked items appear in the plan. The check-in pre-stars the top 3 unchecked; the learner can change the stars. First pass by Claude. TODO(human): check the order.
- **By:** a relative deadline, so it works for any Cycle.
- **Evidence:** the research file behind the item. See `research/`.

## Headlines

| Area | Headline |
| --- | --- |
| A. Help | I can get help when I'm stuck: I know where to ask and who to ask. |
| B. Platforms | I can find my way around the Cycle's platforms and know what each one is for. |
| C. Early work | I can use the early weeks to build domain knowledge: researching a problem and interviewing real people, before projects and teams form. |

## Statements

| # | Area | Statement | Priority | By | Why it matters | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A | I can join the Cycle's Slack workspace and star a channel I want to keep tabs on (e.g. #jobs). | 2 | Before kickoff | Questions, help and announcements happen in Slack. | `c03-civics-elections/emails/06`, `14` |
| 2 | A | I can find the help channel and post a question. | 5 | Before kickoff | So you're never stuck alone. | #42 "if I want to know more, where do I go?"; `record-confusion-log.md` |
| 3 | A | I can introduce myself in the Cycle's Slack and find one buddy, so we can check in with each other and ask each other when we're stuck. | 8 | First week | Peers often get each other unstuck. | #39 (a teammate's cheat sheet got the team onto GitHub); #42; Week 0 list ("peers are a big part of the value") |
| 4 | B | I can create an Upskilling Labs account and log in. | 1 | Before kickoff | Pod registration and voting happen there. | `emails/02`, `09` |
| 5 | B | I can create a Luma account and RSVP to an event. | 4 | Before kickoff | Events, workshops and the hackathon are on Luma. | #42 ("I don't think everyone probably knew to [go on] Luma"); `emails/05`, `06` |
| 6 | B | I can give an AI tool enough context to get a useful first answer. | 9 | First week | You'll use AI to research and build. | Week 0 list; C03 checklist "Tested and logged into the AI tools you plan to use" (`emails/06`) |
| 7 | B | I can upload a file to a shared Google Drive folder. | 10 | Before the first assignment | Many teams share files in Drive. | `emails/08` (pitch decks); #42 |
| 8 | B | I can create a GitHub account and share my username so I can be given access to a repo (repository). | 3 | First week | Organizers add you to the repo by username. | `c03-civics-elections/slack-posts.md` (usernames still being collected the day before the hackathon) |
| 9 | B | I can find a folder in a GitHub repo (repository) and open the files in it. | 6 | Before the first assignment | Individual work goes to set folders in the repo. | `c03-civics-elections/guides/what-to-expect-from-pod-to-hackathon.md` |
| 10 | B | I can add a file to a folder in a GitHub repo. | 7 | Before the first assignment | That's how you turn in individual work. | `emails/06`; `slack-posts.md` (trouble adding files; Google folder workaround) |
| 11 | B | I can connect Claude (or my preferred AI tool) to GitHub. | 11 | Before the hackathon | Lets AI help you work on the files in your repo. | #42 (wanted to learn "how to connect your things to GitHub"); C04 README |
| 12 | C | I can explain how the Build Cycle works: first we explore the problem (in pods), then we build something grounded in reality (in project teams). | 12 | Before kickoff | So the early research makes sense. | `frame-innovation-review.md` (make it "very clear from the very beginning") |
| 13 | C | I can spot sensitive information, like people's names, passwords, API keys or my employer's data, and remove it before I share anything with an AI tool. | 13 | Before your first interview | You'll handle other people's words. | #23 (employer didn't want its information "going into algorithms") |

## Experience statement (not a gap)

Shown last under "Early work", in the same shape and with the same answers as the other statements, but it never counts as a gap (changed Dec 6 from the question "Have you done something like this before, at work, school or in your community?").

**I can find out what people need before building something for them**
*For example: customer or user interviews, surveys, market research, journalism, case work, or looking into a problem before proposing a fix.*

| Answer | What the results show |
| --- | --- |
| Yep, I can | You'll be a big help in the early weeks. Tell your pod; others will learn from you. |
| Heard of it | You've got a head start. Here's how the Labs does it: the C04 interview prompt. *(was "A few times"; reply reworded by Claude, TODO(human): check)* |
| No clue, what's that? | That's exactly what the early weeks are for. You'll learn it with your pod: the participant guide. |

One question covers research and interviews together (Claude's choice to keep the check-in short. TODO(human): split it if you'd rather).

## AI tutor prompts

Every prompt starts with the same opener, then adds the task for that item.

**Opener:**

> You are a patient tutor helping an adult who is new to tech and getting ready for a Build Cycle at The Upskilling Labs. Use plain, non-technical language. Explain any technical word the first time you use it, and give an everyday analogy. If I get stuck or see an error, ask me what's on my screen. If you don't know a specific website well, say so and guide me from what I describe. Never ask me to paste passwords, API keys or anyone's personal information.

(The sentence about not knowing a website was added by Claude, because an AI tutor can't see Luma or the Upskilling Labs site and may guess. TODO(human): keep or cut.)

**Tasks:**

1. I've been invited to a Slack workspace for a class. Walk me through joining it, finding a channel, and starring it so it stays at the top of my sidebar, one step at a time. Wait for me to say "done" before the next step.
2. Help me write a short, clear question to post in my class's Slack help channel. Ask me what I'm stuck on, what I tried and what I expected, then turn my answers into a three-sentence post.
3. Help me write a short, friendly introduction for my class's Slack: who I am, why I joined, and one thing I hope to learn. Then help me write a message asking one person to be my check-in buddy.
4. Walk me through creating an account on theupskillinglabs.org and finding my dashboard after I log in, one step at a time. Wait for me to say "done" before the next step.
5. Walk me through making a Luma account and RSVPing to an event from a link I was sent, one step at a time. Wait for me to say "done" before the next step.
6. Teach me how to give you enough context to get a useful first answer. Give me a short checklist, then let me practice: I'll write a prompt and you tell me what's missing.
7. Walk me through uploading a file from my computer into a shared Google Drive folder someone sent me a link to, one step at a time. Wait for me to say "done" before the next step.
8. Walk me through creating a free GitHub account, choosing a username, and finding where my username is shown so I can share it, one step at a time. Wait for me to say "done" before the next step.
9. I'm new to GitHub. Explain what a repository is, then walk me through finding a folder in a repo in my browser and opening a file in it, one step at a time. Wait for me to say "done" before the next step.
10. I'm new to GitHub. Walk me through adding a file to a folder in a repo in my browser, one step at a time, and wait for me to say "done" before the next step.
11. I want to connect Claude (or another AI tool I use) to my GitHub account. Explain what connecting does and what access I'm giving, then walk me through it one step at a time. Wait for me to say "done" before the next step.
12. I'm joining a Build Cycle: first we explore a problem as a group, then we build something in a small team. Explain why you'd explore a problem before building, with an everyday analogy, then ask me two questions to check I understood.
13. Teach me what counts as sensitive information when I use AI tools: people's names, contact details, passwords, API keys and an employer's data. Then give me a short practice paragraph of made-up interview notes and let me find what to remove.

**Words you don't know** (from the builder's New Arrival persona):

> Explain [word] like I'm new to tech, with an everyday example, and tell me when I'd hear it.

Example words: ship, repo, branch, pull request, front end and back end, API key.

## Where to get help when stuck (shown in this order)

1. The AI tutor prompt for that item.
2. Ask in the Cycle's help channel on Slack (C03's was #upskilling-helpdesk; check the name each Cycle).
3. Find a workshop on Luma.

## Links

- GitHub with a team (after teams form): [module](https://c04-scaffolding.vercel.app/prototypes/module-catalog/m/github-solo-to-team/)
- How the Build Cycle works: [participant guide](https://c04-scaffolding.vercel.app/prototypes/participant-guide/)
- Interviewing: [C04 interview prompt](https://github.com/wash-TheUpskillingLabs/c04/blob/main/prompts/archaeology.md)
- Glossary: TODO(human), the builder's interactive glossary URL.

## Out of the check-in (decided Dec 6)

- Team GitHub skills (branch, merge, pull request, shared repo): covered by the GitHub with a team module.
- Tech words (ship, repo, front end and back end): replaced by the AI tutor prompt and the glossary link.
- Research and interviewing: asked as experience, learned in the early weeks.
