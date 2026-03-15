# 05. Showcases

The final deliverable. One HTML file, no dependencies, shareable with anyone.

A showcase bundles everything - the product thinking (CUJs, JTBD, problem framing), design decisions, and interactive wireframes - into a single self-contained HTML file. Drop it in Slack, email it, open it on a plane. No server, no install, no network requests.

This is what you send to stakeholders. It tells the story of the design from problem through solution, with live wireframes they can click through. It's the proof that the pipeline produced something coherent.

## Naming

`{NNN}.{YY}.{MM}.{DD}.{FeatureName}-{DraftNN}.html`

Example: `001.26.02.20.IncidentResponse-Draft01.html`

Iterate as Draft01, Draft02, Draft03 based on feedback.

## What they contain

- **Product strategy preamble** - the job, design principles, execution flow
- **Live wireframes** with state toggles (built from Storybook stories)
- **Per-section annotations** explaining design decisions
- All CSS/JS inlined - zero external dependencies

## How they're made

1. Storybook stories are built first (in `storybook/stories/wireframes/`)
2. A showcase config maps stories to sections with annotations (in `showcase/showcases/{feature}/`)
3. `just showcase-build` produces the single HTML file and copies it here automatically

## Build commands

```bash
just showcase-dev      # dev server for iteration
just showcase-build    # production single-file HTML
just showcase-preview  # preview the build
```

The wireframes live in Storybook as real React components, so when the design is approved, you lift them directly into your production codebase.
