# Brief: thorough

## The prompt the AI was given

Write a React component called SignupForm.
• Define the password rules as a list, each with its text and its check: “At least 10 characters” (10 or more characters); “At least one number” (contains a digit); “At least one capital letter” (contains A through Z); “At least one special character (!@#$%^&*)” (contains one of those characters).
• Keep five pieces of state: the email and the password (both empty to start), whether it’s sending (no), whether it’s done (no), and an error message (empty).
• When the form is submitted, stop the browser’s default submit. If the email doesn’t look like name@domain.tld, set the error to “Please enter a valid email address.” and stop. If the password fails any rule, set the error to “Password must be at least 10 characters and include a number, a capital letter, and a special character.” and stop.
• Otherwise, clear the error, mark it as sending, and send a POST request to /api/accounts with a JSON content type and a JSON body containing the email and password. If the request fails outright, treat the response as missing. Then mark it as no longer sending.
• If the response succeeded, mark it as done. If it came back with status 409, the email is taken. So we don’t reveal who has an account, and with a comment saying so, set the error to “We couldn’t create your account. If you already have one, try signing in.” Otherwise, set the error to “Something went wrong. Please try again.”
• Once it’s done, show only a status message: “Check your inbox to confirm your account.”
• Otherwise, show a form with the “signup” class and the browser’s built-in validation turned off. Inside it: a level-3 heading, “Create your account”; a labeled “Email” field with a labeled “Password” field directly below it, stacked vertically in a flex column with the “fields” class, not side by side, with the password set to autocomplete as a new password; below the fields, the list of rules, each showing a check mark when met and a circle when not, updated as the user types and announced to screen readers; a “met” class on each rule that’s met; when there’s an error, a paragraph with the “error” class that screen readers announce as an alert; and a button in our brand red (#fd4d57) with white, uppercase text and square corners that’s disabled while sending and reads “Creating account…” while sending, or “Create account” otherwise.
• An email is valid only if it’s one or more characters that aren’t spaces or @, then an @, then one or more characters that aren’t spaces or @, then a dot, then one or more characters that aren’t spaces or @. Don’t trim spaces.
• The email field is an email-type input named “email” that autocompletes as an email address. The password field is named “password”, and it points screen readers to the list of rules as its description.
• The rules are a real unordered list with no bullets, explicitly marked as a list. Each rule’s check mark or circle is hidden from screen readers and sits in a 14px centered slot. After the rule’s text, add visually hidden text reading “, met” or “, not met”. Announce changes politely, and read the whole rule when it changes.
• The status message lives in a status region that’s always on the page, so screen readers announce it reliably.
• The error appears between the rules and the button.
• Colors: a white background, #1a1a1a text, a 1px solid #767676 border on the inputs, #b3261e error text, #1a7f37 for met rules, and #595959 for unmet rules.
• Use a system font stack, and have the inputs and button inherit it. The heading is bold, the field labels are semi-bold, and the button is bold with slightly widened letter spacing.
• The inputs have square corners, and the button has no border. The button shows a pointer cursor and darkens to #e8434d on hover. While sending, it dims to 70% opacity and shows a not-allowed cursor.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- Password rules in a two-column grid (dropping to one column below about 552px)
- Compact sizing: 13px body text with a 16px line height, 16px heading, 28px inputs, a 32px button, and 8px vertical padding
- A 628px maximum width and a 254px minimum height, so the white background fills the area
- Mouse handlers setting the button color, instead of CSS (the hover color itself is defined by the prompt)
- A small effect that resets the hover color after sending, needed only because inline styles can't use :hover
- The browser's default focus outline, because inline styles can't style focus
