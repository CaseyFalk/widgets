import { mount } from 'svelte'
import './app.css'
import Sandwich from './Sandwich.svelte'

// The sandwich widget, but what is stacked up is an implementation: the layers that make up account creation as it
// was wanted (see "Desired Implementation" in outcomes.ts). Only one, so there are no buttons to choose between.
export default mount(Sandwich, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Implement account creation',
    sandwiches: [
      {
        name: 'Account creation',
        turned: 'back',
        layers: [
          { name: 'Styling/layout', shape: 'palette', tone: 'wood', decisions: [] },
          { name: 'Form components', shape: 'components', tone: 'card', decisions: [] },
          { name: 'Auth management', shape: 'padlock', tone: 'brass', decisions: [] },
          { name: 'Account details', shape: 'id-card', tone: 'card', decisions: [] },
          { name: 'Storage', shape: 'database', tone: 'paper', decisions: [] },
        ],
      },
    ],
  },
})
