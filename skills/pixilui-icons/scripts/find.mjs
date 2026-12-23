import fs from "node:fs";

var LINES = `
# everyday actions
delete: trash, bin, destroy, discard, remove, erase, clear, garbage
eraser clear delete: erase
close: dismiss, x, cancel, cross
close stop: cancel
sign-out close: exit
add new-file: create
add: plus, insert, new, create
copy-check: duplicate
copy-check paste: clipboard
check done: tick, ok
done check: success
done: complete, finished, check, tick, success, completed, approved, approve, confirm, yes, verified, passed
check approved: confirm
edit: pencil, rename, modify, write, pen, compose
settings: cog, gear, preferences, configure, setting, options, config, sliders, controls, adjust
settings more: options
more: kebab, ellipsis, overflow, dots
menu: hamburger, list, navigation
search: magnifier, find, lookup, zoom, explore
sign-out: log out, logout
sign-in: log in, login
external-link: open in new tab, new tab
external-link window-add: new window
home: house, building
save: bookmark, keep, favorite, store
star heart save: favorite, favourite
heart: like, love
like: thumbs up, upvote, thumb, thumbs, love, heart, favorite
dislike: thumbs down, downvote, thumbs
download: export, import, get, save, install
upload: import, export, send
regenerate syncing retry: refresh
regenerate retry: reload
retry: restart, rerun, refresh, reload, regenerate, sync, repeat, rotate, again, reset
syncing: sync
undo git-revert: revert
undo: rollback, back, revert, return
attach: attachment, paperclip, clip
send-to: paper plane
send-stop: submit
link: url, chain, connect, attach
disconnect: unlink
reveal: eye, visible, preview, show
hide: hidden, invisible
chevron disclosure: caret
disclosure: dropdown
drag-handle reorder: drag
drag-handle: grip
filter: funnel, sort, refine
sort: order, arrange, rank
# status
failed: error, failure, wrong, fail, problem, denied, blocked, bug, broken, crash
warning high-risk: danger
warning: alert, caution, exclamation, danger, attention, risk
loading: spinner, busy, processing
queued elapsed: pending
queued elapsed away: waiting
loading progress: in progress
notify: notification, bell, alert, reminder, alarm
alarm-clock notify: alarm
info: tip, about, information, help, question
help question: faq
elapsed schedule: clock
elapsed timer: time, duration
timeout: deadline
schedule bell-add: reminder
calendar: date, today, schedule, day, event, month
hot-streak: streak, fire
# agents and AI
ask-first person-approved: waiting for approval, needs approval
ask-first: ask for approval
approved ask-first: approve, approval
permission: permit
permission approved: allow
denied blocked: deny
denied: reject, refuse
human-in-the-loop ask-first person-approved: hitl
human-in-the-loop person-approved: oversight
ai: sparkle, sparkles, magic, star, generate, improve, smart
ai magic-wand: magic
agent ai: assistant
robot agent: bot
model: llm, gpt, chip, processor, cpu, gpu
reasoning: thinking, think, brain, thought, logic, mind
reasoning: agent is thinking, agent thinking
agent: agent is working, agent working, agent is waiting, agent waiting, agent is done, agent done, agent failed
steer-agent: steer, redirect, nudge
background-run: background, background task
rate-limited: throttled, too many requests, 429
auto-accept: yolo
fallback-model: backup model
interrupt: barge in
step-limit: max steps
take-control: take over, takeover
session-replay: replay
agent-hook: hook
cached-prompt: prompt caching, prompt cache
structured-output: json output, json schema
function-call: function calling
prompt-injection: jailbreak
ai-refusal: refusal, refused
ai-judge: grader
verified-source: trusted source
missing-source: citation needed, no source
fetch-page: scrape
reasoning chain-of-thought: thought
reasoning ai-brain: brain
plan: steps, checklist, todo, tasks, list, task
plan checklist: todo, task, tasks
tool code: function
tool: function call, tool call, wrench, hammer, repair, fix, build
connector: integration, integrations, plug, mcp, connect, socket, api
connector plug: plugin
tokens ai-credits: credits
tokens usage-trend: usage
tokens token-limit: quota
cost: spend, money, price, dollar, billing, payment, budget
cost tag: price
cost dollar: money
latency gauge: speed
latency: slow
handoff subagent: delegate
handoff: escalate, transfer, delegate, pass
history undo: history
knowledge vector-search: rag, retrieval
sources quote-mark: citation
sources: reference, cite, citation, quote
guardrail shield: guard, safety
eval: evaluation
eval leaderboard: benchmark, score
dictate mute: microphone, mic
record dictate: record
read-aloud: speak, narrate
translate ai-translate: translate
improve: rewrite, polish
make-shorter: shorten
make-longer expand: expand
summarize: summary, tldr
web-crawler: scrape, crawl
# people, messages, places
user: person, account, profile, avatar, people, member, human
users team: people
user team: member
team: members, group, people, users, organization, community
user-add: invite
mail: email, envelope, inbox, letter, newsletter
inbox mail: inbox
chat comments: message
chat: conversation, bubble, message, comment, talk, reply, discussion
chat voice-mode: talk
phone: call, telephone, smartphone, mobile, device
announcement: megaphone
browse earth: globe
browse browser: web
browse: internet, browser, web, window
browser browse: website
location pin: pin
location: address, place, map, pin, marker, gps
navigate route: directions
airplane: plane, flight
delivery: truck
building: office
building briefcase: company
briefcase: work, job
# things
push-button: button
file: document, doc, page, paper, note
folder-open folders: folder
folder-open: directory
image photos: image, photo, picture
video film: movie
music: song, audio, sound, speaker, volume
volume-up music: audio
volume-up: sound, volume
chart: analytics, graph, stats, statistics, report, metrics, trend, data
chart trend-up: metrics
report-chart file-chart: report
trend-up: growth
cart: basket, shopping, shop, store, checkout, buy
cart card-check: checkout
billing: payment, pay, credit card, card
invoice receipt: invoice
invoice: bill
receipt-refund: refund
lock: padlock, locked, secure, security, private, password, permission
lock shield: secure
lock-open permission: unlock
key password: secret, credentials
party trophy: celebrate
trophy: win, award, medal, winner, prize, cup
medal trophy: award
ai-idea lamp: idea, lightbulb
sun: light, day, bright, theme
moon dark-mode: dark
theming dark-mode: theme
color-picker swatches: color, colour
partly-cloudy sun rain: weather
bolt: lightning, energy, fast
# developers
git-branch: branch
git-commit: commit
git-merge: merge
pull-request: pr
repository: repo
terminal: console, shell, cli, command, prompt
database: db, storage, data, query, sql
query file-sql: sql
table: spreadsheet, grid, rows, columns
pipeline: ci
deploy: release, ship, launch, rocket, publish
bug: debug, insect, issue, error
api: endpoint
logs: log file
package library: library
dependency package: dependency
server cloud: hosting
# the rest
wait: waiting, queued, queue, pending, hold, paused, pause, hourglass, timeout
working: loading, load, spinner, progress, running, busy, syncing, processing
agent: bot, robot, assistant, ai, subagent
send: submit, arrow, paper, plane, share, dispatch
call: phone, telephone, contact, ring, mobile
copy: duplicate, clone, clipboard, paste
folder: directory, project, files
image: photo, picture, gallery, media
video: film, movie, camera, record, clip
mute: muted, silent, quiet
voice: microphone, mic, dictate, speak, speech, listening, record, talk
unlock: unlocked, open, access
key: passkey, password, credential, token, secret, api
shield: guard, guardrail, protect, protection, safety, security, policy
login: signin, sign, enter
logout: signout, exit, leave
eye: view, show, reveal, visible, preview, watch, see
clock: time, elapsed, timer, stopwatch, history, latency
history: undo, back, recent, past
redo: forward, repeat
expand: fullscreen, maximize, enlarge, grow
minimize: shrink, collapse, reduce
chevron: arrow, caret, disclosure
left: back, previous
right: forward, next
up: top, above
down: bottom, below
server: host, hosting, backend, cloud
cloud: weather, storage, server
code: developer, programming, brackets, script, html
branch: git, merge, fork, pull, commit
merge: combine, join, git
test: testing, tests, lab, flask, experiment, eval
webhook: api, hook, event, endpoint
memory: brain, knowledge, remember, context
knowledge: book, books, docs, documentation, library, sources, learn
tokens: coins, token, usage
money: cash, dollar, bank, wallet, payment, pay, currency
card: credit, payment, billing
gift: present, reward
tag: label, price
discount: sale, percent, coupon
globe: world, web, browser, internet, language, website
translate: language, translation
moon: night, dark, sleep, theme
fire: flame, hot, streak
flash: lightning, bolt, fast, energy, power, electric
battery: power, charge, energy
wifi: wireless, signal, network, connection
offline: disconnect, disconnected, unplugged
laptop: computer, desktop, monitor, screen, device
print: printer
flag: report, milestone, country
star: favorite, rating, review
idea: bulb, lightbulb, lamp, insight
book: read, reading, library
health: medical, doctor, hospital, medicine
car: vehicle, drive, transport
plane: airplane, flight, travel
food: meal, eat, restaurant
coffee: cup, drink, tea
dog: cat, pet, animal
smile: emoji, happy, face, mood
palette: color, paint, design, theme
layout: panel, sidebar, columns, grid
layers: stack, levels
step: steps, stage, task
stop: end, halt, square
play: start, run, begin, resume
skip: next, forward
scan: scanner, barcode, qr
`;
var ICON_LINES = LINES.trim().split("\n").filter((line) => !line.startsWith("#")).map((line) => {
  const [names, asked] = line.split(": ");
  return { names: names.split(" "), asked: asked.split(", ") };
});
var ICON_WORDS = /* @__PURE__ */ new Map();
for (const { names, asked } of ICON_LINES) {
  for (const word of asked) ICON_WORDS.set(word, [.../* @__PURE__ */ new Set([...ICON_WORDS.get(word) ?? [], ...names])]);
}

var MORE = "More";
var AREA = "";
var g = (tab, area, name, line, until, order) => ({ tab, area, name, line, until, ...order ? { order } : {} });
var GROUPS = [
  g("Components", "AI", "Chat", "AI chat UI: the chat input, the messages and the cards in the thread.", AREA, ["chat-composer", "prompt-input", "ai-field", "chat-card"]),
  g("Components", "AI", "Thinking and streaming", "What the AI shows while it works: thinking states, reasoning and streaming text.", "Chat", ["thinking-state", "chain-of-thought", "streaming-text", "thinking-indicator"]),
  g("Components", "AI", "Answers and sources", "AI answers with citations, sources, web search and feedback.", "Chat"),
  g("Components", "AI", "Generation", "What the AI makes: images, audio, video, slides and live previews.", "Chat"),
  g("Components", "AI", "Voice", "Voice AI: talk to the model, hear it answer, read the transcript.", "Chat"),
  g("Components", "AI", "Models and context", "What fills the context window, how it compacts and how much is left.", AREA, ["context-window", "context-compaction", "usage-meter"]),
  g("Components", "AI", "Tool calls and code", "What the agent ran and changed: tool calls, terminal output, diffs and files.", "Agent runs", ["tool-call", "terminal-output", "inline-diff", "file-edits", "code-block"]),
  g("Components", "AI", "Agent runs", "An AI agent at work: its plan, status, controls and history.", AREA, ["agent-plan", "background-runs", "agent-steering", "run-controls", "agent-status", "agent-handoff", "agent-avatar"]),
  g("Components", "AI", "Multi-agent", "Many agents at once: teams, handoffs, queues and graphs.", "Agent runs"),
  g("Components", "AI", "Human in the loop", "Human in the loop UI: approvals, questions and permissions before the agent acts.", "Agent runs", ["approval-card", "clarifying-question", "permission-request"]),
  g("Components", "AI", "AI in your app", "AI features in a regular product: AI fields, ghost text, inline edits.", "Chat"),
  g("Components", "AI", "Memory and evals", "What the AI remembers, and the evals that grade its work.", "Models and context"),
  g("Components", "AI", "Usage and cost", "Token usage, spend, rate limits and latency for AI products.", "Models and context"),
  g("Components", "SaaS", "Billing and plans", "Pricing plans, credits, checkout and upgrade prompts.", AREA),
  g("Components", "SaaS", "Team and access", "People, roles, invites and access requests.", AREA),
  g("Components", "SaaS", "Developer tools", "Logs, webhooks, flags, domains and install lines.", AREA),
  g("Components", "SaaS", "Notifications and feedback", "Notifications, activity feeds, what's new and in-app feedback.", AREA),
  g("Components", "SaaS", "Boards and calendars", "Kanban, calendars, timelines and time slots.", AREA),
  g("Components", "Charts and data", "Charts", "The everyday charts: lines, bars, donuts, sparklines.", AREA),
  g("Components", "Charts and data", "Advanced charts", "Distributions, flows, hierarchies, maps and live series.", AREA),
  g("Components", "Charts and data", "Chart parts and metrics", "Chart cards, tooltips, legends and KPI numbers.", AREA),
  g("Components", "Charts and data", "Tables", "Data tables, grids, filters and nested rows.", MORE),
  g("Components", "Core kit", "Foundation", "The design tokens, motion and focus styles every item shares.", MORE),
  g("Components", "Core kit", "Buttons", "Buttons, icon buttons, button groups, and copy and confirm buttons.", MORE, ["button", "icon-button", "button-group", "split-button", "action-button", "copy-button", "confirm-button", "sign-in-buttons"]),
  g("Components", "Core kit", "Menus", "Dropdowns, context menus, command palette and menubar.", MORE),
  g("Components", "Core kit", "Text fields", "Inputs, text areas, search and secret fields.", MORE, ["input", "field", "textarea", "search-field", "secret-field", "inline-edit"]),
  g("Components", "Core kit", "Special inputs", "Numbers, money, phone, tags, mentions and codes.", MORE),
  g("Components", "Core kit", "Pickers and sliders", "Dates, times, colors, emoji and sliders.", MORE),
  g("Components", "Core kit", "Editors and uploads", "Rich text, signatures, file uploads and image crops.", MORE),
  g("Components", "Core kit", "Selects and toggles", "Checkboxes, radios, switches and filter chips.", MORE, ["checkbox", "radio-group", "switch", "segmented-control", "chip-group"]),
  g("Components", "Core kit", "Overlays", "Dialogs, drawers, popovers, tooltips and tours.", MORE),
  g("Components", "Core kit", "Navigation", "Tabs, sidebars, breadcrumbs, steps and pagination.", MORE),
  g("Components", "Core kit", "Alerts and messages", "Toasts, alerts and banners.", MORE, ["toast", "alert", "banner"]),
  g("Components", "Core kit", "Status and progress", "Badges, chips, status dots, progress bars and loaders.", MORE, ["badge", "chip", "status-dot", "meter"]),
  g("Components", "Core kit", "Data display", "Avatars, lists, keyboard keys, timelines and JSON views.", MORE, ["avatar", "avatar-group", "list-row", "key-value-list", "kbd"]),
  g("Components", "Core kit", "Layout", "Accordions, panels, headers and split views.", MORE),
  g("Components", "Motion and visuals", "Text effects", "Text that reveals, morphs, types or shimmers.", AREA),
  g("Components", "Motion and visuals", "Backgrounds", "Grids, dots, grain, shaders and marquees.", AREA),
  g("Components", "Motion and visuals", "Transitions", "How content swaps, enters and reveals.", AREA),
  g("Components", "Motion and visuals", "Micro-interactions", "Small effects for one moment: a loader, a glow, a celebration.", AREA),
  g("Components", "Motion and visuals", "Illustrations", "Illustrations of agents at work, for empty states and launch posts.", AREA),
  g("Blocks", "Blocks", "AI", "Whole AI surfaces: chat, side panel, prompts, knowledge, guardrails.", AREA),
  g("Blocks", "Blocks", "Agents", "Agent workspaces: inbox, runs, tasks, workflows, integrations.", AREA),
  g("Blocks", "Blocks", "Sign-in and onboarding", "Sign in, sign up, passkeys and first-run flows.", AREA),
  g("Blocks", "Blocks", "Settings", "Settings pages, security, privacy and model access.", AREA),
  g("Blocks", "Blocks", "Billing", "Usage, plans, credits, invoices and checkout.", AREA),
  g("Blocks", "Blocks", "Team and access", "Members, invites, roles, SSO and audit log.", AREA),
  g("Blocks", "Blocks", "Developer", "API keys, webhooks, logs, status and playgrounds.", AREA),
  g("Blocks", "Blocks", "Analytics", "KPI boards, revenue, retention, funnels and model quality.", AREA),
  g("Blocks", "Blocks", "Marketing", "Headers, footers, pricing, FAQ and proof sections.", AREA),
  g("Blocks", "Blocks", "App shells", "The frame an app sits in: sidebars, rails, panes.", AREA),
  g("Screens", "Screens", "Screens", "Whole app pages, one everyday story, entered from one list.", AREA),
  g("Templates", "Templates", "Templates", "Sets of screens wired together.", AREA)
];

var PRESET_RADII = {
  style: null,
  none: { label: "0", control: 0, panel: 0, surface: 0 },
  small: { label: "4", control: 4, panel: 6, surface: 8 },
  medium: { label: "8", control: 8, panel: 12, surface: 16 },
  large: { label: "12", control: 12, panel: 18, surface: 24 },
  round: { label: "18", control: 18, panel: 26, surface: 34 }
};
var INTER = 'var(--font-inter, "Inter"), ui-sans-serif, system-ui, sans-serif';
var GEIST = 'var(--font-geist-sans, "Geist"), "Inter", ui-sans-serif, system-ui, sans-serif';
var SYSTEM = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
var SERIF = 'ui-serif, "New York", Georgia, "Times New Roman", serif';
var PRESET_FONTS = {
  house: null,
  inter: { label: "Inter", display: INTER, body: INTER },
  geist: { label: "Geist", display: GEIST, body: GEIST },
  system: { label: "System", display: SYSTEM, body: SYSTEM },
  serif: { label: "Serif and Inter", display: SERIF, body: INTER }
};
var RADIUS_NAMES = Object.keys(PRESET_RADII);
var FONT_NAMES = Object.keys(PRESET_FONTS);

var ICON_PHRASES = [...ICON_WORDS].sort(([a], [b]) => b.split(" ").length - a.split(" ").length);
function searchIcons(icons2, query2, filters = {}, limit = 20) {
  let plain = ` ${query2.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()} `;
  const exact = plain.trim().replaceAll(" ", "-");
  const meant = /* @__PURE__ */ new Map();
  for (const [said, names] of ICON_PHRASES) {
    const found = [` ${said} `, ` ${said}s `].find((s) => plain.includes(s));
    if (!found) continue;
    if (said.includes(" ")) plain = plain.replace(found, "  ");
    const top = icons2.some((i) => i.id === said) ? 4 : 9;
    names.forEach((name, i) => meant.set(name, Math.max(meant.get(name) ?? 0, top - i, 1)));
  }
  const asked = new Set(tokenize(plain).filter((w) => !["is", "are", "it", "its"].includes(w)));
  const group = filters.group?.toLowerCase();
  const passes = (i) => (!group || i.bundle === group || i.group.toLowerCase() === group) && (!filters.state || i.states.includes(filters.state)) && (filters.working === void 0 || i.working === filters.working);
  const scored = icons2.filter(passes).map((icon) => {
    if (asked.size === 0 && meant.size === 0) return { icon, score: 1 };
    const name = new Set(tokenize(`${icon.id} ${icon.title}`));
    const fields = [
      { weight: 8, words: name },
      { weight: 4, words: new Set(tokenize(icon.states.join(" "))) },
      { weight: 2, words: new Set(tokenize(`${icon.group} ${icon.move}`)) }
    ];
    let score = [...asked].reduce((sum, w) => sum + Math.max(0, ...fields.map((f) => f.words.has(w) ? f.weight : 0)), 0);
    const said = Math.max(0, ...[...meant].map(([id, weight]) => icon.id === id ? weight : icon.id.split("-").includes(id) ? weight / 3 : 0));
    score += said;
    if (icon.id === exact) score += 1;
    if (score > 0) score -= [...name].filter((w) => !asked.has(w)).length * 0.25;
    return { icon, score };
  });
  return scored.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.icon);
}
var STOP = /* @__PURE__ */ new Set(["a", "an", "the", "for", "to", "of", "and", "or", "in", "on", "with", "my", "i", "need", "want", "show", "shows", "that", "this", "ui", "component", "components", "react"]);
function tokenize(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
}
function stem(word) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) word = word.slice(0, -1);
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 6 && word.endsWith("al")) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith("e")) return word.slice(0, -1);
  return word;
}

var args = process.argv.slice(2);
var option = (name) => args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : void 0;
var taken = new Set(["state", "group", "limit"].map((n) => args.indexOf(`--${n}`) + 1).filter((n) => n > 0));
var query = args.filter((a, i) => !a.startsWith("--") && !taken.has(i)).join(" ");
var icons = JSON.parse(fs.readFileSync(new URL("../icons.json", import.meta.url), "utf8"));
var hits = searchIcons(icons, query, { state: option("state"), group: option("group"), working: args.includes("--working") || void 0 }, Number(option("limit") ?? 8));
if (args.includes("--json")) console.log(JSON.stringify(hits, null, 2));
else if (!hits.length) console.log(`Nothing matches "${query}". Try the object ("bin") or the action ("delete"). If two tries find nothing that fits, draw it: drawing.md.`);
else
  for (const i of hits) {
    const hooks = [...i.states.map((s) => `data-state="${s}"`), ...i.aria, ...i.working ? ["data-working"] : [], ...i.color ? ["data-pxi-color"] : []];
    console.log(`${i.id}  ${i.component}  ${i.title}. ${i.move}.${hooks.length ? `  [${hooks.join(", ")}]` : ""}`);
  }
