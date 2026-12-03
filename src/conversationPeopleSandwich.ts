import './app.css'
import Chat from './Chat.svelte'
import { start } from './start'

export default start(Chat, {
  turns: [
    { side: 'left', speaker: 'Person 1', text: 'I want to make a sandwich' },
    {
      side: 'right',
      speaker: 'Person 2',
      text: "Dude we don't have any bread, the cheese is moldy, and the store is closed cause it's 2 in the morning",
    },
    { side: 'left', speaker: 'Person 1', text: "Understood, let's revisit next sprint" },
  ],
})
