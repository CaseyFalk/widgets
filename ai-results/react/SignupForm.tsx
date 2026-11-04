import { useId, useState, type SubmitEvent } from 'react'
import './SignupForm.css'

const PASSWORD_RULES = [
  { text: 'At least 10 characters', check: (password: string) => password.length >= 10 },
  { text: 'At least one number', check: (password: string) => /[0-9]/.test(password) },
  { text: 'At least one capital letter', check: (password: string) => /[A-Z]/.test(password) },
  {
    text: 'At least one special character (!@#$%^&*)',
    check: (password: string) => /[!@#$%^&*]/.test(password),
  },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const id = useId()

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!EMAIL_PATTERN.test(email)) {
      setError('Please enter a valid email address.')
      return
    }
    if (!PASSWORD_RULES.every((rule) => rule.check(password))) {
      setError(
        'Password must be at least 10 characters and include a number, a capital letter, and a special character.',
      )
      return
    }

    setError('')
    setSending(true)
    const response = await fetch('/api/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).catch(() => null)
    setSending(false)

    if (response?.ok) {
      setDone(true)
    } else if (response?.status === 409) {
      // The email is taken. Keep the wording neutral so we don't reveal who has an account.
      setError('We couldn’t create your account. If you already have one, try signing in.')
    } else {
      setError('Something went wrong. Please try again.')
    }
  }

  if (done) {
    return (
      // The form, and the focus with it, has just gone away, so focus moves here.
      <p className="signup-status" role="status" tabIndex={-1} ref={(status) => status?.focus()}>
        Check your inbox to confirm your account.
      </p>
    )
  }

  return (
    <form className="signup" noValidate onSubmit={handleSubmit}>
      <h3>Create your account</h3>

      <div className="fields">
        <div className="field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input
            id={`${id}-email`}
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-password`}>Password</label>
          <input
            id={`${id}-password`}
            type="password"
            name="password"
            autoComplete="new-password"
            aria-describedby={`${id}-rules`}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
      </div>

      <ul id={`${id}-rules`} className="rules" aria-label="Password rules" aria-live="polite">
        {PASSWORD_RULES.map((rule) => {
          const met = rule.check(password)
          return (
            // aria-atomic makes a change read out the whole rule, not just the word that changed.
            <li key={rule.text} className={met ? 'met' : undefined} aria-atomic="true">
              <span className="mark" aria-hidden="true">
                {met ? '✓' : '○'}
              </span>
              <span className="visually-hidden">{met ? 'Met: ' : 'Not met: '}</span>
              {rule.text}
            </li>
          )
        })}
      </ul>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={sending}>
        {sending ? 'Creating account…' : 'Create account'}
      </button>
    </form>
  )
}
