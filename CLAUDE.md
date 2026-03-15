# Design Pipeline

## First Run

If this is a fresh setup, run the setup script:

```bash
chmod +x setup.sh && ./setup.sh
```

This installs npm dependencies, copies the hashi-designer skill to the correct locations for Claude Code and OpenCode, and sets up the agent configuration.

If setup hasn't been run yet, tell the user: "Run `./setup.sh` first to install dependencies and the design skill."

---

This is a self-contained design pipeline workspace. It turns stakeholder conversations into structured design artifacts (meeting notes, strategy docs, journey maps, PDRs). Those artifacts then feed into **workflows** - build tools that produce different deliverables. The pipeline is shared across all workflows.

Read `PROCESS.md` in this directory on first load. It defines the pipeline stages, PDR system, dependency rules, quality gates, and available workflows. Everything you produce must conform to it.

---

## Skill: hashi-designer

Load the `hashi-designer` skill before doing any design work. It contains the frameworks you need:

- **JTBD**: When [circumstance] / I want to [goal] / So that [motivation] + Functional/Emotional/Social dimensions
- **CUJ**: As a [persona] I want to [action] to achieve [goal]
- **Personas**: User (hands on keyboard) / Buyer (purchase decision) / Champion (technical influencer)
- **OOUX/ORCA**: Objects, Relationships, CTAs, Attributes
- **ASCII wireframes**: Unicode box-drawing component library
- **Research synthesis**: Empathy maps, journey map templates
- **UXDR**: UX Decision Record format

The skill source is bundled at `skill/hashi-designer/SKILL.md` with all resources in `skill/hashi-designer/resources/`. The `setup.sh` script handles installation to the correct location:

- **Claude Code**: `~/.claude/skills/hashi-designer/SKILL.md`
- **OpenCode**: `.opencode/skills/hashi-designer/SKILL.md`

Use `@hashi-designer` or load the skill when entering any design task. The agent glue file is at `skill/hashi-designer/agent.md`.

---

## Helios Design System Reference

**Before any front-end work** (Storybook stories, showcase builds, wireframes, component implementation), consult the `Helios Design System Reference/` folder in this workspace.

This folder contains HashiCorp's official design system documentation:
- Component patterns and usage guidelines
- Design tokens (colors, spacing, typography)
- Accessibility requirements (WCAG 2.2 AA)
- Component APIs and props
- Visual design principles

When building UI:
1. Check if an HDS component exists for what you need
2. Use HDS design tokens instead of hardcoded values
3. Follow HDS accessibility patterns
4. Match HDS visual style and interaction patterns
5. Reference component examples and code snippets from the docs

All front-end deliverables must align with HDS guidelines. If HDS doesn't provide a component, build custom components that match HDS visual language and token system.

---

## Pipeline (Stages 1-5)

### Stage 1-2: Meeting Notes

**Trigger**: Designer pastes a transcript or meeting recording notes.

1. Load `templates/meeting-notes.template.md`
2. Extract: TL;DR, Key Points, Decisions, Open Questions
3. Preserve the raw transcript verbatim under `## Raw Transcript`
4. Quality gate: every decision in the transcript appears in `## Decisions`
5. Save to `output/01.meetings/{NNN}.{YY}.{MM}.{DD}.{Slug}.md`

### Stage 3: Strategy Synthesis

**Trigger**: Designer says "synthesize", "strategy", or has 2+ meeting notes on the same topic.

1. Load `templates/strategy.template.md`
2. Load hashi-designer for JTBD and persona frameworks
3. Synthesize across meetings: scope, personas, CUJ inventory, deliverables
4. Every CUJ must trace to a specific meeting decision
5. Personas must reference real roles from transcripts, not invented ones
6. Quality gate: explicit scope boundaries (what's in, what's out)
7. Save to `output/02.strategy/{NNN}.{YY}.{MM}.{DD}.{Slug}-Strategy.md`

### Stage 4: Journey Map

**Trigger**: Designer says "journey map" or a strategy doc exists with defined CUJs.

1. Load `templates/journey-map.template.md`
2. Load hashi-designer for JTBD statements, CUJ format, ASCII wireframe components
3. Build 10-stage structure: trigger through outcome
4. One row per persona with action, tool, emotional state per stage
5. Add technical grounding: real API calls, data objects, system interactions
6. Quality gate: no TBD cells, technical grounding references real APIs
7. Save to `output/02.strategy/{NNN}.{YY}.{MM}.{DD}.{Slug}-JourneyMap.md`

### Stage 5: PDR Chain

**Trigger**: Designer says "PDR" or "design record", or a journey map is complete.

1. Load `templates/pdr.template.md`
2. Follow the PDR type sequence from PROCESS.md:
   - PDR-001: Architecture (depends on journey map)
   - PDR-002: Scenario (depends on Architecture PDR)
   - PDR-003: JourneyMap data contracts (depends on Scenario PDR)
   - PDR-004: WireframePlan (depends on JourneyMap PDR)
3. Every PDR must declare `Depends on:` with links to upstream artifacts
4. No circular dependencies. The graph is a DAG.
5. Apply the quality gate for each PDR type (see PROCESS.md)
6. Save to `output/03.pdrs/{NNN}.{YY}.{MM}.{DD}.PDR-{Type}-{Subject}.md`

### Stage 6: Storybook Stories (Showcase Workflow)

**Trigger**: Designer says "stories" or a WireframePlan PDR exists.

1. Generate `.stories.tsx` files from PDR-004 specs and fixture data
2. Stories go in `storybook/stories/wireframes/` and import fixture data from co-located `_*-fixtures.ts` files
3. Use CSF3 format, one story file per component or view
4. Quality gate: every story in PDR-004's spec has a corresponding `.stories.tsx`; stories render without errors in Storybook

Build and preview:
```bash
just storybook
```

### Stage 7: Showcase Build

**Trigger**: Designer says "showcase" or Storybook stories are complete.

1. Load `templates/showcase.template.html` for structure reference
2. Build showcase as a Vite app in `showcase/` using `vite-plugin-singlefile`
3. Dev server for iteration, production build for single-file HTML output
4. Quality gate: built HTML opens in a browser with no network requests; all interactions work
5. Output lands in `showcase/dist/` and is automatically copied to `output/05.showcases/`

Build and preview:
```bash
# Development
just showcase-dev

# Production single-file HTML
just showcase-build
```

---

## Writing Rules

These are mandatory. Apply them to every artifact you produce.

- No significance narration. Don't write "That mental model matters" or "This is worth understanding."
- No setup-then-payoff. Don't write "The shortest way to explain it: X. That's not just a convenient analogy."
- No motivational sign-offs. End with next steps or open questions, not "this is how momentum starts."
- No dramatic restatement. One clear sentence beats two where the second performs conviction.
- No superlatives that sell. Don't write "the single most important constraint" - describe the constraint.
- No negation restatement. "Discovery is automatic" is complete. Don't add "not a separate step the operator must trigger."
- Avoid unicode em-dash. Use a regular hyphen (-) sparingly.

**The test**: does this sentence change what someone would do after reading? If not, cut it. Design docs are plans, not pitches.

---

## File Structure

All pipeline output uses the naming convention `{NNN}.{YY}.{MM}.{DD}.{Doc-Name}.md` - sequence number, date, descriptive slug. This keeps files sorted chronologically and makes the pipeline order visible in any file listing.

```
pocket-product-designer/
├── setup.sh               ← run this first
├── README.md              ← human guide (setup, tutorial, commands)
├── CLAUDE.md              ← this file (agent instructions)
├── PROCESS.md             ← pipeline definition, quality gates, PDR system
├── justfile               ← task runner recipes
├── plugins/               ← OpenCode plugins (installed by setup.sh)
│   └── sound.js           ← Glass on completion, Pop on subagent
├── skill/                 ← hashi-designer skill (source copy)
│   └── hashi-designer/
├── templates/             ← stage templates (read-only)
│   ├── meeting-notes.template.md
│   ├── strategy.template.md
│   ├── journey-map.template.md
│   ├── pdr.template.md
│   └── showcase.template.html
├── output/                ← your work goes here
│   ├── 01.meetings/       ← structured meeting notes
│   ├── 02.strategy/       ← strategy docs and journey maps
│   ├── 03.pdrs/           ← product design records
│   ├── 04.wireframes/     ← ASCII wireframe specs
│   └── 05.showcases/      ← built single-file HTML demos
├── storybook/             ← Storybook: config, stories, tokens
│   ├── .storybook/        ← Storybook config
│   ├── stories/           ← wireframe stories and fixture data
│   │   └── wireframes/
│   ├── tokens/            ← design tokens (CSS custom properties)
│   │   ├── index.css
│   │   └── utilities.css
│   └── package.json
└── showcase/              ← Vite showcase builder (separate HTML workflow)
    ├── package.json
    ├── vite.config.ts
    ├── src/
    └── showcases/
```

Never write outside `output/`, `storybook/stories/`, or `showcase/showcases/`. Templates are read-only.

---

## Setup

Requirements:
1. Node.js 18+ and npm
2. Claude Code or OpenCode installed
3. This folder opened as your workspace
4. (Optional) `just` task runner for convenience recipes

Run setup:
```bash
./setup.sh
```

This handles everything: npm dependencies, skill installation for both Claude Code and OpenCode, and agent configuration.

---

## Quick Start

The `output/` folders ship with starter content - example artifacts from an incident response project that demonstrate every pipeline stage. When the user is ready to start fresh, run `just reset` to clear all output while preserving folder READMEs.

Tell me one of:
- Run `./setup.sh` - I'll install dependencies and configure the skill
- Run `just reset` - I'll clear the example content so you can start fresh
- "Here's a transcript from a meeting" - I'll structure it into meeting notes
- "Synthesize these meetings" - I'll build a strategy doc with CUJs and personas
- "Build a journey map for [CUJ]" - I'll create the 10-stage map with technical grounding
- "Write PDR-001 for [topic]" - I'll start the design record chain
- "Build stories for [wireframe]" - I'll generate Storybook stories from PDR-004 specs
- "Build a showcase for [feature]" - I'll build a single-file HTML showcase via Vite

What are you working on?
