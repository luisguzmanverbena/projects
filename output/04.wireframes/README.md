# 04. Wireframes

This is where product decisions become visible.

ASCII wireframes are the first time anyone can look at a screen and react to the design. They're intentionally low-fidelity - box-drawing characters, not pixels. The goal is to validate layout, information hierarchy, and flow across screens before investing in production UI.

The wireframes here are generated from PDR-004 scenarios using the hashi-designer skill's ASCII component library. Each wireframe maps to a specific stage in the user journey with specific fixture data. Changing the scenario means updating the PDR and regenerating - not hand-editing wireframes.

## Naming

`{NNN}.{YY}.{MM}.{DD}.{Slug}.md`

Example: `001.26.02.20.IncidentResponse-AlertScreen.md`

## What goes in each file

- **Screen name** and which journey stage it represents
- **ASCII wireframe** using Unicode box-drawing characters
- **State variants** - default, loading, error, empty states
- **Fixture data** - the exact data being displayed
- **Annotations** - design rationale for layout choices

## How they're made

1. PDR-004 defines the screen inventory and fixture data
2. Load the hashi-designer skill for the ASCII wireframe component library
3. The agent generates wireframes that match the PDR scenarios exactly
4. Review and iterate on layout before moving to Storybook

## When to move on

Once wireframes cover every screen in PDR-004's manifest and stakeholders have reviewed the layouts, build Storybook stories in `storybook/stories/wireframes/` and the final showcase in `05.showcases/`.
