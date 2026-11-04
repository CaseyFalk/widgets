// The code the AI "wrote" at each level lives in /snippets as real files so it's easy to edit.
import goalCode from '../snippets/goal.tsx?raw'
import featureCode from '../snippets/feature.tsx?raw'
import detailedCode from '../snippets/detailed.tsx?raw'
import specCode from '../snippets/spec.tsx?raw'
import reactCode from '../snippets/react.tsx?raw'

export type PasswordRule = { pattern: RegExp; message: string }

/** Everything the preview needs to render and validate one level's form. */
export type FormSpec = {
  heading?: string
  blurb?: string
  /** Visible field labels. Omitted = placeholders only. */
  labels?: { email: string; password: string }
  /** A name placeholder also adds a name field, which only the AI ever chooses to do. */
  placeholders?: { name?: string; email: string; password?: string }
  layout: 'inline' | 'stacked'
  button: string
  rules: PasswordRule[]
  /** Show the rules under the password and check them off while typing. */
  liveRules?: boolean
  /** Shown on submit when a live rule is unmet. Without live rules, the failed rule's message shows. */
  rulesError?: string
  /** Custom invalid-email message. Omitted = the browser's built-in validation bubble. */
  invalidEmail?: string
  loading?: string
  success: string
  /** CSS custom properties for the form's look. */
  style: Record<string, string>
}

export type Level = {
  name: string
  prompt: string
  code: string
  form: FormSpec
}

const BRAND_STYLE = {
  '--accent': '#fd4d57',
  '--accent-fg': '#ffffff',
  '--radius': '0px',
  '--btn-case': 'uppercase',
  '--font': "'Barlow', sans-serif",
  '--card-bg': '#ffffff',
  '--card-border': '1px solid #e5e5e5',
  '--card-radius': '0px',
}

// Spec leaves the field placement to the AI, which puts them side by side. React's prompt asks for them stacked.
const SPECIFIED_FORM: FormSpec = {
  heading: 'Create your account',
  labels: { email: 'Email', password: 'Password' },
  layout: 'inline',
  button: 'Create account',
  rules: [
    { pattern: /.{10,}/s, message: 'At least 10 characters' },
    { pattern: /\d/, message: 'At least one number' },
    { pattern: /[A-Z]/, message: 'At least one capital letter' },
    { pattern: /[!@#$%^&*]/, message: 'At least one special character (!@#$%^&*)' },
  ],
  liveRules: true,
  rulesError: 'Password must be at least 10 characters and include a number, a capital letter, and a special character.',
  invalidEmail: 'Please enter a valid email address.',
  loading: 'Creating account…',
  success: 'Check your inbox to confirm your account.',
  style: BRAND_STYLE,
}

// Neither of the first two prompts mentions styling or wording, so the AI's defaults are the same in both.
const AI_DEFAULT_FORM = {
  heading: 'Create your account',
  blurb: 'Join us in just a few seconds.',
  layout: 'stacked',
  button: 'Sign up',
  success: 'Welcome aboard! 🎉',
  style: {
    '--accent': '#4f46e5',
    '--accent-fg': '#ffffff',
    '--radius': '8px',
    '--btn-case': 'none',
    '--font': 'system-ui, sans-serif',
    '--card-bg': 'linear-gradient(135deg, #eef2ff, #faf5ff)',
    '--card-border': '1px solid #e0e7ff',
    '--card-radius': '14px',
  },
} satisfies Partial<FormSpec>

export const LEVELS: Level[] = [
  {
    name: 'Goal',
    prompt: 'Let people create an account.',
    code: goalCode,
    form: {
      ...AI_DEFAULT_FORM,
      placeholders: { name: 'Full name', email: 'Email', password: 'Password' },
      // Nobody asked for password validation, so there isn't any.
      rules: [],
    },
  },
  {
    name: 'Feature',
    prompt: 'Add a signup form with email and password fields, and validate the password.',
    code: featureCode,
    form: {
      ...AI_DEFAULT_FORM,
      placeholders: { email: 'Email', password: 'Password' },
      rules: [{ pattern: /.{8,}/s, message: 'Password must be at least 8 characters.' }],
    },
  },
  {
    name: 'Detailed',
    prompt:
      'Add an account creation form with the heading “Create your account”, labeled email and password fields, and a “Create account” button in our brand red (#fd4d57) with white, uppercase text and square corners. Passwords must be at least 10 characters and include a number, a capital letter, and a special character. If one doesn’t, show “Password must be at least 10 characters and include a number, a capital letter, and a special character.” If the email is invalid, show “Please enter a valid email address.”',
    code: detailedCode,
    form: {
      heading: 'Create your account',
      labels: { email: 'Email', password: 'Password' },
      layout: 'inline',
      button: 'Create account',
      rules: [
        {
          // "Special" is the AI's reading: anything but a letter or digit, so a space counts.
          pattern: /^(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{10,}$/s,
          message:
            'Password must be at least 10 characters and include a number, a capital letter, and a special character.',
        },
      ],
      invalidEmail: 'Please enter a valid email address.',
      success: 'Account created!',
      style: BRAND_STYLE,
    },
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
    code: specCode,
    form: SPECIFIED_FORM,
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
    code: reactCode,
    form: { ...SPECIFIED_FORM, layout: 'stacked' },
  },
]
