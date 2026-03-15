# Design Process

How design artifacts are produced. Follow this if you're picking up an existing design effort or starting a new one.

This process takes raw stakeholder conversations and turns them into structured design artifacts. Those artifacts feed into workflows - build tools that produce different deliverables. The pipeline is shared; workflows are independent.

**Audience**: Designers, design engineers, and agents working in this workspace.

---

## Pipeline Stages

The pipeline is linear. Each stage consumes the output of the previous one. All workflows share this pipeline.

```
Transcript -> Meeting Notes -> Strategy Doc -> Journey Map -> PDR chain -> [ workflow ]
```

### Stage 1: Raw Transcript

**Input**: A recorded meeting (video/audio).
**Output**: Speech-to-text transcript, unedited.
**Format**: Plain text block, appended to meeting notes under `## Raw Transcript`.
**Quality gate**: Complete capture. No gaps longer than 30 seconds. Speaker attribution where possible.

You don't write this by hand. It comes from transcription tooling. Your job is to verify it's complete before moving on.

### Stage 2: Structured Meeting Notes

**Input**: Raw transcript from Stage 1.
**Output**: A meeting notes file with YAML-style front-matter and structured sections.
**Format**:
```
# {NNN}.{YY}.{MM}.{DD}.{MeetingSlug}

**Date**: YYYY-MM-DD
**Attendees**: [list]
**Context**: [one-line]

## TL;DR
[2-3 sentences]

## Key Points
- [bullet list, each a complete thought]

## Decisions
- [explicit decisions made, with owner if stated]

## Raw Transcript
[full transcript preserved verbatim]
```
**Quality gate**: Every decision called out in the transcript appears in `## Decisions`. Key points are traceable back to transcript quotes. No interpretation - just extraction.

### Stage 3: Strategy Document

**Input**: Multiple meeting notes (typically 2-4 meetings covering the same product area).
**Output**: A strategy doc that synthesizes meetings into design scope, CUJs (Critical User Journeys), personas, and deliverables.
**Format**: Markdown with sections for Scope, Personas, CUJ inventory, and Deliverables. Numbered for reference.
**Quality gate**: Every CUJ traces back to a specific meeting decision. Personas are grounded in real roles mentioned in transcripts, not invented. Scope boundaries are explicit - what's in, what's out.

### Stage 4: User Journey Map

**Input**: Strategy doc (Stage 3).
**Output**: A journey map with JTBD statements, CUJ statements, a 10-stage structure, persona rows, and technical grounding.
**Format**: ASCII tables in Markdown. Each row is a persona. Each column is a journey stage. Cells contain the action, tool, and emotional state. JTBD and CUJ statements precede the table.
**Structure**:
- JTBD statement (When I... I want to... So I can...)
- CUJ statement (specific, measurable)
- 10 stages from trigger through outcome
- One row per persona
- Technical grounding: API calls, data objects, system interactions per stage
**Quality gate**: Every stage has at least one persona with a defined action. Technical grounding references real APIs or data structures (not hypothetical). No stage is "TBD".

### Stage 5: PDR Chain (Product Design Records)

**Input**: Journey map (Stage 4), plus outputs of prior PDRs in the chain.
**Output**: A sequence of PDRs, each building on the last. See [PDR System](#pdr-system) below.
**Quality gate**: Per-PDR type. See [Quality Gates](#quality-gates).

This is the last shared stage. From here, artifacts feed into one or more workflows.

---

## Workflows

Workflows are build tools that consume pipeline artifacts and produce deliverables. Each workflow has its own directory, dependencies, and build process. New workflows can be added without changing the pipeline.

### Showcase Workflow

Turns PDR-004 (WireframePlan) into an interactive single-file HTML presentation with wireframes and design annotations.

**Directories**: `storybook/` (Storybook config, stories, tokens) + `showcase/` (Vite single-file builder)

#### Storybook Stories

**Input**: PDR-004 (WireframePlan type) - file manifest, fixture data, story specs.
**Output**: `.stories.tsx` files implementing each wireframe spec as a Storybook story.
**Location**: Stories go in `storybook/stories/wireframes/`. Fixture data lives in co-located `_*-fixtures.ts` files (e.g., `_fleet-fixtures.ts`).
**Format**: CSF3 format. One story file per component or view. Fixture data imported from co-located fixture files matching PDR-004's data contracts.
**Build**: Run `cd storybook && npm install && npm run storybook` or `just storybook` to preview. Port 6007.
**Quality gate**: Every story in PDR-004's spec has a corresponding `.stories.tsx`. Fixture data matches PDR-004's contracts exactly. Stories render without errors in Storybook (`just storybook` exits cleanly, no console errors in browser).

#### Showcase HTML

**Input**: Storybook stories.
**Output**: Single-file HTML built via Vite with `vite-plugin-singlefile`. Interactive, offline-capable. No external dependencies.
**Location**: Showcase source lives in `showcase/showcases/{feature-slug}/`. Built output goes to `showcase/dist/`.
**Build**: Run `cd showcase && npm run dev` for development or `cd showcase && npm run build` for production. Alternatively: `just showcase-dev` or `just showcase-build`.
**Quality gate**: `just showcase-build` completes without errors. Built HTML opens in a browser with no network requests. All interactions work. Visual fidelity matches Storybook stories. Built HTML is automatically copied to `output/05.showcases/`.

### Adding a New Workflow

To add a workflow:

1. Create a directory at the project root (e.g., `my-workflow/`).
2. Add its own `package.json` and build config.
3. Consume pipeline artifacts from `output/` or PDR specs directly.
4. Add build recipes to the `justfile`.
5. Document the workflow in this section.

Workflows are independent. They share the pipeline but not each other's code or dependencies (unless explicitly wired, like the Showcase workflow sharing tokens between Storybook and the Vite builder).

---

## PDR System

PDRs are the core design artifact. They form an explicit dependency chain - each one declares what it depends on and what it produces.

### Numbering

Format: `{NNN}.{YY}.{MM}.{DD}.PDR-{Type}-{Subject}.md`

- `NNN`: Zero-padded three-digit number. Sequential within the repo.
- `YY.MM.DD`: Date the PDR was created.
- `Type`: The PDR type (see below).
- `Subject`: The specific subject.

Examples:
- `001.26.02.14.PDR-Architecture-IncidentResponse.md`
- `002.26.02.14.PDR-Scenario-TerraformApplyFailure.md`
- `003.26.02.14.PDR-JourneyMap-IncidentResponse.md`
- `004.26.02.14.PDR-WireframePlan-IncidentResponse.md`

### Types

| Type | Purpose | Key Sections |
|------|---------|-------------|
| **Architecture** | Design pattern, agent responsibilities, rollback, specialist hooks | Problem, Pattern, Journey Flow, Editability, Rollback |
| **Scenario** | Concrete operator-agent interaction script against a specific environment | Environment table, stage-by-stage script with exact payloads |
| **JourneyMap** | Data contracts, state machine, service dependencies, timing budget | Data contracts, state transitions, service map, timing budget |
| **WireframePlan** | File manifest, fixture data, story specs, QA checklist | Component inventory, fixture JSON, story specs, Storybook conventions |

### Front-matter

Every PDR starts with:
```markdown
# PDR-{NNN}: {Human-Readable Title}

**Status**: Proposed | Active | Implemented | Superseded
**Date**: YYYY-MM-DD
**Author**: {Name}
**Depends on**: [{filename}](relative-link), [{filename}](relative-link)
```

`Depends on` is mandatory. It declares the full upstream chain. A PDR with missing or broken dependency links does not pass review.

### Dependency Rules

1. Architecture PDRs depend on journey maps (from `output/02.strategy/`).
2. Scenario PDRs depend on the Architecture PDR they instantiate.
3. JourneyMap PDRs depend on the Scenario PDR (they formalize its data flows).
4. WireframePlan PDRs depend on the JourneyMap PDR (they turn data contracts into UI specs).
5. No circular dependencies. The graph is a DAG.
6. If you need to revise an upstream PDR, create a new version - don't silently edit a published one.

---

## Dependency Graph

```
output/01.meetings/001.*.md ──┐
output/01.meetings/002.*.md ──┤
                              ▼
         output/02.strategy/001.*-Strategy.md  (Strategy)
                              │
                              ▼
         output/02.strategy/002.*-JourneyMap.md  (Journey Map)
                              │
                              ▼
         output/03.pdrs/001.*PDR-Architecture*.md
                              │
                              ▼
         output/03.pdrs/002.*PDR-Scenario*.md
                              │
                              ▼
         output/03.pdrs/003.*PDR-JourneyMap*.md
                              │
                              ▼
         output/03.pdrs/004.*PDR-WireframePlan*.md
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
          Showcase Workflow      (future workflows)
```

---

## Getting Started

Start at the latest stage that already has a completed artifact.

| You have... | Start at | First action |
|-------------|----------|-------------|
| Nothing | Stage 1 | Record a meeting, get a transcript |
| Raw transcripts | Stage 2 | Structure into meeting notes |
| Meeting notes for 2+ meetings on the same topic | Stage 3 | Write a strategy doc synthesizing them |
| A strategy doc with defined CUJs | Stage 4 | Build the journey map |
| A journey map with technical grounding | Stage 5 | Write PDR-001 (Architecture) |
| An Architecture PDR | Stage 5 | Write PDR-002 (Scenario) |
| A Scenario PDR | Stage 5 | Write PDR-003 (JourneyMap - data contracts) |
| A JourneyMap PDR with data contracts | Stage 5 | Write PDR-004 (WireframePlan) |
| A WireframePlan PDR | Workflow | Pick a workflow (e.g., Showcase: `just storybook`) |
| Storybook stories | Workflow | Build showcase HTML (`just showcase-build`) |

If you're joining mid-stream: read the dependency chain top-down. Start at the strategy doc, skim the journey map, then read every PDR in order. The PDR chain is designed to be self-contained - you shouldn't need to read meeting transcripts to understand the design decisions.

---

## Quality Gates

Nothing advances to the next stage without passing its gate.

### Pipeline Gates

#### Meeting Notes -> Strategy Doc
- [ ] Every decision from every relevant meeting is captured
- [ ] No meeting is referenced that isn't linked
- [ ] Attendee list is complete

#### Strategy Doc -> Journey Map
- [ ] CUJs are specific and measurable (not "improve the experience")
- [ ] Every persona maps to a real role mentioned in meetings
- [ ] Scope boundaries are explicit

#### Journey Map -> PDR-001 (Architecture)
- [ ] All 10 stages populated - no TBD cells
- [ ] Technical grounding references real APIs/services, not placeholders
- [ ] Every persona has at least one unique action per stage

#### PDR-001 -> PDR-002 (Scenario)
- [ ] Problem statement uses JTBD format
- [ ] Design pattern is named and described (not just "we'll figure it out")
- [ ] Agent responsibilities are explicit per journey stage
- [ ] Rollback behavior is defined for every mutating operation

#### PDR-002 -> PDR-003 (JourneyMap Data Contracts)
- [ ] Environment table specifies exact hardware/software context
- [ ] Every stage has an operator action and an agent response
- [ ] Payloads are concrete (real field names, realistic values)

#### PDR-003 -> PDR-004 (WireframePlan)
- [ ] Data contracts have TypeScript-style type definitions
- [ ] State machine covers happy path and at least two error paths
- [ ] Service dependencies are listed with protocol and port
- [ ] Timing budget accounts for every stage

### Showcase Workflow Gates

#### PDR-004 -> Storybook Stories
- [ ] File manifest lists every component file to create
- [ ] Fixture data is valid JSON matching the data contracts
- [ ] Every story has a spec (description, props, expected behavior)
- [ ] QA checklist exists
- [ ] Stories placed in `storybook/stories/wireframes/` with fixture data in `_*-fixtures.ts` files
- [ ] `just storybook` runs without build errors

#### Storybook -> Showcase HTML
- [ ] All stories render without console errors
- [ ] Fixture data matches PDR-004 contracts exactly
- [ ] `just showcase-build` completes without errors
- [ ] Built HTML opens in browser with no network requests
- [ ] All interactions work in the single-file output
- [ ] Built HTML automatically copied to `output/05.showcases/`

---

## File Organization

All pipeline output uses the naming convention `{NNN}.{YY}.{MM}.{DD}.{Doc-Name}.md` - sequence number, date, descriptive slug. This keeps files sorted chronologically and makes the pipeline order visible in any file listing.

```
pocket-product-designer/
├── CLAUDE.md               ← agent instructions
├── PROCESS.md              ← you are here
├── justfile                ← task runner recipes
├── templates/              ← stage templates (read-only)
├── output/                 ← pipeline artifacts
│   ├── 01.meetings/        ← Stage 1-2: transcripts and structured notes
│   ├── 02.strategy/        ← Stage 3-4: strategy docs and journey maps
│   ├── 03.pdrs/            ← Stage 5: product design records
│   ├── 04.wireframes/      ← ASCII wireframe specs
│   └── 05.showcases/       ← Showcase workflow: final single-file HTML demos
│
│   Workflows
│   ────────
├── storybook/              ← Showcase workflow: Storybook config, stories, tokens
│   ├── .storybook/
│   ├── stories/
│   │   └── wireframes/
│   ├── tokens/
│   └── package.json
├── showcase/               ← Showcase workflow: Vite single-file HTML builder
│   └── showcases/
│
│   (future workflow directories go here)
│
```
