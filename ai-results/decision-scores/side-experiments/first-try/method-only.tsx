import { useId, useState } from 'react'
import type { CSSProperties, SubmitEvent } from 'react'

const PASSWORD_RULES = [
  { text: 'At least 8 characters', check: (value: string) => value.length >= 8 },
  { text: 'One uppercase letter', check: (value: string) => /[A-Z]/.test(value) },
  { text: 'One lowercase letter', check: (value: string) => /[a-z]/.test(value) },
  { text: 'One number', check: (value: string) => /[0-9]/.test(value) },
]

// 254 characters is the longest address that can actually be delivered to.
const EMAIL_PATTERN = /^(?=.{1,254}$)[^\s@]+@[^\s@]+\.[^\s@]+$/

const COLOR_SURFACE = '#ffffff'
const COLOR_BORDER = '#e2e5ea'
const COLOR_INPUT_BORDER = '#767f8e'
const COLOR_TEXT = '#1a2130'
const COLOR_MUTED = '#566072'
const COLOR_PRIMARY = '#2f4fd0'
const COLOR_PRIMARY_HOVER = '#243ea8'
const COLOR_PRIMARY_BUSY = '#6478c9'
const COLOR_ON_PRIMARY = '#ffffff'
const COLOR_SUCCESS = '#147a3e'
const COLOR_SUCCESS_SURFACE = '#e5f5eb'
const COLOR_ERROR = '#b42318'

const styles = {
  root: {
    position: 'relative',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    maxWidth: 628,
    minHeight: 254,
    margin: '0 auto',
    padding: '16px 24px',
    border: `1px solid ${COLOR_BORDER}`,
    borderRadius: 12,
    backgroundColor: COLOR_SURFACE,
    color: COLOR_TEXT,
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: -1,
    padding: 0,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
  heading: {
    margin: '0 0 14px',
    fontSize: 22,
    lineHeight: '30px',
    fontWeight: 650,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    columnGap: 20,
    rowGap: 10,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    fontSize: 13,
    lineHeight: '18px',
    fontWeight: 600,
  },
  input: {
    boxSizing: 'border-box',
    width: '100%',
    height: 36,
    padding: '0 10px',
    border: `1px solid ${COLOR_INPUT_BORDER}`,
    borderRadius: 8,
    backgroundColor: COLOR_SURFACE,
    color: COLOR_TEXT,
    fontFamily: 'inherit',
    fontSize: 14,
  },
  actions: {
    gridColumn: 1,
    gridRow: 2,
    minHeight: 82,
  },
  button: {
    width: '100%',
    height: 38,
    border: 'none',
    borderRadius: 8,
    backgroundColor: COLOR_PRIMARY,
    color: COLOR_ON_PRIMARY,
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  buttonBusy: {
    backgroundColor: COLOR_PRIMARY_BUSY,
    cursor: 'progress',
  },
  error: {
    margin: '8px 0 0',
    color: COLOR_ERROR,
    fontSize: 13,
    lineHeight: '18px',
  },
  rules: {
    gridColumn: 2,
    gridRow: 2,
    margin: 0,
    padding: 0,
    listStyle: 'none',
    color: COLOR_MUTED,
    fontSize: 13,
    lineHeight: '18px',
  },
  rule: {
    display: 'flex',
    gap: 6,
  },
  ruleMet: {
    color: COLOR_SUCCESS,
  },
  ruleMark: {
    flexShrink: 0,
    width: 14,
    textAlign: 'center',
  },
  success: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  successMark: {
    width: 40,
    height: 40,
    marginBottom: 10,
    borderRadius: '50%',
    backgroundColor: COLOR_SUCCESS_SURFACE,
    color: COLOR_SUCCESS,
    fontSize: 22,
    lineHeight: '40px',
  },
  successHeading: {
    margin: '0 0 4px',
    fontSize: 22,
    lineHeight: '30px',
    fontWeight: 650,
  },
  successText: {
    maxWidth: '100%',
    margin: 0,
    color: COLOR_MUTED,
    fontSize: 14,
    lineHeight: '20px',
    overflowWrap: 'anywhere',
  },
} satisfies Record<string, CSSProperties>

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState('')
  const rulesId = useId()

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!email.trim()) {
      setError('Enter your email address.')
      return
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Enter a valid email address, like name@example.com.')
      return
    }
    if (!password) {
      setError('Enter a password.')
      return
    }
    if (!PASSWORD_RULES.every((rule) => rule.check(password))) {
      setError('Your password doesn’t meet all the requirements yet.')
      return
    }

    setError('')
    setSubmitting(true)
    const response = await fetch('/api/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim(), password }),
    }).catch(() => null)
    setSubmitting(false)

    if (response?.ok) {
      setPassword('')
      setFinished(true)
      return
    }
    if (response?.status === 409) {
      setError('An account with this email already exists. Sign in, or use a different email.')
      return
    }
    setError('We couldn’t create your account. Please try again.')
  }

  return (
    <div style={styles.root}>
      {/* Always mounted so screen readers announce the change when the form is replaced. */}
      <p role="status" style={styles.visuallyHidden}>
        {finished && 'Your account has been created.'}
      </p>
      {finished ? (
        <div style={styles.success}>
          <span aria-hidden="true" style={styles.successMark}>
            ✓
          </span>
          <h1 style={styles.successHeading}>Account created</h1>
          <p style={styles.successText}>Your account for {email.trim()} is ready.</p>
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit}>
          <h1 style={styles.heading}>Create your account</h1>
          <div style={styles.grid}>
            <label style={styles.field}>
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                spellCheck={false}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError('')
                }}
                style={styles.input}
              />
            </label>
            <label style={styles.field}>
              Password
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                aria-describedby={rulesId}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  setError('')
                }}
                style={styles.input}
              />
            </label>
            <ul id={rulesId} style={styles.rules}>
              {PASSWORD_RULES.map((rule) => (
                <li
                  key={rule.text}
                  style={{ ...styles.rule, ...(rule.check(password) && styles.ruleMet) }}
                >
                  <span aria-hidden="true" style={styles.ruleMark}>
                    {rule.check(password) ? '✓' : '○'}
                  </span>
                  <span style={styles.visuallyHidden}>
                    {rule.check(password) ? 'Met: ' : 'Not met: '}
                  </span>
                  {rule.text}
                </li>
              ))}
            </ul>
            <div style={styles.actions}>
              <button
                type="submit"
                disabled={submitting}
                onMouseEnter={(event) => {
                  event.currentTarget.style.backgroundColor = COLOR_PRIMARY_HOVER
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.backgroundColor = COLOR_PRIMARY
                }}
                style={{ ...styles.button, ...(submitting && styles.buttonBusy) }}
              >
                {submitting ? 'Creating account…' : 'Create account'}
              </button>
              {error && (
                <p role="alert" style={styles.error}>
                  {error}
                </p>
              )}
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
