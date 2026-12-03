# Decision coverage: method-only

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 168 | Component written as a function declaration | prompt | method | Hoisting and code style | |
| 2 | 168-306 | All UI in one component, no child or helper components | prompt | method | Parts harder to reuse or test | |
| 3 | 169-170 | Separate useState for each field | prompt | method | More setters as fields grow | |
| 4 | 242, 257 | Controlled inputs | prompt | method | Re-renders on every keystroke | |
| 5 | 171-172 | Separate in-flight and finished booleans, not one status | prompt | method | Impossible state combinations possible | |
| 6 | 173 | Any error held in one string state | prompt | method | Limits later per-field errors | State shape is hidden; the visible one-at-a-time effect is scored at 36 |
| 7 | 4-9 | Rules as a module-level array of text and check objects | prompt | method | Rules easy to add or change | |
| 8 | 5-8 | Checks take a string and use regex or length tests | prompt | method | Uniform, simple rule logic | |
| 9 | 12 | Email regex defined as a module-level constant | prompt | method | Shared, single definition | |
| 10 | 14-25 | Colors held in named module-level constants | prompt | method | Palette easier to change | |
| 11 | 27-166 | All styles in one module-level object | prompt | method | No per-render style objects | |
| 12 | 2, 166 | Style object checked with satisfies and CSSProperties | prompt | method | Catches invalid style properties | |
| 13 | 2, 176 | Submit event typed with React's SubmitEvent | prompt | method | Ties code to newer React types | |
| 14 | 269, 291 | State-dependent styles merged with object spread | prompt | method | Later styles override earlier ones | |
| 15 | 176 | Async submit handler declared inside the component | prompt | method | Closes over current state | |
| 16 | 177 | preventDefault called first | prompt | method | No page reload on any path | Nearly required in this setup, but a native form post is an alternative |
| 17 | 179-194 | Validity computed inline in the handler, not derived state | prompt | method | Validity not reusable in render | |
| 18 | 198 | Request sent with fetch and await | prompt | method | No client library features | |
| 19 | 199 | POST method | prompt | method | Must match the API | |
| 20 | 200-201 | JSON Content-Type header and JSON.stringify body | prompt | method | Must match the API | |
| 21 | 201 | Body is a flat object of form values | prompt | method | Fixes the API contract shape | |
| 22 | 202 | Catch that returns null instead of try/catch | prompt | method | Failure becomes a null response | |
| 23 | 203 | In-flight state cleared right after fetch settles | prompt | method | Single clear point on all paths | |
| 24 | 205, 210 | Optional chaining on a possibly null response | prompt | method | Null falls through safely | |
| 25 | 205-214 | Check ok first, then fall through to a generic case | prompt | method | Unknown statuses all treated alike | |
| 26 | 210 | Branch on status 409 | prompt | method | Depends on server using 409 | |
| 27 | 266-268 | Rules rendered with map, keyed by text | prompt | method | Duplicate text would break keys | |
| 28 | 269, 272, 275 | Check functions called inline during render | prompt | method | Repeated calls per rule | |
| 29 | 221, 295 | Conditional and expressions for optional elements | prompt | method | Style consistency, falsy-value risk | |
| 30 | 174, 256, 265 | Description ID generated with useId | prompt | method | No ID collisions | |
| 31 | 235, 250 | Labels associated by wrapping, not htmlFor | prompt | method | Markup shape is fixed | |
| 32 | 285-290 | Hover set directly on the element's style, no state | prompt | method | Bypasses React, no re-render | |
| 33 | 243-246, 258-261 | Input handlers written as inline arrow functions | prompt | method | New functions each render | |
| 34 | 218, 223 | Root div stays mounted, contents swapped by a conditional | prompt | method | No early-return render paths | |
| 35 | 176-194 | Validation runs on submit | prompt | outcome | Errors appear only after submitting | Prompt places validation in the handler; on-blur could technically be added too |
| 36 | 179-194 | Early returns stop at the first failure, one error at a time | prompt | outcome | People fix problems one by one | Written as a method instruction, but it controls which errors appear |
| 37 | 232 | Browser validation turned off with noValidate | prompt | outcome | Only the form's own messages appear | |
| 38 | 183 | Email is checked by a regex | prompt | outcome | Malformed addresses are rejected | |
| 39 | 191 | Failing a validation rule blocks submission | prompt | outcome | Weak values never get sent | |
| 40 | 237 | Form has an email field | prompt | outcome | Accounts are keyed by email | Only implied by the prompt's "email validation" |
| 41 | 265-280 | Validation rules are shown on screen | prompt | outcome | Requirements visible before submitting | |
| 42 | 269-277 | Each rule's status updates while typing | prompt | outcome | Live feedback on the password | Inferred from "call its check function inline during render" |
| 43 | 265-267 | Rules marked up as a ul and li list | prompt | outcome | Screen readers announce a list | Sighted users see no difference from other markup |
| 44 | 232 | Semantic form element | prompt | outcome | Enter key submits | A div with key handling could copy this |
| 45 | 235, 250 | Each input has an associated label | prompt | outcome | Accessible names, click to focus | |
| 46 | 282 | Native button element | prompt | outcome | Keyboard use and button role | A div with a role and key handlers could copy this |
| 47 | 256 | An input is linked to a description | prompt | outcome | Screen readers read the description | |
| 48 | 285-290 | Button changes on hover | prompt | outcome | Feedback for mouse users | |
| 49 | 202, 214 | Connection failure and server error share one generic path | prompt | outcome | People can't tell the causes apart | Not stated directly, but the required catch and fall-through leave no other route |
| 50 | 223-230 | Success replaces the form in the same root | prompt | outcome | Form is gone after success | Inferred from the finished state and "swap its contents" |
| 51 | 252-263 | Form has a password field | ai | outcome | Determines how accounts sign in | Prompt never names a password; "account creation" could imply one |
| 52 | 5 | Password needs at least 8 characters | ai | outcome | Decides which passwords pass | |
| 53 | 6 | Password needs an uppercase letter | ai | outcome | Decides which passwords pass | |
| 54 | 7 | Password needs a lowercase letter | ai | outcome | Decides which passwords pass | |
| 55 | 8 | Password needs a number | ai | outcome | Decides which passwords pass | |
| 56 | 12 | Email shape: text, @, domain with a dot, no spaces | ai | outcome | Decides which addresses pass | |
| 57 | 12 | Email capped at 254 characters | ai | outcome | Very long addresses are rejected | |
| 58 | 179, 183, 201, 229 | Email whitespace trimmed before checking, sending, showing | ai | outcome | Stray spaces don't cause errors | |
| 59 | 179-194 | Email checked before password, empty before invalid | ai | outcome | Decides which error shows first | |
| 60 | 180 | Empty-email message wording | ai | outcome | What people read | |
| 61 | 184 | Invalid-email message wording, with an example | ai | outcome | What people read | |
| 62 | 188 | Empty-password message wording | ai | outcome | What people read | |
| 63 | 192 | Password-rules message wording | ai | outcome | Points people to the rule list | |
| 64 | 211 | Taken-email message, suggesting sign-in | ai | outcome | Tells people what to do next | |
| 65 | 214 | Generic failure message, suggesting a retry | ai | outcome | Tells people what to do next | |
| 66 | 245, 260 | Error clears as soon as someone types | ai | outcome | Error goes before re-submitting | |
| 67 | 196 | Error clears when a request starts | ai | outcome | No stale error while waiting | |
| 68 | 284 | Button disabled during the request | ai | outcome | Prevents double submits | |
| 69 | 293 | Button text changes to "Creating account…" | ai | outcome | Shows the request is running | |
| 70 | 21, 104-107, 291 | Busy look: lighter color and progress cursor | ai | outcome | Shows the button is unavailable | Color and cursor grouped as one look; a prompt could state them separately |
| 71 | 102 | Pointer cursor on the button | ai | outcome | Mouse affordance | |
| 72 | 20, 286 | Hover color is a darker blue | ai | outcome | What mouse users see | |
| 73 | 271-273 | Rule status marks: check and circle | ai | outcome | Status not shown by color alone | |
| 74 | 128-130, 269 | Met rules turn green | ai | outcome | Quick visual confirmation | |
| 75 | 271, 274-276 | Screen readers get "Met" or "Not met" text | ai | outcome | Non-visual access to rule status | |
| 76 | 220-222 | Screen reader announcement of account creation | ai | outcome | Non-visual success feedback | |
| 77 | 296 | Errors announced with role alert | ai | outcome | Non-visual error feedback | |
| 78 | 228 | Success heading "Account created" | ai | outcome | What people read | |
| 79 | 142-151, 225-227 | Green check badge on success, hidden from screen readers | ai | outcome | Visual confirmation | |
| 80 | 229 | Success message repeats the email | ai | outcome | Confirms which address was used | |
| 81 | 136-141 | Success content centered | ai | outcome | Reads as a confirmation screen | |
| 82 | 233 | Form heading "Create your account" | ai | outcome | Names the form's purpose | |
| 83 | 228, 233 | Headings are h1 level | ai | outcome | Screen reader page structure | Could clash on a page with its own h1 |
| 84 | 236, 251 | Field labels read "Email" and "Password" | ai | outcome | What people read | |
| 85 | 293 | Button label "Create account" | ai | outcome | What people read | |
| 86 | 238 | Email input type is email | ai | outcome | Email keyboard on mobile | |
| 87 | 240 | Email autofill hint | ai | outcome | Browser offers saved emails | |
| 88 | 255 | New-password autofill hint | ai | outcome | Password managers can suggest one | Could group with 87, but a prompt could state one without the other |
| 89 | 241 | Spellcheck off on email | ai | outcome | No red underline on addresses | |
| 90 | 256, 265 | The password's description is the whole rule list | ai | outcome | Screen readers hear every rule | Prompt requires a link but not which input or text; split from 47 |
| 91 | 265-281 | Rules come before the button in DOM order | ai | outcome | Screen reader reading order | May be tied to the excluded layout, but the layout doesn't require this order |
| 92 | 14-25 | Palette: white surface, dark text, blue primary, red errors | ai | outcome | Overall look and contrast | Grouped as visual values; hover, busy, and met colors scored separately |
| 93 | 14, 17, 41-42, 82-83 | Fixed light colors, stays light in dark mode | ai | outcome | Bright form on dark systems | Partly an absence, but explicit colors make it a choice, and light-dark() was possible |
| 94 | 39-41 | Card look: border, rounded corners, surface | ai | outcome | Sets the form apart visually | |
| 95 | 37 | Form centered horizontally when the space is wider | ai | outcome | Placement at 700px wide | Width limit is forced, but centering isn't |
| 96 | 31-33 | Content centered vertically in the root | ai | outcome | Shorter success view stays centered | Could be read as fitting the container |
| 97 | 43, 84, 99 | System font stack, inherited by controls | ai | outcome | Native look, varies by device | |
| 98 | 59, 73, 101, 156 | Font weights for headings, labels, button | ai | outcome | Visual hierarchy | |
| 99 | 67-70 | Labels stacked above inputs | ai | outcome | Form scanning and layout | Could be read as part of the excluded layout |
| 100 | 93 | Button fills its column | ai | outcome | Larger click target | Could be read as part of the excluded layout |
| 101 | 80-81, 96 | Control look: gray input border, rounded corners | ai | outcome | Style and input visibility | |
| 102 | 159, 164 | Long emails wrap in the success message | ai | outcome | Long addresses don't overflow | Could be meta from the width limit, but the agent didn't report it |
| 103 | 206 | Password cleared from state on success | ai | method | Password held in memory less | |
| 104 | 12 | Length cap built into the regex with a lookahead | ai | method | One test, harder to read | A prompt-required regex doesn't require the cap to live inside it |

## Excluded

### Forced by instructions outside the prompt

- React with TypeScript, one file, default export (line 168)
- Inline `style` props as the only styling method
- The `/api/accounts` URL (line 198), and no backend
- No added dependencies
- Width limit and minimum height from the 628 by 254 screen (lines 34-36)

### Meta

- Two-column layout, with email, button, and error on the left and password and rules on the right (lines 61-66, 88-89, 115-116)
- No heading on the rules list
- Compact spacing and text sizes, including control heights (lines 38, 56-58, 64-65, 70-72, 78-79, 85, 94, 100, 109-112, 117-118, 121-122, 126, 133, 143-145, 149-150, 153-155, 160-163)
- Errors sharing the two-line space under the button, and messages kept to two lines (lines 90, 109)
- Fixed columns that don't reflow in narrower containers (line 63)
- The browser's default focus ring
- Disabled look merged from state, and visually hidden text as a style object (lines 29, 45-54); the looks and hidden text themselves are scored at 70 and 75

### Also not counted

- Things the code doesn't do: no useReducer, useEffect, useRef, context, or form library; response body not read; no htmlFor; no hardcoded IDs; no hover state
- Names: identifiers, style keys, and the `name` attributes on inputs (lines 239, 254)
- Formatting: separate `import type` line (line 2)
- No plausible consequence: `.every` for checking rules (line 191), and `[0-9]` over `\d` (line 8)
- Rule wording is scored with each rule (rows 52-55), not separately

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 104 | 50 | 54 | 48.1% |
| Outcome | 68 | 16 | 52 | 23.5% |
| Method | 36 | 34 | 2 | 94.4% |

Close calls noted: 25
