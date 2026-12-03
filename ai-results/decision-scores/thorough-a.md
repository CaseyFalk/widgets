# Decision coverage: thorough

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 5 | Password needs 10 or more characters | prompt | outcome | Shorter passwords rejected | |
| 2 | 6 | Password needs a digit | prompt | outcome | Digitless passwords rejected | |
| 3 | 7 | Password needs a capital A through Z | prompt | outcome | Lowercase-only passwords rejected | |
| 4 | 8-11 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't count | |
| 5 | 5, 6, 7, 9 | Wording of the four rules | prompt | outcome | What users read | |
| 6 | 14 | Exact email pattern | prompt | outcome | Decides accepted addresses | `\s` also excludes tabs where the prompt says "spaces"; treated as common meaning |
| 7 | 115, 166 | Email is not trimmed | prompt | outcome | Stray spaces can fail validation | |
| 8 | 89-90 | Email and password start empty | prompt | outcome | Blank fields on load | |
| 9 | 112-124 | Validate on submit, not while typing or on blur | prompt | outcome | Sets when errors appear | |
| 10 | 115-124 | Email checked first; stop at the first failure | prompt | outcome | One error at a time | |
| 11 | 116 | Invalid email error text | prompt | outcome | What users read | |
| 12 | 120-122 | Password failure error text | prompt | outcome | What users read | |
| 13 | 126 | Clear the error once validation passes | prompt | outcome | Old error gone during send | |
| 14 | 127, 133, 217 | Button disabled only while sending | prompt | outcome | Blocks double submits | |
| 15 | 230 | Button reads "Create account" or "Creating account…" | prompt | outcome | Shows progress | |
| 16 | 135-136, 149, 151 | Success replaces the form with only a status message | prompt | outcome | Form disappears | |
| 17 | 149 | Success message text | prompt | outcome | Tells user to check inbox | |
| 18 | 140 | Non-revealing message for a taken email | prompt | outcome | Hides who has an account | |
| 19 | 142 | Generic message for other server errors | prompt | outcome | Prompts a retry | |
| 20 | 132, 141-143 | Connection failure shows the generic message | prompt | outcome | Offline users can retry | Paired with 63, following the rules' 409 example of splitting the how from what users see |
| 21 | 152 | Browser validation turned off | prompt | outcome | Only custom errors show | |
| 22 | 153 | Heading is level 3 | prompt | outcome | Screen reader navigation level | |
| 23 | 153 | Heading text | prompt | outcome | What users read | |
| 24 | 157-159, 171-173 | Visible "Email" and "Password" labels | prompt | outcome | Fields are identifiable | |
| 25 | 34, 155-185 | Fields stacked, password directly below email | prompt | outcome | Vertical reading order | |
| 26 | 162 | Email-type input | prompt | outcome | Email keyboard on phones | |
| 27 | 164 | Email autocompletes as an email address | prompt | outcome | Browser can autofill | |
| 28 | 178 | Password autocompletes as a new password | prompt | outcome | Managers can suggest passwords | |
| 29 | 179 | Password described by the rules list | prompt | outcome | Screen readers hear the rules | |
| 30 | 188 | Rules list sits below the fields | prompt | outcome | Layout order | |
| 31 | 199 | Check mark when met, circle when not | prompt | outcome | Shows rule state | |
| 32 | 181, 190 | Rule state updates as the user types | prompt | outcome | Live feedback | |
| 33 | 188 | Rule changes announced politely | prompt | outcome | Doesn't interrupt screen readers | |
| 34 | 195 | Whole rule read when it changes | prompt | outcome | Announcement has context | |
| 35 | 55 | No bullets on the list | prompt | outcome | Cleaner list look | |
| 36 | 188 | Real unordered list, explicitly marked as a list | prompt | outcome | Stays a list for screen readers | |
| 37 | 198 | Check mark or circle hidden from screen readers | prompt | outcome | Symbol names not read aloud | |
| 38 | 57, 198 | Symbol in a 14px centered slot | prompt | outcome | Rule text aligns | |
| 39 | 202 | Hidden ", met" or ", not met" after the rule text | prompt | outcome | State available without visuals | |
| 40 | 149 | Status message in a status role | prompt | outcome | Success gets announced | |
| 41 | 149 | Status region always on the page | prompt | outcome | Announcement is reliable | |
| 42 | 208-214 | Error appears between rules and button | prompt | outcome | Error near the action | |
| 43 | 209 | Error announced as an alert | prompt | outcome | Screen readers hear it immediately | |
| 44 | 26-27, 69, 78-79 | Fixed colors: white background, #1a1a1a text, #b3261e error, brand red button with white text | prompt | outcome | Overall look, stays light in dark mode | Grouped as purely visual values; the rules name spacing and text sizes but not colors, so these could be split |
| 45 | 196 | #1a7f37 for met rules, #595959 for unmet | prompt | outcome | Color reinforces rule state | Kept apart from 44 because the color conveys state |
| 46 | 42, 76 | 1px solid #767676 input border; no button border | prompt | outcome | Field and button edges | Grouped as purely visual; a prompt could state either alone |
| 47 | 43, 77 | Square corners on inputs and button | prompt | outcome | Sharp-edged look | |
| 48 | 84 | Uppercase button text | prompt | outcome | Button appearance | |
| 49 | 33, 35, 82 | Bold heading, semi-bold labels, bold button | prompt | outcome | Visual hierarchy | |
| 50 | 83 | Button has slightly widened letter spacing | prompt | outcome | Button appearance | |
| 51 | 28-29 | Uses a system font stack | prompt | outcome | Native-looking text | |
| 52 | 46, 80 | Inputs and button inherit the font | prompt | outcome | Consistent type | |
| 53 | 17, 219 | Button darkens to #e8434d on hover | prompt | outcome | Mouse feedback | |
| 54 | 227 | Pointer cursor on the button | prompt | outcome | Mouse feedback | |
| 55 | 226 | Button dims to 70% opacity while sending | prompt | outcome | Shows it's busy | |
| 56 | 227 | Not-allowed cursor while sending | prompt | outcome | Shows it's unavailable | |
| 57 | 4-12 | Rules defined as a list of text and check pairs | prompt | method | Rules easy to add or change | |
| 58 | 89-93 | Five pieces of state | prompt | method | Shapes later changes | |
| 59 | 113 | Stop the browser's default submit | prompt | method | No full-page navigation | A failure to prevent it would be visible, but working alternatives look identical |
| 60 | 129 | Send a POST request | prompt | method | Must match the endpoint | |
| 61 | 130 | JSON content type header | prompt | method | Server parses the body | |
| 62 | 131 | JSON body with email and password | prompt | method | Defines the API contract | |
| 63 | 132 | Failed request treated as a missing response | prompt | method | Single error path | |
| 64 | 135 | `response.ok` counts as success | prompt | method | Any 2xx shows success | Prompt says "succeeded"; treated 2xx as its common meaning rather than the AI's choice |
| 65 | 137 | Status 409 means the email is taken | prompt | method | Depends on the server contract | |
| 66 | 163, 177 | Inputs named "email" and "password" | prompt | method | Form data and tooling hooks | Functional attribute, not a code name; may affect autofill, so method by tie-breaker |
| 67 | 34, 155 | Stacking done with a flex column | prompt | method | Layout approach | |
| 68 | 152, 155, 209 | "signup", "fields" and "error" classes | prompt | method | Hooks for CSS or tests | Grouped as one purpose; could be three, and could be argued as names |
| 69 | 194 | "met" class on met rules | prompt | method | State hook for CSS or tests | Split from 68 because it follows state |
| 70 | 35, 37 | Labels sit above their inputs | ai | outcome | Layout, narrow-screen fit | |
| 71 | 39 | Inputs fill the available width | ai | outcome | Field width at all sizes | May be size-driven, but the agent didn't report it as meta |
| 72 | 71-72 | Button is full width | ai | outcome | Larger target, heavier look | May be size-driven, but the agent didn't report it as meta |
| 73 | 25, 33-35, 41, 52-54, 57, 69, 74-75 | Spacing values other than the 8px vertical padding | ai | outcome | Density of the form | Tight values probably reflect the size limit, but only the 8px padding was reported as meta |
| 74 | 33, 47, 81 | Text sizes not reported as meta: 14px inputs and button, 20px heading line height | ai | outcome | Legibility, possible phone zoom | Partly overlaps the meta compact sizing |
| 75 | 29 | Exact font list and order | ai | outcome | Font varies by platform | Prompt defines a system stack only; a different list may look the same on many devices |
| 76 | 83 | Exact 0.04em letter spacing | ai | outcome | Amount of widening | Prompt says "slightly", which defines part of it |
| 77 | 199 | Exact symbols ✓ and ○ | ai | outcome | Symbol appearance | "Check mark" and "circle" may leave only a small choice |
| 78 | 44-45 | Inputs explicitly white with inherited text color | ai | outcome | Inputs stay consistent in dark mode | The prompt's colors could be read as covering inputs; AI by tie-breaker |
| 79 | 95-98 | IDs generated with `useId` | ai | method | Multiple forms won't collide | |
| 80 | 157, 161, 171, 175 | Labels linked by `htmlFor` and id rather than wrapping | ai | method | Markup structure | Prompt says "labeled" only; the user-facing result is about the same |
| 81 | 4, 14, 16-17 | Rules, email pattern and brand colors kept at module scope | ai | method | Stable and reusable | Could be seen as code organization rather than a decision |
| 82 | 128-132 | `fetch` with an inline `.catch`, not try/catch or XHR | ai | method | Error flow readability | Prompt's "treat as missing" nudges this shape, but doesn't require it |
| 83 | 188, 195 | Live region on the list, atomic on each item | ai | method | Assistive tech support may differ | Could change announcements in some screen readers; method by tie-breaker |
| 84 | 58-68 | Clip-based technique for visually hidden text | ai | method | Possible layout quirks | Alternatives should be identical for users, but not guaranteed |
| 85 | 149 | Status region placed before the form | ai | method | Matters if it's ever used alongside the form | Empty and zero height while the form shows, so no visible effect now |
| 86 | 193 | Rule text used as the list key | ai | method | Duplicate text would break keys | The key is required by React, but its value is a choice; consequence is small |

## Excluded

### Meta

- Password rules in a two-column grid, dropping to one column below about 552px (lines 50-52)
- Compact sizing: 13px body text with a 16px line height, 16px heading, 28px inputs, 32px button, 8px vertical padding (lines 25, 30-31, 33, 40, 73)
- 628px maximum width and 254px minimum height (lines 22-24)
- Mouse handlers setting the button color instead of CSS (lines 218-223); the hover color itself is counted as 53
- Effect that resets the hover color after sending, with its ref (lines 100-110, 215)
- The browser's default focus outline, which the code leaves in place

### Forced by outside instructions

- React with TypeScript, one file, default export (lines 1-2, 88)
- Inline `style` props and the style object that feeds them (lines 19-86)
- The `/api/accounts` URL (line 128)
- No added dependencies

### Also not counted under the other rules

- The comment explaining the 409 message (lines 138-139), and other comments and names
- Masked password input (line 176): common meaning of "password field"
- Controlled input bindings (lines 165-166, 180-181): follow from the state the prompt defines
- `type="submit"` (line 216): what a form's submit button already is
- `boxSizing` (lines 21, 38): supports the sizing already counted or excluded

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 86 | 69 | 17 | 80.2% |
| Outcome | 65 | 56 | 9 | 86.2% |
| Method | 21 | 13 | 8 | 61.9% |
