import { mount } from 'svelte'
import './app.css'
import Outcomes from './Outcomes.svelte'
// Pictures of each plan's sign-up screen: hand-built mock-ups, not screenshots of working apps.
import ao from './assets/outcomes/ao.png'
import auth0 from './assets/outcomes/auth0.png'
import clerk from './assets/outcomes/clerk.png'
import firebaseLink from './assets/outcomes/firebase-link.png'
import ownServer from './assets/outcomes/own-server.png'
import supabase from './assets/outcomes/supabase.png'

export default mount(Outcomes, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Implement account\u00a0creation', // breaks after the first word only
    hint: 1, // AI Implementation #1 ripples and opens itself the first time the drawing plays
    // Condensed from real plans by agents given only the prompt above and "a basic React app with no account
    // creation". The first two are what agents chose unprompted; the last three were each asked for the most
    // plausible approach that differed from every plan before it. Each bullet is one thing the prompt never
    // said, which the agent decided for itself.
    plans: [
      {
        title: 'AI Implementation #2',
        image: ownServer,
        decisions: [
          'Builds an Express server + SQLite database for account storage',
          'Requires 8+ characters with a mix of letters and numbers',
          'Signs users in immediately without any verification',
          'Adds a /signup page, a router and a “Sign up” link in the header',
        ],
      },
      {
        title: 'AI Implementation #1',
        image: supabase,
        decisions: [
          'Integrates with Supabase for account management',
          'Supports creating an account through Google',
          'Requires 8+ characters with a mix of upper case, lower case, and numbers',
          'Displays a password strength meter',
          'Required email verification before logging in',
          'Redirects users to a /dashboard page afterward sign up',
        ],
      },
      {
        title: 'AI Implementation #3',
        image: firebaseLink,
        decisions: [
          'Integrates with Firebase for account management',
          'Emails a one-time link, no passwords',
          'Sign up appears in a modal',
          'Has two sign up steps: email first, then profile creation after clicking the emailed link',
          'Asks for both a display name and a unique username',
          'Shows a “send me product updates” checkbox',
        ],
      },
      {
        title: 'AI Implementation #4',
        image: clerk,
        decisions: [
          'Integrates with Clerk for account management',
          'Asks for first and last name in separate fields',
          'No password confirmation field',
          'Rejects passwords found in known breaches',
          'Sends a six-digit email verification code',
          'Features a panel displaying account creation benefits',
        ],
      },
      {
        title: 'AI Implementation #5',
        image: auth0,
        decisions: [
          'Redirects to an Auth0-hosted page for account creation',
          'Supports creating an account through Google and GitHub',
          'Redirects users to a profile setup page on account creation',
          'Asks users for a display name, role, and time zone during profile setup',
          'Allows login before email verification',
        ],
      },
      // The sixth has no arrow in the drawing: it is the implementation nobody was led to by the prompt alone.
      {
        title: 'Desired Implementation',
        image: ao,
        decisions: [
          'Built in Next.js',
          'Uses Better Auth to handle authentication',
          'Stores accounts in a Postgres database',
          'Three fields: email, password, and password confirmation',
        ],
      },
    ],
  },
})
