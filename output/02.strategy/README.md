# 02. Strategy Docs & Journey Maps

This is where you turn conversations into commitments.

Meeting notes capture what people said. Strategy docs decide what it means - who the users are, what journeys matter, and where the boundaries are. Journey maps then ground those decisions in a step-by-step flow with real technical context.

The strategy doc is the first place you take a stance. "These are the users. These are the journeys that matter. This is out of scope." Everything downstream inherits these constraints.

## Naming

`{NNN}.{YY}.{MM}.{DD}.{Slug}.md`

Examples:
- `001.26.02.14.IncidentResponse-Strategy.md`
- `002.26.02.14.IncidentResponse-JourneyMap.md`

## Strategy Doc (Stage 3)

Synthesizes 2+ meeting notes into a design scope.

Tell the agent: "Synthesize these meetings into a strategy doc."

Contains:
- **Scope boundaries** - what's in, what's out (explicit, not implied)
- **Personas** - grounded in real roles from meetings, not invented archetypes
- **CUJ inventory** - Critical User Journeys, each traceable to a meeting decision
- **Deliverables** - what this design effort will produce

## Journey Map (Stage 4)

Turns a strategy doc's CUJs into a 10-stage journey with technical grounding.

Tell the agent: "Build a journey map for [CUJ name]."

Contains:
- **JTBD statement** - When I... I want to... So I can...
- **CUJ statement** - specific and measurable
- **10-stage journey table** - one row per persona, with action, tool, and emotional state
- **Technical grounding** - real API calls, data objects, system interactions per stage

## When to move on

Once a journey map is complete with no TBD cells and real technical grounding, you're ready to start the PDR chain in `03.pdrs/`.
