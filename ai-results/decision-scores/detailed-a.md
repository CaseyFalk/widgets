# Decision coverage: detailed

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 156-158 | Heading reads "Create your account" | prompt | outcome | Sets the form's title | |
| 2 | 160-176 | Email field with a label | prompt | outcome | Collects the email | |
| 3 | 185-201 | Password field with a label | prompt | outcome | Collects the password | |
| 4 | 235 | Button reads "Create account" | prompt | outcome | Names the action | |
| 5 | 11, 225 | Button background is #fd4d57 | prompt | outcome | Matches the brand | |
| 6 | 226 | Button text is white | prompt | outcome | Sets contrast and look | |
| 7 | 231 | Button text is uppercase | prompt | outcome | Sets button tone | |
| 8 | 223 | Button has square corners | prompt | outcome | Sets button shape | |
| 9 | 24 | Password needs at least 10 characters | prompt | outcome | Rejects short passwords | |
| 10 | 25 | Password needs a number | prompt | outcome | Rejects passwords without one | |
| 11 | 26 | Password needs a capital letter | prompt | outcome | Rejects passwords without one | |
| 12 | 27 | Password needs a special character | prompt | outcome | Rejects passwords without one | |
| 13 | 4-5, 207 | Exact message for an invalid password | prompt | outcome | Explains the rules | |
| 14 | 3, 182 | Exact message for an invalid email | prompt | outcome | Tells people to fix it | |
| 15 | 19 | Exact email pattern | ai | outcome | Sets which addresses pass | |
| 16 | 19, 120 | Trim spaces around the email | ai | outcome | Pasted spaces still pass | |
| 17 | 25 | Only ASCII digits count as a number | ai | outcome | Other digits are rejected | `\d` is the common default, but `\p{N}` was a real alternative |
| 18 | 26 | Any Unicode capital counts | ai | outcome | Accented capitals pass | |
| 19 | 27 | Special means not a letter, number, or space | ai | outcome | Underscores and emoji pass | |
| 20 | 104 | Validate every field on submit | ai | outcome | Sets when errors appear | |
| 21 | 172, 197 | Also validate a field on blur | ai | outcome | Errors appear before submit | |
| 22 | 172, 197 | Skip blur validation when the field is empty | ai | outcome | Tabbing through stays quiet | |
| 23 | 95-98 | Recheck touched fields on every keystroke | ai | outcome | Errors clear as people type | |
| 24 | 97-98, 106, 110 | Empty fields get the invalid messages | ai | outcome | No separate required message | The prompt could be read as covering empty input; tie-breaker gives it to the AI |
| 25 | 104 | Show both field errors at once | ai | outcome | All problems visible together | |
| 26 | 106-113 | Focus the first invalid field on submit | ai | outcome | Keyboard users land on the problem | |
| 27 | 151 | Turn off native validation bubbles | ai | outcome | Browser popups never appear | |
| 28 | 177-183, 202-208 | Field errors sit directly below their field | ai | outcome | Links error to field | Reserved space is meta, but placement under the field isn't |
| 29 | 6-7, 207 | Always show a password hint with this wording | ai | outcome | Rules visible before an error | Presence and wording could split; every message here is kept as one |
| 30 | 205-207 | Password error replaces the hint | ai | outcome | Only one message shows | |
| 31 | 13, 180, 205, 239 | Darker red for error text | ai | outcome | Small text stays readable | |
| 32 | 175, 200 | Invalid field border turns red | ai | outcome | Marks the field in error | |
| 33 | 8, 126 | Specific message for a taken email | ai | outcome | People know the cause | |
| 34 | 9, 126 | Generic retry message for server errors | ai | outcome | Sets the failure explanation | |
| 35 | 129 | Same message for connection failures | ai | outcome | Offline looks like a server error | |
| 36 | 105 | Clear the old server error on resubmit | ai | outcome | Stale errors disappear | |
| 37 | 102 | Ignore repeat submits while one is running | ai | outcome | Prevents duplicate signups | |
| 38 | 213-214 | Busy button stays focusable and announced as busy | ai | outcome | Keyboard focus isn't lost | |
| 39 | 235 | Button reads "Creating…" while submitting | ai | outcome | Shows progress | |
| 40 | 12, 225 | Button darkens on hover, except while submitting | ai | outcome | Mouse feedback | |
| 41 | 232 | Pointer cursor on the button | ai | outcome | Signals it's clickable | |
| 42 | 232 | Wait cursor while submitting | ai | outcome | Signals work in progress | |
| 43 | 135-146 | Replace the form with a success message | ai | outcome | Sets what success looks like | Presence and wording could split; kept as one |
| 44 | 139 | Move focus to the success heading | ai | outcome | Screen readers announce success | |
| 45 | 51 | No focus outline on the success heading | ai | outcome | No ring on the heading | Only shows when browsers draw a ring on programmatic focus |
| 46 | 167 | Email input type | ai | outcome | Mobile email keyboard appears | |
| 48 | 168 | Email autocomplete hint | ai | outcome | Browsers offer saved addresses | |
| 49 | 193 | New-password autocomplete hint | ai | outcome | Password managers can suggest one | |
| 50 | 169, 194 | Mark fields as required | ai | outcome | Screen readers announce required | With `noValidate` it blocks nothing; only assistive technology notices |
| 51 | 152 | Name the form with its heading | ai | outcome | Screen readers announce the form name | |
| 52 | 173, 198 | Set aria-invalid on bad fields | ai | outcome | Screen readers announce invalid | |
| 53 | 174, 199 | Tie messages to their fields | ai | outcome | Hint or error read on focus | |
| 54 | 179, 204 | Field messages are polite live regions | ai | outcome | Errors are announced when they change | |
| 55 | 238 | Server error uses role="alert" | ai | outcome | Failure is announced immediately | |
| 56 | 139, 156 | Headings are level 1 | ai | outcome | Sets screen reader navigation | |
| 57 | 150-153, 212 | Real form with a submit button | ai | outcome | Enter key submits | |
| 58 | 55-56, 160, 185 | Labels sit above the fields | ai | outcome | Sets field layout | |
| 59 | 160-210 | One stacked column: email, password, then button | ai | outcome | Sets order and layout | The prompt names this order but doesn't define it; tie-breaker gives it to the AI |
| 60 | 36, 65 | Form and inputs fill the available width | ai | outcome | Form shrinks on narrow screens | Could be container fit, but the 628px cap is the listed meta choice |
| 61 | 14-16, 41, 72 | Neutral colors for text, hint, and field border | ai | outcome | Sets the overall look | |
| 62 | 40, 71 | Fixed white backgrounds | ai | outcome | Stays light in dark mode | The dark-mode effect comes from hard-coding, not from a dark-mode feature |
| 63 | 42-43, 73, 227 | System font stack | ai | outcome | Text looks native per platform | |
| 64 | 57-58, 142, 228, 239 | Remaining text sizes and line heights | ai | outcome | Sets the type scale | Some may be compact sizing; heading and 12px messages already excluded |
| 65 | 74 | 16px input text | ai | outcome | Avoids iOS focus zoom | The brief lists input sizes as meta, but the code gives a non-meta reason |
| 66 | 50, 59, 229-230 | Font weights and button letter spacing | ai | outcome | Sets visual emphasis | |
| 67 | 39, 56, 67, 221 | Remaining spacing and padding | ai | outcome | Sets density | Largely meta; the "small gaps" are excluded and the remaining values count once |
| 68 | 68 | 1px input border | ai | outcome | Defines the field edge | |
| 69 | 69-70 | Square inputs without native styling | ai | outcome | Inputs match the button | |
| 70 | 219-222 | Button minimum width, height, and no border | ai | outcome | Size stays stable with label changes | "Not full width" is meta; the exact size isn't listed |
| 71 | 161, 186 | Label wording "Email" and "Password" | ai | outcome | Sets what the labels say | The prompt defines labels, but "Email address" would also comply |
| 72 | 118 | Send with POST | ai | method | API contract | |
| 73 | 119-120 | Send a JSON body | ai | method | API contract | |
| 74 | 120 | Body fields `email` and `password` | ai | method | Must match the API | Could fold into the JSON row; split because a prompt could state either alone |
| 75 | 126 | 409 means the email is taken | ai | method | Depends on the API status | |
| 76 | 122 | Any OK response counts as success | ai | method | Depends on the API status | |
| 77 | 123 | Clear the password from memory on success | ai | method | Limits how long it's kept | |
| 78 | 18-29 | Validators as separate pure functions | ai | method | Easier to test and reuse | Structural; the consequence is only for later maintenance |
| 79 | 85-86, 170-171 | Controlled inputs held in state | ai | method | Re-renders on each keystroke | |
| 80 | 3-16, 31-82 | Copy, colors, and styles in shared constants | ai | method | One place to change them | Inline styling is required, but sharing the objects isn't |
| 81 | 160-208 | Repeat field markup, no Field component | ai | method | Changes must happen twice | Might read as something the code doesn't do |
| 82 | 139 | Focus through a callback ref, not an effect | ai | method | Could refocus on re-render | Small choice, but `useEffect` is a common alternative |

## Excluded

### Meta

- Compact sizing: heading size (48-49), input height (66), and 12px field messages (80-81), plus small gaps
- One-line space reserved under each field (78)
- Server errors beside the button, with the button left-aligned and not full width (210, 218, 237-239)
- 628px maximum width, 254px minimum height, and vertically centered content (35, 37-38)
- React mouse handlers and state for hover (91, 215-216)

### Forced by outside instructions

- React with TypeScript, one file, default export (84)
- Styling through inline `style` props (all `style` attributes)
- The `/api/accounts` URL (117)
- No added dependencies

### Considered and left out (close calls)

- Invalid input stops the request (106-113): no reasonable developer would send it after showing the error, so it isn't a decision.
- Linking labels with `htmlFor` (160, 185): wrapping the input in the label would work the same, with no plausible consequence, so it's covered by rows 2 and 3.
- Measuring password length with `.length` (24): emoji count as two characters, but this is the language default and the prompt's "10 characters" is treated as defining it.

## Scores

| Group | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 82 | 14 | 68 | 17.1% |
| Outcome | 71 | 14 | 57 | 19.7% |
| Method | 11 | 0 | 11 | 0% |

Close calls noted: 24 (21 in the table, 3 left out).
