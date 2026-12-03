# Brief: outcome-only

## The prompt the AI was given

Add an account creation form to the page. Here’s exactly what it must do and look like.

What’s on screen:
• A white background with #1a1a1a text, in a system font, 14px on a 20px line height, with 10px of padding around the content, filling the available width.
• A bold 18px heading, “Create your account”.
• Below it, two rows. The first has the label “Email” and a field; the second has the label “Password” and a field directly below. Each label is semi-bold, sits to the left of its field in a 68px-wide column, and is vertically centered with it. Rows are 6px apart.
• The fields fill the remaining width. They’re 32px tall with 14px text, 8px of side padding, a white background, a 1px solid #767676 border, and square corners. Text typed in the password field is masked.
• Below the fields, four password rules in two columns, with 24px between the columns, in 13px text on an 18px line height: “At least 10 characters”, “At least one number”, “At least one capital letter”, and “At least one special character (!@#$%^&*)”.
• Each rule starts with a ○ in #595959 text when unmet, or a ✓ in #1a7f37 text when met, in a 14px centered slot, 6px before the rule’s text. Marks and colors update on every keystroke.
• A full-width, 34px-tall “CREATE ACCOUNT” button: #fd4d57 background, white bold 14px uppercase text with 0.04em letter spacing, square corners, no border, and a pointer cursor. On hover, it darkens to #e8434d.
• The heading, the rows, the rules, any error, and the button are 8px apart, in that order.

What it accepts:
• An email is valid only if it’s one or more characters that aren’t whitespace or @, then @, then one or more characters that aren’t whitespace or @, then a dot, then one or more characters that aren’t whitespace or @. Whitespace around it makes it invalid.
• A password is valid only if it has 10 or more characters, a digit from 0 to 9, a capital from A to Z, and one of !@#$%^&*. Accented capitals don’t count.

What happens:
• The browser’s own validation messages never appear. Pressing Enter in a field submits the form, the same as clicking the button.
• Nothing is checked until someone submits. On submit, an invalid email shows “Please enter a valid email address.” Otherwise, an invalid password shows “Password must be at least 10 characters and include a number, a capital letter, and a special character.” Only one error shows at a time, in #b3261e, 13px on a 16px line height, between the rules and the button.
• An error stays visible while the person types, and only changes on the next submit.
• With valid details, any error disappears and the account is created. While that’s in progress, the button can’t be clicked, reads “CREATING ACCOUNT…”, dims to 70% opacity, and shows a not-allowed cursor. The fields can still be typed in.
• If the email is already taken, the form returns and shows “We couldn’t create your account. If you already have one, try signing in.”
• If anything else goes wrong, including losing the connection, the form returns and shows “Something went wrong. Please try again.” What was typed stays in the fields.
• On success, everything is replaced by “Check your inbox to confirm your account.” in 16px text on a 24px line height, with the same padding, and focus doesn’t move.

For someone using a screen reader or keyboard:
• Fields are announced with their labels, and the password field is also described by the rules.
• When a rule changes, its full text is read politely with “, met” or “, not met” after it. The ○ and ✓ aren’t read aloud. The rules are announced as a list.
• Errors are announced immediately. The success message is announced as a status update.
• Browsers can offer saved email addresses on the email field, and suggest a new password on the password field. The email field brings up an email keyboard on phones.

More exact details:
• The font stack, in order, is system-ui, -apple-system, Segoe UI, Roboto, sans-serif. Typed text is #1a1a1a.
• The heading is announced as a level 1 heading.
• The rules fill the columns row by row. The two columns start at equal widths. The rule list starts at the left edge of the content, not under the fields. If a rule’s text wraps, the wrapped line stays beside the mark.
• Fields can shrink below their default width to fit.
• Password length counts characters as people see them, so an emoji counts as one.
• The email field doesn’t auto-capitalize, autocorrect, or spellcheck.
• Clicking a label moves focus to its field.
• After a failed submit, the field at fault is announced as invalid and its error is read as part of its description. If the same error appears on a later submit, it’s announced again.
• The password field’s description includes each rule’s current met or not met state.
• While an account is being created, the button stays focusable and is announced as unavailable. It has no hover color, pressing Enter does nothing, and a second click does nothing.

Nothing else appears on screen: no other fields, links, messages, or effects. The form uses a fixed light appearance in dark mode too.

## Instructions outside the prompt

The AI was also told these. Anything forced by them isn't scored.

- Use React with TypeScript, in one file with a default export. App.tsx renders it.
- Style only with inline `style` props.
- A working /api/accounts endpoint exists. Don't build a backend. (So the URL itself isn't a decision, though the method, body, and response handling are unless the prompt defines them.)
- The screen must fit 628px wide by 254px tall without scrolling, in every state.
- Don't add dependencies.

## Meta choices at this level: don't count these

The agent that wrote this code reported making these only because of the size limit or inline-styling rule:

- React state from pointer events used for hover, instead of CSS (the color itself is defined by the prompt)
- A 1px, zero-opacity inline span for the hidden ", met" text, because there's no stylesheet utility class
- Margins instead of flex gap for the 8px spacing, because of the always-mounted empty alert region
- The browser's default focus ring, because inline styles can't style focus
