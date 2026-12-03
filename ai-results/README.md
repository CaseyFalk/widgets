# AI-generated results

Each folder holds the one file an AI agent wrote from that level's prompt in `src/levels.ts`. The running forms in
`public/results/` are built from these by `scripts/build-results.py`, with two kinds of change so they work in the embed:

- Their fields are plain text with a dot font, so browsers don't show login and password popups over the demo.
- `embed-setup.js` adds a stand-in for `/api/accounts`.

The code view shows the files here, unchanged by either.

Each agent worked independently, from an identical React, TypeScript and Vite starter, and was told to:

- use its own judgment on anything the prompt doesn't say, without asking questions
- create only `src/SignupForm.tsx`, which an existing `App.tsx` already renders
- do all styling with inline `style` props
- assume a working `/api/accounts` endpoint exists, with nothing about its format or responses
- not build a backend
- fit an area 628px wide and 254px tall without scrolling, in every state

Choices the agents said those limits forced are tagged in the gap lists.

One hand edit: the hover color on the React level's button was added afterward to match the other levels. The agent didn't write it, so it isn't listed as a gap.

Ponytail was turned off in settings and each agent was told to ignore it, but each reported its instructions still
appeared at startup. Each result is one run. Other runs of the same prompt made different choices.
