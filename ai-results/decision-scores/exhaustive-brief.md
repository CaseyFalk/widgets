# Brief: exhaustive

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
• Import the state and generated-ID hooks from React, and use React’s types for the styles and the submit event. Both inputs are controlled by state.
• Define these before the component, in this order: the list of rules, the email pattern, the brand red, then one object holding all of the styles below. Name them PASSWORD_RULES, EMAIL_PATTERN, BRAND_RED, and styles. Each rule has a text and a check function. The number check looks for 0 through 9, the capital check for A through Z, and the special check for one of the listed characters.
• Styles for the outer container: border-box sizing, 100% width, 10px padding, white background, #1a1a1a text, the font stack system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif, and 14px text on a 20px line height.
• Styles for the status message: no margin, 16px text on a 24px line height.
• Styles for the form: a flex column with an 8px gap. Heading: no margin, 18px on a 22px line height, weight 700.
• Styles for the fields: a flex column with a 6px gap. Each field is a flex row with centered items and an 8px gap, and its label text takes a fixed 68px at weight 600.
• Styles for the inputs: fill the remaining width with a zero minimum width, border-box sizing, 32px tall, 0 8px padding, white background, #1a1a1a text, inherited font family, and 14px text.
• Styles for the rules: a grid with an auto-width and a remaining-width column and a 24px column gap, no margin or padding, 13px text on an 18px line height. Each rule is a flex row with a 6px gap. Hide the visually hidden text with absolute positioning, a 1px width and height, hidden overflow, a 50% inset clip path, and no wrapping.
• Styles for the error: no margin, 13px on a 16px line height. Styles for the button: 34px tall and full width, 14px text, weight 700, 0.04em letter spacing.
• Use fetch for the request, and treat a response as successful using its ok property. Don’t add a timeout, a double-submit guard beyond the disabled button, or any focus management.
• The outer element is a div. Inside it, first the status region, then the form unless it’s done. The heading is the first thing in the form. Each label wraps its text and its input, with the text in a span. Generate one ID with the hook and use it for the rules list. Set each list item to read atomically.
• Darken the button on hover by setting its background directly from mouse-enter and mouse-leave handlers, and restoring the brand red on leave, so it doesn’t need another piece of state. Apply the dimmed look by merging it into the button’s styles only while sending.
• Export the component as the default export, written as a function declaration. The submit handler is an async function declared inside the component. Don’t add anything else: no other fields, links, messages, or behavior.
• In the email pattern, “spaces” means any whitespace. Write the number, capital, and special checks as regular expression tests, and the length check by comparing the password’s length.
• The check mark is the character ✓ and the circle is the character ○, as plain text.
• Define a BRAND_RED_HOVER constant of #e8434d right after the brand red, and use it in the mouse-enter handler. Check the styles object against a record of CSS properties using the satisfies keyword.
• Type the submit event with React’s SubmitEvent for a form element.
• Await the fetch directly and attach a catch that returns null, instead of using a try/catch block.
• The status region is a div with the status role, and the message inside it is a paragraph. The polite live setting goes on the list itself, and the rules list has the role of list. Use each rule’s text as its React key.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- None for the size limit: the agent reported the sizes in the prompt already fit
- Met and unmet colors merged into each rule's inline style, instead of CSS (the colors themselves are defined by the prompt)
- The browser's default focus outline, because inline styles can't style focus
