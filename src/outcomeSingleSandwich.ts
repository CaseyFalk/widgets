import { mount } from 'svelte'
import './app.css'
import OutcomesSandwich from './OutcomesSandwich.svelte'

export default mount(OutcomesSandwich, { target: document.getElementById('app')!, props: { single: true } })
