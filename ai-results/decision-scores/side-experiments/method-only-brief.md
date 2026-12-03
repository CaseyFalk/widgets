# Brief: method-only

## The prompt the AI was given

Add an account creation form. Build it exactly this way. These instructions cover only how it’s built, so decide for yourself what it contains, says, looks like, and how it behaves.

• Write a single function component using a function declaration, with a default export. Keep everything in that one file, with no child or helper components.
• Hold each piece of data in its own useState hook, using controlled values for any inputs. Use separate boolean states for progress flags. Don’t use useReducer, useEffect, useRef, context, or a form library.
• Before the component, at module level, define any constants: rule data as an array of objects, each with a text property and a check function that takes a string; any patterns as regular expressions; and colors in named constants. Checks use regular expression tests or length comparisons.
• Put all inline styles in one module-level object, and check it against a record of CSS properties using the satisfies keyword. Import the CSSProperties and SubmitEvent types from React. Merge styles with object spread when they depend on state.
• Handle submission in an async function declared inside the component, typed with SubmitEvent, calling preventDefault first. Compute any validity inline in that handler, not in derived state.
• Send the request with fetch, using await, with a Content-Type header of application/json and a body from JSON.stringify holding a flat object. Use the POST method. Attach a catch that returns null, instead of a try/catch block, and clear any in-flight flag right after the fetch settles, before checking the result.
• Inspect the result using optional chaining, checking the ok property first and treating a 409 status as the email being taken. Don’t read the response body. Don’t clear state after a response, and don’t add a request timeout.
• Give every input a name attribute. Keep any patterns simple, with no lookaheads or length caps.
• If you render a list of anything, map over its array, keyed by its text, and call any check function inline during render. Use a conditional and expression for optional elements.
• Generate any IDs with the useId hook. Never hardcode an ID. If an input has a label, associate it by wrapping the input in the label, without htmlFor.
• If anything changes on hover, set the style directly from mouse-enter and mouse-leave handlers, without state.
• Write input event handlers as inline arrow functions.
• Keep the root as a div that always stays mounted, and swap its contents with a conditional instead of returning early.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Two-column layout, with the heading and rules in a left panel and the fields on the right
- Rules beside the password field, not directly under it
- A one-line slot reserved under each field and the button, with copy kept short enough to fit
- Compact sizing, including 36px inputs and tight spacing
- Long emails cut off with an ellipsis on the success screen
- A fixed light theme and explicit white background, because media queries aren't possible
- The browser's native focus ring, because inline styles can't style focus
