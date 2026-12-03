import { useEffect, useId, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'

const BRAND_RED = '#fd4d57'
const BRAND_RED_HOVER = '#e8434d'
const TEXT = '#1c1f24'
const MUTED_TEXT = '#555b65'
const BORDER = '#7b818b'
// The brand red is too light to read as small text on white, so messages use a darker red.
const ERROR_TEXT = '#b4141e'
const SUCCESS = '#15703d'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const PASSWORD_RULES = [
  { label: 'At least 10 characters', isMet: (password: string) => password.length >= 10 },
  { label: 'At least one number', isMet: (password: string) => /\d/.test(password) },
  { label: 'At least one capital letter', isMet: (password: string) => /\p{Lu}/u.test(password) },
  {
    label: 'At least one special character (!@#$%^&*)',
    isMet: (password: string) => /[!@#$%^&*]/.test(password),
  },
]

const EMAIL_ERROR = 'Please enter a valid email address.'
const PASSWORD_ERROR =
  'Password must be at least 10 characters and include a number, a capital letter, and a special character.'
const EMAIL_TAKEN_ERROR =
  'We couldn’t create your account. If you already have one, try signing in.'
const GENERIC_ERROR = 'Something went wrong and your account wasn’t created. Please try again.'
const SUCCESS_MESSAGE = 'Check your inbox to confirm your account.'

const twoColumns: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  columnGap: 12,
}

const styles = {
  container: {
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: 628,
    margin: '0 auto',
    padding: '10px 16px',
    background: '#fff',
    color: TEXT,
    colorScheme: 'light',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  heading: { margin: '0 0 8px', fontSize: 20, lineHeight: '26px', fontWeight: 700 },
  label: { display: 'block', marginBottom: 3, fontSize: 13, lineHeight: '16px', fontWeight: 600 },
  input: {
    display: 'block',
    boxSizing: 'border-box',
    width: '100%',
    height: 34,
    padding: '0 8px',
    border: `1px solid ${BORDER}`,
    borderRadius: 0,
    background: '#fff',
    color: TEXT,
    fontFamily: 'inherit',
    fontSize: 16,
  },
  fieldError: { margin: '3px 0 0', color: ERROR_TEXT, fontSize: 13, lineHeight: '16px' },
  rules: { ...twoColumns, margin: '8px 0 0', padding: 0, listStyle: 'none' },
  rule: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, lineHeight: '19px' },
  footer: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 10 },
  button: {
    flex: 'none',
    width: 208,
    height: 36,
    padding: '0 16px',
    border: 0,
    borderRadius: 0,
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
  },
  formError: {
    flex: '1 1 240px',
    margin: 0,
    color: ERROR_TEXT,
    fontSize: 13,
    lineHeight: '17px',
  },
  success: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    margin: 0,
    outline: 'none',
    fontSize: 20,
    lineHeight: '26px',
    fontWeight: 700,
  },
  visuallyHidden: {
    position: 'absolute',
    width: 1,
    height: 1,
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
} satisfies Record<string, CSSProperties>

function CheckIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" style={{ flex: 'none' }}>
      <circle cx="7" cy="7" r="7" fill={color} />
      <path d="M3.8 7.2l2.2 2.2 4.2-4.6" fill="none" stroke="#fff" strokeWidth="1.6" />
    </svg>
  )
}

function UnmetIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 14 14" aria-hidden="true" style={{ flex: 'none' }}>
      <circle cx="7" cy="7" r="6.25" fill="none" stroke={BORDER} strokeWidth="1.5" />
    </svg>
  )
}

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')
  const [formError, setFormError] = useState<string | null>(null)
  const [buttonHovered, setButtonHovered] = useState(false)

  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const successRef = useRef<HTMLParagraphElement>(null)

  const id = useId()
  const headingId = `${id}-heading`
  const emailId = `${id}-email`
  const emailErrorId = `${id}-email-error`
  const passwordId = `${id}-password`
  const passwordErrorId = `${id}-password-error`
  const rulesId = `${id}-rules`

  const sending = status === 'sending'
  const trimmedEmail = email.trim()
  const emailValid = EMAIL_PATTERN.test(trimmedEmail)
  const passwordValid = PASSWORD_RULES.every((rule) => rule.isMet(password))
  const showEmailError = attempted && !emailValid
  const showPasswordError = attempted && !passwordValid

  // The form is replaced on success, so focus has to move or keyboard users lose their place.
  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  // Disabling the button while sending drops its focus. Give it back if nothing else took it.
  useEffect(() => {
    const active = document.activeElement
    if (formError && (active === document.body || active === buttonRef.current)) {
      buttonRef.current?.focus()
    }
  }, [formError])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setAttempted(true)
    setFormError(null)
    if (!emailValid || !passwordValid) {
      ;(emailValid ? passwordRef : emailRef).current?.focus()
      return
    }

    setStatus('sending')
    setButtonHovered(false)
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      })
      if (response.ok) {
        setPassword('')
        setStatus('success')
        return
      }
      setFormError(response.status === 409 ? EMAIL_TAKEN_ERROR : GENERIC_ERROR)
    } catch {
      setFormError(GENERIC_ERROR)
    }
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div style={styles.container}>
        <p ref={successRef} role="status" tabIndex={-1} style={styles.success}>
          <CheckIcon size={20} color={SUCCESS} />
          {SUCCESS_MESSAGE}
        </p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <form aria-labelledby={headingId} noValidate onSubmit={handleSubmit}>
        <h1 id={headingId} style={styles.heading}>
          Create your account
        </h1>

        <div style={twoColumns}>
          <div>
            <label htmlFor={emailId} style={styles.label}>
              Email
            </label>
            <input
              ref={emailRef}
              id={emailId}
              type="email"
              name="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              readOnly={sending}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={showEmailError}
              aria-describedby={showEmailError ? emailErrorId : undefined}
              style={styles.input}
            />
            {showEmailError && (
              <p id={emailErrorId} role="alert" style={styles.fieldError}>
                {EMAIL_ERROR}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={passwordId} style={styles.label}>
              Password
            </label>
            <input
              ref={passwordRef}
              id={passwordId}
              type="password"
              name="password"
              autoComplete="new-password"
              required
              readOnly={sending}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={showPasswordError}
              aria-describedby={showPasswordError ? `${rulesId} ${passwordErrorId}` : rulesId}
              style={styles.input}
            />
            {showPasswordError && (
              <p id={passwordErrorId} role="alert" style={styles.fieldError}>
                {PASSWORD_ERROR}
              </p>
            )}
          </div>
        </div>

        <ul id={rulesId} aria-label="Password rules" style={styles.rules}>
          {PASSWORD_RULES.map((rule) => {
            const met = rule.isMet(password)
            return (
              <li key={rule.label} style={{ ...styles.rule, color: met ? TEXT : MUTED_TEXT }}>
                {met ? <CheckIcon size={14} color={SUCCESS} /> : <UnmetIcon />}
                <span style={styles.visuallyHidden}>{met ? 'Met:' : 'Not met:'}</span>
                <span>{rule.label}</span>
              </li>
            )
          })}
        </ul>

        <div style={styles.footer}>
          <button
            ref={buttonRef}
            type="submit"
            disabled={sending}
            aria-live="polite"
            onMouseEnter={() => setButtonHovered(true)}
            onMouseLeave={() => setButtonHovered(false)}
            style={{
              ...styles.button,
              background: buttonHovered ? BRAND_RED_HOVER : BRAND_RED,
              cursor: sending ? 'progress' : 'pointer',
            }}
          >
            {sending ? 'Creating account…' : 'Create account'}
          </button>
          {formError && (
            <p role="alert" style={styles.formError}>
              {formError}
            </p>
          )}
        </div>
      </form>
    </div>
  )
}
