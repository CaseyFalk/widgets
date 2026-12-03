# Decision coverage: method-only (scorer B)

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 1 | Import CSSProperties and SubmitEvent types from React | prompt | method | Type source fixed | |
| 2 | 3 | Exact email pattern: something@something.something, no spaces | ai | outcome | Sets accepted addresses | Prompt only requires a simple regex; the exact shape is still the AI's |
| 3 | 3-5 | Patterns written as regular expressions | prompt | method | Check style fixed | |
| 4 | 3-26 | Constants defined at module level | prompt | method | Shared across renders | |
| 5 | 4, 13 | Any-alphabet letters satisfy the letter rule (Unicode) | ai | outcome | Non-Latin passwords accepted | Split from "letter required" because a prompt could state one without the other |
| 6 | 6, 10-11 | One length constant feeds both rule text and check | ai | method | Text and check can't drift | Small structural choice; "define any constants" doesn't clearly force it |
| 7 | 6, 11 | Minimum password length of 8 | ai | outcome | Sets accepted passwords | |
| 8 | 8-15 | Rule data as array of objects with text and check | prompt | method | Rules easy to extend | |
| 9 | 10, 13-14, 288 | Checklist wording, including its title | ai | outcome | Sets how rules read | Title and rule text grouped as one purpose; could be split |
| 10 | 11, 13-14 | Checks use regex tests or length comparisons | prompt | method | Check style fixed | |
| 11 | 13 | Password must contain a letter | ai | outcome | Rejects digit-only passwords | |
| 12 | 14 | Password must contain a number | ai | outcome | Rejects letter-only passwords | |
| 13 | 17-26 | Colors kept in named constants | prompt | method | Central color edits | |
| 14 | 17-26 | Color palette: teal accent, tinted panel, red and green states | ai | outcome | Sets overall look | |
| 15 | 28-210 | All inline styles in one module-level object | prompt | method | Styles in one place | |
| 16 | 36 | Hairline border framing the form as a card | ai | outcome | Visible card edge | |
| 17 | 37, 59, 129, 149, 167, 193 | Rounded corners | ai | outcome | Softer look | |
| 18 | 41, 132, 152, 170 | System font stack, inherited by controls | ai | outcome | Font varies by OS | |
| 19 | 43-51 | Screen-reader-only text hidden using clip-path | ai | method | Hiding technique only | |
| 20 | 64, 70, 79, 90, 117, 133, 153, 160, 171, 196, 204 | Text sizes, including 16px input text | ai | outcome | Sets legibility | May overlap with "compact sizing" meta, but that list names inputs and spacing, not type |
| 21 | 66, 81, 103, 119, 134, 154, 172, 197, 206 | Font weights | ai | outcome | Sets visual hierarchy | |
| 22 | 94-96, 296 | Met rules turn green | ai | outcome | Shows progress by color | |
| 23 | 115-120 | Labels stacked above inputs | ai | outcome | Sets field reading order | |
| 24 | 137, 142-146 | Toggle sits inside the password input, at right | ai | outcome | Saves a separate control row | Not on the meta list, though the size limit may have influenced it |
| 25 | 139-141, 328, 356 | Invalid inputs get a red border | ai | outcome | Marks the problem field | |
| 26 | 155, 173 | Pointer cursor on buttons | ai | outcome | Mouse affordance | |
| 27 | 105-108, 379-391 | Submit button spans the full column width | ai | outcome | Larger click target | Comes from flex stretch; not listed as meta |
| 28 | 175-178, 388 | Busy submit button dims and shows progress cursor | ai | outcome | Signals work in progress | |
| 29 | 180-187, 272 | Success content centered across the whole card | ai | outcome | Sets success layout | |
| 30 | 189-199, 273-275 | Green circle with check mark on success | ai | outcome | Clear visual confirmation | |
| 31 | 210 | Style object checked with satisfies | prompt | method | Type-checks CSS properties | |
| 32 | 212 | Component written as a function declaration | prompt | method | Declaration form fixed | |
| 33 | 212-400 | Single component with no child or helpers | prompt | method | One long function | Partly an absence, but the single-component structure is real code |
| 34 | 213-220 | Each piece of data in its own useState | prompt | method | Many small states | |
| 35 | 215-217 | Error states: strings for email and form, boolean for password | ai | method | Password copy lives in JSX | |
| 36 | 217-220 | Progress and status flags as separate booleans | prompt | method | Impossible combinations possible | |
| 37 | 222-225 | IDs generated with useId | prompt | method | No ID collisions | |
| 38 | 227 | Async submit function declared inside component | prompt | method | Closes over state | |
| 39 | 227 | Submit handler typed with SubmitEvent | prompt | method | Event type fixed | |
| 40 | 227-242 | Validate on submit only, not on blur | ai | outcome | Sets when errors appear | |
| 41 | 228 | preventDefault called first | prompt | method | Handler order fixed | |
| 42 | 229 | Ignore repeat submits while one is in flight | ai | outcome | Prevents duplicate requests | |
| 43 | 232-233 | Validity computed inline in the handler | prompt | method | No derived state | |
| 44 | 235 | Clear old form error on each new attempt | ai | outcome | Removes stale message | |
| 45 | 236 | Invalid email message wording, with example | ai | outcome | Guides the correction | |
| 46 | 236-237 | Report email and password problems together | ai | outcome | Fix everything in one pass | |
| 47 | 240 | Focus moves to the first invalid field | ai | outcome | Keyboard and screen reader help | |
| 48 | 240, 256 | Find inputs with form.querySelector by name | ai | method | Depends on name attributes | The ban on useRef narrows options, but IDs or form.elements would also work |
| 49 | 245 | Send with fetch using await | prompt | method | Request API fixed | |
| 50 | 246 | POST method | prompt | method | Request contract fixed | |
| 51 | 247 | JSON Content-Type header | prompt | method | Request contract fixed | |
| 52 | 248 | Body encoded with JSON.stringify | prompt | method | Request contract fixed | |
| 53 | 248 | Body is a flat object | prompt | method | Payload shape fixed | |
| 54 | 249 | Catch attached that returns null, no try/catch | prompt | method | Failure becomes null | |
| 55 | 250 | In-flight flag cleared right after fetch settles | prompt | method | Flag resets on all paths | |
| 56 | 252, 254 | Result inspected with optional chaining | prompt | method | Null result is safe | |
| 57 | 252 | ok checked first | prompt | method | Branch order fixed | |
| 58 | 254 | 409 treated as email taken | prompt | method | Server contract assumed | |
| 59 | 255 | Taken-email message wording, suggesting sign-in | ai | outcome | Points to next step | |
| 60 | 256 | Focus returns to email field on a 409 | ai | outcome | Speeds correction | |
| 61 | 257-260 | Separate messages for server and connection failures | ai | outcome | Clarifies what went wrong | The prompt's null catch makes this possible but doesn't require it |
| 62 | 258 | Server error message wording | ai | outcome | Invites a retry | |
| 63 | 260 | Connection error message wording | ai | outcome | Points to connection | |
| 64 | 265 | Root div always stays mounted | prompt | method | Stable render root | |
| 65 | 266-269 | Screen-reader status for creating and created | ai | outcome | Announces progress and success | |
| 66 | 267-268, 376 | Optional elements rendered with conditional and | prompt | method | Render pattern fixed | |
| 67 | 271 | Contents swapped by conditional, not early return | prompt | method | Render pattern fixed | |
| 68 | 271-279 | Success screen replaces the form | ai | outcome | Form gone after creation | |
| 69 | 276-277 | Success wording | ai | outcome | Sets confirmation tone | |
| 70 | 276, 283 | Headings are h1 | ai | outcome | Screen reader structure | |
| 71 | 278 | Success screen shows the submitted email | ai | outcome | Confirms which account | |
| 72 | 284 | Heading wording "Create your account" | ai | outcome | Names the task | |
| 73 | 286 | Intro line | ai | outcome | Sets expectations | |
| 74 | 287-307 | Password rules always visible | ai | outcome | Rules known before typing | Their placement is meta, but showing them at all is not |
| 75 | 289 | Rules in a semantic list | ai | outcome | Screen reader hears list | |
| 76 | 290 | Rules rendered by mapping the array | prompt | method | Render pattern fixed | |
| 77 | 292 | List items keyed by text | prompt | method | Keys depend on wording | |
| 78 | 293-297, 328, 353-357, 388 | State-dependent styles merged with object spread | prompt | method | Merge pattern fixed | |
| 79 | 295, 300 | Unmet rules turn red with an X after failed submit | ai | outcome | Failure points to rules | |
| 80 | 296, 300 | Rule checks called inline during render | prompt | method | Recomputed each render | |
| 81 | 296, 300 | Checklist updates live as the person types | ai | outcome | Immediate rule feedback | The prompt's inline check makes this natural, but a static list also complies |
| 82 | 300 | Status marks: circle, check, X | ai | outcome | State shown beyond color | |
| 83 | 273, 299 | Decorative marks hidden from screen readers | ai | outcome | Avoids noisy announcements | |
| 84 | 302 | Screen-reader "Met" or "Not met" prefix | ai | outcome | Status available non-visually | |
| 85 | 310 | Real form submission, so Enter submits | prompt | outcome | Keyboard submit works | Implied by SubmitEvent and preventDefault rather than stated |
| 86 | 310 | Form named by its heading | ai | outcome | Screen reader context | |
| 87 | 310 | Browser validation turned off | ai | outcome | Only custom errors appear | |
| 88 | 311-330, 336-359 | Labels wrap inputs, without htmlFor | prompt | method | Label pattern fixed | Some assistive tech handles implicit labels differently; tie-breaker gives method |
| 89 | 312, 337 | Visible labels reading "Email" and "Password" | ai | outcome | Fields identified at all times | |
| 90 | 313-329 | Form has an email field | prompt | outcome | Account tied to email | Never requested directly; implied by "the email being taken" |
| 91 | 314 | Email input uses type email | ai | outcome | Email keyboard on phones | |
| 92 | 315, 340 | Every input has a name attribute | prompt | method | Inputs identifiable | Could influence autofill; tie-breaker gives method |
| 93 | 316, 341 | Controlled input values | prompt | method | State owns values | |
| 94 | 317, 342 | Input handlers as inline arrow functions | prompt | method | Handler style fixed | |
| 95 | 319, 344 | Field error clears on edit | ai | outcome | Error leaves while fixing | |
| 96 | 320, 345 | Form error clears on edit | ai | outcome | Stale message removed | |
| 97 | 322 | Email autocomplete | ai | outcome | Browser can fill email | |
| 98 | 323, 348 | Spellcheck off on both fields | ai | outcome | No squiggles on values | |
| 99 | 324, 349 | Inputs marked required | ai | outcome | Screen readers announce required | With validation off, only assistive tech notices; still changes what they hear |
| 100 | 325, 350 | Inputs read-only during submission | ai | outcome | Values can't change mid-request | |
| 101 | 326, 351 | aria-invalid on invalid inputs | ai | outcome | Screen readers announce invalid | |
| 102 | 327, 352 | Error messages linked with aria-describedby | ai | outcome | Error read with field | |
| 103 | 331, 375, 392 | Errors shown per field, plus a separate form message | ai | outcome | Problem shown by location | The reserved slots are meta; per-field messaging itself is not |
| 104 | 331, 375, 392 | Messages announced using role alert | ai | outcome | Errors read immediately | |
| 105 | 338-359 | Form has a password field | ai | outcome | Sets credential type | The prompt's rule data never names passwords, so the tie-breaker gives AI |
| 106 | 339 | Password masked by default | ai | outcome | Hides typed value | |
| 107 | 339, 360-373 | Show and hide password toggle | ai | outcome | Lets people check typing | |
| 108 | 347 | new-password autocomplete | ai | outcome | Password managers can suggest | Could be grouped with 97 as autofill; split because a prompt could state one alone |
| 109 | 352 | Rules linked to password input as description | ai | outcome | Rules read with field | |
| 110 | 362 | Toggle's "Show password" and "Hide password" accessible names | ai | outcome | Clear screen reader label | |
| 111 | 364-369, 382-387 | Hover styles set directly from mouse handlers | prompt | method | No hover state | |
| 112 | 364-369, 382-387 | Buttons darken on hover | ai | outcome | Mouse feedback | Two buttons counted as one purpose |
| 113 | 372 | Toggle wording "Show" and "Hide" | ai | outcome | Text, not an icon | |
| 114 | 376 | Password error wording | ai | outcome | Points to the rules | |
| 115 | 381 | aria-disabled, not disabled, while submitting | ai | outcome | Button keeps keyboard focus | |
| 116 | 390 | Submit label "Create account" | ai | outcome | Names the action | |
| 117 | 390 | Busy label "Creating account…" | ai | outcome | Shows request progress | |

## Excluded

**Meta (only there because of where the result is shown)**

- Two-column layout, with the heading and rules in a left panel and fields on the right
- Rules beside the password field
- One-line slot reserved under each field and the button, with copy kept short to fit
- Compact sizing, including 36px inputs, the 38px button, the fixed-height root, and all spacing
- Ellipsis on long emails on the success screen
- Fixed light theme and explicit white background, including `colorScheme: 'light'`
- Native focus ring

**Forced by instructions outside the prompt**

- React with TypeScript, one file, and the default export
- Styling only through inline `style` props
- The `/api/accounts` URL
- Fitting 628px by 254px, including `maxWidth: 628` and `height: 254`
- No added dependencies

**Required by the language or framework, or not a separate decision**

- Capturing `event.currentTarget` before the await
- `type="button"` on the toggle and `type="submit"` on the submit button, which are needed for them to work
- A `key` existing on list items (the choice of key is row 77)
- Sending the collected email and password, which follows from the fields; the body's key names are names

**Prompt instructions with nothing to count, because the code doesn't do the thing**

- No useReducer, useEffect, useRef, context, or form library
- No try/catch
- No reading the response body
- No request timeout
- No `htmlFor`
- No hardcoded IDs
- No hover state
- No early return

**Close calls among these exclusions**

- "Don't clear state after a response" keeps typed values after errors, which someone can see. It is excluded because it's something the code doesn't do, though it could be scored as a prompt-made outcome decision.
- "Keep patterns simple, with no lookaheads or length caps" limits which patterns are possible. It is excluded as an absence, and the exact pattern is scored in row 2.

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 117 | 41 | 76 | 35.0% |
| Outcome | 74 | 2 | 72 | 2.7% |
| Method | 43 | 39 | 4 | 90.7% |

Close calls noted: 23 (21 in the table, 2 among the exclusions).
