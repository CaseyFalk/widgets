# Decision coverage: feature

| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 149-172 | Email field exists | prompt | outcome | Can enter an email | |
| 2 | 185-216 | Password field exists, masked by default | prompt | outcome | Can enter a password privately | Masking folded in as what "password field" means, not counted separately |
| 3 | 29-35 | Password is validated | prompt | outcome | Bad passwords get flagged | |
| 4 | 13 | Minimum length of 8 | ai | outcome | Sets which passwords pass | |
| 5 | 13 | Length counts characters, not UTF-16 units | ai | outcome | Emoji count as one character | Only shows with unusual characters, but "any condition" makes it outcome |
| 6 | 14 | Requires a letter | ai | outcome | Digit-only passwords fail | |
| 7 | 15 | Requires a number | ai | outcome | Letter-only passwords fail | |
| 8 | 14-15 | Letters and numbers from any script count | ai | outcome | Non-Latin passwords pass | |
| 9 | 82-89 | Invalid input blocks sending | ai | outcome | No account attempt until fixed | "Validate" may imply blocking; tie-breaker gives it to the AI |
| 10 | 23 | Email format is validated at all | ai | outcome | Prompt only asked about password | |
| 11 | 23 | Exact email pattern | ai | outcome | Sets which addresses pass | |
| 12 | 21, 91 | Email is trimmed before checking and sending | ai | outcome | Stray spaces are forgiven | |
| 13 | 22 | Empty email rejected with its own message | ai | outcome | Email becomes required | |
| 14 | 30 | Empty password gets its own message | ai | outcome | Different message from a rule failure | |
| 15 | 79 | Submit reveals errors on all fields at once | ai | outcome | Every problem shows together | |
| 16 | 167-170, 204-211 | Fields validate on blur | ai | outcome | Errors appear before submit | |
| 17 | 169, 208 | Blurring an empty field flags nothing | ai | outcome | Tabbing through stays quiet | |
| 18 | 207-208 | Moving to Show/Hide doesn't trigger validation | ai | outcome | No premature password error | |
| 19 | 72-73 | Shown errors update live while typing | ai | outcome | Errors clear as soon as fixed | |
| 20 | 141 | Native validation bubbles turned off | ai | outcome | Custom errors replace browser ones | |
| 21 | 83, 87 | Focus moves to first invalid field | ai | outcome | Keyboard users land on the problem | |
| 22 | 141 | Real form element, so Enter submits | ai | outcome | Keyboard submit works | Common default, but a click-only handler is workable |
| 23 | 228-243 | Live rules checklist always visible | ai | outcome | Rules known before typing | |
| 24 | 231, 235, 237 | Three checklist states with colors and symbols | ai | outcome | Shows neutral, met, and failing | |
| 25 | 228, 237, 239 | Checklist is a list with met/not met text for screen readers; symbols hidden | ai | outcome | Status is heard, not just seen | |
| 26 | 217-225 | Show/Hide password toggle | ai | outcome | Can check what was typed | |
| 27 | 184, 214, 224, 362-377 | Toggle is a text button inside the field | ai | outcome | Sets how the toggle looks | |
| 28 | 93 | Password re-hides on submit | ai | outcome | Reduces exposure while sending | |
| 29 | 220 | Toggle has a full spoken name | ai | outcome | Screen readers hear "Show password" | |
| 30 | 152 | Email input type | ai | outcome | Phones show email keyboard | |
| 31 | 155-156, 191-193 | Autocapitalize, autocorrect, and spellcheck off | ai | outcome | Fewer altered entries, no red underlines | |
| 32 | 153-154 | Email autofill hints | ai | outcome | Browser can fill the email | |
| 33 | 189-190 | New-password autofill hint | ai | outcome | Password managers offer to generate | |
| 34 | 146-148, 181-183 | Visible labels above fields | ai | outcome | Field purpose stays visible | |
| 35 | 146, 151, 181, 187 | Labels linked to inputs | ai | outcome | Click focuses; screen readers announce | |
| 36 | 142 | "Create your account" heading | ai | outcome | Names the form's purpose | |
| 37 | 125, 142 | Headings are level 1 | ai | outcome | Sets screen-reader heading structure | Only heard, and could clash on a larger page |
| 38 | 263 | "Create account" button label | ai | outcome | Sets the call to action | |
| 39 | 263 | Button label changes while submitting | ai | outcome | Shows work is underway | |
| 40 | 77 | Repeat submits ignored while sending | ai | outcome | Prevents duplicate attempts | |
| 41 | 254 | Button uses aria-disabled, not disabled | ai | outcome | Keyboard focus isn't lost | |
| 42 | 158, 195 | Fields read-only while submitting | ai | outcome | Values can't change mid-send | |
| 43 | 18, 100 | Requests time out after 15 seconds | ai | outcome | Stalled connection shows an error | Existence and value could split; kept as one rule |
| 44 | 68-70, 111, 175 | Taken email shown as an inline field error | ai | outcome | Error sits where the fix is | |
| 45 | 56, 70, 82 | Taken email remembered | ai | outcome | Clears on edit, returns if retyped, blocks resend | |
| 46 | 112 | Focus moves to email when it's taken | ai | outcome | Ready to correct immediately | |
| 47 | 39 | Separate message for rejected details | ai | outcome | Tells people to check their input | Counted as a separate message, not for its wording, which is meta |
| 48 | 41 | Separate message for too many attempts | ai | outcome | Tells people to wait | |
| 49 | 42 | Generic message for other server errors | ai | outcome | Failure is explained, retry suggested | |
| 50 | 116-118 | Separate message for connection failure and timeout | ai | outcome | Points to the connection | |
| 51 | 80, 164, 201 | Form error clears on edit or resubmit | ai | outcome | Stale errors don't linger | |
| 52 | 265 | Form error is announced as an alert | ai | outcome | Screen readers hear it immediately | |
| 53 | 174, 244 | Field errors announced politely | ai | outcome | Screen readers hear changes | |
| 54 | 160, 197 | Inputs marked invalid for assistive tech | ai | outcome | Screen readers announce invalid | |
| 55 | 161, 198 | Errors and rules linked to inputs | ai | outcome | Read out on focus | |
| 56 | 157, 194 | Inputs marked required | ai | outcome | Screen readers announce required | With validation off, screen readers are the only effect |
| 57 | 122-133 | Success replaces form with a confirmation | ai | outcome | No path back to the form | |
| 58 | 126, 128 | Success wording | ai | outcome | Sets the confirmation message | |
| 59 | 130 | Success screen shows the registered email | ai | outcome | Can spot a typo | |
| 60 | 64-66, 125 | Focus moves to success heading | ai | outcome | Screen readers hear success | |
| 61 | 125 | No focus ring on success heading | ai | outcome | Keyboard users see no ring there | |
| 62 | 4-10, 283-284, 300-301, 372, 394 | Color palette | ai | outcome | Sets look and contrast | |
| 63 | 259-260, 376 | Hover darkening and pointer cursor | ai | outcome | Mouse users see it's clickable | |
| 64 | 259-260 | Progress cursor and no hover while submitting | ai | outcome | Mouse users see it's busy | |
| 65 | 274, 287-288 | Focus ring look, red when invalid | ai | outcome | Keyboard users see location and state | |
| 66 | 281 | Red border on invalid inputs | ai | outcome | Problem field stands out | |
| 67 | 281-282, 369-370, 392-393 | Border and corner style | ai | outcome | Sets the shape of controls | |
| 68 | 303-304 | System font stack | ai | outcome | Text matches each device | |
| 69 | 311, 326, 375, 397, 412 | Font weights | ai | outcome | Sets visual hierarchy | |
| 70 | 296 | Content centered vertically | ai | outcome | Sets position in the space | Tied to the meta minimum height, but not listed as meta |
| 71 | 297 | Form fills full width, no maximum | ai | outcome | Fields stretch on wide screens | May exist only to fit the container; not listed as meta |
| 72 | 388-389 | Submit button fixed width, left-aligned | ai | outcome | Label change doesn't resize it | Sizing is partly meta, but width and alignment aren't listed |
| 73 | 283, 300, 302 | Stays light in system dark mode | ai | outcome | No dark theme | Could be for the visualizer; not listed as meta |
| 74 | 316 | Fields stack on narrow screens | ai | outcome | No cramped columns | Side by side is meta, but the narrow fallback isn't |
| 75 | 265, 344, 381 | Footer and checklist wrap on narrow screens | ai | outcome | Nothing overflows | Grouped as one purpose; could be counted as two |
| 76 | 97 | Uses POST | ai | method | Must match the endpoint | |
| 77 | 98-99 | Sends JSON with its header | ai | method | Must match the endpoint | |
| 78 | 99 | Body field names and shape | ai | method | Must match the endpoint | |
| 79 | 103 | Any 2xx counts as success | ai | method | Tolerates other success codes | |
| 80 | 110 | 409 means email is taken | ai | method | Breaks if API changes | |
| 81 | 38 | 400 and 422 mean rejected details | ai | method | Breaks if API changes | |
| 82 | 41 | 429 means rate limited | ai | method | Breaks if API changes | |
| 83 | 104 | Password cleared from state after success | ai | method | Less time in memory | |
| 84 | 51-52, 159, 196 | Controlled inputs | ai | method | Re-render on each keystroke | |
| 85 | 46, 136-138 | Generated IDs with useId | ai | method | Safe across multiple instances | |
| 86 | 12-16, 229 | Rules as shared data | ai | method | Check and checklist can't drift | |
| 87 | 20-43 | Logic in module-level helpers | ai | method | Easier to test and change | |
| 88 | 54, 68-73 | Errors derived on render, with touched flags | ai | method | No error state to sync | |
| 89 | 58, 61-62 | Single status value | ai | method | Prevents conflicting states | |
| 90 | 100 | AbortSignal.timeout | ai | method | Less code, needs newer browsers | |
| 91 | 207, 219 | Toggle detected by data attribute and relatedTarget | ai | method | Attribute must stay in sync | |
| 92 | 64-66 | useEffect for success focus | ai | method | Runs after the heading mounts | Small consequence; a ref callback would also work |

## Excluded

### Forced by outside instructions

- React with TypeScript, one file, and a default export
- Inline `style` props and the style objects and color constants that support them
- The `/api/accounts` URL, and not building a backend
- No form or validation library, because dependencies weren't allowed
- Fitting 628 x 254 without scrolling, except where a choice is listed separately as meta

### Meta, listed in the brief

- Fields side by side (line 316, though the narrow-screen fallback is row 74)
- Server errors beside the submit button (lines 251, 265)
- Two lines reserved under each field (lines 173, 227, 330)
- Compact sizing: text sizes, control heights, spacing, and the one-line checklist (for example lines 235, 279, 286, 299, 309, 324-325, 366-367, 390)
- Error wording kept short (lines 22, 24, 30, 32, 70)
- Minimum height (line 298)
- Long emails cut off with an ellipsis (lines 409, 413-414)
- React state for hover and focus (lines 55, 59, 166, 203, 255-256); their look is still in rows 63 and 65

### Close calls among the exclusions

- Line 32: the password error is generic and relies on the checklist. This could be a behavior choice, but it was treated as short wording.
- Line 129: the title tooltip on the success email exists only to recover text lost to the meta ellipsis, so it was treated as meta.
- Line 286: the 16px input text also prevents zoom on iOS, but it was treated as a text size. The brief doesn't say why it was chosen.

### Other things not counted

- Required for the code to work: `preventDefault`, `type="button"` on the toggle, status resets, list keys, and the CSS behind the visually hidden text
- Things the code doesn't do: no capital or special-character rule, no password trimming, no reading of error details from the response body

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 92 | 3 | 89 | 3.3% |
| Outcome | 75 | 3 | 72 | 4.0% |
| Method | 17 | 0 | 17 | 0.0% |

Close calls noted: 18 (15 in the table, 3 among the exclusions).
