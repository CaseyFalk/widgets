# Brief: react

## The prompt the AI was given

Write a React component called SignupForm.
• Define the password rules as a list, each with its text and its check: “At least 10 characters” (10 or more characters); “At least one number” (contains a digit); “At least one capital letter” (contains A through Z); “At least one special character (!@#$%^&*)” (contains one of those characters).
• Keep five pieces of state: the email and the password (both empty to start), whether it’s sending (no), whether it’s done (no), and an error message (empty).
• When the form is submitted, stop the browser’s default submit. If the email doesn’t look like name@domain.tld, set the error to “Please enter a valid email address.” and stop. If the password fails any rule, set the error to “Password must be at least 10 characters and include a number, a capital letter, and a special character.” and stop.
• Otherwise, clear the error, mark it as sending, and send a POST request to /api/accounts with a JSON content type and a JSON body containing the email and password. If the request fails outright, treat the response as missing. Then mark it as no longer sending.
• If the response succeeded, mark it as done. If it came back with status 409, the email is taken. So we don’t reveal who has an account, and with a comment saying so, set the error to “We couldn’t create your account. If you already have one, try signing in.” Otherwise, set the error to “Something went wrong. Please try again.”
• Once it’s done, show only a status message: “Check your inbox to confirm your account.”
• Otherwise, show a form with the “signup” class and the browser’s built-in validation turned off. Inside it: a level-3 heading, “Create your account”; a labeled “Email” field with a labeled “Password” field directly below it, stacked vertically in a flex column with the “fields” class, not side by side, with the password set to autocomplete as a new password; below the fields, the list of rules, each showing a check mark when met and a circle when not, updated as the user types and announced to screen readers; a “met” class on each rule that’s met; when there’s an error, a paragraph with the “error” class that screen readers announce as an alert; and a button in our brand red (#fd4d57) with white, uppercase text and square corners that’s disabled while sending and reads “Creating account…” while sending, or “Create account” otherwise.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Labels to the left of the inputs instead of above them
- Password rules in two columns
- Compact sizing: heading, rule and error text sizes, input and button heights, gaps, and padding
- A full-width button
- Disabled styling applied from state, instead of CSS (the dimmed look itself still counts)
- The button's hover effect was added by hand after the AI finished, so don't count BRAND_RED_HOVER, onMouseEnter, or onMouseLeave
