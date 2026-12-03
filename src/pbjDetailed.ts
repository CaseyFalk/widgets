import { mount } from 'svelte'
import './app.css'
import Sandwich from './Sandwich.svelte'

// The sandwich widget with a much more specific prompt. All three keep to every word of it (smooth peanut butter,
// Concord grape jelly, cut into triangles) and still differ in everything it left out.
export default mount(Sandwich, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Make a PB&J with smooth peanut butter and concord grape jelly, cut on a diagonal to make triangle slices',
    sandwiches: [
      {
        name: 'Traditional',
        cut: 'diagonal',
        layers: [
          { name: 'Bread', shape: 'slice', tone: 'crumb', decisions: ['Pre-sliced white bread', 'Crusts removed'] },
          { name: 'Jelly', shape: 'spread', tone: 'jam', decisions: ['Thin application'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['Sweetened, with palm oil'] },
          { name: 'Bread', shape: 'slice', tone: 'crumb', decisions: [] },
        ],
      },
      {
        name: 'Toasted',
        cut: 'diagonal',
        layers: [
          { name: 'Bread', shape: 'slice', tone: 'toast', decisions: ['Seeded whole wheat', 'Toasted'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['The natural kind that separates', 'Unsalted, unsweetened'] },
          { name: 'Jelly', shape: 'spread', tone: 'jam', decisions: ['A huge glob, double than the amount of peanut butter'] },
          { name: 'Bread', shape: 'slice', tone: 'toast', decisions: [] },
        ],
      },
      {
        name: 'Double PB',
        cut: 'diagonal',
        layers: [
          { name: 'Bread', shape: 'slice', tone: 'bread', decisions: ['Brioche'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['On both slices', 'Unsalted'] },
          { name: 'Jelly', shape: 'spread', tone: 'jam', decisions: ['Sugar-free and bland', 'Never touches the bread'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: [] },
          { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
        ],
      },
    ],
  },
})
