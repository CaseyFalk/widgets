import { mount } from 'svelte'
import './app.css'
import Sandwich from './Sandwich.svelte'

// The sandwich widget with a narrower prompt: even "a PB&J" leaves plenty unsaid. Three that all satisfy it.
export default mount(Sandwich, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Make a PB&J',
    sandwiches: [
      {
        name: 'Traditional',
        cut: 'straight',
        layers: [
          // Both heels have their crust on the outside: the top one lies crust side up, the bottom one crust side down.
          { name: 'Bread', shape: 'heel', tone: 'heel', decisions: ['Pre-sliced white bread', 'Heels', 'Cut into rectangles'] },
          { name: 'Jelly', shape: 'spread', tone: 'jam', decisions: ['Plum'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['Smooth'] },
          { name: 'Bread', shape: 'heel-bottom', tone: 'bread', decisions: [] },
        ],
      },
      {
        name: 'Toasted',
        cut: 'diagonal',
        layers: [
          { name: 'Bread', shape: 'slice', tone: 'toast', decisions: ['Whole wheat', 'Toasted first', 'Cut into triangles'] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['Crunchy', 'Unsalted'] },
          { name: 'Jam', shape: 'spread', tone: 'tomato', decisions: ['Strawberry', 'Whole chunks of fruit'] },
          { name: 'Bread', shape: 'slice', tone: 'toast', decisions: [] },
        ],
      },
      {
        name: 'Double decker',
        layers: [
          { name: 'Bread', shape: 'slice', tone: 'bread', decisions: ['Brioche', 'Three slices, a double decker!'] },
          { name: 'Jam', shape: 'spread', tone: 'jam', decisions: ['Raspberry', 'With seeds'] },
          { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
          { name: 'Peanut butter', shape: 'spread', tone: 'peanut', decisions: ['Extra crunchy'] },
          { name: 'Bread', shape: 'slice', tone: 'bread', decisions: [] },
        ],
      },
    ],
  },
})
