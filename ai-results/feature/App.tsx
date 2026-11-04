import SignupForm from './SignupForm'

// No backend yet. Replace this with the real signup request; rejecting shows the form's retry message.
async function createAccount() {
  await new Promise((resolve) => setTimeout(resolve, 600))
}

// The app's screens are rendered from here.
export default function App() {
  return <SignupForm onSubmit={createAccount} />
}
