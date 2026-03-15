# 01. Meeting Notes

Raw material. This is where product thinking starts.

Meetings are messy - people talk over each other, circle back, contradict themselves, then land on something useful in the last five minutes. The agent's job here is extraction, not interpretation. Pull out what was decided, what matters, and preserve the full transcript so nothing gets lost.

Every downstream artifact traces back to something someone said in a meeting. If a decision isn't captured here, it doesn't exist in the pipeline.

## Naming

`{NNN}.{YY}.{MM}.{DD}.{Slug}.md`

Example: `001.26.02.10.IncidentResponse-Kickoff.md`

- `NNN`: Zero-padded sequence number
- `YY.MM.DD`: Date of the meeting
- `Slug`: Short descriptive name

## What goes in each file

- **TL;DR** - 2-3 sentence summary
- **Key Points** - bullet list, each a complete thought
- **Decisions** - explicit decisions made, with owner if stated
- **Raw Transcript** - the full transcript, preserved verbatim

## How they're made

1. Record a meeting with any speech-to-text tool (Spokenly, Otter, etc.)
2. Paste the transcript to the agent: "Here's a transcript from our meeting about [topic]"
3. The agent uses `templates/meeting-notes.template.md` to structure it

## When to move on

Once you have 2+ meeting notes on the same topic, you have enough context to synthesize a strategy doc in `02.strategy/`.
