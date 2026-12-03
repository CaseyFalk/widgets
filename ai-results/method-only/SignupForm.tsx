import { useId, useState, type CSSProperties, type SubmitEvent } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const LETTER_PATTERN = /\p{L}/u
const NUMBER_PATTERN = /\d/
const MIN_PASSWORD_LENGTH = 8

const PASSWORD_RULES = [
  {
    text: `At least ${MIN_PASSWORD_LENGTH} characters`,
    check: (value: string) => value.length >= MIN_PASSWORD_LENGTH,
  },
  { text: 'One letter', check: (value: string) => LETTER_PATTERN.test(value) },
  { text: 'One number', check: (value: string) => NUMBER_PATTERN.test(value) },
]

const SURFACE = '#ffffff'
const PANEL = '#eef4f4'
const HAIRLINE = '#d5dfe0'
const INK = '#16252b'
const MUTED = '#4a5560'
const INPUT_BORDER = '#7b8794'
const ACCENT = '#0f5f66'
const ACCENT_HOVER = '#0a464b'
const DANGER = '#b3261e'
const SUCCESS = '#0f6b3f'

const styles = {
  root: {
    position: 'relative',
    display: 'flex',
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 628,
    height: 254,
    border: `1px solid ${HAIRLINE}`,
    borderRadius: 12,
    background: SURFACE,
    color: INK,
    colorScheme: 'light',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  },
  srOnly: {
    position: 'absolute',
    width: 1,
    height: 1,
    margin: 0,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
  panel: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 0,
    boxSizing: 'border-box',
    width: 248,
    padding: 20,
    borderRadius: '11px 0 0 11px',
    background: PANEL,
  },
  heading: {
    margin: 0,
    fontSize: 20,
    lineHeight: '26px',
    fontWeight: 650,
  },
  intro: {
    margin: '6px 0 0',
    fontSize: 13,
    lineHeight: '18px',
    color: MUTED,
  },
  rules: {
    marginTop: 'auto',
  },
  rulesTitle: {
    margin: '0 0 4px',
    fontSize: 13,
    lineHeight: '18px',
    fontWeight: 600,
  },
  ruleList: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
  },
  rule: {
    display: 'flex',
    fontSize: 13,
    lineHeight: '20px',
    color: MUTED,
  },
  ruleMet: {
    color: SUCCESS,
  },
  ruleFailed: {
    color: DANGER,
  },
  ruleMark: {
    flexShrink: 0,
    width: 18,
    fontWeight: 700,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
    minWidth: 0,
    padding: '20px 24px 0',
  },
  field: {
    position: 'relative',
  },
  label: {
    display: 'block',
    fontSize: 13,
    lineHeight: '18px',
    fontWeight: 600,
  },
  input: {
    display: 'block',
    boxSizing: 'border-box',
    width: '100%',
    height: 36,
    marginTop: 4,
    padding: '0 10px',
    border: `1px solid ${INPUT_BORDER}`,
    borderRadius: 6,
    background: SURFACE,
    color: INK,
    fontFamily: 'inherit',
    fontSize: 16,
    fontWeight: 400,
  },
  passwordInput: {
    paddingRight: 62,
  },
  inputInvalid: {
    borderColor: DANGER,
  },
  toggle: {
    position: 'absolute',
    top: 23,
    right: 1,
    height: 34,
    padding: '0 12px',
    border: 0,
    borderRadius: 5,
    background: 'transparent',
    color: ACCENT,
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  message: {
    minHeight: 16,
    margin: '3px 0 6px',
    fontSize: 12.5,
    lineHeight: '16px',
    color: DANGER,
  },
  submit: {
    height: 38,
    border: 0,
    borderRadius: 6,
    background: ACCENT,
    color: SURFACE,
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
  },
  submitBusy: {
    opacity: 0.85,
    cursor: 'progress',
  },
  success: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
    minWidth: 0,
    padding: '0 40px',
    textAlign: 'center',
  },
  successMark: {
    width: 40,
    height: 40,
    marginBottom: 12,
    borderRadius: '50%',
    background: SUCCESS,
    color: SURFACE,
    fontSize: 22,
    fontWeight: 700,
    lineHeight: '40px',
  },
  successEmail: {
    width: '100%',
    margin: '2px 0 0',
    overflow: 'hidden',
    fontSize: 14,
    lineHeight: '20px',
    fontWeight: 600,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
} satisfies Record<string, CSSProperties>

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [formError, setFormError] = useState('')
  const [passwordInvalid, setPasswordInvalid] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [created, setCreated] = useState(false)

  const headingId = useId()
  const rulesId = useId()
  const emailErrorId = useId()
  const passwordErrorId = useId()

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const form = event.currentTarget
    const emailValid = EMAIL_PATTERN.test(email)
    const passwordValid = PASSWORD_RULES.every((rule) => rule.check(password))

    setFormError('')
    setEmailError(emailValid ? '' : 'Enter a valid email, like name@example.com.')
    setPasswordInvalid(!passwordValid)

    if (!emailValid || !passwordValid) {
      form.querySelector<HTMLInputElement>(`input[name="${emailValid ? 'password' : 'email'}"]`)?.focus()
      return
    }

    setSubmitting(true)
    const response = await fetch('/api/accounts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).catch(() => null)
    setSubmitting(false)

    if (response?.ok) {
      setCreated(true)
    } else if (response?.status === 409) {
      setEmailError('That email already has an account. Try signing in.')
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus()
    } else if (response) {
      setFormError('Something went wrong on our end. Please try again.')
    } else {
      setFormError("Can't reach the server. Check your connection.")
    }
  }

  return (
    <div style={styles.root}>
      <p role="status" style={styles.srOnly}>
        {submitting && 'Creating your account'}
        {created && 'Account created'}
      </p>

      {created ? (
        <div style={styles.success}>
          <div aria-hidden="true" style={styles.successMark}>
            ✓
          </div>
          <h1 style={styles.heading}>You’re all set</h1>
          <p style={styles.intro}>Your account is ready for</p>
          <p style={styles.successEmail}>{email}</p>
        </div>
      ) : (
        <>
          <div style={styles.panel}>
            <h1 id={headingId} style={styles.heading}>
              Create your account
            </h1>
            <p style={styles.intro}>All you need is an email and a password.</p>
            <div id={rulesId} style={styles.rules}>
              <p style={styles.rulesTitle}>Your password needs</p>
              <ul style={styles.ruleList}>
                {PASSWORD_RULES.map((rule) => (
                  <li
                    key={rule.text}
                    style={{
                      ...styles.rule,
                      ...(passwordInvalid ? styles.ruleFailed : {}),
                      ...(rule.check(password) ? styles.ruleMet : {}),
                    }}
                  >
                    <span aria-hidden="true" style={styles.ruleMark}>
                      {rule.check(password) ? '✓' : passwordInvalid ? '✕' : '○'}
                    </span>
                    <span style={styles.srOnly}>{rule.check(password) ? 'Met: ' : 'Not met: '}</span>
                    {rule.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <form aria-labelledby={headingId} noValidate onSubmit={handleSubmit} style={styles.form}>
            <label style={styles.label}>
              Email
              <input
                type="email"
                name="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setEmailError('')
                  setFormError('')
                }}
                autoComplete="email"
                spellCheck={false}
                required
                readOnly={submitting}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailErrorId}
                style={{ ...styles.input, ...(emailError ? styles.inputInvalid : {}) }}
              />
            </label>
            <div id={emailErrorId} role="alert" style={styles.message}>
              {emailError}
            </div>

            <div style={styles.field}>
              <label style={styles.label}>
                Password
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  name="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setPasswordInvalid(false)
                    setFormError('')
                  }}
                  autoComplete="new-password"
                  spellCheck={false}
                  required
                  readOnly={submitting}
                  aria-invalid={passwordInvalid}
                  aria-describedby={`${rulesId} ${passwordErrorId}`}
                  style={{
                    ...styles.input,
                    ...styles.passwordInput,
                    ...(passwordInvalid ? styles.inputInvalid : {}),
                  }}
                />
              </label>
              <button
                type="button"
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                onClick={() => setPasswordVisible(!passwordVisible)}
                onMouseEnter={(event) => {
                  event.currentTarget.style.color = ACCENT_HOVER
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.color = ACCENT
                }}
                style={styles.toggle}
              >
                {passwordVisible ? 'Hide' : 'Show'}
              </button>
            </div>
            <div id={passwordErrorId} role="alert" style={styles.message}>
              {passwordInvalid && 'Choose a password that meets every rule.'}
            </div>

            <button
              type="submit"
              aria-disabled={submitting}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = ACCENT_HOVER
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = ACCENT
              }}
              style={{ ...styles.submit, ...(submitting ? styles.submitBusy : {}) }}
            >
              {submitting ? 'Creating account…' : 'Create account'}
            </button>
            <div role="alert" style={styles.message}>
              {formError}
            </div>
          </form>
        </>
      )}
    </div>
  )
}
