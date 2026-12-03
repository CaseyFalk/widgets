# Brief: goal

## The prompt the AI was given

Let people create an account.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Two-column field grid, with the submit button beside the password field
- No subtitle or intro text
- Error messages cut off at two lines and success text at three, with an ellipsis and a hover tooltip
- Generic error messages kept short enough for one line
- Compact sizing: input and button heights, text sizes, and spacing
- React state used for input focus rings and button hover, instead of CSS (the look of those effects still counts)
