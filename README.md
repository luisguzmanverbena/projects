# Pocket Product Designer

```
      /\_/\  ___
     ( o.o ) |  \~  Pocket Product Designer
      > ^ <  |__/   Transcripts in, design artifacts out.
     /|   |\
    (_|   |_)
```

A self-contained workspace that turns messy meeting transcripts into structured product design artifacts using AI coding agents.

Paste a stakeholder conversation. Walk through the design pipeline. Pick a workflow to build something with the result.

```
CAPTURE -> STRUCTURE -> SYNTHESIZE -> DESIGN -> [ workflow ]
```

The **pipeline** (Stages 1-5) produces design artifacts - meeting notes, strategy docs, journey maps, PDRs. **Workflows** consume those artifacts and produce deliverables. The pipeline is shared; workflows are independent. New ones can be added without changing the pipeline.

| Workflow | Input | Output | Directory |
|----------|-------|--------|-----------|
| **Showcase** | PDR-004 (WireframePlan) | Single-file HTML with interactive wireframes and design annotations | `storybook/` + `showcase/` |

---

## Quick Start

Requires Node.js 18+ and an AI coding agent (Claude Code or OpenCode).

```bash
git clone <repo-url> && cd pocket-product-designer-bootstrap
./setup.sh
```

Open the workspace in your agent and paste a meeting transcript.

### Sound notifications (macOS, OpenCode only)

The setup script installs a sound plugin to `~/.config/opencode/plugins/`. It plays system sounds so you know what's happening without watching the terminal:

| Sound | Meaning |
|-------|---------|
| **Glass** | Main task completed |
| **Pop** | Sub-agent finished |
| **Funk** | Permission request - the agent needs your approval |

Uses macOS `afplay`. No effect on other platforms. The plugin source is in `plugins/sound.js`.

The `output/` folders ship with starter content from an incident response project. Browse them to see what each pipeline stage produces. When you're ready to start fresh:

```bash
just reset            # removes all artifacts, keeps folder structure and READMEs
```

---

## First Session Walkthrough

This is based on a real onboarding - walking a designer through the tool from zero to interactive wireframes in one sitting. Everything happens in VS Code.

### 1. Let the agent explore

Start your agent in the integrated terminal. Switch to plan mode first - you want it to understand the workspace before it builds anything.

```
/plan
```

> Tell me what this project is about and put together a plan for executing it.

The agent reads through CLAUDE.md, PROCESS.md, templates, and examples. After a minute or two, it comes back with an execution plan.

> Spin up multiple agents to do phase one - do them in parallel.

Phase one is tooling setup. Phase two is your project.

### 2. Use two terminals

While the first agent installs things, open a second terminal tab in VS Code (the **+** icon in the terminal panel). Run your agent there too. First handles infrastructure, second handles your project work. You'll do this a lot - one agent building, another exploring or writing.

### 3. Feed it your documents

Grab a document you already have - a PRD, an RFC, meeting notes, customer interview transcript.

Markdown is best. If your tool (Notion, Google Docs, Mural) can export `.md`, do that. Agents read Markdown fastest and lose the least context.

Drop the file into your project. Get its path: right-click in the VS Code sidebar > **Copy Path**. Paste it into the agent:

> Here is /path/to/your/file.md - this is a PRD about [topic]. Generate a strategy doc.

Always reference files by path. Don't say "find the PRD I added." Paths are precise. Search is a guess that eats context.

For large files, tell the agent to summarize first:

> Spin up 4 explore agents to turn this into a compacted note that can be used by other agents.

### 4. Tell it what you're designing

Be specific about where you are. Voice-to-text works well for this.

> I'm at the exploratory stage - validating what might be helpful based on user interviews. Help me generate wireframe mocks I can show to customers.

If you have existing mocks, export from Figma as PNG, drop it in, copy the path:

> Here's a mock: /path/to/mock.png. Use hashi-designer to explore different wireframe approaches.

Stay in plan mode for this. You want concepts before code. The agent produces ASCII wireframes showing multiple approaches.

### 5. Build wireframes (Showcase Workflow)

Once you've picked directions, switch to build mode:

```
/build
```

> Spin up wireframes in Storybook for concepts 1, 3, and 5.

Preview them:

```bash
just storybook        # opens at http://localhost:6007
```

### 6. Build the showcase

The showcase bundles wireframes with product context into a single shareable HTML file.

> Make me a showcase and use as many agents as you need.

```bash
just showcase-build
open output/05.showcases/*.html
```

One file, no dependencies, works offline. Send it to anyone.

---

## How to Talk to the Agent

**Parallelize.** "Spin up multiple agents" splits work across sub-agents. Use this for installs, exploration, or any batch of independent tasks.

**Plan before you build.** `/plan` = thinking. `/build` = writing code. Start in plan mode to prevent it from building the wrong thing.

**Reference by path.** Every time. Right-click > Copy Path. Don't make the agent search.

**Dictate freely.** Voice-to-text works. The agent needs your intent, not perfect grammar.

**Correct it directly.** "That's wrong, the drawer should be on the right side" or "No, use the data from the strategy doc." It fixes itself.

**Folder structure is the agent's memory.** The numbered folders and naming conventions tell the agent where things are. Don't reorganize randomly.

**The agent writes the first draft. You own it.** Refine, validate, push back.

A lot of your time is approving permissions and watching progress bars. That's normal. You're directing, not typing. When the agent "compacts" (condenses its memory), your files on disk are untouched - it's just making room for more context.

---

## Build Commands

### Pipeline

| Command | What it does |
|---------|-------------|
| `just install` | Install dependencies for all workflows |
| `just build` | Build all workflows |
| `just clean` | Remove build artifacts |
| `just reset` | Clear all pipeline output (keeps READMEs) |

### Showcase Workflow

| Command | What it does |
|---------|-------------|
| `just storybook` | Launch Storybook dev server (port 6007) |
| `just storybook-build` | Static Storybook build |
| `just showcase-dev` | Vite dev server for single-file HTML showcases |
| `just showcase-build` | Production build, auto-copied to `output/05.showcases/` |
| `just showcase-preview` | Preview the production build locally |

---

## Further Reading

- [PROCESS.md](./PROCESS.md) - Pipeline stages, quality gates, PDR system, workflow specs
- [CLAUDE.md](./CLAUDE.md) - Agent instructions (loaded automatically)
- [hashi-designer skill](./skill/hashi-designer/README.md) - Design frameworks (JTBD, CUJ, personas, OOUX, wireframes)
