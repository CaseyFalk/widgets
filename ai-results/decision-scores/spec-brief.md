# Brief: spec

## The prompt the AI was given

Add an account creation form:
• Heading “Create your account”.
• Labeled email and password fields, then a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners.
• Below the fields, list these password rules and check each one off as the user types: “At least 10 characters”, “At least one number”, “At least one capital letter”, “At least one special character (!@#$%^&*)”.
• Invalid email → “Please enter a valid email address.”
• Any unmet rule on submit → “Password must be at least 10 characters and include a number, a capital letter, and a special character.”
• While sending, disable the button and show “Creating account…”
• Send the email and password to /api/accounts in a POST request.
• If the email is already taken, show “We couldn’t create your account. If you already have one, try signing in.”, so we don’t reveal who has an account.
• On success, show “Check your inbox to confirm your account.”

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Email and password side by side
- Password rules in a 2×2 grid
- Account-level errors beside the button
- Compact sizing: heading, labels, messages, input and button sizes, and spacing
- No visible caption above the rules
- React state used for button hover, instead of CSS (the color itself still counts)
- Grid auto-fit used to collapse columns, instead of media queries (the fact that they collapse on narrow screens still counts)
