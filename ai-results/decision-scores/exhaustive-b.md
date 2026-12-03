# Decision coverage: exhaustive

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 1, 143 | Generate the rules list's ID with useId | prompt | method | Unique ID per instance | |
| 2 | 3-20, 153, 215-216 | Rules as one data list of text and check, driving display and validation | prompt | method | One place to change rules | |
| 3 | 5, 9, 13, 17 | Wording of the rule labels | prompt | outcome | What users read | Four labels grouped as one purpose; splitting adds 3 prompt outcome decisions |
| 4 | 6 | Password needs at least 10 characters | prompt | outcome | Which passwords pass | |
| 5 | 10 | Password needs a digit | prompt | outcome | Which passwords pass | |
| 6 | 14 | Password needs a capital A through Z | prompt | outcome | Which passwords pass | |
| 7 | 18 | Password needs one of !@#$%^&* | prompt | outcome | Which passwords pass | |
| 8 | 6 | Length check compares password length | prompt | method | Readability of the check | |
| 9 | 10, 14, 18 | Character checks are regular expression tests | prompt | method | Readability of the checks | |
| 10 | 22 | Exact email pattern, with any whitespace disallowed and no trimming | prompt | outcome | Which addresses pass | |
| 11 | 22, 24 | Pattern and brand red as module-level constants, in the set order | prompt | method | Easy to find and change | |
| 12 | 25 | Separate hover color constant | prompt | method | Easy to find and change | |
| 13 | 27-135 | All styles in one object | prompt | method | Styles kept together | Inline styling is forced from outside, but one shared object is not |
| 14 | 135 | Check styles with satisfies against CSS properties | prompt | method | Compile-time style checks | |
| 15 | 29-30 | Container is 100% wide with border-box sizing | prompt | outcome | Fills width without overflow | |
| 16 | 31, 39, 46, 49, 57, 62, 73, 84-86, 93, 112 | All spacing values | prompt | outcome | Visual density | |
| 17 | 32-33, 74-75 | White background and #1a1a1a text, including inputs | prompt | outcome | Stays light in dark mode | |
| 18 | 34 | System font stack | prompt | outcome | Font varies by platform | |
| 19 | 35-36, 40-41, 50-51, 79, 88-89, 114-115, 126 | All text sizes and line heights | prompt | outcome | Legibility and fit | Line heights grouped with text sizes; could be a separate group |
| 20 | 52, 66, 127 | Font weights: bold heading and button, semi-bold labels | prompt | outcome | Visual hierarchy | |
| 21 | 44-45 | Form is a flex column | prompt | outcome | Sections stack vertically | |
| 22 | 55-56, 190-212 | Email directly above Password in a flex column | prompt | outcome | Fields never side by side | |
| 23 | 60-61, 191-192, 202-203 | Each field is a centered row with label text before input | prompt | outcome | Label beside its input | Label-first isn't stated outright; "its text and its input" plus common form meaning kept it with the prompt |
| 24 | 65 | Label text fixed at 68px | prompt | outcome | Inputs line up | |
| 25 | 69-70 | Inputs fill remaining width with zero minimum width | prompt | outcome | No overflow when narrow | |
| 26 | 71-72, 119 | Input and button heights, with border-box inputs | prompt | outcome | Control size | |
| 27 | 76 | 1px solid #767676 input border | prompt | outcome | Input edges visible | |
| 28 | 77, 123 | Square corners on inputs and button | prompt | outcome | Visual style | |
| 29 | 78, 125 | Inputs and button inherit the font | prompt | outcome | Consistent font in controls | |
| 30 | 82-83 | Rules in a two-column grid, auto and remaining width | prompt | outcome | Rules wrap to two rows | |
| 31 | 87 | Rules list has no bullets | prompt | outcome | Icons replace bullets | |
| 32 | 92 | Each rule is a flex row | prompt | outcome | Icon and text aligned | |
| 33 | 94, 97 | #1a7f37 for met rules, #595959 for unmet | prompt | outcome | Progress shown by color | Applied to the whole rule, icon included; "for met rules" read as the whole rule |
| 34 | 100-101 | Icon in a 14px centered slot | prompt | outcome | Text stays aligned when icons change | |
| 35 | 104-109 | Visually hidden technique: absolute, 1px, clip path | prompt | method | Hidden but still read | |
| 36 | 113 | #b3261e error text | prompt | outcome | Errors stand out | |
| 37 | 118 | Full-width button | prompt | outcome | Button spans the form | |
| 38 | 120-121 | Brand red button with white text | prompt | outcome | Brand and contrast | |
| 39 | 122 | Button has no border | prompt | outcome | Visual style | |
| 40 | 124 | Pointer cursor on the button | prompt | outcome | Mouse affordance | |
| 41 | 128 | 0.04em button letter spacing | prompt | outcome | Visual style | |
| 42 | 129 | Uppercase button text through CSS | prompt | outcome | Shown uppercase, source text stays mixed case | The prompt never says CSS, but uppercase plus quoted mixed-case text leaves little else |
| 43 | 132 | Button dims to 70% while sending | prompt | outcome | Shows it's busy | |
| 44 | 133 | Not-allowed cursor while sending | prompt | outcome | Mouse shows it's unavailable | |
| 45 | 138-142 | Exactly five pieces of state, with set starting values | prompt | method | State stays small | |
| 46 | 145 | Async submit handler declared inside the component | prompt | method | Direct access to state | |
| 47 | 145 | Type the event with React's SubmitEvent | prompt | method | Depends on React's types | |
| 48 | 146 | Stop the browser's default submit | prompt | outcome | Page doesn't reload | |
| 49 | 148-158 | Validate only on submit | prompt | outcome | When errors appear | |
| 50 | 148-158 | Check email first and stop at the first failure | prompt | outcome | One error at a time | |
| 51 | 149 | Invalid email message | prompt | outcome | What users read | |
| 52 | 155 | Invalid password message | prompt | outcome | What users read | |
| 53 | 160 | Clear the error once validation passes | prompt | outcome | Old error disappears on send | |
| 54 | 161, 240 | Button disabled while sending | prompt | outcome | Blocks clicking twice | |
| 55 | 163 | Send with fetch | prompt | method | No added library | |
| 56 | 164 | POST request | prompt | method | Must match the endpoint | |
| 57 | 165 | JSON content type | prompt | method | Must match the endpoint | |
| 58 | 166 | JSON body with email and password | prompt | method | Must match the endpoint | Flat shape isn't stated; nesting would technically comply, but flat is the plain reading |
| 59 | 163, 167 | Await fetch with a catch returning null, no try/catch | prompt | method | Failures flow as a null response | |
| 60 | 167, 176-177 | Connection failure gets the generic error | prompt | outcome | Offline users can retry | |
| 61 | 169 | Stop sending once the request finishes | prompt | outcome | Button works again after failure | |
| 62 | 171 | Success is decided by response.ok | prompt | method | Any 2xx counts as success | |
| 63 | 173 | Status 409 means the email is taken | prompt | method | Must match the endpoint | |
| 64 | 175 | Non-revealing message for a taken email | prompt | outcome | Doesn't reveal who has an account | |
| 65 | 177 | Generic error message | prompt | outcome | What users read | |
| 66 | 182-186 | Outer div, status div and paragraph, with status before the form | prompt | method | Markup structure | |
| 67 | 183 | Status region with status role, always on the page | prompt | outcome | Reliably announced success | |
| 68 | 184 | Success message wording | prompt | outcome | What users read | |
| 69 | 172, 184, 186 | Success replaces the form with only the message | prompt | outcome | Form can't be resubmitted | |
| 70 | 187 | "signup" class on the form | prompt | method | Hook for outside code | |
| 71 | 187 | Browser validation turned off | prompt | outcome | Only the form's own errors appear | |
| 72 | 188 | Level-3 heading | prompt | outcome | Screen reader navigation | |
| 73 | 188 | Heading wording | prompt | outcome | What users read | |
| 74 | 188-250 | Order: heading, fields, rules, button | prompt | outcome | Visual and reading order | |
| 75 | 189 | "fields" class on the fields wrapper | prompt | method | Hook for outside code | |
| 76 | 190-191, 201-202 | Labels wrap their input, with text in a span | prompt | method | No extra IDs needed | |
| 77 | 190-200 | Labeled Email field | prompt | outcome | Collects the email | |
| 78 | 201-212 | Labeled Password field, masked by common meaning | prompt | outcome | Collects the password, hidden | |
| 79 | 193 | Email-type input | prompt | outcome | Email keyboard on phones | |
| 80 | 194, 205 | Name attributes on both inputs | prompt | method | Helps password managers | Exact names don't count, but having them does; controlled inputs don't need them. Method by tie-breaker |
| 81 | 195 | Email autocompletes as an email address | prompt | outcome | Browser offers saved emails | |
| 82 | 196-197, 208-209 | Both inputs controlled by state | prompt | method | Values live in React | |
| 83 | 206 | Password autocompletes as a new password | prompt | outcome | Browser suggests a new password | |
| 84 | 207 | Password described by the rules list | prompt | outcome | Screen readers hear the rules | |
| 85 | 214 | Real ul element | prompt | method | Semantic markup | With the list role present, a substitute could read the same. Method by tie-breaker |
| 86 | 214 | Explicit list role | prompt | outcome | Stays a list without bullets | |
| 87 | 214 | Announce rule changes politely | prompt | outcome | Doesn't interrupt typing | |
| 88 | 214 | Live setting goes on the list itself | prompt | method | Which element is watched | Placement could change announcements, but nothing clearly shows it. Method by tie-breaker |
| 89 | 216, 220-229 | Rule status updates as the user types | prompt | outcome | Live progress | |
| 90 | 220 | "met" class on met rules | prompt | method | Hook for outside code | |
| 91 | 221 | Each rule reads atomically | prompt | outcome | Whole rule announced | |
| 92 | 224 | Icon hidden from screen readers | prompt | outcome | No symbol read aloud | |
| 93 | 225 | ✓ and ○ as plain text | prompt | outcome | How status looks | |
| 94 | 224-227 | Icon placed before the rule text | ai | outcome | Icons line up at the left | The prompt sets the slot and the hidden text's position, not the icon's. Leading icons are common, but AI by tie-breaker |
| 95 | 228 | Hidden ", met" or ", not met" text | prompt | outcome | Status heard without color | |
| 96 | 233-237 | Error paragraph announced as an alert | prompt | outcome | Errors announced at once | |
| 97 | 233-237 | Error sits between rules and button | prompt | outcome | Where errors appear | |
| 98 | 234 | "error" class on the error | prompt | method | Hook for outside code | |
| 99 | 25, 242, 245 | Button darkens to #e8434d on hover | prompt | outcome | Mouse feedback | |
| 100 | 241-246 | Hover set directly from mouse handlers, no extra state | prompt | method | No re-render on hover | |
| 101 | 247 | Dimmed look merged in only while sending | prompt | method | Base style stays unchanged | |
| 102 | 249 | Button reads "Create account" | prompt | outcome | What users read | |
| 103 | 249 | Button reads "Creating account…" while sending | prompt | outcome | Shows progress | |

## Excluded

**Meta**

- Met and unmet colors merged into each rule's inline style instead of CSS (line 222). The colors themselves are row 33.
- The browser's default focus outline, because inline styles can't style focus.
- No size-limit choices: the agent reported the prompt's sizes already fit.

**Forced by instructions outside the prompt**

- React with TypeScript, in one file with a default export (lines 1, 137).
- Inline `style` props as the styling method.
- The `/api/accounts` URL (line 163).
- No dependencies.
- Fitting 628px by 254px.

**Not decisions under the other rules**

- Names and formatting: identifiers, the exact class and attribute names, and body key names.
- The comment on line 174, though the prompt asked for it.
- Framework requirements: `onSubmit`, `value` and `onChange` wiring, and `key` being present.
- Common meaning: password masking, counted within row 78 rather than separately.
- Things the code doesn't do: timeout, extra double-submit guard, focus management, trimming, and extra fields, links or messages.
- No plausible consequence: function declaration form (line 137), `type="submit"` (line 239), and `.every` over an equivalent check (line 153).

**Close calls among these exclusions**

- Rule text as the React key (line 219): the prompt sets it, but the list is static, so no consequence could be named.
- Rule text as a bare text node rather than a span (line 227): the AI's choice, but it doesn't change the result and no consequence could be named.

## Scores

| Group | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 103 | 102 | 1 | 99.0% |
| Outcome | 72 | 71 | 1 | 98.6% |
| Method | 31 | 31 | 0 | 100% |

Close calls noted: 13 (11 in the table, 2 among the exclusions).
