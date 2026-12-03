# Brief: detailed

## The prompt the AI was given

Add an account creation form with the heading “Create your account”, labeled email and password fields, and a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners. Passwords must be at least 10 characters and include a number, a capital letter, and a special character. If one doesn’t, show “Password must be at least 10 characters and include a number, a capital letter, and a special character.” If the email is invalid, show “Please enter a valid email address.”

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Compact sizing: heading and input sizes, 12px field messages, and small gaps
- A one-line space reserved under each field so errors don't move the layout
- Server errors beside the button, with the button left-aligned and not full width
- A 628px maximum width, a 254px minimum height, and vertically centered content
- React mouse handlers used for the hover color, instead of CSS (the color itself still counts)
