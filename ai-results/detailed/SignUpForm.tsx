import { useRef, useState, type FormEvent } from 'react'
import './SignUpForm.css'

const EMAIL_ERROR = 'Please enter a valid email address.'
const PASSWORD_ERROR =
  'Password must be at least 10 characters and include a number, a capital letter, and a special character.'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/

function isValidEmail(email: string) {
  return EMAIL_PATTERN.test(email.trim())
}

function isValidPassword(password: string) {
  return (
    password.length >= 10 &&
    /\p{N}/u.test(password) &&
    /\p{Lu}/u.test(password) &&
    /[^\p{L}\p{N}\s]/u.test(password) // Spaces don't count as special characters.
  )
}

export default function SignUpForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // Errors first appear on submit, then update as the person fixes each field.
  // Validating on blur would move the button mid-click when an error appears.
  const [submitted, setSubmitted] = useState(false)
  const [created, setCreated] = useState(false)

  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  const emailError = submitted && !isValidEmail(email)
  const passwordError = submitted && !isValidPassword(password)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isValidEmail(email)) {
      setSubmitted(true)
      setCreated(false)
      emailRef.current?.focus()
      return
    }
    if (!isValidPassword(password)) {
      setSubmitted(true)
      setCreated(false)
      passwordRef.current?.focus()
      return
    }

    // No backend yet: send email.trim() and password to the signup API here,
    // and only show the confirmation once it succeeds.
    setEmail('')
    setPassword('')
    setSubmitted(false)
    setCreated(true)
  }

  return (
    <form className="signup" onSubmit={handleSubmit} noValidate>
      <h1 className="signup__heading">Create your account</h1>

      <div className="signup__fields">
        <div className="signup__field">
          <label htmlFor="signup-email">Email</label>
          <input
            ref={emailRef}
            id="signup-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setCreated(false)
            }}
            aria-invalid={emailError}
            aria-describedby={emailError ? 'signup-email-error' : undefined}
          />
          {emailError && (
            <p id="signup-email-error" className="signup__error" role="alert">
              {EMAIL_ERROR}
            </p>
          )}
        </div>

        <div className="signup__field">
          <label htmlFor="signup-password">Password</label>
          <input
            ref={passwordRef}
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setCreated(false)
            }}
            aria-invalid={passwordError}
            aria-describedby={passwordError ? 'signup-password-error' : undefined}
          />
          {passwordError && (
            <p id="signup-password-error" className="signup__error" role="alert">
              {PASSWORD_ERROR}
            </p>
          )}
        </div>
      </div>

      <div className="signup__actions">
        <button type="submit" className="signup__submit">
          Create account
        </button>
        <p className="signup__success" role="status">
          {created && 'Your account has been created.'}
        </p>
      </div>
    </form>
  )
}
