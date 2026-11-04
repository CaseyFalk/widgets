// Loaded before each AI-built form so it can run inside the blog embed. The forms' own code is unchanged.
// There's no backend, so every request succeeds after a short delay.
window.fetch = async () => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return new Response('{}', { status: 201, headers: { 'Content-Type': 'application/json' } })
}
// Links like "Log in" point at pages that don't exist here, and would load inside the frame.
document.addEventListener('click', (event) => {
  if (event.target.closest('a[href]')) event.preventDefault()
}, true)
