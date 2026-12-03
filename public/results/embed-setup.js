// Loaded before each AI-built form. The forms' own code is unchanged.

// All five levels share this stand-in for /api/accounts: taken@example.com is already registered, and anything
// else succeeds. The agents were told only that the endpoint exists, so its format and status codes are their guesses.
window.fetch = async (_url, options) => {
  await new Promise((resolve) => setTimeout(resolve, 800))
  const taken = String(options?.body).includes('taken@example.com')
  return new Response('{}', { status: taken ? 409 : 201, headers: { 'Content-Type': 'application/json' } })
}

// The running forms use plain text fields so browsers don't treat them as logins (see scripts/build-results.py).
// This font draws every character as a dot, to keep passwords masked. These opt-outs are for password manager extensions.
const style = document.createElement('style')
style.textContent = `
  @font-face { font-family: text-security; src: url(../text-security-disc.woff2) format('woff2'); }
  input[data-mask] { font-family: text-security !important; }
`
document.head.append(style)
document.fonts.load('1em text-security')

new MutationObserver(() => {
  for (const input of document.querySelectorAll('input:not([data-1p-ignore])')) {
    input.setAttribute('data-1p-ignore', '')
    input.setAttribute('data-lpignore', 'true')
    input.setAttribute('data-bwignore', '')
    input.setAttribute('data-form-type', 'other')
  }
}).observe(document.documentElement, { childList: true, subtree: true })
