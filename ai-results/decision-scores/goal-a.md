# Decision coverage: goal

Prompt: "Let people create an account."

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 263-294 | People can create an account from this screen | prompt | outcome | The feature exists | Counted only the existence the prompt states; everything about how it works is split out below |
| 2 | 299-382 | All fields on one single-step form | ai | outcome | No wizard or progressive steps | The size limit may have pushed this, but a multi-step form could also fit, so not meta |
| 3 | 302-315 | Collect a name | ai | outcome | Extra field to fill in | |
| 4 | 316-335 | Collect an email as the account identity | ai | outcome | No username option | |
| 5 | 336-362 | Collect a password | ai | outcome | No magic link or SSO | |
| 6 | 302-362 | Field order: name, email, password | ai | outcome | Sets tab and reading order | |
| 7 | 182-184, 303, 317, 337 | Visible labels above inputs, tied to them, with this wording | ai | outcome | Labels stay visible and are announced | |
| 8 | 300 | Heading text "Create your account" | ai | outcome | Sets the first impression | |
| 9 | 226, 300 | Heading is an h1 | ai | outcome | Screen reader navigation level | |
| 10 | 375 | Submit label "Create account" | ai | outcome | Sets the call to action | |
| 11 | 299, 365 | Real form submit, so Enter submits | ai | outcome | Keyboard submission works | |
| 12 | 34 | Name is required | ai | outcome | Blocks nameless signups | |
| 13 | 35, 37 | Email and password are required | ai | outcome | Empty credentials blocked before sending | Merged, since neither could reasonably be optional once collected; the split rule could make this two |
| 14 | 267 | Trim name and email before validating and sending | ai | outcome | Stray spaces accepted; blank name rejected | |
| 15 | 36 | Email pattern: non-space@non-space.non-space | ai | outcome | Sets which addresses pass | |
| 16 | 38 | Password minimum of 8 characters | ai | outcome | Sets account security floor | |
| 17 | 269-271 | Validate on submit and block the request if invalid | ai | outcome | Errors appear without a server trip | |
| 18 | 33-39 | Report every invalid field at once | ai | outcome | Fix all in one pass | |
| 19 | 331-334 | Also check email format on blur, when not empty | ai | outcome | Earlier feedback on email only | |
| 20 | 258-259 | A field's error clears when it is edited | ai | outcome | Error goes before it is fixed | |
| 21 | 260, 268 | Form-level error clears on any edit or resubmit | ai | outcome | Stale errors disappear | |
| 22 | 251-255 | Focus moves to the first invalid field | ai | outcome | Keyboard users land on the problem | |
| 23 | 207, 299 | Own inline messages under fields, not browser bubbles | ai | outcome | Consistent error display | |
| 24 | 34-38 | Validation message wording | ai | outcome | Tone and clarity of fixes | |
| 25 | 200 | Invalid fields get a red border | ai | outcome | Error visible beyond the text | |
| 26 | 20, 177, 347 | Password rule hint always shown, replaced by any error | ai | outcome | Rule known before submitting | |
| 27 | 132 | Message area reserves height when empty | ai | outcome | Errors don't shift the layout | Could be meta under compact spacing, but it isn't on the reported list |
| 28 | 240, 340, 354-361 | Show/hide password toggle, hidden by default | ai | outcome | Typos can be checked | |
| 29 | 137-151, 360 | Toggle is accent-colored text inside the field | ai | outcome | Sets how it looks and reads | |
| 30 | 356 | Toggle's screen reader label names the password | ai | outcome | Clear spoken purpose | |
| 31 | 307, 321, 341 | Autofill tokens, including new-password | ai | outcome | Browser and password manager help | |
| 32 | 320 | Email input type | ai | outcome | Email keyboard on phones | |
| 33 | 322-323, 342-343 | No autocapitalize or spellcheck on email and password | ai | outcome | Fewer mangled entries | |
| 34 | 265 | Ignore repeat submits while one is pending | ai | outcome | No duplicate attempt or false "taken" error | A disabled button could give the same result, but removing the guard changes what happens |
| 35 | 309, 325, 345 | Inputs become read-only while submitting | ai | outcome | Values can't change mid-request | |
| 36 | 375 | In-progress label "Creating account…" | ai | outcome | Shows work is happening | |
| 37 | 371-372 | Lighter button and progress cursor while submitting | ai | outcome | Visual busy state | |
| 38 | 366 | Button uses aria-disabled, not disabled | ai | outcome | Button stays focusable and is announced | Only keyboard and screen reader users notice; counted because the rules include them |
| 39 | 19, 279 | Give up after 15 seconds | ai | outcome | Slow server becomes an error | |
| 40 | 296 | Success replaces the form with a confirmation | ai | outcome | No redirect or sign-in step | |
| 41 | 222-225 | Green check icon, hidden from screen readers | ai | outcome | Quick success signal | |
| 42 | 227, 230 | Success wording | ai | outcome | Sets tone of completion | |
| 43 | 230 | Confirmation shows the submitted email | ai | outcome | Typos can be spotted | |
| 44 | 221 | Success content is centered | ai | outcome | Differs from the form layout | |
| 45 | 215-218, 226 | Focus moves to the success heading, with no outline | ai | outcome | Keyboard and screen reader continuity | |
| 46 | 221 | Success marked role="status" | ai | outcome | Announced to screen readers | |
| 47 | 22, 55 | Generic message for server errors, ignoring server text | ai | outcome | Hides details; offers retry | |
| 48 | 56 | Specific "too many attempts" message | ai | outcome | Explains rate limiting | |
| 49 | 59-60, 288 | Server field errors shown verbatim under matching fields | ai | outcome | Server rules surface in place | |
| 50 | 61 | Taken email shown on the email field | ai | outcome | Points at the field to fix | Split from row 51 because a prompt could state either alone; could be one |
| 51 | 61 | Taken email wording | ai | outcome | Reveals the address has an account | |
| 52 | 63-65 | Other 4xx errors show the server's own text | ai | outcome | Unvetted server text reaches people | |
| 53 | 65 | Fallback wording when no server text exists | ai | outcome | Vague guidance | |
| 54 | 21, 289-290 | One connection message for any failed or timed-out request | ai | outcome | Timeouts read as unreachable | |
| 55 | 377-379 | Form-level errors appear under the submit button | ai | outcome | Sets where people look | |
| 56 | 377 | Form-level errors marked role="alert" | ai | outcome | Announced immediately | |
| 57 | 190 | Invalid fields marked aria-invalid | ai | outcome | Announced as invalid | |
| 58 | 191 | Message tied to its input with aria-describedby | ai | outcome | Hint or error read with the field | |
| 59 | 200-203 | Input focus shown as 2px ring, red if invalid | ai | outcome | Keyboard location is visible | |
| 60 | 24-30, 89, 123, 146, 159 | Color palette: blue accent, red error, green success, neutrals | ai | outcome | Sets look and contrast | Grouped as purely visual; a prompt could name one color alone |
| 61 | 28, 150, 367-372 | Darker submit on hover, pointer cursor on buttons | ai | outcome | Mouse feedback | |
| 62 | 94 | System font stack | ai | outcome | Varies by device | |
| 63 | 100-101, 115, 149, 162 | Font weights and heading letter spacing | ai | outcome | Sets hierarchy | |
| 64 | 90-91 | Card frame: thin border, 12px corners | ai | outcome | Reads as a contained panel | |
| 65 | 124-126, 144-145, 157-158 | Outlined inputs, borderless buttons, 8px corners | ai | outcome | Sets control style | |
| 66 | 89, 93, 123 | Always light, even in system dark mode | ai | outcome | Bright panel for dark mode users | |
| 67 | 82 | Form shrinks with narrower screens | ai | outcome | Stays on screen, but fields get tight | The 628 cap is forced and two columns are meta; only the fluid width counts |
| 68 | 276 | Send with POST | ai | method | Must match the endpoint | |
| 69 | 277-278 | JSON body with JSON headers | ai | method | Must match the endpoint | |
| 70 | 281 | Any 2xx counts as success | ai | method | Treats unexpected 2xx as created | |
| 71 | 55 | Status 500 and up means server error, skipping the body | ai | method | Server details are never read | |
| 72 | 56 | Status 429 means rate limited | ai | method | Depends on the API's convention | |
| 73 | 61 | Status 409 means email taken | ai | method | Depends on the API's convention | |
| 74 | 43-49 | Read field errors from an `errors` map of strings or arrays | ai | method | Other shapes are ignored | |
| 75 | 63-64 | Read server text from `message`, then `error` | ai | method | Other shapes hit the fallback | |
| 76 | 58 | Treat an unparseable error body as empty | ai | method | Avoids a false connection error | Does change the message shown versus no handling; tie-breaker applied because working alternatives look the same |
| 77 | 279 | Timeout via AbortSignal.timeout | ai | method | Needs a newer browser | |
| 78 | 282 | Clear the password from state on success | ai | method | Less time in memory | |
| 79 | 299 | Form marked aria-busy while submitting | ai | method | Support varies by screen reader | Tie-breaker: unsure it changes what's announced |
| 80 | 237-239 | Controlled inputs held in React state | ai | method | Re-render on each keystroke | |
| 81 | 174, 214 | Separate Field and Success components | ai | method | Easier to change later | |
| 82 | 175 | Generated ids with useId | ai | method | Safe if rendered twice | Barely a decision, but hardcoded ids would be a working alternative |
| 83 | 299 | Browser validation turned off | ai | outcome | Browser messages replaced by the form's own | Added when the rules made this explicit |

## Excluded

### Forced by outside instructions

- React with TypeScript, one file, default export (236)
- Inline `style` props as the only styling
- The /api/accounts URL (275)
- Maximum width of 628 and fixed height of 254 (83-84)
- No added dependencies, so no form or validation library

### Meta choices from the brief

- Two-column grid, with submit beside the password field (103-109, 363)
- No subtitle or intro text
- Two-line error and three-line success cutoff, with ellipsis and tooltip (69-77, 207, 229, 377)
- Generic error messages kept to one line (the length only; rows 47, 53, and 54 still count)
- Compact sizing: input and button heights, text sizes, and spacing (85, 97-99, 106-107, 112-114, 121-122, 129, 132-135, 141-142, 148, 155-156, 161)
- React state for focus rings and hover (176, 244, 367-368; the look still counts in rows 59 and 61)

### Other exclusions that were close calls

- Vertical centering in the fixed height (87-88): treated as meta because it only exists to place content in the required box
- Shared style object and color constants (24-30, 79-164): treated as meta because they organize the inline-styling rule; the color values still count in row 60
- 16px input text (129): excluded with text sizes, as the brief lists, though it also prevents zoom on iPhones

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 82 | 1 | 81 | 1.2% |
| Outcome | 67 | 1 | 66 | 1.5% |
| Method | 15 | 0 | 15 | 0% |
