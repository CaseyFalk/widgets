import { useId, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const PASSWORD_RULES = [
  // Spread so a character outside the BMP (an emoji, say) counts once, not twice.
  { text: 'At least 10 characters', isMet: (value: string) => [...value].length >= 10 },
  { text: 'At least one number', isMet: (value: string) => /[0-9]/.test(value) },
  { text: 'At least one capital letter', isMet: (value: string) => /[A-Z]/.test(value) },
  {
    text: 'At least one special character (!@#$%^&*)',
    isMet: (value: string) => /[!@#$%^&*]/.test(value),
  },
]

const EMAIL_ERROR = 'Please enter a valid email address.'
const PASSWORD_ERROR =
  'Password must be at least 10 characters and include a number, a capital letter, and a special character.'
const TAKEN_ERROR = 'We couldn’t create your account. If you already have one, try signing in.'
const GENERIC_ERROR = 'Something went wrong. Please try again.'

const styles = {
  root: {
    boxSizing: 'border-box',
    width: '100%',
    padding: 10,
    background: '#fff',
    color: '#1a1a1a',
    colorScheme: 'light',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    fontSize: 14,
    lineHeight: '20px',
  },
  success: { fontSize: 16, lineHeight: '24px' },
  heading: { margin: 0, fontSize: 18, fontWeight: 700 },
  row: { display: 'flex', alignItems: 'center' },
  label: { flex: '0 0 68px', fontWeight: 600 },
  input: {
    flex: 1,
    minWidth: 0,
    boxSizing: 'border-box',
    height: 32,
    margin: 0,
    padding: '0 8px',
    appearance: 'none',
    background: '#fff',
    color: '#1a1a1a',
    border: '1px solid #767676',
    borderRadius: 0,
    fontFamily: 'inherit',
    fontSize: 14,
  },
  rules: {
    display: 'grid',
    // Equal columns, but the right one may grow rather than let the long rule
    // wrap in a wider system font, which would push the screen past its height.
    gridTemplateColumns: '1fr minmax(max-content, 1fr)',
    columnGap: 24,
    margin: '8px 0 0',
    padding: 0,
    listStyle: 'none',
    fontSize: 13,
    lineHeight: '18px',
  },
  rule: { position: 'relative', display: 'flex', gap: 6 },
  mark: { flex: '0 0 14px', textAlign: 'center' },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: -1,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
  error: { color: '#b3261e', fontSize: 13, lineHeight: '16px' },
  button: {
    display: 'block',
    width: '100%',
    height: 34,
    marginTop: 8,
    padding: 0,
    border: 'none',
    borderRadius: 0,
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
  const [error, setError] = useState('')
  const [submitCount, setSubmitCount] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [created, setCreated] = useState(false)
  const [hovered, setHovered] = useState(false)
  const inFlight = useRef(false)

  const id = useId()
  const emailId = `${id}-email`
  const passwordId = `${id}-password`
  const rulesId = `${id}-rules`
  const errorId = `${id}-error`

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (inFlight.current) return
    setSubmitCount((count) => count + 1)

    if (!EMAIL_PATTERN.test(email)) {
      setError(EMAIL_ERROR)
      return
    }
    if (!PASSWORD_RULES.every((rule) => rule.isMet(password))) {
      setError(PASSWORD_ERROR)
      return
    }

    setError('')
    setSubmitting(true)
    inFlight.current = true
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if (response.ok) setCreated(true)
      else setError(response.status === 409 ? TAKEN_ERROR : GENERIC_ERROR)
    } catch {
      setError(GENERIC_ERROR)
    } finally {
      inFlight.current = false
      setSubmitting(false)
    }
  }

  return (
    <div style={styles.root}>
      {/* Mounted from the start: screen readers can miss a status region that
          arrives together with its text. */}
      <div role="status" style={styles.success}>
        {created && 'Check your inbox to confirm your account.'}
      </div>

      {!created && (
        <form noValidate onSubmit={handleSubmit}>
          <h1 style={styles.heading}>Create your account</h1>

          <div style={{ ...styles.row, marginTop: 8 }}>
            <label htmlFor={emailId} style={styles.label}>
              Email
            </label>
            {/* type="text", not "email": browsers trim an email input's value,
                which would let surrounding whitespace pass validation. */}
            <input
              id={emailId}
              name="email"
              type="text"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={error === EMAIL_ERROR}
              aria-describedby={error === EMAIL_ERROR ? errorId : undefined}
              style={styles.input}
            />
          </div>

          <div style={{ ...styles.row, marginTop: 6 }}>
            <label htmlFor={passwordId} style={styles.label}>
              Password
            </label>
            <input
              id={passwordId}
              name="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={error === PASSWORD_ERROR}
              aria-describedby={error === PASSWORD_ERROR ? `${rulesId} ${errorId}` : rulesId}
              style={styles.input}
            />
          </div>

          {/* role="list" because Safari drops list semantics with list-style: none. */}
          <ul id={rulesId} role="list" style={styles.rules}>
            {PASSWORD_RULES.map((rule) => {
              const met = rule.isMet(password)
              return (
                <li key={rule.text} style={styles.rule}>
                  <span aria-hidden="true" style={{ ...styles.mark, color: met ? '#1a7f37' : '#595959' }}>
                    {met ? '✓' : '○'}
                  </span>
                  <span aria-live="polite" aria-atomic="true">
                    {/* Keyed so the whole text is replaced: some screen readers ignore
                        aria-atomic and would otherwise read only ", met". */}
                    <span key={String(met)}>
                      {rule.text}
                      <span style={styles.visuallyHidden}>{met ? ', met' : ', not met'}</span>
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>

          <div id={errorId} role="alert" style={{ ...styles.error, marginTop: error ? 8 : 0 }}>
            {/* Keyed per submit so a repeated error is a new node and gets announced again. */}
            {error && <span key={submitCount}>{error}</span>}
          </div>

          {/* aria-disabled, not disabled: a disabled button drops keyboard focus and
              stops reporting mouse-leave, which would leave the hover color stuck.
              handleSubmit ignores activation while a request is in flight. */}
          <button
            type="submit"
            aria-disabled={submitting}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
              ...styles.button,
              background: hovered && !submitting ? '#e8434d' : '#fd4d57',
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1,
            }}
          >
            {submitting ? 'CREATING ACCOUNT…' : 'CREATE ACCOUNT'}
          </button>
        </form>
      )}
    </div>
  )
}
