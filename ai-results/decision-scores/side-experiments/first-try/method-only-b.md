# Decision coverage: method-only

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 168 | Component is a function declaration | prompt | method | Code style, hoisting | |
| 2 | 168-306 | One component, no child or helper components | prompt | method | All logic in one block | |
| 3 | 169-170 | Each form value has its own useState | prompt | method | Shape of state | |
| 4 | 242, 257 | Inputs are controlled | prompt | method | React owns input values | |
| 5 | 171-172 | Separate booleans for in flight and finished | prompt | method | Allows impossible state combinations | |
| 6 | 173 | Error held in one string state | prompt | method | Single error slot | |
| 7 | 4-9 | Module-level array of rules with text and check | prompt | method | Rules change in one place | |
| 8 | 5-8 | Checks take a string and use regex or length | prompt | method | Uniform check logic | Signature and technique kept as one; the string parameter is nearly forced |
| 9 | 12 | Email regex is a module-level constant | prompt | method | Shared, not rebuilt per render | |
| 10 | 14-25 | Colors live in named constants | prompt | method | Palette changes in one place | |
| 11 | 27-166 | All styles in one module-level object | prompt | method | Styles separate from markup | |
| 12 | 166 | Styles checked with satisfies against a record | prompt | method | Type errors, keys preserved | |
| 13 | 2, 166 | CSSProperties type imported from React | prompt | method | Compile-time style checks | |
| 14 | 2, 176 | SubmitEvent type imported from React | prompt | method | Handler event is typed | |
| 15 | 269, 291 | State-dependent styles merged with object spread | prompt | method | Later keys override | |
| 16 | 176 | Async submit function declared inside the component | prompt | method | Closes over state | |
| 17 | 177 | preventDefault called first | prompt | method | No page reload path | |
| 18 | 179-194 | Validation written as early-return guards | prompt | method | Flat control flow | |
| 19 | 183, 191 | Validity computed inline in the handler | prompt | method | No derived state to sync | |
| 20 | 198 | Request sent with fetch | prompt | method | No client library | |
| 21 | 198 | Fetch awaited | prompt | method | Linear async flow | |
| 22 | 199 | POST method | prompt | method | Server contract | |
| 23 | 200-201 | JSON body with JSON Content-Type header | prompt | method | Server contract | Header and stringify counted as one because either forces the other |
| 24 | 201 | Body is a flat object of form values | prompt | method | Payload shape | |
| 25 | 202 | Catch returns null instead of try/catch | prompt | method | Failure becomes a null result | |
| 26 | 203 | In-flight state cleared right after fetch settles | prompt | method | One place to reset | |
| 27 | 205, 210 | Result checked with optional chaining | prompt | method | Null handled without a branch | |
| 28 | 205-214 | Branch order: ok, then 409, then generic | prompt | method | Fixed result routing | |
| 29 | 266 | Rules rendered by mapping the array | prompt | method | New rules render automatically | |
| 30 | 268 | List key is the rule text | prompt | method | Text must stay unique | |
| 31 | 269, 272, 275 | Check called inline during render | prompt | method | Recomputed each render | |
| 32 | 221, 295 | Optional elements use a conditional and | prompt | method | Render style | |
| 33 | 174 | Description ID generated with useId | prompt | method | No ID collisions | |
| 34 | 235, 250 | Labels wrap inputs, no htmlFor | prompt | method | No IDs needed | |
| 35 | 285-290 | Hover set directly on the DOM style, no state | prompt | method | No re-render on hover | |
| 36 | 243, 258 | Input handlers are inline arrow functions | prompt | method | New function each render | |
| 37 | 218, 223 | Root div stays mounted, contents swapped by conditional | prompt | method | Single return path | Helps the live region stay mounted, but other structures could give the same result |
| 38 | 206 | Password cleared from state on success | ai | method | Secret not kept in memory | |
| 39 | 210-213 | 409 treated as email already taken | ai | method | Sets which message appears | Prompt names the status but not its meaning |
| 40 | 239, 254 | Inputs given name attributes | ai | method | May help password managers | Could affect autofill; unsure, so method |
| 41 | 179-194 | Only the first failed check shows an error | prompt | outcome | One fix at a time | Follows from early returns and one error string |
| 42 | 176-194 | Validation runs on submit | prompt | outcome | Errors appear only on submit | Prompt places validation in the handler but doesn't ban blur checks |
| 43 | 232 | Browser validation turned off | prompt | outcome | Native error messages don't appear | |
| 44 | 232 | Uses a form element | prompt | outcome | Enter submits | |
| 45 | 235, 250 | Uses label elements | prompt | outcome | Click focuses, fields get names | |
| 46 | 265-267 | Rules use ul and li | prompt | outcome | Screen reader announces a list | Only screen reader users notice |
| 47 | 282 | Uses a button element | prompt | outcome | Keyboard can focus and activate it | |
| 48 | 256, 265 | Password input linked to its rules | prompt | outcome | Screen reader reads the rules | Prompt requires a link but doesn't name the input or description |
| 49 | 266-280 | Rules are shown on the form | prompt | outcome | Requirements visible up front | |
| 50 | 269-276 | Rule status updates as someone types | prompt | outcome | Live feedback | Follows from inline checks and controlled state; the prompt doesn't state it |
| 51 | 285-290 | Button style changes on hover | prompt | outcome | Mouse feedback | Prompt sets that hover exists; the color is the AI's |
| 52 | 202, 214 | Server errors and connection failures share one path | prompt | outcome | Same message for both | Follows from catch returning null and the fall-through |
| 53 | 237-248 | Form includes an email field | ai | outcome | Sets the sign-in identifier | Prompt lists no fields, though email is a common meaning of account form |
| 54 | 252-263 | Form includes a masked password field | ai | outcome | Sets the credential type | Prompt lists no fields; masking is common meaning once the field exists |
| 55 | 238 | Email input type | ai | outcome | Email keyboard on phones | |
| 56 | 240 | Email autocomplete hint | ai | outcome | Browser offers saved email | |
| 57 | 255 | New-password autocomplete hint | ai | outcome | Password manager suggests a password | |
| 58 | 241 | Spellcheck off on email | ai | outcome | No red underlines | |
| 59 | 236, 251 | Label wording | ai | outcome | What fields are called | |
| 60 | 5 | Password minimum of 8 characters | ai | outcome | Sets accepted passwords | |
| 61 | 6 | Password requires an uppercase letter | ai | outcome | Sets accepted passwords | |
| 62 | 7 | Password requires a lowercase letter | ai | outcome | Sets accepted passwords | |
| 63 | 8 | Password requires a number | ai | outcome | Sets accepted passwords | |
| 64 | 5-8 | Rule wording | ai | outcome | What requirements say | |
| 65 | 12 | Email pattern shape | ai | outcome | Sets accepted addresses | |
| 66 | 12 | Email capped at 254 characters | ai | outcome | Rejects very long addresses | |
| 67 | 179, 183, 201, 229 | Email whitespace trimmed | ai | outcome | Stray spaces still accepted | |
| 68 | 179-194 | Email checked before password | ai | outcome | Sets which error shows first | |
| 69 | 179-180 | Empty email has its own message | ai | outcome | Clearer empty-field error | |
| 70 | 183-184 | Invalid email message with an example | ai | outcome | Shows the expected format | |
| 71 | 187-188 | Empty password has its own message | ai | outcome | Clearer empty-field error | |
| 72 | 191-192 | Broken password rules get one general message | ai | outcome | Points to the checklist | |
| 73 | 196 | Error cleared when a valid submit starts | ai | outcome | Old error gone while waiting | |
| 74 | 245, 260 | Error cleared when typing in either field | ai | outcome | Error disappears before resubmit | |
| 75 | 210-211 | Taken-email message with next steps | ai | outcome | Suggests sign-in or another email | |
| 76 | 214 | Generic failure message inviting a retry | ai | outcome | Sets expectations on failure | |
| 77 | 296 | Errors use role alert | ai | outcome | Screen reader announces errors | |
| 78 | 284 | Button disabled while submitting | ai | outcome | Prevents double submit | |
| 79 | 293 | Button wording | ai | outcome | Names the action | |
| 80 | 293 | Busy button wording | ai | outcome | Shows work in progress | |
| 81 | 21, 104-107, 291 | Busy look: lighter color and progress cursor | ai | outcome | Shows work in progress | |
| 82 | 20, 286 | Darker hover color | ai | outcome | What a mouse user sees | |
| 83 | 102 | Pointer cursor on the button | ai | outcome | What a mouse user sees | |
| 84 | 233 | Visible form heading and its wording | ai | outcome | Names the form | |
| 85 | 228, 233 | Headings are h1 | ai | outcome | Screen reader navigation | |
| 86 | 223-230 | Success replaces the form | ai | outcome | Form gone after success | Prompt says to swap contents but not what or when |
| 87 | 137-151, 225-227 | Centered success layout with a check badge | ai | outcome | Look of success | |
| 88 | 228 | Success heading wording | ai | outcome | Confirms the result | |
| 89 | 229 | Success text repeats the email | ai | outcome | Confirms which address | |
| 90 | 164 | Long addresses wrap on success | ai | outcome | Long email stays in bounds | May exist only to fit the size limit; the brief doesn't list it as meta |
| 91 | 220-222 | Hidden status announces success | ai | outcome | Screen reader hears the result | |
| 92 | 119, 131-135, 271-273 | Check and circle marks replace bullets | ai | outcome | Rule status readable without color | |
| 93 | 128-130, 269 | Met rules turn green | ai | outcome | Fast visual feedback | |
| 94 | 274-276 | Hidden Met and Not met text | ai | outcome | Screen reader hears rule status | |
| 95 | 225, 271 | Decorative marks hidden from screen readers | ai | outcome | No stray symbols announced | |
| 96 | 14-25 | Color values | ai | outcome | Look and contrast | |
| 97 | 41-42, 82-83 | Fixed light colors in dark mode | ai | outcome | Form stays light | Close to something the code doesn't do, but it does set explicit light colors |
| 98 | 43, 84, 99 | System font, inherited by controls | ai | outcome | Look of text | |
| 99 | 59, 73, 101, 156 | Font weights | ai | outcome | Text hierarchy | |
| 100 | 40, 81, 96 | Rounded corners | ai | outcome | Overall look | |
| 101 | 39-41 | Form sits in a bordered card | ai | outcome | Separated from the page | |
| 102 | 33, 37 | Card centered in the available space | ai | outcome | Where the form sits | May exist only for the container; the brief doesn't list it as meta |
| 103 | 67-70 | Label text stacked above its input | ai | outcome | Field layout | |
| 104 | 77, 93 | Inputs and button fill their column | ai | outcome | Control widths | May follow from the two-column meta layout; the brief doesn't list it |

## Excluded as meta or forced

Meta:

- Two-column layout with email, button, and error on the left and password and rules on the right (lines 61-66, 88-89, 115-116)
- No heading on the rules list
- Compact spacing and text sizes, including control heights (for example lines 38, 56-58, 64-65, 70-72, 78-79, 85, 94, 100, 109-112, 121-122)
- Errors sharing the two-line space under the button, with messages kept to two lines or fewer (lines 90, 108-113)
- Fixed columns that don't reflow in narrower containers (line 63)
- The browser's default focus ring
- The disabled look being merged from state, and the visually hidden text being a style object (lines 45-54, 291). The looks themselves are counted in rows 81, 91, and 94.

Forced by instructions outside the prompt:

- React with TypeScript
- One file and the default export (line 168)
- Styling only with inline style props
- The /api/accounts URL (line 198)
- No added dependencies, and no backend
- Width 100%, max width 628, and minimum height 254 (lines 34-36)

## Not counted for other reasons

- Things the code doesn't do: useReducer, useEffect, useRef, context, a form library, hardcoded IDs, htmlFor, hover state, and reading the response body
- Names, formatting, and comments
- Technical necessities with no meaningful alternative here: box-sizing and the button's submit type
- Close call: the input element. The prompt names it, but no reasonable developer would build this form without it.
- Close call: a separate import type statement (line 2). It's a different way to write the import, but no plausible consequence follows.

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 104 | 49 | 55 | 47.1% |
| Outcome | 64 | 12 | 52 | 18.8% |
| Method | 40 | 37 | 3 | 92.5% |
