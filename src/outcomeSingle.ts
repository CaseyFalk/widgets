import { mount } from 'svelte'
import './app.css'
import Outcomes from './Outcomes.svelte'
import ao from './assets/outcomes/ao.png'

// The same prompt as outcomes.ts, but landing on exactly one outcome: a straight arrow, and a circle just around it.
export default mount(Outcomes, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Implement account\u00a0creation', // breaks after the first word only
    ring: true,
    steps: ['Postgres should handle storage...', 'Next.js fits our needs...', 'Email and password is sufficient...', 'No integrations, Better Auth would work...'],
    outcomes: [[0.72, 0.5, 1, 0]], // in the middle of the blob, under its heading; one wave of no size: a straight line
    plans: [
      {
        title: 'Implementation',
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
