# AI-generated results

Each folder is the source one AI agent wrote from that level's prompt in `src/levels.ts`. The builds are in
`public/results/`, with one change: `stand-ins.js` is added so they can run in the embed. The source is untouched.

Each agent worked independently, from a clean React, TypeScript and Vite starter, and was told to:

- use its own judgment on anything the prompt doesn't say, without asking questions
- use React, because the project already does
- not build a backend
- fit an area 628px wide and 254px tall without scrolling, in every state

So some choices come from those instructions, not the prompt. The agents said these layouts were forced by the size:
Goal's two columns, Feature's left panel, Detailed's and Spec's side-by-side fields, and React's labels beside the
inputs. Goal, Feature and Detailed fake a successful signup because there's no backend.

Each result is one run. Other runs of the same prompt made different choices.
