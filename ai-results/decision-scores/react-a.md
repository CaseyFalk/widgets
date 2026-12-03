# Decision coverage: react

Rows are grouped by who made the decision, then by visibility, so the numbering doubles as a running count.

| # | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 4-12 | Password rules kept as a list of text plus check | prompt | method | Rules editable in one place | |
| 2 | 87-91 | Five separate pieces of state | prompt | method | Shape of later state changes | |
| 3 | 95 | Stop the browser's default submit | prompt | method | Page doesn't reload | Nearly required for the form to work, but a click handler is a working alternative |
| 4 | 111 | Send with POST | prompt | method | Must match the endpoint | |
| 5 | 112 | JSON content type | prompt | method | Server parses the body | |
| 6 | 113 | JSON body with email and password | prompt | method | Defines the API contract | |
| 7 | 114 | Failed request treated as a missing response | prompt | method | Rejection never goes unhandled | |
| 8 | 119 | 409 status means the email is taken | prompt | method | Must match the server | |
| 9 | 137, 140, 175, 190 | Expose CSS class hooks (signup, fields, met, error) | prompt | method | External styling and tests can target them | The names rule could exclude these; counted because having the hooks is a choice, once as one purpose |
| 10 | 33 | Fields stacked using a flex column | prompt | method | Later layout changes | |
| 11 | 87-88 | Email and password start empty | prompt | outcome | No prefilled values | Almost no one would do otherwise, but a prompt could state it |
| 12 | 5 | Password needs 10 or more characters | prompt | outcome | Decides accepted passwords | |
| 13 | 6 | Password needs a digit | prompt | outcome | Decides accepted passwords | |
| 14 | 7 | Password needs a capital A-Z | prompt | outcome | Decides accepted passwords | |
| 15 | 8-11 | Password needs one of !@#$%^&* | prompt | outcome | Decides accepted passwords | |
| 16 | 5, 6, 7, 9 | Wording of the four rules | prompt | outcome | What users read | |
| 17 | 94, 97-106 | Validate on submit | prompt | outcome | When errors appear | |
| 18 | 97-106 | Email checked first, stop at first failure | prompt | outcome | Only one error shows at a time | |
| 19 | 14, 97 | Email must look like name@domain.tld | prompt | outcome | Rejects malformed addresses | |
| 20 | 98 | Invalid email error wording | prompt | outcome | What users read | |
| 21 | 102-104 | One summary message for any password failure | prompt | outcome | No per-rule errors | |
| 22 | 108 | Clear the error before sending | prompt | outcome | Old error disappears | |
| 23 | 109, 115 | Sending on during the request, off after any result | prompt | outcome | User can retry after failure | Overlaps with rows 44-45; kept because the reset can be stated on its own |
| 24 | 117-118, 133, 136 | Success replaces the form with only a status message | prompt | outcome | Can't resubmit | |
| 25 | 133 | Success message wording | prompt | outcome | What users read | |
| 26 | 122 | Neutral wording when the email is taken | prompt | outcome | Doesn't reveal who has an account | |
| 27 | 124 | Generic message for other errors and failed connections | prompt | outcome | Causes aren't distinguished | |
| 28 | 137 | Browser's built-in validation off | prompt | outcome | No native error bubbles | |
| 29 | 138 | Level-3 heading | prompt | outcome | Screen reader navigation | |
| 30 | 138 | Heading wording | prompt | outcome | What users read | |
| 31 | 142, 153 | Fields labeled "Email" and "Password" | prompt | outcome | Fields are identifiable | |
| 32 | 33, 141-163 | Password directly below email, not side by side | prompt | outcome | Visible layout | |
| 33 | 157 | Password autocompletes as a new password | prompt | outcome | Password managers suggest one | |
| 34 | 169 | Rules appear below the fields | prompt | outcome | Visible order | |
| 35 | 180 | Check mark when met, circle when not | prompt | outcome | Shows rule status | |
| 36 | 160, 171 | Rule status updates as the user types | prompt | outcome | Live feedback | |
| 37 | 169 | Rule changes announced to screen readers | prompt | outcome | Non-visual users get feedback | |
| 38 | 189 | Error paragraph only when there's an error | prompt | outcome | No empty message | |
| 39 | 190 | Error announced as an alert | prompt | outcome | Screen readers interrupt | |
| 40 | 75 | Button background #fd4d57 | prompt | outcome | Brand look | |
| 41 | 76 | White button text | prompt | outcome | Brand look | |
| 42 | 81 | Uppercase button text | prompt | outcome | Brand look | |
| 43 | 74 | Square button corners | prompt | outcome | Brand look | |
| 44 | 197 | Button disabled while sending | prompt | outcome | Prevents double submits | |
| 45 | 202 | "Creating account…" while sending | prompt | outcome | Shows progress | |
| 46 | 202 | "Create account" otherwise | prompt | outcome | Button's call to action | |
| 47 | 110 | Use fetch for the request | ai | method | No built-in timeout | XMLHttpRequest is rare, so this may not count as a real choice |
| 48 | 117 | Any 2xx counts as success (`response.ok`) | ai | method | Must match server statuses | "Response succeeded" nearly defines it; tie-breaker gives it to the AI |
| 49 | 141, 152 | Labels wrap inputs instead of using `htmlFor` | ai | method | Tooling support varies | |
| 50 | 92, 169 | Generated ID for the rules list | ai | method | Safe with multiple instances | |
| 51 | 62-69 | Visually hidden text technique | ai | method | Browser quirks | Written inline because of the styling rule, but the technique is still a choice; tie-breaker makes it method |
| 52 | 4, 14 | Rules and email pattern at module level | ai | method | Could be shared or tested | Thin consequence |
| 53 | 14 | Exact email pattern | ai | outcome | Decides accepted addresses | |
| 54 | 144 | Email input uses `type="email"` | ai | outcome | Mobile email keyboard | |
| 55 | 146 | Email autocompletes as an email | ai | outcome | Browser autofill | |
| 57 | 158 | Password input described by the rules list | ai | outcome | Rules read on focus | |
| 58 | 169 | Rules are a semantic `ul` | ai | outcome | Read as a list | "The list of rules" may mean only the data or may define this; tie-breaker gives it to the AI |
| 59 | 169 | Explicit `role="list"` | ai | outcome | Keeps list semantics in Safari | |
| 60 | 55 | No bullets on the rules | ai | outcome | Only the status icon shows | |
| 61 | 180 | Exact status characters (✓ and ○) | ai | outcome | Rendering varies by font | The prompt names the shapes; only the specific characters are split out here |
| 62 | 169 | Polite announcement level | ai | outcome | Doesn't interrupt speech | |
| 63 | 176 | Whole rule read when it changes | ai | outcome | Context with each update | |
| 64 | 179 | Status icon hidden from screen readers | ai | outcome | Symbol isn't read aloud | |
| 65 | 183 | Spoken "met" and "not met" text | ai | outcome | Status understandable without sight | |
| 66 | 59-60 | Green met rules, gray unmet rules | ai | outcome | Color reinforces status | |
| 67 | 70 | Red error text | ai | outcome | Error stands out | |
| 68 | 132 | Success message uses `role="status"` | ai | outcome | Screen readers announce success | "Status message" may mean the role; tie-breaker gives it to the AI |
| 69 | 130-134 | Status region stays mounted | ai | outcome | More reliable announcement | Only changes behavior through screen reader timing; kept as outcome because the announcement itself can change |
| 70 | 189-203 | Error sits between rules and button, button last | ai | outcome | Error appears near the action | The prompt's listing order may define this; only the rules' placement is stated outright |
| 71 | 24-25, 42, 44-45 | Base colors: white, near-black, gray border | ai | outcome | Overall look and contrast | |
| 72 | 24-25, 44-45 | Explicit colors keep it light in dark mode | ai | outcome | Ignores the system theme | Absent dark mode alone wouldn't count; counted because the explicit colors actively set it |
| 73 | 26, 46, 77 | System font stack, inherited by controls | ai | outcome | Text appearance | |
| 74 | 32, 35, 79-80 | Font weights and button letter spacing | ai | outcome | Visual hierarchy | |
| 75 | 27-28, 30, 47, 78 | Text sizes and line heights outside the meta list | ai | outcome | Readability | The brief lists only heading, rule, and error text as meta, so these may be compact sizing too |
| 76 | 42-43 | Input border and square input corners | ai | outcome | Input appearance | |
| 77 | 73 | No border on the button | ai | outcome | Flat button | |
| 78 | 82 | Pointer cursor on the button | ai | outcome | Mouse users see it's clickable | |
| 79 | 200 | Button dims while sending | ai | outcome | Shows it's unavailable | |
| 80 | 200 | Not-allowed cursor while sending | ai | outcome | Mouse users see it's unavailable | |
| 81 | 21-22, 38 | Form fills available width, no maximum, inputs can shrink | ai | outcome | Stretches at 700px, adapts when narrow | May be only for the container, but the brief doesn't list it as meta |

## Excluded

**Forced by outside instructions**

- React with TypeScript, one file, and a default export (1, 86)
- `useState` as the way to hold the state, since it's React (87-91)
- Inline `style` props, including the shared `styles` object and its `satisfies` type (19-84)
- The `/api/accounts` URL (110)
- No added dependencies

**Meta (size limit or inline-styling rule)**

- Labels to the left of the inputs, including the 68px label column (34-35)
- Password rules in two columns (50-52)
- Compact sizing: heading, rule, and error text sizes and line heights (32, 56-57, 70), input and button heights (40, 72), and gaps, padding, and margins (23, 30-34, 41, 53-54, 59-60, 70)
- Full-width button (31)
- Disabled styling applied from state, not CSS (200); the dimmed look is row 79

**Not scored because it was added by hand after the AI finished**

- `BRAND_RED_HOVER`, `onMouseEnter`, and `onMouseLeave` (17, 198-199)

**Close calls among the exclusions**

- Comment about not revealing who has an account (120-121): the prompt asked for it, but the rules don't count comments.
- `name` attributes (145, 156): treated as names, though they can help autofill.
- Fixed-width slot for the status icon (61): treated as compact spacing, though the brief doesn't list it.

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 81 | 46 | 35 | 56.8% |
| Outcome | 65 | 36 | 29 | 55.4% |
| Method | 16 | 10 | 6 | 62.5% |

Close calls noted: 20 (17 in the table, 3 among the exclusions).
