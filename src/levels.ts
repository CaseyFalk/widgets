// The code the AI "wrote" at each level lives in /snippets as real files so it's easy to edit.
import goalCode from '../snippets/goal.tsx?raw'
import featureCode from '../snippets/feature.tsx?raw'
import detailedCode from '../snippets/detailed.tsx?raw'
import specCode from '../snippets/spec.tsx?raw'
import reactCode from '../snippets/react.tsx?raw'

/** Everything the preview needs to render one level's signup form. */
export type FormSpec = {
  heading?: string
  blurb?: string
  label?: string
  placeholder: string
  button: string
  layout: 'inline' | 'stacked'
  consent?: { text: string; error: string }
  /** Custom invalid-email message. Omitted = the browser's built-in validation bubble. */
  invalid?: string
  loading?: string
  success: string
  /** CSS custom properties for the form's look. */
  style: Record<string, string>
}

export const SCENARIOS = [
  { id: 'duplicate', label: 'Already subscribed', question: 'What if they’re already subscribed?' },
  { id: 'server', label: 'Server is down', question: 'What if the server is down?' },
  { id: 'double', label: 'Double-click', question: 'What if they double-click Subscribe?' },
  { id: 'a11y', label: 'Screen reader', question: 'What does a screen reader hear?' },
  { id: 'data', label: 'Where data goes', question: 'Where does the email go?' },
  { id: 'updates', label: 'Page updates', question: 'What updates the page when something changes?' },
  { id: 'typing', label: 'Typed text', question: 'What keeps the typed email in place during an update?' },
  { id: 'browsers', label: 'Browser differences', question: 'Who handles differences between browsers?' },
] as const

export type ScenarioId = (typeof SCENARIOS)[number]['id']
export type Outcome = { who: 'you' | 'ai' | 'framework'; text: string }

export type Level = {
  name: string
  prompt: string
  code: string
  caption: string
  outcomes: Record<ScenarioId, Outcome>
  form: FormSpec
}

// Spec and every level after it describe the exact same form; only how precisely it's specified changes.
const SPECIFIED_FORM: FormSpec = {
  heading: 'Keep up with our latest posts.',
  placeholder: 'you@example.com',
  button: 'Subscribe',
  layout: 'inline',
  consent: { text: 'Send me the monthly newsletter.', error: 'Please check the box to subscribe.' },
  invalid: 'Please enter a valid email address.',
  loading: 'Subscribing…',
  success: 'Thanks! Check your inbox to confirm.',
  style: {
    '--accent': '#fd4d57',
    '--accent-fg': '#ffffff',
    '--radius': '0px',
    '--btn-case': 'uppercase',
    '--font': "'Barlow', sans-serif",
    '--card-bg': '#ffffff',
    '--card-border': '1px solid #e5e5e5',
    '--card-radius': '0px',
  },
}

export const LEVELS: Level[] = [
  {
    name: 'Goal',
    prompt: 'Let readers sign up for our newsletter.',
    code: goalCode,
    caption:
      'You chose the outcome. The AI chose that it’s a React form, plus its wording, its look, and what happens when someone signs up.',
    outcomes: {
      duplicate: { who: 'ai', text: 'Shows “You’re already on the list!”, which tells anyone who types in an address whether that person subscribes.' },
      server: { who: 'ai', text: 'Logs the error to the console. Nothing changes on screen, so the reader never finds out it failed.' },
      double: { who: 'ai', text: 'The button stays clickable, so two requests go out and your list may get a duplicate.' },
      a11y: { who: 'ai', text: 'The placeholder is the only label, so a screen reader may just announce “edit text.”' },
      data: { who: 'ai', text: 'POSTs to /api/newsletter, an endpoint the AI made up. You’ll find out later whether it exists.' },
      updates: { who: 'framework', text: "The AI picked React, and React works out which parts of the page to change." },
      typing: { who: 'framework', text: "The AI picked React. React changes only what differs, so the field keeps its text, focus, and cursor." },
      browsers: { who: 'framework', text: "The AI picked React, whose event system smooths over differences between browsers." },
    },
    form: {
      heading: 'Stay in the loop',
      blurb: 'Get our best posts delivered straight to your inbox.',
      placeholder: 'Enter your email',
      button: 'Subscribe',
      layout: 'stacked',
      success: 'You’re subscribed! 🎉',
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
    },
  },
  {
    name: 'Feature',
    prompt: 'Add an email signup form.',
    code: featureCode,
    caption:
      'You chose that it’s a form. The wording, layout, look, validation, and where the email ends up are still the AI’s call.',
    outcomes: {
      duplicate: { who: 'ai', text: 'Pops up an alert, “Something went wrong: Duplicate email,” so a returning reader assumes the form is broken.' },
      server: { who: 'ai', text: 'It never talks to a server, so nothing can fail. Then again, nothing gets saved anywhere you can see it.' },
      double: { who: 'ai', text: 'Saving is instant and the form disappears, so a second click never lands. Fine, but only by accident.' },
      a11y: { who: 'ai', text: 'The visible label is tied to the field, so it’s announced properly. Good, but by luck, not by your choice.' },
      data: { who: 'ai', text: 'Saves the email to localStorage in the reader’s browser. Nothing ever reaches your server.' },
      updates: { who: 'framework', text: "The AI picked React, and React works out which parts of the page to change." },
      typing: { who: 'framework', text: "The AI picked React. React changes only what differs, so the field keeps its text, focus, and cursor." },
      browsers: { who: 'framework', text: "The AI picked React, whose event system smooths over differences between browsers." },
    },
    form: {
      label: 'Email address',
      placeholder: 'name@example.com',
      button: 'Sign up',
      layout: 'stacked',
      success: 'Thanks for signing up!',
      style: {
        '--accent': '#2563eb',
        '--accent-fg': '#ffffff',
        '--radius': '6px',
        '--btn-case': 'none',
        '--font': 'system-ui, sans-serif',
        '--card-bg': '#ffffff',
        '--card-border': '1px solid #e5e7eb',
        '--card-radius': '8px',
      },
    },
  },
  {
    name: 'Detailed',
    prompt:
      'Add an email signup form with the heading “Keep up with our latest posts.” Put the email field and a “Subscribe” button side by side. Make the button our brand red (#fd4d57) with white, uppercase text and square corners. If the email is invalid, show “Please enter a valid email address.”',
    code: detailedCode,
    caption:
      'You own the look and the wording, including the error message. What happens after someone hits Subscribe is still up to the AI.',
    outcomes: {
      duplicate: { who: 'ai', text: 'Shows “This email is already subscribed,” which reveals who’s on your list.' },
      server: { who: 'ai', text: 'Shows “Please enter a valid email address,” because that’s the only error message the AI was given.' },
      double: { who: 'ai', text: 'The button stays clickable, so two requests go out.' },
      a11y: { who: 'ai', text: 'There’s no visible label, but the AI added aria-label="Email". It’s announced correctly, by the AI’s choice.' },
      data: { who: 'ai', text: 'Sends the email to /api/subscribe in a POST request. A reasonable guess, but still a guess.' },
      updates: { who: 'framework', text: "The AI picked React, and React works out which parts of the page to change." },
      typing: { who: 'framework', text: "The AI picked React. React changes only what differs, so the field keeps its text, focus, and cursor." },
      browsers: { who: 'framework', text: "The AI picked React, whose event system smooths over differences between browsers." },
    },
    form: {
      ...SPECIFIED_FORM,
      consent: undefined,
      loading: undefined,
      success: 'Thanks for subscribing!',
    },
  },
  {
    name: 'Spec',
    prompt: `Add an email signup form:
• Heading “Keep up with our latest posts.”
• Email field + “Subscribe” button side by side. Button: #fd4d57, white uppercase text, square corners.
• Required checkbox: “Send me the monthly newsletter.”
• Invalid email → “Please enter a valid email address.”
• Unchecked box → “Please check the box to subscribe.”
• While sending, disable the button and show “Subscribing…”
• Send the email to /api/subscribe in a POST request. Treat “already subscribed” as success, so we don’t reveal who’s on the list.
• On success, show “Thanks! Check your inbox to confirm.”`,
    code: specCode,
    caption:
      'Your spec pins down behavior too: validation, consent, loading, success, even privacy. The gaps it leaves are still filled by the AI.',
    outcomes: {
      duplicate: { who: 'you', text: 'Shows the normal success message, so nothing is revealed. Your spec said so.' },
      server: { who: 'ai', text: 'Your spec didn’t cover it. The AI chose to re-enable the button and show “Something went wrong.”' },
      double: { who: 'you', text: 'The button is disabled while sending, so only one request goes out.' },
      a11y: { who: 'ai', text: 'Your spec didn’t mention it. The AI added an aria-label, but errors aren’t announced when they appear.' },
      data: { who: 'you', text: 'Sends the email to /api/subscribe in a POST request, exactly as specified.' },
      updates: { who: 'framework', text: "The AI picked React, and React works out which parts of the page to change." },
      typing: { who: 'framework', text: "The AI picked React. React changes only what differs, so the field keeps its text, focus, and cursor." },
      browsers: { who: 'framework', text: "The AI picked React, whose event system smooths over differences between browsers." },
    },
    form: SPECIFIED_FORM,
  },
  {
    name: 'React',
    prompt: `Write a React component called SignupForm that imports the SignupForm stylesheet.
• Keep five pieces of state: the email (empty to start), whether consent was given (no), whether it’s sending (no), whether it’s done (no), and an error message (empty).
• When the form is submitted, stop the browser’s default submit. If the email doesn’t look like name@domain.tld, set the error to “Please enter a valid email address.” and stop. If consent wasn’t given, set the error to “Please check the box to subscribe.” and stop.
• Otherwise, clear the error, mark it as sending, and send a POST request to /api/subscribe with a JSON content type and a JSON body containing the email. If the request fails outright, treat the response as missing. Then mark it as no longer sending.
• If the response succeeded or came back with status 409, mark it as done. (409 means they’re already subscribed; treat it as success so we don’t reveal who’s on the list.) Otherwise, set the error to “Something went wrong. Please try again.”
• Once it’s done, show only a status message: “Thanks! Check your inbox to confirm.”
• Otherwise, show a form with the “signup” class and the browser’s built-in validation turned off. Inside it: a level-3 heading, “Keep up with our latest posts.”; a row with an email field (labeled “Email address” for screen readers, with “you@example.com” as placeholder text) and a button that’s disabled while sending and reads “Subscribing…” while sending, or “Subscribe” otherwise; a consent checkbox labeled “Send me the monthly newsletter.”; and, when there’s an error, a paragraph with the “error” class that screen readers announce as an alert.`,
    code: reactCode,
    caption:
      'Your prompt now dictates every state, branch, and status code. That’s as much control as writing the code yourself; it just happens to be in English.',
    outcomes: {
      duplicate: { who: 'you', text: 'Your prompt said to treat a 409 as success, so nothing is revealed.' },
      server: { who: 'you', text: 'Your prompt said to treat a failed request as missing, stop sending, and show “Something went wrong. Please try again.”' },
      double: { who: 'you', text: 'Your prompt said to disable the button while sending, so the second click does nothing.' },
      a11y: { who: 'you', text: 'Your prompt asked for a screen-reader label on the field and for errors to be announced as alerts, so they’re heard the moment they appear.' },
      data: { who: 'you', text: 'Your prompt named the method, endpoint, content type, and body: a POST of the email to /api/subscribe.' },
      updates: { who: 'framework', text: "You picked React, and React works out which parts of the page to change. You only describe the result." },
      typing: { who: 'framework', text: "You picked React. React changes only what differs, so the field keeps its text, focus, and cursor." },
      browsers: { who: 'framework', text: "You picked React, whose event system smooths over differences between browsers." },
    },
    form: SPECIFIED_FORM,
  },
]
