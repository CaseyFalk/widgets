// Everything shown for a level comes from one real AI run on its prompt. See ai-results/README.md.
import goalSignupTsx from '../ai-results/goal/SignUp.tsx?raw'
import goalSignupCss from '../ai-results/goal/SignUp.css?raw'
import featureSignupformTsx from '../ai-results/feature/SignupForm.tsx?raw'
import featureSignupformCss from '../ai-results/feature/SignupForm.css?raw'
import featureAppTsx from '../ai-results/feature/App.tsx?raw'
import detailedSignupformTsx from '../ai-results/detailed/SignUpForm.tsx?raw'
import detailedSignupformCss from '../ai-results/detailed/SignUpForm.css?raw'
import specCreateaccountformTsx from '../ai-results/spec/CreateAccountForm.tsx?raw'
import specCreateaccountformCss from '../ai-results/spec/CreateAccountForm.css?raw'
import reactSignupformTsx from '../ai-results/react/SignupForm.tsx?raw'
import reactSignupformCss from '../ai-results/react/SignupForm.css?raw'

export type CodeFile = { name: string; lang: 'tsx' | 'css'; code: string }

export type Level = {
  name: string
  prompt: string
  /** Folder in public/results holding this level's build. */
  result: string
  /** The files the AI wrote for this level. */
  files: CodeFile[]
}

export const LEVELS: Level[] = [
  {
    name: 'Goal',
    prompt: 'Let people create an account.',
    result: 'goal',
    files: [
      { name: 'SignUp.tsx', lang: 'tsx', code: goalSignupTsx },
      { name: 'SignUp.css', lang: 'css', code: goalSignupCss },
    ],
  },
  {
    name: 'Feature',
    prompt: 'Add a signup form with email and password fields, and validate the password.',
    result: 'feature',
    files: [
      { name: 'SignupForm.tsx', lang: 'tsx', code: featureSignupformTsx },
      { name: 'SignupForm.css', lang: 'css', code: featureSignupformCss },
      { name: 'App.tsx', lang: 'tsx', code: featureAppTsx },
    ],
  },
  {
    name: 'Detailed',
    prompt: 'Add an account creation form with the heading “Create your account”, labeled email and password fields, and a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners. Passwords must be at least 10 characters and include a number, a capital letter, and a special character. If one doesn’t, show “Password must be at least 10 characters and include a number, a capital letter, and a special character.” If the email is invalid, show “Please enter a valid email address.”',
    result: 'detailed',
    files: [
      { name: 'SignUpForm.tsx', lang: 'tsx', code: detailedSignupformTsx },
      { name: 'SignUpForm.css', lang: 'css', code: detailedSignupformCss },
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
    files: [
      { name: 'CreateAccountForm.tsx', lang: 'tsx', code: specCreateaccountformTsx },
      { name: 'CreateAccountForm.css', lang: 'css', code: specCreateaccountformCss },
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
    files: [
      { name: 'SignupForm.tsx', lang: 'tsx', code: reactSignupformTsx },
      { name: 'SignupForm.css', lang: 'css', code: reactSignupformCss },
    ],
  },
]
