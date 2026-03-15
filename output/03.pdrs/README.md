# 03. Product Design Records (PDRs)

This is where product opinions become agent constraints.

A PDR is an opinionated product choice committed to writing. It's not a discussion doc or a proposal - it's a decision record. Agents downstream consume PDRs as hard constraints, not suggestions. If a PDR says "the user confirms before apply," that's not negotiable in the wireframes.

PDRs form a chain. Each one builds on the previous, narrowing from architecture down to pixel-level wireframe specs. The chain ensures consistency - you can't have wireframes that contradict the scenario, because the wireframe plan explicitly depends on it.

## Naming

`{NNN}.{YY}.{MM}.{DD}.PDR-{Type}-{Subject}.md`

Example: `001.26.02.14.PDR-Architecture-IncidentResponse.md`

## The chain

| Order | Type | What it locks down |
|-------|------|-------------------|
| 001 | Architecture | Design pattern, agent responsibilities, rollback behavior |
| 002 | Scenario | Concrete interaction script with real payloads |
| 003 | JourneyMap | Data contracts (TypeScript types), state machine, service map |
| 004 | WireframePlan | File manifest, fixture data specs, story specs, QA checklist |

Each PDR declares `Depends on:` linking to its upstream artifacts. No circular dependencies. The graph is a DAG.

## How they're made

Start with: "Write PDR-001 Architecture for [topic]."

Then work through 002, 003, 004 in order. The agent reads each upstream PDR to inform the next.

## When to move on

PDR-004 (WireframePlan) is the bridge to code. Once it specifies the file manifest and fixture data, you're ready to generate ASCII wireframes in `04.wireframes/` and Storybook stories.
