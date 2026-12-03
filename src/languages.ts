import { mount } from 'svelte'
import './app.css'
import Languages from './Languages.svelte'

export default mount(Languages, {
  target: document.getElementById('app')!,
})
