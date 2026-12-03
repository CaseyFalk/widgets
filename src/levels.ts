// Everything shown for a level comes from one real AI run on its prompt. See ai-results/README.md.
import goalCode from '../ai-results/goal/SignupForm.tsx?raw'
import featureCode from '../ai-results/feature/SignupForm.tsx?raw'
import detailedCode from '../ai-results/detailed/SignupForm.tsx?raw'
import specCode from '../ai-results/spec/SignupForm.tsx?raw'
import reactCode from '../ai-results/react/SignupForm.tsx?raw'
import thoroughCode from '../ai-results/thorough/SignupForm.tsx?raw'
import exhaustiveCode from '../ai-results/exhaustive/SignupForm.tsx?raw'
import outcomeOnlyCode from '../ai-results/outcome-only/SignupForm.tsx?raw'

export type Gap = {
  label: string
  fill: string
  /** Set when our instructions to the agent caused this, not the AI's free choice. */
  forcedBy?: 'size limit' | 'inline styling'
}

export type Level = {
  name: string
  /** Isolates outcome detail, so it doesn't build on the prompt before it. */
  experiment?: boolean
  prompt: string
  /** Folder in public/results holding this level's build. */
  result: string
  /** The one file the AI wrote for this level. */
  code: string
  /** Average of two independent scorers. See ai-results/decision-coverage-rules.md. */
  coverage: Record<'overall' | 'outcome' | 'method', { prompt: number; code: number }>
  /** What the prompt left open and how the AI filled it. Only gaps that change the result. */
  gaps: Gap[]
}

export const LEVELS: Level[] = [
  {
    name: 'Goal',
    prompt: 'Let people create an account.',
    result: 'goal',
    coverage: {
      overall: { prompt: 1, code: 84 },
      outcome: { prompt: 1, code: 68 },
      method: { prompt: 0, code: 16 },
    },
    code: goalCode,
    gaps: [
      { label: "Fields", fill: "Name, email, and password." },
      { label: "Password rule", fill: "At least 8 characters, with no other requirements." },
      { label: "Email rule", fill: "Must look like name@domain.tld, ignoring spaces around it." },
      { label: "What gets sent", fill: "JSON with the name, email, and password. Any 2xx response counts as success." },
      { label: "Taken email", fill: "Assumed a 409 status, and shows “An account with this email already exists,” which reveals who has an account." },
      { label: "Other failures", fill: "Separate messages for too many attempts, server errors, and connection failures, plus a 15-second timeout." },
      { label: "When errors appear", fill: "On submit, and for the email after leaving the field. Focus moves to the first problem." },
      { label: "While sending", fill: "Fields become read-only, and the button lightens and reads “Creating account…”" },
      { label: "Wording", fill: "Chose the heading, “Create account” button, field labels, hint, and every message." },
      { label: "Extras", fill: "Show/Hide password button and an “Account created” success screen." },
      { label: "Look", fill: "White card, blue accent, rounded corners, and a system font." },
      { label: "Layout", fill: "Two columns, with the button beside the password field.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'Feature',
    prompt: 'Add a signup form with email and password fields, and validate the password.',
    result: 'feature',
    coverage: {
      overall: { prompt: 3.5, code: 90.5 },
      outcome: { prompt: 3.5, code: 74.5 },
      method: { prompt: 0, code: 16 },
    },
    code: featureCode,
    gaps: [
      { label: "Password rule", fill: "At least 8 characters, with a letter and a number. No capital or special character required." },
      { label: "Password feedback", fill: "A checklist that updates while typing, with unmet rules turning red after an error." },
      { label: "Email rule", fill: "Must look like name@domain.tld, ignoring spaces around it." },
      { label: "What gets sent", fill: "JSON with the email and password. Any 2xx response counts as success." },
      { label: "Taken email", fill: "Assumed a 409 status, and shows “An account with this email already exists,” which reveals who has an account." },
      { label: "Other failures", fill: "Separate messages for bad details, too many attempts, server errors, and connection failures, plus a 15-second timeout." },
      { label: "When errors appear", fill: "After leaving a filled-in field, or on submit. Focus moves to the first problem." },
      { label: "While sending", fill: "Fields become read-only, and the button reads “Creating account…”" },
      { label: "Wording", fill: "Chose the heading, “Create account” button, field labels, checklist text, and every message." },
      { label: "Extras", fill: "Show/Hide password button and an “Account created” success screen showing the email." },
      { label: "Look", fill: "White background, blue accent, rounded corners, and a system font." },
      { label: "Layout", fill: "Fields side by side, with server errors beside the button.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'Detailed',
    prompt: 'Add an account creation form with the heading “Create your account”, labeled email and password fields, and a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners. Passwords must be at least 10 characters and include a number, a capital letter, and a special character. If one doesn’t, show “Password must be at least 10 characters and include a number, a capital letter, and a special character.” If the email is invalid, show “Please enter a valid email address.”',
    result: 'detailed',
    coverage: {
      overall: { prompt: 14, code: 82.5 },
      outcome: { prompt: 14, code: 71 },
      method: { prompt: 0, code: 11.5 },
    },
    code: detailedCode,
    gaps: [
      { label: "What counts as “special”", fill: "Anything except a letter, number, or space, so ~ and _ count, but spaces and accented letters don’t." },
      { label: "What counts as a capital or number", fill: "Non-English capitals count, such as É. Numbers must be 0–9." },
      { label: "What counts as a valid email", fill: "One @ and a dotted domain, ignoring spaces around it. a@b is rejected." },
      { label: "What gets sent", fill: "JSON with the email and password. Any 2xx response counts as success." },
      { label: "Taken email", fill: "Assumed a 409 status, and shows “An account with this email already exists,” which reveals who has an account." },
      { label: "Other failures", fill: "“We couldn’t create your account. Please try again.”" },
      { label: "When errors appear", fill: "After leaving a filled-in field, or on submit. Focus moves to the first problem." },
      { label: "Password hint", fill: "Shows the rules under the field before there’s an error." },
      { label: "While sending", fill: "The button reads “Creating…”" },
      { label: "After success", fill: "The form is replaced by “You’re all set. Your account has been created.”" },
      { label: "Other styling", fill: "Square input corners, a darker red for errors, a darker button on hover, and a system font." },
      { label: "Layout", fill: "Compact sizing, with a button that isn’t full width and server errors beside it.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'Spec',
    prompt: `Add an account creation form:
• Heading “Create your account”.
• Labeled email and password fields, then a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners.
• Below the fields, list these password rules and check each one off as the user types: “At least 10 characters”, “At least one number”, “At least one capital letter”, “At least one special character (!@#$%^&*)”.
• Invalid email → “Please enter a valid email address.”
• Any unmet rule on submit → “Password must be at least 10 characters and include a number, a capital letter, and a special character.”
• While sending, disable the button and show “Creating account…”
• Send the email and password to /api/accounts in a POST request.
• If the email is already taken, show “We couldn’t create your account. If you already have one, try signing in.”, so we don’t reveal who has an account.
• On success, show “Check your inbox to confirm your account.”`,
    result: 'spec',
    coverage: {
      overall: { prompt: 24.5, code: 89 },
      outcome: { prompt: 22.5, code: 77.5 },
      method: { prompt: 2, code: 11.5 },
    },
    code: specCode,
    gaps: [
      { label: "How the server signals a taken email", fill: "Assumed a 409 status." },
      { label: "What gets sent", fill: "JSON, with spaces trimmed from the email. Any 2xx response counts as success." },
      { label: "Other failures", fill: "“Something went wrong and your account wasn’t created. Please try again.”" },
      { label: "What counts as a capital or number", fill: "Non-English capitals count, such as É. Numbers must be 0–9." },
      { label: "What counts as a valid email", fill: "Must look like name@domain.tld, ignoring spaces around it." },
      { label: "When errors appear", fill: "On submit, then clearing as each field is fixed. Focus moves to the first problem." },
      { label: "While sending", fill: "Fields become read-only, as well as the requested disabled button." },
      { label: "After success", fill: "The message replaces the heading and form, with a green check mark." },
      { label: "Other styling", fill: "Square input corners, a darker red for errors, a darker button on hover, and a system font." },
      { label: "Screen readers", fill: "Each rule is announced as met or not met, and errors are announced when they appear." },
      { label: "Layout", fill: "Fields side by side, rules in two columns, and server errors beside the button.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'React',
    prompt: `Write a React component called SignupForm.
• Define the password rules as a list, each with its text and its check: “At least 10 characters” (10 or more characters); “At least one number” (contains a digit); “At least one capital letter” (contains A through Z); “At least one special character (!@#$%^&*)” (contains one of those characters).
• Keep five pieces of state: the email and the password (both empty to start), whether it’s sending (no), whether it’s done (no), and an error message (empty).
• When the form is submitted, stop the browser’s default submit. If the email doesn’t look like name@domain.tld, set the error to “Please enter a valid email address.” and stop. If the password fails any rule, set the error to “Password must be at least 10 characters and include a number, a capital letter, and a special character.” and stop.
• Otherwise, clear the error, mark it as sending, and send a POST request to /api/accounts with a JSON content type and a JSON body containing the email and password. If the request fails outright, treat the response as missing. Then mark it as no longer sending.
• If the response succeeded, mark it as done. If it came back with status 409, the email is taken. So we don’t reveal who has an account, and with a comment saying so, set the error to “We couldn’t create your account. If you already have one, try signing in.” Otherwise, set the error to “Something went wrong. Please try again.”
• Once it’s done, show only a status message: “Check your inbox to confirm your account.”
• Otherwise, show a form with the “signup” class and the browser’s built-in validation turned off. Inside it: a level-3 heading, “Create your account”; a labeled “Email” field with a labeled “Password” field directly below it, stacked vertically in a flex column with the “fields” class, not side by side, with the password set to autocomplete as a new password; below the fields, the list of rules, each showing a check mark when met and a circle when not, updated as the user types and announced to screen readers; a “met” class on each rule that’s met; when there’s an error, a paragraph with the “error” class that screen readers announce as an alert; and a button in our brand red (#fd4d57) with white, uppercase text and square corners that’s disabled while sending and reads “Creating account…” while sending, or “Create account” otherwise.`,
    result: 'react',
    coverage: {
      overall: { prompt: 49, code: 83 },
      outcome: { prompt: 37.5, code: 65.5 },
      method: { prompt: 11.5, code: 17.5 },
    },
    code: reactCode,
    gaps: [
      { label: "What counts as a valid email", fill: "Exact pattern: no spaces, one @, and a dot after it." },
      { label: "Screen readers", fill: "Each rule is read in full with “met” or “not met,” and the password field points to the rules." },
      { label: "While sending", fill: "The button also dims to 70% opacity." },
      { label: "Other styling", fill: "Square input corners, a darker red for errors, green for met rules, and a system font." },
      { label: "Layout", fill: "Labels beside the inputs, rules in two columns, compact sizing, and a full-width button.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'Thorough',
    prompt: `Write a React component called SignupForm.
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
• The inputs have square corners, and the button has no border. The button shows a pointer cursor and darkens to #e8434d on hover. While sending, it dims to 70% opacity and shows a not-allowed cursor.`,
    result: 'thorough',
    coverage: {
      overall: { prompt: 68, code: 85 },
      outcome: { prompt: 56, code: 65.5 },
      method: { prompt: 12, code: 19.5 },
    },
    code: thoroughCode,
    gaps: [
      { label: "Label placement", fill: "Labels sit above their inputs." },
      { label: "Widths", fill: "Inputs and the button fill the available width." },
      { label: "Fonts", fill: "The exact font list and order in the system font stack." },
      { label: "Letter spacing", fill: "“Slightly widened” became 0.04em." },
      { label: "Rule marks", fill: "Plain-text ✓ and ○ characters, placed before each rule’s text." },
      { label: "Input colors", fill: "Inputs are explicitly white, with inherited text color." },
      { label: "Spacing and text sizes", fill: "The gaps, margins, and input and button text sizes not forced by the container." },
      { label: "Layout", fill: "Rules in two columns, with compact sizing.", forcedBy: 'size limit' },
    ],
  },
  {
    name: 'Exhaustive',
    prompt: `Write a React component called SignupForm.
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
• The status region is a div with the status role, and the message inside it is a paragraph. The polite live setting goes on the list itself, and the rules list has the role of list. Use each rule’s text as its React key.`,
    result: 'exhaustive',
    coverage: {
      overall: { prompt: 99, code: 100.5 },
      outcome: { prompt: 70, code: 70.5 },
      method: { prompt: 29, code: 30 },
    },
    code: exhaustiveCode,
    gaps: [
      { label: "Rule marks", fill: "The check mark or circle comes before each rule’s text. Only one of the two scorers counted this." },
    ],
  },
  {
    name: 'High outcome',
    experiment: true,
    prompt: `Add an account creation form to the page. Here’s exactly what it must do and look like.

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

Nothing else appears on screen: no other fields, links, messages, or effects. The form uses a fixed light appearance in dark mode too.`,
    result: 'outcome-only',
    coverage: {
      overall: { prompt: 85, code: 109.5 },
      outcome: { prompt: 85, code: 92 },
      method: { prompt: 0, code: 17.5 },
    },
    code: outcomeOnlyCode,
    gaps: [
      { label: "Hover on touch screens", fill: "Touch doesn’t trigger the hover color." },
      { label: "Field appearance", fill: "The browser’s native field styling is removed." },
      { label: "Taken email", fill: "Treated as the email field’s fault, so that field is marked invalid." },
      { label: "How long a field stays invalid", fill: "It stays marked invalid while the person types, until the next submit." },
      { label: "Reading order", fill: "Screen readers hear the password error before the rules." },
    ],
  },
]
