# Decision coverage: outcome-only

| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 28 | White page background | prompt | outcome | Sets overall look | |
| 2 | 29 | Default text color #1a1a1a | prompt | outcome | Sets text contrast | |
| 3 | 31, 51, 87 | Uses a system font throughout | prompt | outcome | Native typeface everywhere | |
| 4 | 32, 35, 36, 52, 63, 77, 88 | All text sizes | prompt | outcome | Sets text hierarchy | |
| 5 | 33, 35, 64, 77 | All line heights | prompt | outcome | Sets text density | |
| 6 | 27, 45, 59, 60, 66, 82, 156, 179, 218 | All spacing | prompt | outcome | Sets layout rhythm | |
| 7 | 36, 38, 89 | Font weights (heading, labels, button) | prompt | outcome | Sets visual emphasis | |
| 8 | 38, 43, 67, 81 | Fixed sizes: label column, field, button, mark slot | prompt | outcome | Sets control proportions | |
| 9 | 26 | Content fills available width | prompt | outcome | Form stretches with container | |
| 10 | 154 | Heading text "Create your account" | prompt | outcome | Names the form | |
| 11 | 157-176 | Email field with "Email" label | prompt | outcome | Collects the email | |
| 12 | 180-193 | Password field with "Password" label, masked | prompt | outcome | Collects password privately | Masking folded in, since "password field" already implies it |
| 13 | 37, 156, 179 | Each label left of its field, one row per field | prompt | outcome | Sets form structure | |
| 14 | 37 | Labels vertically centered with fields | prompt | outcome | Label alignment | |
| 15 | 40 | Fields fill remaining width | prompt | outcome | Field width follows container | |
| 16 | 47, 49 | Field surface: white background, 1px #767676 border | prompt | outcome | Field appearance | |
| 17 | 50, 85 | Square corners on fields and button | prompt | outcome | Sharp-edged look | |
| 18 | 8, 9, 10, 12, 209 | Four rules shown with exact wording | prompt | outcome | Tells people the requirements | |
| 19 | 55, 58 | Rules in two columns | prompt | outcome | Compact rule layout | |
| 20 | 203 | ○ when unmet, ✓ when met | prompt | outcome | Shows rule state | |
| 21 | 202 | Mark colors #595959 and #1a7f37 | prompt | outcome | Reinforces rule state | |
| 22 | 67 | Mark centered in its slot | prompt | outcome | Marks align | |
| 23 | 189, 199 | Marks update on every keystroke | prompt | outcome | Live password feedback | |
| 24 | 8 | Password needs at least 10 characters | prompt | outcome | Rejects short passwords | |
| 25 | 9 | Password needs a digit 0-9 | prompt | outcome | Rejects passwords without digits | |
| 26 | 10 | Password needs a capital A-Z, accented excluded | prompt | outcome | Rejects accented-only capitals | |
| 27 | 13 | Password needs one of `!@#$%^&*` | prompt | outcome | Limits accepted specials | |
| 28 | 4 | Exact email pattern | prompt | outcome | Sets accepted addresses | |
| 29 | 116, 165 | Whitespace around an email makes it invalid, kept by type="text" and no trimming | prompt | outcome | Spaces get rejected | type="text" could be its own AI choice, but type="email" would break this prompt rule |
| 30 | 154-239 | Order: heading, rows, rules, error, button | prompt | outcome | Sets page flow | |
| 31 | 79, 80 | Full-width button | prompt | outcome | Button spans form | |
| 32 | 238 | Button label "CREATE ACCOUNT" | prompt | outcome | Names the action | |
| 33 | 233 | Button background #fd4d57 | prompt | outcome | Button color | |
| 34 | 86 | White button text | prompt | outcome | Button contrast | |
| 35 | 91 | Uppercase button text | prompt | outcome | Button text style | |
| 36 | 90 | 0.04em button letter spacing | prompt | outcome | Button text style | |
| 37 | 84 | No button border | prompt | outcome | Flat button | |
| 38 | 234 | Pointer cursor on button | prompt | outcome | Signals clickability | |
| 39 | 233 | Button darkens to #e8434d on hover | prompt | outcome | Mouse feedback | |
| 40 | 153 | Browser validation messages off | prompt | outcome | Only custom errors appear | |
| 41 | 153, 227 | Enter in a field submits | prompt | outcome | Keyboard submission | |
| 42 | 111-123 | Checks run only on submit | prompt | outcome | No errors while typing | |
| 43 | 98, 116-123 | Email checked first, only one error at a time | prompt | outcome | Errors appear singly | |
| 44 | 17, 117 | Invalid email error message | prompt | outcome | Explains the email problem | |
| 45 | 18, 19, 121 | Invalid password error message | prompt | outcome | Explains the password problem | |
| 46 | 77 | Error color #b3261e | prompt | outcome | Errors stand out | |
| 47 | 125 | Valid details clear any error | prompt | outcome | Old error disappears | |
| 48 | 113, 228 | Button can't be clicked while creating | prompt | outcome | Prevents duplicate clicks | |
| 49 | 113 | Enter is also ignored while creating | prompt | outcome | Prevents duplicate submissions | Inferred from "same as clicking the button", not stated directly |
| 50 | 238 | "CREATING ACCOUNT…" label while in progress | prompt | outcome | Shows progress | |
| 51 | 235 | 70% opacity while in progress | prompt | outcome | Shows button is unavailable | |
| 52 | 234 | Not-allowed cursor while in progress | prompt | outcome | Shows button is unavailable | |
| 53 | 20, 135 | Taken email shows sign-in message | prompt | outcome | Points people to sign-in | |
| 54 | 21, 135 | Other server failures show generic message | prompt | outcome | Invites a retry | |
| 55 | 136, 137 | Connection failure shows generic message | prompt | outcome | Offline failure is explained | |
| 56 | 139, 140 | Form returns to ready after failure | prompt | outcome | People can retry | |
| 57 | 149, 152 | Success replaces the whole form | prompt | outcome | Form disappears | |
| 58 | 149 | Success message text | prompt | outcome | Tells people what's next | |
| 59 | 157, 163, 180, 184 | Fields announced with their labels | prompt | outcome | Screen readers name fields | |
| 60 | 191, 197 | Password field described by the rules | prompt | outcome | Requirements read on focus | |
| 61 | 205, 209, 210 | Rule changes read politely with ", met" or ", not met" | prompt | outcome | Non-visual live feedback | |
| 62 | 202 | Marks hidden from screen readers | prompt | outcome | No "circle" or "check" read | |
| 63 | 197 | Rules announced as a list, including in Safari | prompt | outcome | Structure is announced | |
| 64 | 218 | Errors announced immediately | prompt | outcome | Errors interrupt screen reader | |
| 65 | 148 | Success announced as a status update | prompt | outcome | Success is heard | |
| 66 | 167 | Saved email addresses offered | prompt | outcome | Faster entry | |
| 67 | 187 | New password suggestions offered | prompt | outcome | Stronger passwords | |
| 68 | 166 | Email keyboard on phones | prompt | outcome | Easier mobile typing | |
| 69 | 30 | Fixed light appearance in dark mode | prompt | outcome | Dark mode looks identical | |
| 70 | 31 | Exact font stack and fallback order | ai | outcome | Typeface varies by platform | Prompt says only "a system font"; another stack could look the same on many systems |
| 71 | 154 | Real h1 element at level 1 | ai | outcome | Screen readers hear heading level | "Heading" could be read as implying the semantic element, but not its level |
| 72 | 55-58 | Rules fill across rows, not down columns | ai | outcome | Sets rule position and order | |
| 73 | 58 | Columns start equal in width | ai | outcome | Sets where right column begins | Sits next to the excluded column-growth meta choice; only the equal split is counted |
| 74 | 55, 61 | Rules flush left across full content width, not under fields | ai | outcome | Rules don't align with fields | Prompt says only "below the fields" |
| 75 | 66 | Wrapped rule text stays beside the mark | ai | outcome | Hanging indent when narrow | Only visible when text wraps, and could be seen as following from the slot spec |
| 76 | 41 | Fields can shrink below their natural width | ai | outcome | No field overflow when narrow | Not on the meta list and 628px wouldn't need it, but could relate to fitting |
| 77 | 48 | Typed text is #1a1a1a | ai | outcome | Typed text color | "#1a1a1a text" may cover field text; unsure, so AI by tie-breaker |
| 78 | 8 | Length counts code points, so an emoji counts once | ai | outcome | Changes which passwords pass | |
| 79 | 168 | Auto-capitalization off on email | ai | outcome | No capitalized first letter | 79-81 share a broad purpose; split because a prompt could state each alone |
| 80 | 169 | Autocorrect off on email | ai | outcome | Addresses aren't altered | |
| 81 | 170 | Spellcheck off on email | ai | outcome | No red underlines | |
| 82 | 173, 190 | Field with the error marked invalid | ai | outcome | Screen readers announce invalid | |
| 83 | 174, 191 | Field with the error also described by it | ai | outcome | Error read on field focus | |
| 84 | 157, 180 | Native labels, so clicking a label focuses its field | ai | outcome | Larger mouse target | "Label" could imply the native element; aria-labelledby would also meet the prompt |
| 85 | 228 | aria-disabled instead of disabled | ai | outcome | Keeps keyboard focus on button | Partly chosen for hover state, but not on the meta list and changes focus |
| 86 | 233 | No hover color while in progress | ai | outcome | Dimmed button doesn't react | Could be seen as implied by the prompt's in-progress look |
| 87 | 99, 114, 220 | Repeated identical error is announced again | ai | outcome | Retries get spoken feedback | "Errors are announced immediately" could already cover repeats |
| 88 | 130 | Sends a POST request | ai | method | Must match the endpoint | |
| 89 | 131, 132 | JSON encoding with matching header | ai | method | Must match the endpoint | |
| 90 | 132 | Body fields email and password | ai | method | Must match the endpoint | |
| 91 | 135 | 409 means the email is taken | ai | method | Other codes show generic error | |
| 92 | 134 | Any ok response means success | ai | method | Odd 2xx would show success | |
| 93 | 105-109 | Generated element IDs via useId | ai | method | Multiple instances won't collide | |
| 94 | 96, 97, 171, 172, 188, 189 | Controlled inputs held in React state | ai | method | Rerender on every keystroke | |
| 95 | 6-15, 120, 198 | One rules array drives marks and validation | ai | method | Marks and checks can't drift | |
| 96 | 100, 101 | Separate submitting and created booleans | ai | method | More state to keep consistent | |
| 97 | 98, 173, 174, 190, 191 | Error stored as message text and compared to pick the field | ai | method | Field link depends on message identity | |
| 98 | 103, 113, 127, 139 | Synchronous ref guards double submits | ai | method | Blocks submits before rerender | |
| 99 | 218 | role="alert" as the immediate-announcement mechanism | ai | method | Could differ across screen readers | aria-live="assertive" would also work; arguably already covered by row 64 |
| 100 | 148 | role="status" as the status mechanism | ai | method | Could differ across screen readers | "Status update" nearly names this role, but aria-live="polite" would also work |
| 101 | 148, 218 | Live regions mounted before their text arrives | ai | method | More reliable announcements | A less reliable alternative could change what's heard; unsure, so method by tie-breaker |
| 102 | 205 | One live region per rule, not one shared region | ai | method | Affects announcement handling | |
| 103 | 205, 208 | Atomic region plus keyed text replacement | ai | method | Full rule text gets read | |
| 104 | 66, 68-76, 210 | Visually hidden span for ", met" text | ai | method | Hidden text stays readable | |
| 105 | 164, 185 | name attributes on the fields | ai | method | May help password managers | Could count as a "name" and be excluded, but it's a real attribute, not an identifier |

## Excluded

### Meta

- Grid column growth using `minmax(max-content, 1fr)` so the long rule doesn't wrap (line 58). The equal starting split is scored separately in row 73.
- React state and mouse handlers used for hover (lines 102, 229, 230). The hover color is scored in row 39.
- The browser's default focus ring.
- The shared `styles` object and `satisfies` typing (lines 23-93), which exist only to organize the required inline styles.

### Forced by outside instructions

- React with TypeScript, one file, and a default export (lines 1, 2, 95).
- Styling only through inline `style` props (throughout).
- The `/api/accounts` URL (line 129).
- Using built-in `fetch` and hand-written validation, because dependencies aren't allowed (lines 4-15, 129).

### Also not counted under the rules

- Framework or language requirements, such as `key` props, hooks imports, `htmlFor` syntax, and `preventDefault`.
- Variable names, constant extraction, and comments.
- The native `<form>` and submit button, because "form" and "Enter submits the form" already define them.
- Resets needed to reach the prompt's exact look: `box-sizing`, zero margins, button padding, `list-style: none`, and `font-family: inherit`.
- Close call: `appearance: none` (line 46). Treated as a reset needed for the prompt's exact field look, but it could be an AI outcome decision because it removes some native field styling.
- Close call: the error stays visible while typing. The prompt defines it, but the code has nothing that does it, because no input handler touches the error.
- Close call: fields stay editable during submission. The prompt defines it, but the code simply never disables them.
- Close call: typed values stay after a failure. The prompt defines it, but the code simply never clears them.
- Close call: focus doesn't move on success. The prompt defines it, but the code has no focus handling.

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 105 | 69 | 36 | 65.7% |
| Outcome | 87 | 69 | 18 | 79.3% |
| Method | 18 | 0 | 18 | 0% |
