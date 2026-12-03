import './app.css'
import Chat from './Chat.svelte'
import { start } from './start'

export default start(Chat, {
  turns: [
    { side: 'left', speaker: 'Person 1', text: 'I want people to be able to create an account' },
    {
      side: 'right',
      speaker: 'Person 2',
      text: "That's prohibitively expensive right now. It'd require a significant refactoring and will pull resources away from other workstreams.",
    },
    { side: 'left', speaker: 'Person 1', text: "Understood, let's revisit next sprint" },
  ],
})
