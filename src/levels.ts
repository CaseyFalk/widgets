// Everything shown for a level comes from one real AI run on its prompt. See ai-results/README.md.
import goalSignupTsx from '../ai-results/goal/SignUp.tsx?raw'
import featureSignupformTsx from '../ai-results/feature/SignupForm.tsx?raw'
import featureAppTsx from '../ai-results/feature/App.tsx?raw'
import detailedSignupformTsx from '../ai-results/detailed/SignUpForm.tsx?raw'
import specCreateaccountformTsx from '../ai-results/spec/CreateAccountForm.tsx?raw'
import reactSignupformTsx from '../ai-results/react/SignupForm.tsx?raw'

export type CodeFile = { name: string; code: string }

export type Gap = {
  label: string
  fill: string
  /** Set when our instructions to the agent caused this, not the AI's free choice. */
  forcedBy?: 'size limit' | 'no backend'
}

export type Level = {
  name: string
  prompt: string
  /** Folder in public/results holding this level's build. */
  result: string
  /** What the prompt left open and how the AI filled it. Only gaps that change the result. */
  gaps: Gap[]
  /** The .tsx files the AI wrote for this level. */
  files: CodeFile[]
}

export const LEVELS: Level[] = [
  {
    name: 'Goal',
    prompt: 'Let people create an account.',
    result: 'goal',
    gaps: [
      { label: "Fields", fill: "Name, email, and password. No confirm-password field." },
      { label: "Password rule", fill: "At least 8 characters, with no other requirements." },
      { label: "Email rule", fill: "Must look like name@domain.tld." },
      { label: "Wording", fill: "Chose the heading, “Create account” button, field labels, hint, and every error message." },
      { label: "When errors appear", fill: "After leaving a filled-in field, or on submit. Focus then moves to the first problem." },
      { label: "Taken email", fill: "“This email already has an account,” with a Log in link, which reveals who has an account." },
      { label: "Failed request", fill: "“We couldn’t create your account. Try again.”" },
      { label: "Extras", fill: "Show/Hide password button, “Already have an account? Log in” link, and a success screen with a Continue button." },
      { label: "Look", fill: "Teal accent, rounded corners, system font, and automatic light and dark modes." },
      { label: "Layout", fill: "Two columns, with the title and Log in link sharing a row.", forcedBy: 'size limit' },
      { label: "On submit", fill: "Sends nothing and always reports success: “Your account is ready.”", forcedBy: 'no backend' },
    ],
    files: [
      { name: 'SignUp.tsx', code: goalSignupTsx },
    ],
  },
  {
    name: 'Feature',
    prompt: 'Add a signup form with email and password fields, and validate the password.',
    result: 'feature',
    gaps: [
      { label: "Password rule", fill: "At least 8 characters, with an uppercase letter, a lowercase letter, and a number. No special character required." },
      { label: "Password feedback", fill: "A checklist that updates while typing. The error names only the first unmet rule." },
      { label: "Email rule", fill: "Must look like name@domain.tld, ignoring spaces around it." },
      { label: "Wording", fill: "Chose the heading, “Create account” button, field labels, checklist text, and every error message." },
      { label: "When errors appear", fill: "After leaving a filled-in field, or on submit. Focus then moves to the first problem." },
      { label: "Failed request", fill: "“Couldn’t create your account. Please try again.”" },
      { label: "Extras", fill: "Show/Hide password button and a success screen." },
      { label: "Look", fill: "Dark pine green and rounded corners, in light mode only." },
      { label: "Layout", fill: "A left panel holds the title and checklist, with the fields on the right.", forcedBy: 'size limit' },
      { label: "On submit", fill: "Sends nothing and always reports success: “Account created.”", forcedBy: 'no backend' },
    ],
    files: [
      { name: 'SignupForm.tsx', code: featureSignupformTsx },
      { name: 'App.tsx', code: featureAppTsx },
    ],
  },
  {
    name: 'Detailed',
    prompt: 'Add an account creation form with the heading “Create your account”, labeled email and password fields, and a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners. Passwords must be at least 10 characters and include a number, a capital letter, and a special character. If one doesn’t, show “Password must be at least 10 characters and include a number, a capital letter, and a special character.” If the email is invalid, show “Please enter a valid email address.”',
    result: 'detailed',
    gaps: [
      { label: "What counts as “special”", fill: "Anything except a letter, number, or space, so ~ and _ count and a space doesn’t." },
      { label: "What counts as a capital or number", fill: "Non-English characters count, such as É." },
      { label: "What counts as a valid email", fill: "One @ and a dotted domain, ignoring spaces around it. a@b is rejected." },
      { label: "When errors appear", fill: "On submit, then updating while typing. Focus moves to the first problem." },
      { label: "Empty fields", fill: "Show the same two error messages." },
      { label: "Other styling", fill: "Square input corners to match the button, a darker red for errors, a darker button on hover, and a system font." },
      { label: "Layout", fill: "Fields side by side, with a compact button that isn’t full width.", forcedBy: 'size limit' },
      { label: "On submit", fill: "Sends nothing, clears the form, and reports “Your account has been created.”", forcedBy: 'no backend' },
    ],
    files: [
      { name: 'SignUpForm.tsx', code: detailedSignupformTsx },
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
    gaps: [
      { label: "How the server signals a taken email", fill: "Assumed a 409 status." },
      { label: "Any other failure", fill: "“Something went wrong. Please try again.” What was typed stays, and focus returns to the email field." },
      { label: "Request format", fill: "Sends JSON, with spaces trimmed from the email." },
      { label: "What counts as a capital", fill: "Non-English capitals count, such as É." },
      { label: "What counts as a valid email", fill: "Must look like name@domain.tld, ignoring spaces around it." },
      { label: "When errors appear", fill: "The email error shows after leaving a filled-in field, or on submit. The password error shows only on submit." },
      { label: "While sending", fill: "Fields become read-only, as well as the requested disabled button." },
      { label: "After success", fill: "The heading stays, and the message replaces the form." },
      { label: "Button text", fill: "19px bold, because white on your red has low contrast at smaller sizes." },
      { label: "Other styling", fill: "Square input corners, a darker red for errors, a darker button on hover, and a system font." },
      { label: "Screen readers", fill: "Each rule is announced as met or not met, and errors are announced when they appear." },
      { label: "Layout", fill: "Fields side by side, rules in two columns, and errors beside the button.", forcedBy: 'size limit' },
    ],
    files: [
      { name: 'CreateAccountForm.tsx', code: specCreateaccountformTsx },
    ],
  },
  {
    name: 'React',
    prompt: `Write a React component called SignupForm that imports the SignupForm stylesheet.
• Define the password rules as a list, each with its text and its check: “At least 10 characters” (10 or more characters); “At least one number” (contains a digit); “At least one capital letter” (contains A through Z); “At least one special character (!@#$%^&*)” (contains one of those characters).
• Keep five pieces of state: the email and the password (both empty to start), whether it’s sending (no), whether it’s done (no), and an error message (empty).
• When the form is submitted, stop the browser’s default submit. If the email doesn’t look like name@domain.tld, set the error to “Please enter a valid email address.” and stop. If the password fails any rule, set the error to “Password must be at least 10 characters and include a number, a capital letter, and a special character.” and stop.
• Otherwise, clear the error, mark it as sending, and send a POST request to /api/accounts with a JSON content type and a JSON body containing the email and password. If the request fails outright, treat the response as missing. Then mark it as no longer sending.
• If the response succeeded, mark it as done. If it came back with status 409, the email is taken. So we don’t reveal who has an account, and with a comment saying so, set the error to “We couldn’t create your account. If you already have one, try signing in.” Otherwise, set the error to “Something went wrong. Please try again.”
• Once it’s done, show only a status message: “Check your inbox to confirm your account.”
• Otherwise, show a form with the “signup” class and the browser’s built-in validation turned off. Inside it: a level-3 heading, “Create your account”; a labeled “Email” field with a labeled “Password” field directly below it, stacked vertically in a flex column with the “fields” class, not side by side, with the password set to autocomplete as a new password; below the fields, the list of rules, each showing a check mark when met and a circle when not, updated as the user types and announced to screen readers; a “met” class on each rule that’s met; when there’s an error, a paragraph with the “error” class that screen readers announce as an alert; and a button in our brand red (#fd4d57) with white, uppercase text and square corners that’s disabled while sending and reads “Creating account…” while sending, or “Create account” otherwise.`,
    result: 'react',
    gaps: [
      { label: "What counts as a valid email", fill: "Exact pattern: no spaces, one @, and a dot after it. Spaces around the address aren’t trimmed." },
      { label: "When an error clears", fill: "Stays visible while typing, until the next submit." },
      { label: "After success", fill: "Focus moves to the status message." },
      { label: "Screen readers", fill: "Each rule is read in full with “Met” or “Not met,” and the password field points to the rules." },
      { label: "Other styling", fill: "Square input corners, darker red for errors, green for met rules, dimmed button while sending, and a system font." },
      { label: "Layout", fill: "Labels beside the inputs, rules in two columns, compact sizing, and a full-width button.", forcedBy: 'size limit' },
    ],
    files: [
      { name: 'SignupForm.tsx', code: reactSignupformTsx },
    ],
  },
]
