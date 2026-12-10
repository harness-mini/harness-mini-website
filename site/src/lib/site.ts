export const REPO_URL = "https://github.com/harness-mini/harness-mini";
export const SITE_URL = "https://harness-mini-website.vercel.app";
export const INSTALL_CMD =
  "git clone https://github.com/harness-mini/harness-mini.git\nbash harness-mini/init.sh /path/to/your/project\n\"$HOME/.harness-mini/bin/harness.sh\" agent list\n\"$HOME/.harness-mini/bin/harness.sh\" agent install <host>";
export const ONE_LINER_INSTALL = 'tell your agent: "install harness-mini here"';

/** The "For agents" install tab: a self-contained prompt to paste into a
    coding agent's chat. Names the repo explicitly — an agent given just
    "install harness-mini here" has no idea which project that is.
    Kept to three lines (matching the "For human" tab's height) with long
    lines that extend horizontally; `copyText` is what the copy button
    grabs — the prompt itself, without the leading commentary line. */
const AGENT_INSTALL_PROMPT = [
  "Install harness-mini in this project — an agent harness of plain files + shell.",
  `1. git clone ${REPO_URL}.git && bash harness-mini/init.sh <project-dir>`,
  '2. "$HOME/.harness-mini/bin/harness.sh" agent install <host>  (additive + idempotent)',
].join("\n");

export const AGENT_INSTALL = {
  command: `# paste this into your coding agent's chat\n${AGENT_INSTALL_PROMPT}`,
  copyText: AGENT_INSTALL_PROMPT,
} as const;

/** Canonical one-paragraph description — single source for metadata + JSON-LD. */
export const SITE_DESCRIPTION =
  "A minimal outer harness for developers' long coding tasks — repo conventions + skills + sub-agents + thin shell glue. Keep a coding agent on-task, context-light, and resumable across sessions. The contract is files + shell.";

/**
 * The harness-mini release this site documents.
 * `tag` / `date` / `url` are auto-bumped by the sync bot
 * (`.github/workflows/sync-harness-version.yml` → `bin/sync-harness.mjs`);
 * `headline` is human-curated from the upstream CHANGELOG. The `x-release-*`
 * markers are the anchors the bot rewrites — keep them on these lines.
 */
export const HARNESS_RELEASE = {
  tag: "v0.19.0", // x-release-tag
  date: "2026-12-10", // x-release-date
  url: "https://github.com/harness-mini/harness-mini/releases/tag/v0.19.0", // x-release-url
  headline: "ctx.sh --estimate measures supplied stdin text (bytes/4) with an explicit scope; occupancy stays unknown unless scope is active and a window is set. After each bounded coding subtask and its checks, sessions and generators report a one-line progress footer with that reading — never a fabricated meter.",
} as const;

/** Short version string, derived from {@link HARNESS_RELEASE}. */
export const HARNESS_VERSION = HARNESS_RELEASE.tag;

/** Link to the upstream changelog (the "what's new" source). */
export const CHANGELOG_URL = `${REPO_URL}/blob/main/CHANGELOG.md`;

export const NAV = [
  { href: "/#the-40-line", label: "The 40% line" },
  { href: "/#lifecycle", label: "Lifecycle" },
  { href: "/#skills", label: "Skills" },
  { href: "/#agents", label: "Sub-agents" },
  { href: "/docs", label: "Docs" },
] as const;

export const DOCS_NAV = [
  { href: "/docs", label: "Overview" },
  { href: "/docs/the-40-line", label: "The 40% line" },
  { href: "/docs/principles", label: "Principles" },
  { href: "/docs/architecture", label: "Architecture" },
] as const;

/** The lifecycle FSM stages, in order. */
export const LIFECYCLE = [
  { stage: "intake", blurb: "Question the idea; founder funnel on greenfield." },
  { stage: "prd", blurb: "Turn the idea into an executable, committed PRD." },
  { stage: "issues", blurb: "Decompose into atomic, testable work units." },
  { stage: "implement", blurb: "Build one vertical slice, test-first." },
  { stage: "evaluate", blurb: "Grade vs criteria from a separate window." },
  { stage: "checkpoint", blurb: "Write a handoff before context degrades." },
  { stage: "done", blurb: "Only the main agent may promote work here." },
] as const;

export type StageKey =
  | "orchestrate"
  | "intake"
  | "plan"
  | "implement"
  | "evaluate"
  | "maintain";

export const STAGE_LABEL: Record<StageKey, string> = {
  orchestrate: "Orchestrate",
  intake: "Intake",
  plan: "Plan",
  implement: "Implement",
  evaluate: "Evaluate",
  maintain: "Maintain",
};

export type Skill = {
  name: string;
  stage: StageKey;
  blurb: string;
};

export const SKILLS: Skill[] = [
  { name: "stage-viewer", stage: "orchestrate", blurb: "The single authority that moves a plan through the FSM. Reuses the entry-gate workboard status while it is current, and reads an individual plan when details or a stage change need it. Main-agent only — no sub-agent self-promotes. Documents a plan-stage write ban (convention only) for intake/prd/issues — no product-code edits until the walking skeleton is authorized." },
  { name: "session-init", stage: "orchestrate", blurb: "Plan-layer playbook for boards where status prints path: init — founder funnel, PRD, issues, the JSON twin. Reuses the entry-gate status result (rerunning only when missing or stale), branches on the board (greenfield · recon seed · stuck stage · broken twin), and enforces the write ban: no product code on this path." },
  { name: "session-coding", stage: "orchestrate", blurb: "Coding playbook for path: coding boards. Before product code, run the five Getting Bearings checks from session-bearings.sh. The report is the source for root, selected_slice, baseline, and checkpoint_resume — do not restate those from memory. Report the verified root, exact slice, baseline, and any resume action; mention workboard or last_green only when they explain readiness or a blocker. The app baseline must be green — never the harness installer. Then exactly one slice: affected groups and known dependents while it is open (full suite if the mapper cannot cover the diff), full suite at close, routed through evaluate. After each bounded subtask and its checks, emit one [progress] footer with slice/task/checks/next plus a real ctx.sh --estimate reading (or explicit unknown) — never invent occupancy." },
  { name: "ralph-loop", stage: "orchestrate", blurb: "Drive a long-running work → check → repeat loop until criteria pass or a human-judgment flag is raised." },
  { name: "checkpoint", stage: "orchestrate", blurb: "Write a committed handoff while context is sharp. Includes structured Footprint entries, validated source-line snapshots, no-op suppression, and last-green test evidence." },
  { name: "grill-me", stage: "orchestrate", blurb: "Interview the user relentlessly about a plan until every branch of the decision tree is resolved." },
  { name: "founder-check", stage: "intake", blurb: "Greenfield-only gate: who is the user, the smallest valuable slice, the riskiest assumption, the BML loop." },
  { name: "to-prd", stage: "plan", blurb: "Turn a raw idea into an executable PRD — a versioned, agent-readable, testable source of truth." },
  { name: "to-issues", stage: "plan", blurb: "Decompose a PRD into atomic, independently verifiable issues — one vertical slice each, with JSON steps written as commands, assertion names, or file/JSON facts." },
  { name: "tdd", stage: "implement", blurb: "Red → green → refactor. Never write implementation before a failing test; never refactor on red. The loop starts with the new assertion's group, then the slice's affected groups and known dependents — or the full suite when the mapper returns all or a changed path is unaccounted for. The full suite still closes the slice." },
  { name: "slice-coding", stage: "implement", blurb: "Vertical (one feature end-to-end first) + horizontal (forward-only layering). Read before writing code." },
  { name: "parallel-slices", stage: "implement", blurb: "The implement stage's write fan-out: once the vertical skeleton passes evaluate, build the independent issues in parallel — one generator each, gated on disjoint file footprints — then a single integration evaluate." },
  { name: "clean-code", stage: "implement", blurb: "The forward quality constraint: intention-revealing names, small functions, no duplication, why-not-what comments." },
  { name: "refactor", stage: "implement", blurb: "The recovery constraint: smell → named refactoring, always under green tests, one move at a time." },
  { name: "evaluate", stage: "evaluate", blurb: "Run the full suite once per plan; a green slice is L0 evidence. Use a separate-context reviewer once before done only when a criterion needs judgment (L2 for high-risk work). Fan-out also reviews the skeleton and integration." },
  { name: "release", stage: "maintain", blurb: "Cut a versioned release — bump VERSION, roll the CHANGELOG, tag, and publish a GitHub release. Wraps bin/harness.sh release; owns the semver + changelog judgment the script can't." },
  { name: "garden", stage: "maintain", blurb: "Entropy GC: scan for drift — stale docs, dead context, smells — and open small targeted fixes. Fires on concrete signals — a checkpoint cadence (≥5 since the last sweep) and a committed smell backlog — not a vague \"periodically.\"" },
];

export type Agent = {
  name: string;
  role: string;
  model: "light" | "mid" | "full";
  blurb: string;
};

export const AGENTS: Agent[] = [
  { name: "planner", role: "goal → exec-plan + issues", model: "mid", blurb: "Expands a goal into a committed PRD and atomic issues. Runs the founder funnel on new projects. Writes no production code." },
  { name: "generator", role: "build one slice via TDD", model: "mid", blurb: "Implements one issue at a time, test-first, under the layering contract. After each bounded subtask and its checks, reports the same measured [progress] footer as session-coding (real ctx.sh --estimate or explicit unknown). Hands the slice to the evaluator — never grades its own work or advances stage/passes." },
  { name: "evaluator", role: "grade vs criteria", model: "full", blurb: "Grades work from a separate context window — the firewall. Evaluation scales with risk (L0/L1/L2); the L2 Opus pass is reserved for high-stakes work. Verifies by running tests/app; returns pass/fail with evidence." },
  { name: "explorer", role: "disposable read/search → distillate", model: "light", blurb: "Read-only fan-out. Burns its own context on heavy searches, returns a short distillate, and dies. The context firewall." },
  { name: "gardener", role: "entropy GC / doc-gardening", model: "light", blurb: "Periodically scans for drift and opens small, green, one-move fixes. Keeps the repo coherent and the smart zone smart." },
];

export const REFERENCES = [
  "Anthropic — Effective harnesses for long-running agents",
  "Anthropic — Harness design for long-running apps",
  "Anthropic — Scaling managed agents (decoupling brain/hands/session; stale assumptions)",
  "OpenAI — Harness engineering (leveraging Codex)",
  "Anthropic — The Founder's Playbook",
];
