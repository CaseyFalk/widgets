import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'

const PASSWORD_RULES: { text: string; check: (password: string) => boolean }[] = [
  { text: 'At least 10 characters', check: (password) => password.length >= 10 },
  { text: 'At least one number', check: (password) => /[0-9]/.test(password) },
  { text: 'At least one capital letter', check: (password) => /[A-Z]/.test(password) },
  {
    text: 'At least one special character (!@#$%^&*)',
    check: (password) => /[!@#$%^&*]/.test(password),
  },
]

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const BRAND_RED = '#fd4d57'
const BRAND_RED_HOVER = '#e8434d'

const styles = {
  root: {
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 628,
    minHeight: 254,
    padding: '8px 16px',
    background: '#fff',
    color: '#1a1a1a',
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    fontSize: 13,
    lineHeight: '16px',
  },
  heading: { margin: '0 0 6px', fontSize: 16, lineHeight: '20px', fontWeight: 700 },
  fields: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { display: 'block', marginBottom: 2, fontWeight: 600 },
  input: {
    display: 'block',
    boxSizing: 'border-box',
    width: '100%',
    height: 28,
    padding: '0 8px',
    border: '1px solid #767676',
    borderRadius: 0,
    background: '#fff',
    color: 'inherit',
    fontFamily: 'inherit',
    fontSize: 14,
  },
  rules: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    columnGap: 12,
    margin: '6px 0 0',
    padding: 0,
    listStyle: 'none',
  },
  ruleIcon: { display: 'inline-block', width: 14, marginRight: 6, textAlign: 'center' },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: -1,
    padding: 0,
    overflow: 'hidden',
    clip: 'rect(0 0 0 0)',
    whiteSpace: 'nowrap',
    border: 0,
  },
  error: { margin: '4px 0 0', color: '#b3261e' },
  button: {
    display: 'block',
    width: '100%',
    height: 32,
    marginTop: 6,
    padding: '0 16px',
    border: 'none',
    borderRadius: 0,
    background: BRAND_RED,
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
} satisfies Record<string, CSSProperties>

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const id = useId()
  const emailId = `${id}-email`
  const passwordId = `${id}-password`
  const rulesId = `${id}-rules`

  // Inline styles can't express :hover, so the handlers below set the color
  // directly. A disabled button fires no mouse events, so the color is also
  // resynced whenever sending changes, or it could stick on the hover shade.
  const buttonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const button = buttonRef.current
    if (button) {
      button.style.background =
        !sending && button.matches(':hover') ? BRAND_RED_HOVER : BRAND_RED
    }
  }, [sending])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
      // The email is taken, but we say so only indirectly so that this form
      // doesn't reveal who has an account.
      setError('We couldn’t create your account. If you already have one, try signing in.')
    } else {
      setError('Something went wrong. Please try again.')
    }
  }

  return (
    <div style={styles.root}>
      {/* Always mounted so screen readers announce the message reliably. */}
      <div role="status">{done ? 'Check your inbox to confirm your account.' : ''}</div>

      {!done && (
        <form className="signup" noValidate onSubmit={handleSubmit}>
          <h3 style={styles.heading}>Create your account</h3>

          <div className="fields" style={styles.fields}>
            <div>
              <label htmlFor={emailId} style={styles.label}>
                Email
              </label>
              <input
                id={emailId}
                type="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                style={styles.input}
              />
            </div>
            <div>
              <label htmlFor={passwordId} style={styles.label}>
                Password
              </label>
              <input
                id={passwordId}
                type="password"
                name="password"
                autoComplete="new-password"
                aria-describedby={rulesId}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                style={styles.input}
              />
            </div>
          </div>

          {/* role="list" because Safari drops list semantics with no bullets. */}
          <ul id={rulesId} role="list" aria-live="polite" style={styles.rules}>
            {PASSWORD_RULES.map((rule) => {
              const met = rule.check(password)
              return (
                <li
                  key={rule.text}
                  className={met ? 'met' : undefined}
                  aria-atomic="true"
                  style={{ color: met ? '#1a7f37' : '#595959' }}
                >
                  <span aria-hidden="true" style={styles.ruleIcon}>
                    {met ? '✓' : '○'}
                  </span>
                  {rule.text}
                  <span style={styles.visuallyHidden}>{met ? ', met' : ', not met'}</span>
                </li>
              )
            })}
          </ul>

          {error && (
            <p className="error" role="alert" style={styles.error}>
              {error}
            </p>
          )}

          <button
            ref={buttonRef}
            type="submit"
            disabled={sending}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = BRAND_RED_HOVER
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = BRAND_RED
            }}
            style={{
              ...styles.button,
              opacity: sending ? 0.7 : 1,
              cursor: sending ? 'not-allowed' : 'pointer',
            }}
          >
            {sending ? 'Creating account…' : 'Create account'}
          </button>
        </form>
      )}
    </div>
  )
}
