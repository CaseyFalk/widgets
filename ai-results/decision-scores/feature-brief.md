# Brief: feature

## The prompt the AI was given

Add a signup form with email and password fields, and validate the password.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Fields side by side
- Server errors placed beside the submit button
- Two lines reserved under each field so errors don't shift the layout
- Compact sizing: text sizes, control heights, and spacing, including the one-line checklist
- Error wording kept short to fit
- A minimum height that fills the area
- Long emails cut off with an ellipsis on the success screen
- React state used for hover and focus, instead of CSS (the look of those effects still counts)
