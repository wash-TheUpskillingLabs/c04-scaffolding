// Drawings and mocked-up screens for each term, keyed by term name.
// Everything here is hand-drawn and made up: no real names, accounts or screenshots.

// ---------- Line drawings (the analogy) ----------
// viewBox 0 0 160 100. Strokes use currentColor; gold marks the one thing to notice.
const G = "#cfab67";
const svg = body => `<svg viewBox="0 0 160 100" role="img" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const lines = (x, y, w, n, gap = 7) => Array.from({length:n}, (_, i) => `<path d="M${x} ${y + i*gap}h${i === n-1 ? w*0.6 : w}"/>`).join("");
const doc = (x, y, w = 40, h = 52, n = 4) => `<path d="M${x} ${y}h${w-10}l10 10v${h-10}h-${w}z"/><path d="M${x+w-10} ${y}v10h10"/>${lines(x+7, y+18, w-14, n)}`;
const person = (x, y, s = 1, fill = "none") => `<circle cx="${x}" cy="${y}" r="${6*s}" fill="${fill}"/><path d="M${x-11*s} ${y+24*s}c0-9 5-14 ${11*s}-14s${11*s} 5 ${11*s} 14"/>`;
const bubble = (x, y, w, h, tail = "left") => {
  const t = tail === "left" ? `H${x+22}l-10 8v-8` : `H${x+w-14}l6 8-20-8`;
  return `<path d="M${x+6} ${y}h${w-12}a6 6 0 0 1 6 6v${h-12}a6 6 0 0 1-6 6${t}H${x+6}a6 6 0 0 1-6-6v-${h-12}a6 6 0 0 1 6-6z"/>`; };
const folder = (x, y, w = 60, h = 40) => `<path d="M${x} ${y+6}v${h-6}h${w}v-${h-12}h-${w-24}l-6-6h-${18}z"/>`;
const clock = (x, y, r = 10) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${G}" stroke="currentColor"/><path d="M${x} ${y-r*0.55}v${r*0.55}l${r*0.45} ${r*0.3}"/>`;
const check = (x, y, s = 1) => `<path d="M${x-8*s} ${y}l${6*s} ${6*s} ${11*s}-${12*s}"/>`;
const envelope = (x, y, w = 50, h = 34) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path d="M${x} ${y}l${w/2} ${h*0.55} ${w/2}-${h*0.55}"/>`;
const lock = (x, y) => `<rect x="${x-10}" y="${y}" width="20" height="16" rx="3" fill="${G}"/><path d="M${x-6} ${y}v-5a6 6 0 0 1 12 0v5"/>`;
const book = (x, y) => `<path d="M${x} ${y+6}c12-6 24-6 34 0v44c-10-6-22-6-34 0zM${x+68} ${y+6}c-12-6-24-6-34 0v44c10-6 22-6 34 0z"/>${lines(x+6,y+16,20,3,8)}${lines(x+42,y+16,20,3,8)}`;
const browser = (x, y, w = 60, h = 44) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/><path d="M${x} ${y+10}h${w}"/><circle cx="${x+6}" cy="${y+5}" r="1.5" fill="currentColor"/><circle cx="${x+11}" cy="${y+5}" r="1.5" fill="currentColor"/>`;
const flow = (x1, y, x2) => `<path d="M${x1} ${y}h${x2-x1}" stroke-dasharray="3 5"/><path d="M${x2-6} ${y-5}l6 5-6 5"/>`;

const DRAW = {
  "GitHub": svg(`${doc(30,24,40,52)}${doc(40,16,40,52)}${doc(50,8,40,52)}${clock(108,62,14)}`),
  "Pull request": svg(`${doc(44,10,64,80,0)}<path d="M54 32h44"/><path d="M54 46h20" /><path d="M54 46h20" stroke="${G}" stroke-width="5" opacity=".9"/><path d="M78 46h20"/><path d="M54 60h16"/><path d="M76 56l6 8 16-14" stroke="${G}"/><path d="M54 74h30"/>${bubble(110,18,40,24,"left")}`),
  "Vercel": svg(`${doc(14,24,30,40,3)}${flow(52,46,86)}${browser(92,22,56,46)}<circle cx="120" cy="50" r="10" fill="${G}"/><path d="M110 50h20M120 40c-6 6-6 14 0 20M120 40c6 6 6 14 0 20"/>`),
  "AI agent": svg(`<circle cx="36" cy="50" r="12" fill="${G}"/><circle cx="36" cy="50" r="4"/><path d="M48 50h30v8M68 50v6"/><path d="M96 62h50v-12l-8-14h-30l-12 14z"/><circle cx="108" cy="66" r="7" fill="var(--paper)"/><circle cx="136" cy="66" r="7" fill="var(--paper)"/><path d="M112 38h22l6 12h-34z"/>`),
  "Repository (repo)": svg(`${folder(34,28,76,52)}${doc(48,18,26,30,2)}${doc(70,22,26,30,2)}${clock(116,74,12)}`),
  "Issue": svg(`<rect x="20" y="12" width="120" height="76" rx="4"/><rect x="34" y="24" width="38" height="36" fill="${G}"/>${lines(40,34,26,3,7)}<rect x="84" y="28" width="36" height="34"/>${bubble(66,62,34,20,"left")}`),
  "Comment": svg(`${envelope(16,30,54,38)}${bubble(82,14,62,26,"left")}${bubble(92,52,52,24,"right")}${lines(92,24,40,2,7)}`),
  "README": svg(`<rect x="50" y="8" width="60" height="88" rx="2"/><circle cx="100" cy="56" r="3" fill="currentColor"/><rect x="58" y="22" width="44" height="30" fill="${G}"/>${lines(64,31,32,3,7)}`),
  "Commit": svg(`<path d="M30 20h46l10 10v50h-56z"/><rect x="40" y="20" width="28" height="18"/><rect x="40" y="52" width="36" height="28"/><rect x="96" y="34" width="40" height="38" fill="${G}"/>${lines(102,46,28,3,7)}`),
  "Branch": svg(`${doc(28,18,44,62)}<g stroke-dasharray="4 4">${doc(90,18,44,62,0)}</g>${lines(97,36,30,4)}<path d="M97 43h20" stroke="${G}" stroke-width="5"/>${flow(76,50,88)}`),
  "Merge": svg(`${doc(56,12,52,74,5)}<circle cx="112" cy="70" r="16" fill="${G}"/>${check(113,70,1)}`),
  "Maintainer": svg(`${doc(30,12,52,74,5)}<path d="M96 76l40-40 8 8-40 40-12 4z" fill="${G}"/><path d="M128 44l8 8"/>`),
  "Fork": svg(`${doc(24,22,44,58)}${doc(96,22,44,58)}<path d="M72 30c8-14 16-14 22 0" stroke="${G}" stroke-dasharray="3 5"/><path d="M90 24l4 6-7 1"/>`),
  "Front end": svg(`<path d="M20 80h120M40 80v-30h80v30"/><ellipse cx="80" cy="44" rx="26" ry="6" fill="${G}"/><path d="M48 30v14M44 30v8h8v-8M114 30v14M112 30c4 0 4 8 0 8"/>`),
  "Back end": svg(`<rect x="30" y="58" width="100" height="32" rx="3"/><circle cx="56" cy="74" r="6"/><circle cx="104" cy="74" r="6"/><path d="M50 50h40v-10h-40zM90 45h26"/><path d="M60 34c0-6 4-6 4-12M72 34c0-6 4-6 4-12" stroke="${G}"/>`),
  "Deploy": svg(`${browser(26,20,74,58)}${lines(36,42,40,3,8)}<rect x="92" y="62" width="48" height="20" rx="4" fill="${G}"/><path d="M104 72h24"/>`),
  "Preview link": svg(`${doc(64,8,34,44,3)}${person(36,64,0.8)}${person(80,70,0.8)}${person(124,64,0.8)}<path d="M66 54l-20 4M80 54v6M96 54l20 4" stroke-dasharray="3 4"/>`),
  "Release": svg(`<rect x="38" y="14" width="76" height="74" rx="2"/><rect x="48" y="24" width="56" height="12" fill="${G}"/>${lines(48,46,24,4,7)}<rect x="78" y="44" width="26" height="26"/><path d="M114 22h10v62a4 4 0 0 1-4 4h-6"/>`),
  "OLOS": svg(`<rect x="56" y="6" width="48" height="88" rx="8"/><path d="M74 84h12"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${64+c*12}" y="${18+r*14}" width="8" height="8" rx="2" ${r===0&&c===0?`fill="${G}"`:""}/>`).join("")).join("")}<path d="M62 64h36" stroke="${G}" stroke-width="4"/>`),
  "Open source": svg(`${book(46,24)}${person(30,40,0.7)}${person(130,40,0.7)}<path d="M80 10v12M74 16h12" stroke="${G}"/>`),
  "Upstream": svg(`${envelope(18,38,44,30)}${flow(68,52,94)}${book(88,26)}<path d="M122 20v8M118 24h8" stroke="${G}"/>`),
  "Chatbot / AI assistant": svg(`${person(32,40,1.1)}${bubble(56,12,52,24,"left")}${bubble(80,46,66,30,"right")}<path d="M90 56h44M90 64h30" stroke="${G}"/>`),
  "Prompt": svg(`<rect x="48" y="16" width="64" height="76" rx="4"/><rect x="66" y="10" width="28" height="12" rx="3" fill="${G}"/><path d="M58 38h10M58 52h10M58 66h10" stroke-width="3"/><path d="M74 38h28M74 52h24M74 66h28"/>`),
  "Lovable": svg(`${bubble(14,22,58,30,"left")}<path d="M24 34h38M24 42h24"/>${flow(78,46,94)}${browser(98,20,50,52)}<rect x="104" y="38" width="38" height="10" fill="${G}"/><path d="M104 56h24M104 62h30"/>`),
  "VS Code": svg(`${browser(30,16,100,70)}<path d="M54 44l-10 8 10 8M106 44l10 8-10 8"/><path d="M86 40l-12 26" stroke="${G}" stroke-width="3.5"/>`),
  "Vibe-coding": svg(`${person(34,36,1.1)}<path d="M46 50l18-10"/>${bubble(54,8,40,22,"left")}${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${92+c*18+(r%2)*9}" y="${54+r*12}" width="18" height="12" ${r===0&&c===1?`fill="${G}"`:""}/>`).join("")).join("")}`),
  "Hallucination": svg(`${person(36,42,1.1)}${bubble(62,14,82,44,"left")}<path d="M74 30h56M74 40h40"/><circle cx="128" cy="68" r="12" fill="${G}"/><path d="M123 63l10 10M133 63l-10 10"/>`),
  "Data privacy": svg(`${envelope(36,30,64,42)}${lock(116,46)}<path d="M28 20l104 66" stroke-dasharray="4 6"/>`),
  "Chat": svg(`<path d="M40 50h40v24a10 10 0 0 1-10 10h-20a10 10 0 0 1-10-10z" fill="${G}"/><path d="M80 56h6a6 6 0 0 1 0 12h-6"/><path d="M52 42c0-6 4-6 4-12M66 42c0-6 4-6 4-12"/>${bubble(96,16,50,26,"left")}`),
  "Project": svg(`<rect x="44" y="12" width="72" height="80" rx="4"/><path d="M58 12v80"/><circle cx="51" cy="30" r="2.5" fill="currentColor"/><circle cx="51" cy="52" r="2.5" fill="currentColor"/><circle cx="51" cy="74" r="2.5" fill="currentColor"/><rect x="68" y="26" width="38" height="14" fill="${G}"/>${lines(68,52,38,3,8)}`),
  "Claude Code": svg(`${folder(70,34,76,50)}<circle cx="34" cy="50" r="12" fill="${G}"/><circle cx="34" cy="50" r="4"/><path d="M46 50h18v8M58 50v6"/>`),
  "Build Cycle": svg(`<rect x="16" y="30" width="96" height="20" rx="2"/>${[1,2,3,4,5].map(i=>`<path d="M${16+i*16} 30v20"/>`).join("")}<path d="M112 40h8"/><path d="M124 64v-24l12-10 12 10v24z" fill="${G}"/><path d="M132 64v-10h8v10"/><path d="M16 70h50" stroke-dasharray="3 5"/>`),
  "Upskiller": svg(`${person(80,34,1.6,G)}<path d="M98 56l12-22"/>`),
  "Pod": svg(`<ellipse cx="80" cy="64" rx="44" ry="12"/>${person(44,30,0.8)}${person(70,22,0.8)}${person(96,22,0.8)}${person(120,30,0.8)}<circle cx="80" cy="64" r="5" fill="${G}"/>`),
  "Poderator": svg(`${person(54,34,1.2)}<path d="M94 52h34a10 10 0 1 1-6 18h-28z" fill="${G}"/><circle cx="122" cy="61" r="3"/><path d="M94 52l-14-8"/>`),
  "Builder in Residence": svg(`${person(56,38,1.2)}<path d="M84 90V18"/><path d="M84 18h40l-8 10 8 10h-40" fill="${G}"/>`),
  "Mentor": svg(`<rect x="70" y="12" width="74" height="48" rx="2"/><path d="M80 28h30M80 40h44" stroke="${G}"/>${person(46,40,1.1)}<path d="M58 54l18-14"/>${person(108,74,0.7)}`),
  "Learning Log": svg(`<rect x="46" y="12" width="60" height="78" rx="4"/><path d="M58 12v78"/>${lines(66,30,32,5,10)}<path d="M112 72l22-44 6 3-22 44-8 4z" fill="${G}"/>`),
  "Slack": svg(`${bubble(20,14,58,28,"left")}${bubble(84,30,58,28,"right")}${bubble(30,62,58,26,"left")}<path d="M38 22l-4 14M46 22l-4 14M30 26h18M28 32h18" stroke="${G}"/>`),
  "Luma": svg(`<rect x="34" y="18" width="70" height="66" rx="4"/><path d="M34 34h70M52 12v12M86 12v12"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<rect x="${42+c*15}" y="${42+r*13}" width="8" height="7" ${r===1&&c===2?`fill="${G}"`:""}/>`).join("")).join("")}<path d="M108 52h36v24h-36v-6a6 6 0 0 0 0-12z" fill="${G}"/>`),
};

// ---------- Mocked-up screens (what it looks like) ----------
// Simplified, invented examples. The pod "garden-pod", user "sam-k" and the rest are made up.
const scr = (url, body) => `<div class="screen"><div class="s-url">${url}</div><div class="s-body">${body}</div></div>`;
const btn = (t, c = "green") => `<span class="s-btn s-${c}">${t}</span>`;
const row = t => `<div class="s-row">${t}</div>`;

const SCREEN = {
  "GitHub": scr("github.com/labs-demo/garden-pod", `<b>garden-pod</b> <span class="s-muted">Public</span>${row("📁 research")}${row("📁 prototypes")}${row("📄 README.md")}<div class="s-card"><b>Garden Pod</b><br>How do new gardeners learn to plant?</div>`),
  "Pull request": scr("github.com/labs-demo/garden-pod/compare", `<b>Add interview notes</b>${row(`<span class="s-muted">sam-k wants to add 1 change from</span> notes → main`)}<div style="margin-top:8px">${btn("Create pull request")}</div>`),
  "Vercel": scr("github.com/labs-demo/garden-pod/pull/12", `<b>vercel</b> <span class="s-muted">bot commented</span><div class="s-card">✅ Ready<br>Preview: <u>garden-pod-git-notes.vercel.app</u></div>`),
  "AI agent": scr("Your agent, working", `${row("✅ Read README.md")}${row("✅ Edited 2 files")}${row("✅ Opened pull request #12")}${row(`<span class="s-muted">Waiting for you to review</span>`)}`),
  "Repository (repo)": scr("github.com/labs-demo/garden-pod", `<b>labs-demo / garden-pod</b>${row("📁 research")}${row("📄 index.html")}${row(`<span class="s-muted">🕒 48 changes saved</span>`)}`),
  "Issue": scr("github.com/labs-demo/garden-pod/issues", `<div class="s-split"><b>Issues</b>${btn("New issue")}</div>${row("🟢 Interview: first-time gardener on tools")}${row("🟢 Record: seed library hours")}${row("🟢 Case: a garden club in another city")}`),
  "Comment": scr("github.com/labs-demo/garden-pod/issues/1", `<b>Start here</b>${row(`<span class="s-muted">river-j:</span> Hi! New here, I'd like to help.`)}<div class="s-input">Leave a comment</div>${btn("Comment")}`),
  "README": scr("github.com/labs-demo/garden-pod", `${row("📄 README.md")}<div class="s-card"><b>Garden Pod</b><br>What this is · How to join · Where things go</div>`),
  "Commit": scr("github.com/labs-demo/garden-pod/commits", `${row(`<b>Add notes from Tuesday interview</b><br><span class="s-muted">sam-k · 2 hours ago</span>`)}${row(`<b>Fix typo in README</b><br><span class="s-muted">river-j · yesterday</span>`)}`),
  "Branch": scr("github.com/labs-demo/garden-pod", `<span class="s-btn s-grey">🌿 main ▾</span><div class="s-card">✓ main<br>&nbsp;&nbsp;sam-new-notes<br>&nbsp;&nbsp;river-fix-typo</div>`),
  "Merge": scr("github.com/labs-demo/garden-pod/pull/12", `<b>Add interview notes</b><div style="margin:6px 0">${btn("Merged","purple")}</div><span class="s-muted">river-j merged 1 change into main</span>`),
  "Maintainer": scr("github.com/labs-demo/garden-pod/pull/12", `<div class="s-card">✅ <b>river-j</b> approved these changes<br><span class="s-muted">"Looks good. Thanks for the notes!"</span></div>`),
  "Fork": scr("github.com/sam-k/olos", `<b>sam-k / olos</b><br><span class="s-muted">forked from labs-demo/olos</span><div style="margin-top:8px">${btn("Fork 12","grey")}</div>`),
  "Front end": scr("garden-pod.vercel.app", `<b>Join a planting day</b><div class="s-input">Your first name</div><div class="s-input">Pick a Saturday</div>${btn("Sign me up")}`),
  "Back end": scr("Database: signups", `<table class="s-table"><tr><th>name</th><th>day</th></tr><tr><td>Ada</td><td>Mar 7</td></tr><tr><td>Ben</td><td>Mar 14</td></tr><tr><td>Cy</td><td>Mar 7</td></tr></table>`),
  "Deploy": scr("vercel.com/labs-demo/garden-pod", `${row(`🟢 <b>Ready</b> · Production · 2m ago`)}${row(`🟢 <b>Ready</b> · Preview · 1h ago`)}`),
  "Preview link": scr("garden-pod-git-notes-labs-demo.vercel.app", `<b>Join a planting day</b><br><span class="s-muted">Test version. Try it and tell us what you think.</span>`),
  "Release": scr("garden-pod.vercel.app/updates", `<b>What's new this week</b>${row("You can now pick a Saturday.")}${row("Fixed: the sign-up button on phones.")}`),
  "OLOS": scr("labs-demo.olos.app", `<b>Welcome back</b>${row("📅 This week's workshops")}${row("📓 Your Learning Log")}${row("👥 Your pod")}<span class="s-muted">Simplified example</span>`),
  "Open source": scr("github.com/labs-demo/olos", `${row("📄 LICENSE")}<div class="s-card"><b>MIT License</b><br><span class="s-muted">Anyone can use, copy and improve this.</span></div>`),
  "Upstream": scr("github.com/labs-demo/olos/compare", `<b>Pull request into labs-demo/olos</b>${row(`<span class="s-muted">from</span> dc-region/olos <span class="s-muted">→</span> labs-demo/olos`)}${btn("Create pull request")}`),
  "Chatbot / AI assistant": scr("Chat", `<div class="s-me">What's a pull request?</div><div class="s-ai">It's a proposed change that others review before it's added…</div>`),
  "Prompt": scr("New message", `<div class="s-input s-tall">I'm new to GitHub. Explain what a branch is in two sentences, with an everyday example.</div>${btn("Send")}`),
  "Claude": scr("claude.ai", `<div class="s-me">Help me plan questions for an interview.</div><div class="s-ai">Sure. Who are you interviewing, and what do you want to learn?</div>`),
  "ChatGPT": scr("chatgpt.com", `<div class="s-me">Help me plan questions for an interview.</div><div class="s-ai">Here are five open-ended questions to start…</div>`),
  "Lovable": scr("lovable.dev", `<div class="s-split2"><div class="s-input s-tall">A sign-up page for a community planting day</div><div class="s-card"><b>Planting Day</b><br>${btn("Sign up")}</div></div>`),
  "VS Code": scr("index.html — VS Code", `<div class="s-split2"><div class="s-muted">📁 garden-pod<br>&nbsp;index.html<br>&nbsp;style.css</div><pre class="s-code">&lt;h1&gt;Planting Day&lt;/h1&gt;
&lt;button&gt;Sign up&lt;/button&gt;</pre></div>`),
  "Vibe-coding": scr("Chat", `<div class="s-me">Make the sign-up button bigger and green.</div><div class="s-ai">Done. ${btn("Sign up")}</div>`),
  "Hallucination": scr("Chat", `<div class="s-me">Who started the garden pod?</div><div class="s-ai">It was founded in 1987 by the National Garden Pod Society. <span class="s-bad">← no such thing exists</span></div>`),
  "Data privacy": scr("Chat", `<div class="s-me">Summarize this note: "[name] called about [address]…"</div><span class="s-muted">Personal details swapped for [placeholders] before pasting.</span>`),
  "Chat": scr("claude.ai/new", `<b>New chat</b><div class="s-input">How can I help you today?</div>`),
  "Project": scr("claude.ai/project/garden-pod", `<b>Garden Pod</b>${row("📄 interview-notes.md")}${row("📄 players.md")}${row(`<span class="s-muted">Instructions: "Answer using our pod's research."</span>`)}`),
  "Claude Code": scr("claude.ai/code", `<span class="s-btn s-grey">📁 labs-demo/garden-pod</span><div class="s-input s-tall">File my interview notes as an issue.</div>`),
  "Build Cycle": scr("The Cycle, week by week", `<div class="s-weeks"><span>Wk 1 Look</span><span>Wk 2 Look</span><span>Wk 3 Frame</span><span>Wk 4 Build</span><span>Wk 5 Build</span><span class="s-hi">Wk 6 Ship</span></div>`),
  "Pod": scr("github.com/labs-demo/garden-pod", `<div class="s-card"><b>Garden Pod</b><br>How do new gardeners learn to plant?<br><span class="s-muted">6 members</span></div>`),
  "Learning Log": scr("Upskilling App · Learning Log", `<b>This week</b><div class="s-input">What did you do?</div><div class="s-input">Where are you stuck?</div>${btn("Save")}<br><span class="s-muted">Simplified example</span>`),
  "Slack": scr("Slack", `<div class="s-split2"><div class="s-muted"># general<br><b># garden-pod</b><br># help</div><div>${row(`<b>sam-k</b> Anyone free Sat?`)}${row(`<b>river-j</b> Me!`)}</div></div>`),
  "Luma": scr("lu.ma/demo-workshop", `<b>GitHub 101 (made-up workshop)</b><br><span class="s-muted">Sat · 10am · Online</span><div style="margin-top:8px">${btn("Register")}</div>`),
};
