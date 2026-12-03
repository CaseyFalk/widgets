# Decision coverage: thorough (scorer B)

## Decisions

| # | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 4-12 | Password rules stored as a list of text plus check | prompt | method | One place to change rules | |
| 2 | 5 | Password needs 10 or more characters | prompt | outcome | Short passwords rejected | |
| 3 | 6 | Password needs a digit | prompt | outcome | Digitless passwords rejected | |
| 4 | 7 | Password needs a capital A-Z | prompt | outcome | Lowercase-only passwords rejected | |
| 5 | 8-11 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't qualify | |
| 6 | 5, 6, 7, 9 | Wording of the four rules | prompt | outcome | What users read | |
| 7 | 14 | Exact email pattern, with no trimming | prompt | outcome | Sets which addresses pass | |
| 8 | 21, 38 | Border-box sizing on root and inputs | ai | method | Padding doesn't cause overflow | |
| 9 | 22 | Root is fluid, filling its container's width | ai | outcome | Form shrinks on narrow screens | Next to the meta max-width, but not reported as meta |
| 10 | 25, 33, 34, 35, 41, 53, 57, 69, 74, 75 | Spacing not covered by meta (gaps, margins, side padding) | ai | outcome | Sets density and grouping | Probably shaped by the size limit, but only the 8px vertical padding is reported as meta |
| 11 | 26, 27, 42, 69, 78, 79, 196 | Color palette: white background, #1a1a1a text, input border, error, met, unmet, red and white button | prompt | outcome | Brand match and legibility | Grouped as purely visual; a stricter split would add several prompt decisions |
| 12 | 28, 29 | Use a system font stack | prompt | outcome | Native look per OS | |
| 13 | 29 | Exact fonts and order in the stack | ai | outcome | Font differs on some systems | The prompt asks only for "a system font stack," so I split this part off |
| 14 | 33, 35, 82 | Font weights: bold heading and button, semi-bold labels | prompt | outcome | Sets visual hierarchy | |
| 15 | 34 | Stacking done with a flex column | prompt | method | Layout technique | |
| 16 | 35 | Labels sit above their inputs | ai | outcome | Changes form layout | |
| 17 | 39 | Inputs are full width | ai | outcome | Changes field size and alignment | |
| 18 | 42, 76 | Borders: 1px solid on inputs, none on button | prompt | outcome | Sets control appearance | |
| 19 | 43, 77 | Square corners on inputs and button | prompt | outcome | Sets control appearance | |
| 20 | 44, 45 | Inputs explicitly white with inherited text color | ai | outcome | Inputs stay light if the page's color scheme is dark | The prompt's "white background" may mean only the form; unsure, so AI |
| 21 | 46, 80 | Inputs and button inherit the font | prompt | outcome | Controls match the text | |
| 22 | 47, 81 | 14px text on inputs and button | ai | outcome | Sets control legibility | Near the compact sizing but not listed as meta |
| 23 | 55 | Rules list has no bullets | prompt | outcome | Icons replace the bullets | |
| 24 | 57 | Icon sits in a 14px centered slot | prompt | outcome | Rule text aligns | |
| 25 | 58-68 | Clip-based technique for visually hidden text | ai | method | Hidden text stays readable to screen readers | |
| 26 | 72 | Button is full width | ai | outcome | Changes button size and prominence | |
| 27 | 83 | Button letter spacing is widened | prompt | outcome | Changes button look | |
| 28 | 83 | Letter spacing value of 0.04em | ai | outcome | Sets how wide the text runs | |
| 29 | 84 | Button text is uppercase | prompt | outcome | Changes button look | |
| 30 | 89-93 | Five pieces of state with stated starting values | prompt | method | Shapes the form's logic | |
| 31 | 95-98 | Generated ids from useId | ai | method | No id collisions across instances | |
| 32 | 17, 219 | Button darkens to #e8434d on hover | prompt | outcome | Mouse users get feedback | |
| 33 | 112-124 | Validation runs on submit, not on blur or typing | prompt | outcome | Sets when errors appear | |
| 34 | 113 | Browser's default submit is stopped | prompt | method | No page reload | A native submit would change the outcome, but isn't a working alternative here; unsure, so method |
| 35 | 115-124 | Email checked first, stopping at the first failure | prompt | outcome | Only one error shows | |
| 36 | 116 | Invalid email message | prompt | outcome | What users read | |
| 37 | 121 | Password failure message | prompt | outcome | What users read | |
| 38 | 126 | Error cleared before sending | prompt | outcome | Old error disappears | |
| 39 | 128, 132 | await with .catch to null, not try/catch | ai | method | Catch covers only the fetch | The consequence is mostly readability, so it barely qualifies as a decision |
| 40 | 129 | POST request | prompt | method | How data gets sent | |
| 41 | 130, 131 | JSON content type and encoding | prompt | method | Server must accept JSON | |
| 42 | 131 | Body contains only email and password | prompt | method | Sets the API contract | |
| 43 | 132, 141, 142 | Connection failure handled as a missing response, showing the generic error | prompt | outcome | Users see a retry message | |
| 44 | 133 | Sending ends after every result, including failures | prompt | outcome | Button works again for retries | |
| 45 | 135 | response.ok defines success | prompt | method | Any 2xx counts as success | A specific status might also fit "succeeded," but ok is the common meaning |
| 46 | 137 | 409 means the email is taken | prompt | method | How the form knows | |
| 47 | 140 | Non-revealing message for a taken email | prompt | outcome | Protects who has an account | |
| 48 | 142 | Generic message for other server errors | prompt | outcome | Users see a retry message | |
| 49 | 135, 136, 151 | Success replaces the form with only the status message | prompt | outcome | Form disappears | |
| 50 | 149 | Success message wording | prompt | outcome | What users read | |
| 51 | 149 | Status region is always on the page | prompt | outcome | Reliable screen reader announcement | |
| 52 | 152, 155, 194, 209 | Class hooks: signup, fields, met, error | prompt | method | Outside CSS or tests can target them | Class names are names, but having the hooks is a choice; grouped as one purpose |
| 53 | 152 | Browser validation turned off | prompt | outcome | Changes which messages appear | |
| 54 | 153 | Heading is level 3 | prompt | outcome | Changes screen reader navigation | |
| 55 | 153 | Heading wording | prompt | outcome | What users read | |
| 56 | 153, 214 | Heading comes first, button comes last | prompt | outcome | Sets reading order | Implied by the order of the prompt's list, not stated outright |
| 57 | 157-159, 171-173 | Visible "Email" and "Password" labels | prompt | outcome | Fields are identified | |
| 58 | 157, 161, 171, 175 | Labels linked by htmlFor and id, not wrapping | ai | method | Requires ids and adds markup | Same behavior either way, so the consequence is small |
| 59 | 155-184 | Email above password, stacked vertically | prompt | outcome | Sets form layout | |
| 60 | 162 | Email-type input | prompt | outcome | Email keyboard on phones | |
| 61 | 163, 177 | Inputs have name attributes | prompt | method | Helps browsers identify the fields | Names aren't counted, but having the attribute is a choice; possible autofill effect, unsure, so method |
| 62 | 164 | Email autocompletes as an email address | prompt | outcome | Browser offers saved addresses | |
| 63 | 165, 166, 180, 181 | Inputs bound to state as controlled values | ai | method | React owns the field values | "Keep state" may imply this, but state could update without value binding; unsure, so AI |
| 64 | 178 | Password autocompletes as a new password | prompt | outcome | Password managers can suggest one | |
| 65 | 179 | Password field described by the rules list | prompt | outcome | Screen readers hear the rules | |
| 66 | 188 | Rules appear below the fields | prompt | outcome | Sets form layout | |
| 67 | 188 | Rules are a real unordered list | prompt | outcome | Screen readers get list navigation | |
| 68 | 188 | List explicitly marked with role="list" | prompt | outcome | List stays announced in Safari | |
| 69 | 188 | Rule changes announced politely | prompt | outcome | Announcements don't interrupt | |
| 70 | 188 | Live region placed on the list, not each rule | ai | method | Announcement support may vary | Could change announcements on some screen readers; unsure, so method |
| 71 | 190 | Rule status updates as the user types | prompt | outcome | Immediate feedback | |
| 72 | 195 | Whole rule read when it changes | prompt | outcome | Screen readers hear full context | |
| 73 | 198 | Icon hidden from screen readers | prompt | outcome | Symbols aren't read aloud | |
| 74 | 199 | Check mark when met, circle when not | prompt | outcome | Shows rule status | |
| 75 | 199 | Exact glyphs: text ✓ and hollow ○ | ai | outcome | Changes how status looks | The prompt names the shapes, but a heavier check or filled circle would also comply |
| 76 | 202 | Hidden ", met" or ", not met" text | prompt | outcome | Screen readers hear status | |
| 77 | 208-212 | Error is a paragraph announced as an alert | prompt | outcome | Errors are announced immediately | |
| 78 | 208 | Error appears between rules and button | prompt | outcome | Sets where errors appear | |
| 79 | 217 | Button disabled while sending | prompt | outcome | Prevents double submits | |
| 80 | 226 | Button dims to 70% while sending | prompt | outcome | Shows it's busy | |
| 81 | 227 | Not-allowed cursor while sending | prompt | outcome | Mouse users see it's unavailable | |
| 82 | 227 | Pointer cursor when ready | prompt | outcome | Mouse users see it's clickable | |
| 83 | 230 | Button reads "Create account" | prompt | outcome | What users read | |
| 84 | 230 | Button reads "Creating account…" while sending | prompt | outcome | Shows progress | |

## Excluded

### Meta

- Two-column rules grid with its column gap and one-column fallback (lines 50-52)
- Compact sizing: 13px body text, 16px line height, 16px heading with its 20px line height, 28px inputs, 32px button, and 8px vertical padding (lines 25, 30, 31, 33, 40, 73)
- 628px maximum width and 254px minimum height (lines 23, 24)
- Mouse handlers setting the button color (lines 218-223); the hover color itself is decision 32
- Effect and ref that reset the hover color after sending (lines 103-110, 215)
- Browser's default focus outline, because inline styles can't style focus
- Styles kept in a `styles` object, which only organizes the required inline styles (lines 19-86)

### Forced by outside instructions or the framework

- React with TypeScript, one file, and a default export (lines 1, 2, 88)
- Types and `satisfies` annotations required by TypeScript (lines 4, 86, 103, 112)
- The /api/accounts URL (line 128)
- No added dependencies
- The `key` on each list item, which React requires (line 193)

### Not counted under the other rules

- Masked password field (line 176): common meaning of "password field"
- `type="submit"` (line 216): the default for a button in a form, and implied by submitting the form
- Comments, constant names, and component and variable names
- The status region coming before the form (line 149): it's empty until the form is gone, so nothing changes
- Things the code doesn't do, such as a dark-mode palette, trimming, or clearing the error while typing

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 84 | 67 | 17 | 79.8% |
| Outcome | 66 | 56 | 10 | 84.8% |
| Method | 18 | 11 | 7 | 61.1% |

Close calls noted: 16
