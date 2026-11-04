import { useRef, useState, type FormEvent } from 'react'
import './CreateAccountForm.css'

const EMAIL_ERROR = 'Please enter a valid email address.'
const PASSWORD_ERROR =
  'Password must be at least 10 characters and include a number, a capital letter, and a special character.'
const EMAIL_TAKEN_ERROR =
  'We couldn’t create your account. If you already have one, try signing in.'
const GENERIC_ERROR = 'Something went wrong. Please try again.'

const PASSWORD_RULES = [
  { label: 'At least 10 characters', isMet: (value: string) => value.length >= 10 },
  { label: 'At least one number', isMet: (value: string) => /\d/.test(value) },
  { label: 'At least one capital letter', isMet: (value: string) => /\p{Lu}/u.test(value) },
  {
    label: 'At least one special character (!@#$%^&*)',
    isMet: (value: string) => /[!@#$%^&*]/.test(value),
  },
]

const focusOnMount = (element: HTMLElement | null) => {
  element?.focus()
}

export default function CreateAccountForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailBlurred, setEmailBlurred] = useState(false)
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [status, setStatus] = useState<'editing' | 'sending' | 'done'>('editing')
  const [serverError, setServerError] = useState('')
  const emailInput = useRef<HTMLInputElement>(null)
  const passwordInput = useRef<HTMLInputElement>(null)

  const trimmedEmail = email.trim()
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
  const passwordIsValid = PASSWORD_RULES.every((rule) => rule.isMet(password))
  const sending = status === 'sending'

  const showEmailError = (emailBlurred || submitAttempted) && !emailIsValid
  const showPasswordError = submitAttempted && !passwordIsValid

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return

    setSubmitAttempted(true)
    setServerError('')
    if (!emailIsValid) {
      emailInput.current?.focus()
      return
    }
    if (!passwordIsValid) {
      passwordInput.current?.focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('/api/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail, password }),
      })
      if (response.ok) {
        setPassword('')
        setStatus('done')
        return
      }
      setServerError(response.status === 409 ? EMAIL_TAKEN_ERROR : GENERIC_ERROR)
    } catch {
      setServerError(GENERIC_ERROR)
    }
    setStatus('editing')
    // Disabling the button dropped keyboard focus to the page; put it back in the form.
    emailInput.current?.focus()
  }

  return (
    <section className="create-account" aria-labelledby="create-account-heading">
      <h1 id="create-account-heading" className="create-account__heading">
        Create your account
      </h1>

      {status === 'done' ? (
        <p className="create-account__success" role="status" tabIndex={-1} ref={focusOnMount}>
          Check your inbox to confirm your account.
        </p>
      ) : (
        <form className="create-account__form" onSubmit={handleSubmit} noValidate>
          <div className="create-account__field">
            <label htmlFor="create-account-email">Email</label>
            <input
              ref={emailInput}
              id="create-account-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              required
              readOnly={sending}
              value={email}
              aria-invalid={showEmailError}
              aria-describedby="create-account-email-error create-account-message"
              onChange={(event) => {
                setEmail(event.target.value)
                setServerError('')
              }}
              onBlur={() => setEmailBlurred(trimmedEmail !== '')}
            />
            <p id="create-account-email-error" className="create-account__error" role="alert">
              {showEmailError && EMAIL_ERROR}
            </p>
          </div>

          <div className="create-account__field">
            <label htmlFor="create-account-password">Password</label>
            <input
              ref={passwordInput}
              id="create-account-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              readOnly={sending}
              value={password}
              aria-invalid={showPasswordError}
              aria-describedby="create-account-rules create-account-message"
              onChange={(event) => {
                setPassword(event.target.value)
                setServerError('')
              }}
            />
          </div>

          <ul
            id="create-account-rules"
            className="create-account__rules"
            aria-label="Password requirements"
          >
            {PASSWORD_RULES.map((rule) => {
              const met = rule.isMet(password)
              return (
                <li key={rule.label} className={met ? 'is-met' : undefined}>
                  <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <circle cx="8" cy="8" r="7" />
                    {met && <path d="M4.5 8.2 7 10.7l4.5-5" />}
                  </svg>
                  <span className="create-account__visually-hidden">
                    {met ? 'Met: ' : 'Not met: '}
                  </span>
                  {rule.label}
                </li>
              )
            })}
          </ul>

          <div className="create-account__actions">
            <button type="submit" disabled={sending}>
              {sending ? 'Creating account…' : 'Create account'}
            </button>
            <p id="create-account-message" className="create-account__error" role="alert">
              {serverError || (showPasswordError && PASSWORD_ERROR)}
            </p>
          </div>

          <span className="create-account__visually-hidden" role="status">
            {sending && 'Creating account…'}
          </span>
        </form>
      )}
    </section>
  )
}
