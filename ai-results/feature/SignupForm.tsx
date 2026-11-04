import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './SignupForm.css'

export type SignupValues = { email: string; password: string }

type SignupFormProps = {
  /** Creates the account. Reject to show the "try again" message. */
  onSubmit: (values: SignupValues) => Promise<void>
}

type Status = 'idle' | 'pending' | 'failed' | 'success'

// Unicode-aware, so "É" counts as uppercase and "٣" counts as a number.
const PASSWORD_RULES = [
  {
    label: 'At least 8 characters',
    fix: 'Use at least 8 characters',
    isMet: (password: string) => [...password].length >= 8,
  },
  {
    label: 'One uppercase letter',
    fix: 'Add an uppercase letter',
    isMet: (password: string) => /\p{Lu}/u.test(password),
  },
  {
    label: 'One lowercase letter',
    fix: 'Add a lowercase letter',
    isMet: (password: string) => /\p{Ll}/u.test(password),
  },
  {
    label: 'One number',
    fix: 'Add a number',
    isMet: (password: string) => /\p{Nd}/u.test(password),
  },
]

function getEmailError(email: string) {
  if (!email) return 'Enter your email address'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Enter a valid email, like name@example.com'
  }
  return ''
}

// Names only the first unmet rule, so the message always fits on one line.
function getPasswordError(password: string) {
  if (!password) return 'Enter a password'
  return PASSWORD_RULES.find((rule) => !rule.isMet(password))?.fix ?? ''
}

// Defined once so React only calls it on mount, not on every re-render.
function focusOnMount(element: HTMLElement | null) {
  element?.focus()
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path
        d="M4.5 8.3 7 10.8l4.5-5"
        fill="none"
        stroke="var(--pine)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RingIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="6.75" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function SignupForm({ onSubmit }: SignupFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordVisible, setPasswordVisible] = useState(false)
  // Errors stay hidden until a field has been filled and left, or the form submitted.
  const [emailChecked, setEmailChecked] = useState(false)
  const [passwordChecked, setPasswordChecked] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  const emailInput = useRef<HTMLInputElement>(null)
  const passwordInput = useRef<HTMLInputElement>(null)

  const trimmedEmail = email.trim()
  const emailError = emailChecked ? getEmailError(trimmedEmail) : ''
  const passwordError = passwordChecked ? getPasswordError(password) : ''
  const pending = status === 'pending'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    setEmailChecked(true)
    setPasswordChecked(true)
    setPasswordVisible(false)

    if (getEmailError(trimmedEmail)) {
      emailInput.current?.focus()
      return
    }
    if (getPasswordError(password)) {
      passwordInput.current?.focus()
      return
    }

    setStatus('pending')
    try {
      await onSubmit({ email: trimmedEmail, password })
      setStatus('success')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'success') {
    return (
      <section className="signup signup--done">
        <span className="signup__done-icon">
          <CheckIcon />
        </span>
        <h1
          className="signup__title"
          tabIndex={-1}
          ref={focusOnMount}
          aria-describedby="signup-done-email"
        >
          Account created
        </h1>
        <p className="signup__done-email" id="signup-done-email" title={trimmedEmail}>
          Signed up as {trimmedEmail}
        </p>
      </section>
    )
  }

  return (
    <section className="signup" aria-labelledby="signup-title">
      <div className="signup__panel">
        <h1 className="signup__title" id="signup-title">
          Create your account
        </h1>
        <div id="signup-password-rules">
          <p className="signup__rules-title">Your password needs</p>
          <ul className="signup__rules">
            {PASSWORD_RULES.map((rule) => {
              const met = rule.isMet(password)
              const missing = !met && passwordChecked
              return (
                <li
                  key={rule.label}
                  className={`signup__rule${met ? ' is-met' : ''}${missing ? ' is-missing' : ''}`}
                >
                  {met ? <CheckIcon /> : <RingIcon />}
                  {rule.label}
                  <span className="signup__sr-only">{met ? ' (met)' : ' (not met)'}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <form className="signup__form" aria-labelledby="signup-title" onSubmit={handleSubmit} noValidate>
        <div className="signup__field">
          <label htmlFor="signup-email">Email</label>
          <input
            ref={emailInput}
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            readOnly={pending}
            value={email}
            aria-invalid={Boolean(emailError)}
            aria-describedby="signup-email-error"
            onChange={(event) => {
              setEmail(event.target.value)
              if (status === 'failed') setStatus('idle')
            }}
            onBlur={() => {
              if (trimmedEmail) setEmailChecked(true)
            }}
          />
          <p className="signup__error" id="signup-email-error" aria-live="polite">
            {emailError}
          </p>
        </div>

        <div className="signup__field">
          <label htmlFor="signup-password">Password</label>
          <div className="signup__password">
            <input
              ref={passwordInput}
              id="signup-password"
              name="password"
              type={passwordVisible ? 'text' : 'password'}
              autoComplete="new-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
              readOnly={pending}
              value={password}
              aria-invalid={Boolean(passwordError)}
              aria-describedby="signup-password-error signup-password-rules"
              onChange={(event) => {
                setPassword(event.target.value)
                if (status === 'failed') setStatus('idle')
              }}
              onBlur={() => {
                if (password) setPasswordChecked(true)
              }}
            />
            <button
              className="signup__toggle"
              type="button"
              aria-label={passwordVisible ? 'Hide password' : 'Show password'}
              // Keeps focus in the input, so peeking doesn't count as leaving the field.
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setPasswordVisible((visible) => !visible)}
            >
              {passwordVisible ? 'Hide' : 'Show'}
            </button>
          </div>
          <p className="signup__error" id="signup-password-error" aria-live="polite">
            {passwordError}
          </p>
        </div>

        <button className="signup__submit" type="submit" aria-disabled={pending}>
          {pending ? 'Creating account…' : 'Create account'}
        </button>
        <p className="signup__error signup__error--form" role="alert">
          {status === 'failed' ? 'Couldn’t create your account. Please try again.' : ''}
        </p>
      </form>
    </section>
  )
}
