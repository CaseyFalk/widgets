# Decision coverage: exhaustive

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 146 | Stop the browser's default submit | prompt | outcome | Page doesn't navigate on submit | Could read as method, but the working alternative (native submit) visibly navigates |
| 2 | 187 | Turn off browser validation | prompt | outcome | Custom messages replace browser bubbles | |
| 3 | 145-158 | Validate only on submit | prompt | outcome | Errors wait until submit | |
| 4 | 148-158 | Check email first, stop at first failure | prompt | outcome | Empty submit shows only the email error | |
| 5 | 142, 233-237 | One shared error message | prompt | outcome | Only one error shows at a time | State shape, but counted as outcome because per-field errors would look different |
| 6 | 22 | Exact email pattern | prompt | outcome | Decides which addresses pass | |
| 7 | 148, 166 | Don't trim the email | prompt | outcome | Stray spaces are rejected | |
| 8 | 149 | Invalid email message | prompt | outcome | Wording users see | |
| 9 | 155 | Password failure message | prompt | outcome | Wording users see | |
| 10 | 6 | Password needs 10 or more characters | prompt | outcome | Shorter passwords rejected | |
| 11 | 10 | Password needs a digit, 0-9 | prompt | outcome | Passwords without one rejected | |
| 12 | 14 | Password needs a capital, A-Z | prompt | outcome | Non-ASCII capitals don't count | |
| 13 | 18 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't count | |
| 14 | 5, 9, 13, 17 | Wording of the four rules | prompt | outcome | Text users read | Grouped as one purpose; could be split into four |
| 15 | 160 | Clear the error on a valid submit | prompt | outcome | Old error disappears while sending | |
| 16 | 240 | Disable the button while sending | prompt | outcome | Can't resubmit mid-request | |
| 17 | 249 | "Creating account…" while sending | prompt | outcome | Shows progress | |
| 18 | 249 | "Create account" otherwise | prompt | outcome | Button wording | |
| 19 | 132, 247 | Dim to 70% while sending | prompt | outcome | Button looks inactive | |
| 20 | 133, 247 | Not-allowed cursor while sending | prompt | outcome | Mouse signals unavailable | |
| 21 | 169 | Stop sending once the request ends | prompt | outcome | Button works again for a retry | |
| 22 | 172, 184-186 | Success replaces the form with only a message | prompt | outcome | Can't submit again | |
| 23 | 184 | Success message wording | prompt | outcome | Tells users to check their inbox | |
| 24 | 175 | Non-revealing message for a taken email | prompt | outcome | Doesn't confirm who has an account | |
| 25 | 177 | Generic message for other server errors | prompt | outcome | Users are told to retry | |
| 26 | 167, 176-177 | Connection failure shows the generic message | prompt | outcome | Same message as server errors | |
| 27 | 138-139 | Email and password start empty | prompt | outcome | Blank form on load | |
| 28 | 188 | Heading wording | prompt | outcome | Text users read | |
| 29 | 188 | Heading is level 3 | prompt | outcome | Screen reader heading level | |
| 30 | 188 | Heading comes first in the form | prompt | outcome | Reading and visual order | |
| 31 | 191, 202 | Field label wording | prompt | outcome | Text users read | |
| 32 | 190-191, 201-202 | Fields have real labels | prompt | outcome | Announced; clicking a label focuses | |
| 33 | 193 | Email-type input | prompt | outcome | Mobile email keyboard | |
| 34 | 195 | Email autocompletes as an email | prompt | outcome | Browser can autofill | |
| 35 | 206 | Password autocompletes as new-password | prompt | outcome | Password managers suggest one | |
| 36 | 207 | Password described by the rules list | prompt | outcome | Screen readers read the rules | |
| 37 | 54-58, 189-213 | Email stacked above password | prompt | outcome | Vertical field order | |
| 38 | 59-63 | Label beside its input | prompt | outcome | Each field is one row | |
| 39 | 65 | Label takes a fixed 68px | prompt | outcome | Inputs line up | |
| 40 | 69-70 | Input fills remaining width, zero minimum | prompt | outcome | Inputs shrink on narrow screens | |
| 41 | 30 | Container is 100% wide | prompt | outcome | Stretches with the viewport, no max | |
| 42 | 44-46 | Form is a vertical column | prompt | outcome | Sections stack | |
| 43 | 214-232 | Rules always listed below the fields | prompt | outcome | Requirements visible before typing | |
| 44 | 215-216 | Rules update as the user types | prompt | outcome | Live password feedback | |
| 45 | 225 | ✓ when met, ○ when not | prompt | outcome | Status shown beyond color | |
| 46 | 214-218 | Real unordered list | prompt | outcome | Announced as a list | |
| 47 | 87 | No bullets | prompt | outcome | Icons replace markers | |
| 48 | 214 | Explicit list role | prompt | outcome | Keeps list semantics in some screen readers | |
| 49 | 82-84 | Rules in a two-column grid | prompt | outcome | Two-by-two layout, tight when narrow | |
| 50 | 224 | Icon hidden from screen readers | prompt | outcome | Symbol isn't read aloud | |
| 51 | 99-102 | Icon in a 14px centered slot | prompt | outcome | Rule text aligns | |
| 52 | 228 | Hidden ", met" or ", not met" text | prompt | outcome | Status is announced in words | |
| 53 | 214 | Polite live region on the list | prompt | outcome | Changes announced without interrupting | |
| 54 | 221 | Each rule reads atomically | prompt | outcome | Whole rule is announced | |
| 55 | 233-237 | Error sits between rules and button | prompt | outcome | Where users look for errors | |
| 56 | 234 | Error announced as an alert | prompt | outcome | Screen readers interrupt with it | |
| 57 | 183 | Success goes in a status region | prompt | outcome | Announced politely | |
| 58 | 183-185 | Status region is always on the page | prompt | outcome | More reliable announcement | Effect varies by screen reader; counted as outcome because the prompt ties it to announcing reliably |
| 59 | 32-33, 74-76, 94, 97, 113, 120-121 | All static colors | prompt | outcome | Look and contrast | Grouped as purely visual; could be split by element |
| 60 | 34 | System font stack | prompt | outcome | Matches the device font | |
| 61 | 78, 125 | Inputs and button inherit the font | prompt | outcome | Controls match the page | |
| 62 | 35-36, 40-41, 50-51, 79, 88-89, 114-115, 126 | Text sizes and line heights | prompt | outcome | Reading size and height | |
| 63 | 52, 66, 127-128 | Font weights and button letter spacing | prompt | outcome | Visual hierarchy | |
| 64 | 129 | Button text appears uppercase | prompt | outcome | Button look | |
| 65 | 77, 122-123 | Square corners, borderless button | prompt | outcome | Control shape | |
| 66 | 29, 31, 39, 46, 49, 57, 62, 71-73, 84-86, 93, 112, 119 | Spacing, control heights, box sizing | prompt | outcome | Density and overall height | |
| 67 | 118 | Full-width button | prompt | outcome | Spans the form | |
| 68 | 124 | Pointer cursor on the button | prompt | outcome | Mouse signals clickable | |
| 69 | 241-246 | Darken to #e8434d on hover, restore on leave | prompt | outcome | Mouse hover feedback | |
| 70 | 3-20, 153, 215-216 | Rules are data shared by the list and the submit check | prompt | method | One place to change rules | |
| 71 | 6, 10, 14, 18 | Regular expressions and a length comparison | prompt | method | Easy to audit | |
| 72 | 3, 22, 24-25, 27 | Rules, pattern, and styles at module level | prompt | method | Not recreated each render | Counted placement only; the order of the constants is excluded as formatting |
| 73 | 24-25, 120, 242, 245 | Brand colors in constants | prompt | method | Single place to rebrand | |
| 74 | 27-135 | One central styles object | prompt | method | Styles are all in one place | Inline styling is forced, but a central object isn't |
| 75 | 135 | Styles checked with satisfies against a CSS record | prompt | method | Compile-time style checking | |
| 76 | 145 | Async handler declared inside the component | prompt | method | Closes over state | |
| 77 | 145 | Event typed with React's SubmitEvent | prompt | method | Depends on the React types version | |
| 78 | 140-141 | Separate sending and done flags | prompt | method | Impossible states are representable | |
| 79 | 196-197, 208-209 | Controlled inputs | prompt | method | Re-renders on each keystroke | |
| 80 | 163 | Use fetch | prompt | method | No dependency | |
| 81 | 164 | POST request | prompt | method | Must match the API | |
| 82 | 165 | JSON content type | prompt | method | Server parses it as JSON | |
| 83 | 166 | JSON body with email and password | prompt | method | Must match the API | |
| 84 | 163, 167 | Await fetch with a catch returning null | prompt | method | One path for failures | |
| 85 | 171 | Success judged by the ok property | prompt | method | Any 2xx counts | |
| 86 | 173 | 409 means the email is taken | prompt | method | Depends on the API contract | |
| 87 | 143, 207, 214 | Generated ID for the rules list | prompt | method | No ID collisions | |
| 88 | 219 | Rule text as the React key | prompt | method | Texts must stay unique | |
| 89 | 190-191, 201-202 | Label wraps its input, text in a span | prompt | method | No ID needed per field | |
| 90 | 194, 205 | Name attributes on the inputs | prompt | method | Possible autofill and form tooling | Could fall under the "names" exclusion; kept because it's a form attribute, and method by the tie-breaker |
| 91 | 187, 189, 234 | Signup, fields, and error classes | prompt | method | Hooks for CSS or tests | Grouped as one purpose; could be split per class |
| 92 | 220 | Met class on met rules | prompt | method | State hook for CSS or tests | |
| 93 | 184, 234 | Status and error are paragraph elements | prompt | method | Slight document semantics | Could be outcome for paragraph navigation; method by the tie-breaker |
| 94 | 182-186 | Outer div, status region before the form | prompt | method | Reading order of the region | Could be outcome for screen readers; method by the tie-breaker |
| 95 | 241-246 | Hover set directly on the element, not in state | prompt | method | No extra re-render | JS hover is forced by inline styling, but direct-versus-state isn't |
| 96 | 103-110 | Visually hidden technique | prompt | method | Hidden visually, still read | |
| 97 | 189 | Fields wrapper is a plain div | ai | method | No group semantics | Prompt names the class and layout, not the element; a fieldset would change announcements, so method only by the tie-breaker |
| 98 | 129 | Uppercase through CSS text-transform | ai | method | DOM text keeps its original case | Prompt says uppercase and gives mixed-case wording, which nearly forces this; ai by the tie-breaker |

## Excluded as meta or forced

Meta, per the brief:

- Met and unmet colors merged into each rule's inline style (line 222); the colors themselves are counted in row 59.
- The browser's default focus outline, because inline styles can't style focus.
- Nothing for the size limit, because the agent reported the prompt's sizes already fit.

Forced by instructions outside the prompt or by the framework:

- React with TypeScript, one file, and the default export (line 137).
- Styling only through inline `style` props.
- The `/api/accounts` URL (line 163).
- No added dependencies.
- Hover through JavaScript rather than CSS, because of inline styling (row 95 covers only the part that was still a choice).
- Merging the sending styles into the button's style prop (line 247). Close call: the prompt also states it, but this matches the met-color merge excluded above. The dimmed look itself is counted in rows 19 and 20.
- Hook imports and the type annotations TypeScript needs.

Other things not counted under the rules:

- Close call: explicit `type="submit"` (line 239), because it matches the default inside a form and has no consequence.
- Close call: `.every` rather than `.some` (line 153), because it has no consequence.
- Close call: the component as a function declaration (line 137), treated as formatting even though the prompt states it.
- Masked password (line 204), which the prompt defines by common meaning and isn't a separate decision.
- Names, the order of the constants, and the comment on line 174.
- Everything the code doesn't do, such as a timeout, focus management, or clearing the error while typing.

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 98 | 96 | 2 | 98.0% |
| Outcome | 69 | 69 | 0 | 100.0% |
| Method | 29 | 27 | 2 | 93.1% |

Close calls noted: 18 (14 in the table, 4 in the exclusions).
