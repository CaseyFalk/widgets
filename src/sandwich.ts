import { mount } from 'svelte'
import './app.css'
import Sandwich from './Sandwich.svelte'
import { sandwiches } from './sandwiches'

export default mount(Sandwich, {
  target: document.getElementById('app')!,
  props: {
    prompt: 'Make a sandwich',
    // The shared list with its first two the other way round: here the club comes first, then the toast sandwich.
    sandwiches: [sandwiches[1], sandwiches[0], ...sandwiches.slice(2)],
  },
})
