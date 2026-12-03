# Decision coverage: react, SignupForm

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 4-12 | Password rules kept as a list of text and check | prompt | method | One source for display and validation | |
| 2 | 5 | Password needs 10 or more characters | prompt | outcome | Shorter passwords rejected | |
| 3 | 6 | Password needs a digit | prompt | outcome | Passwords without digits rejected | |
| 4 | 7 | Password needs a capital A-Z | prompt | outcome | Passwords without capitals rejected | |
| 5 | 10 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't qualify | |
| 6 | 5-9 | Wording of the displayed rules | prompt | outcome | What people are told to do | Grouped as one purpose; could be four |
| 7 | 87-91 | Five pieces of state | prompt | method | Shapes how the form tracks progress | |
| 8 | 87-88 | Email and password start empty | prompt | outcome | Form loads with blank fields | Could be read as state setup, but blank fields are seen |
| 9 | 95 | Stop the browser's default submit | prompt | method | No full page reload | Removing it reloads the page, but that isn't a working alternative |
| 10 | 94-106 | Validate on submit, not on blur or typing | prompt | outcome | Sets when errors appear | |
| 11 | 97 | Email must look like name@domain.tld | prompt | outcome | Malformed emails blocked | |
| 12 | 14 | Exact email pattern | ai | outcome | Sets which addresses are accepted | |
| 13 | 97-106 | Email checked first, stop at the first failure | prompt | outcome | Only one error shows at a time | Order is implied by the prompt's sequence and "stop" |
| 14 | 98 | Invalid email message wording | prompt | outcome | What people read | |
| 15 | 101 | Any failed rule blocks the request | prompt | outcome | Weak passwords never send | |
| 16 | 102-104 | Invalid password message wording | prompt | outcome | What people read | |
| 17 | 108 | Clear the error once validation passes | prompt | outcome | Old error is gone while sending | |
| 18 | 110 | Use fetch for the request | ai | method | Affects later timeouts and abort handling | No-dependency rule narrows the options, but XMLHttpRequest remains |
| 19 | 111 | POST method | prompt | method | How the data is sent | |
| 20 | 112 | JSON content type header | prompt | method | Server parses it as JSON | |
| 21 | 113 | JSON body with email and password | prompt | method | Sets what the server receives | |
| 22 | 114 | Failed request becomes a missing response | prompt | method | Flow reaches the generic error, no crash | Its visible effect is scored in row 28, so this is the how |
| 23 | 115 | Clear sending after the response | prompt | outcome | Button comes back for retry | |
| 24 | 117 | Success means response.ok, any 2xx | ai | method | Non-201 success still counts as done | Prompt says "succeeded"; an exact status check also fits |
| 25 | 117-118 | Success marks the form done | prompt | outcome | Moves to the confirmation | |
| 26 | 119 | 409 means the email is taken | prompt | method | Selects the taken-email branch | |
| 27 | 122 | Neutral taken-email message | prompt | outcome | Doesn't reveal who has an account | |
| 28 | 124 | Generic error for all other failures | prompt | outcome | Server and connection errors read the same | |
| 29 | 133, 136 | When done, show only the status message | prompt | outcome | Form disappears on success | |
| 30 | 133 | Confirmation message wording | prompt | outcome | Tells people what to do next | |
| 31 | 132 | Confirmation uses role="status" | ai | outcome | Screen readers announce success | "Status message" may mean this; tie-breaker gives it to AI |
| 32 | 130-134 | Status region always on the page | ai | outcome | More reliable announcement | Effect depends on the screen reader |
| 33 | 137 | "signup" class on the form | prompt | method | Hook for outside CSS or tests | Class names don't count, but having the class could differ |
| 34 | 137 | Browser validation turned off | prompt | outcome | No native validation bubbles | |
| 35 | 137, 196 | Submit through the form with a submit button | prompt | outcome | Enter key submits | Implied by "when the form is submitted", not stated for the button |
| 36 | 138 | Heading is level 3 | prompt | outcome | Screen readers announce level 3 | Only heard by screen reader users; size set separately |
| 37 | 138 | Heading wording | prompt | outcome | What people read | |
| 38 | 142, 153 | Visible "Email" and "Password" labels | prompt | outcome | Fields are identified | |
| 39 | 141-163 | Labels wrap their inputs | ai | method | Some voice tools handle for/id better | Could affect assistive tech, but nothing clearly shows it |
| 40 | 141-163 | Password directly below email, stacked | prompt | outcome | Vertical field order | |
| 41 | 33 | Stack built with a flex column | prompt | method | Layout technique | Split from row 40 because a prompt could state either alone |
| 42 | 140 | "fields" class on the wrapper | prompt | method | Hook for outside CSS or tests | Class names don't count, but having the class could differ |
| 43 | 157 | Password autocompletes as new-password | prompt | outcome | Password managers offer to generate one | |
| 44 | 146 | Email autocomplete | ai | outcome | Browsers offer saved emails | |
| 45 | 144 | Email input type | ai | outcome | Email keyboard on phones | |
| 47 | 145, 156 | name attributes on inputs | ai | method | May help autofill | Could be excluded as names; effect on autofill is unclear |
| 48 | 147-148, 159-160 | Inputs controlled by state | ai | method | React owns the field values | State and live updates are prompted; binding value back isn't |
| 49 | 169 | Rules list below the fields | prompt | outcome | Rules are in view near the input | |
| 50 | 180 | Check mark when met, circle when not | prompt | outcome | Shows each rule's status | |
| 51 | 180 | Text characters ✓ and ○, not icons | ai | outcome | Look varies by font | Prompt names the shapes, not how they're drawn |
| 52 | 160, 171 | Rule status updates as you type | prompt | outcome | Live feedback | |
| 53 | 169 | Rule changes announced to screen readers | prompt | outcome | Non-visual feedback | |
| 54 | 169 | Polite live region | ai | outcome | Announcements wait for a pause | |
| 55 | 176 | Each changed rule read in full | ai | outcome | Avoids reading only the changed word | |
| 56 | 62-69, 183 | Hidden ", met" and ", not met" text | ai | outcome | Screen readers get status in words | |
| 57 | 179 | Status symbols hidden from screen readers | ai | outcome | Symbols aren't read aloud | |
| 58 | 158 | Password input described by the rules | ai | outcome | Rules read when the field gets focus | |
| 59 | 92 | Generated id for the rules list | ai | method | No id clashes with multiple forms | |
| 60 | 169 | Rules use a real list element | ai | outcome | Screen readers announce a list | "The list of rules" may define this; tie-breaker gives it to AI |
| 61 | 169 | role="list" | ai | outcome | Keeps list semantics in Safari | |
| 62 | 55 | Default bullets removed | ai | outcome | Status symbols stand alone | May follow from the symbols, but bullets could have stayed |
| 63 | 175 | "met" class on met rules | prompt | method | Hook for outside CSS or tests | Class names don't count, but having the class could differ |
| 64 | 59-60 | Met rules green, unmet gray | ai | outcome | Status also shown by color | |
| 65 | 61 | Fixed-width, centered symbol slot | ai | outcome | Rule text lines up | Could fold into excluded compact sizing; not listed there |
| 66 | 189 | Error paragraph only when there's an error | prompt | outcome | No empty error space | |
| 67 | 190 | "error" class on the paragraph | prompt | method | Hook for outside CSS or tests | Class names don't count, but having the class could differ |
| 68 | 190 | Error announced as an alert | prompt | outcome | Screen readers interrupt with it | |
| 69 | 70 | Error text in dark red | ai | outcome | Error stands out | |
| 70 | 189-203 | Error after the rules, button last | ai | outcome | Sets reading and tab order | Prompt's list order implies it, but only "below the fields" is explicit |
| 71 | 75 | Button background #fd4d57 | prompt | outcome | Brand color | Rows 71-74 split because a prompt could state each alone |
| 72 | 76 | Button text white | prompt | outcome | Contrast with the red | |
| 73 | 81 | Button text uppercase | prompt | outcome | Button's look and tone | |
| 74 | 74 | Button corners square | prompt | outcome | Button's shape | |
| 75 | 109, 197 | Button disabled while sending | prompt | outcome | Prevents double submits | |
| 76 | 202 | "Creating account…" while sending | prompt | outcome | Shows progress | |
| 77 | 202 | "Create account" otherwise | prompt | outcome | States the action | |
| 78 | 200 | Disabled button dimmed to 70% | ai | outcome | Disabled state is visible | |
| 79 | 200 | Not-allowed cursor while disabled | ai | outcome | Mouse users see it's blocked | |
| 80 | 82 | Pointer cursor on the button | ai | outcome | Mouse users see it's clickable | |
| 81 | 80 | Button letter spacing | ai | outcome | Uppercase text reads differently | |
| 82 | 32, 35, 79 | Font weights | ai | outcome | Sets visual hierarchy | |
| 83 | 26, 46, 77 | System font stack, inherited by controls | ai | outcome | Font varies by device | |
| 84 | 24-25, 44-45 | Fixed white background and dark text | ai | outcome | Stays light in dark mode | Light-only may be incidental, but the fixed colors cause it |
| 85 | 42-43, 73 | Gray square inputs, borderless button | ai | outcome | Sets how controls look | |
| 86 | 27-28, 30, 47, 78 | Text sizes not named as meta | ai | outcome | Base and confirmation text size | Compact-sizing exclusion names only heading, rule and error text |
| 87 | 21-22 | Form fills the available width | ai | outcome | Sets width at 700px and narrow screens | May be driven by the container, but wasn't reported as meta |

## Excluded as meta or forced

Meta (listed in the brief):

- Labels to the left of the inputs (lines 34-35), plus the input fill that goes with them (lines 37-38)
- Password rules in two columns (lines 50-52)
- Compact sizing: heading, rule and error text sizes, input and button heights, gaps, padding, and related margins and line heights (lines 23, 30-34, 39-41, 53-54, 56-57, 59-60, 70, 72)
- Full-width button (a result of the form's flex column)
- Disabled styling applied from state instead of CSS (line 200; the dimmed look is row 78)
- Hand-added hover effect: BRAND_RED_HOVER, onMouseEnter, onMouseLeave (lines 17, 198-199)

Forced by outside instructions:

- React with TypeScript, one file, default export
- Inline `style` props, including the shared styles object (lines 19-84)
- The /api/accounts URL (line 110)
- No added dependencies
- Fitting 628px by 254px, as far as it drove the meta choices above

Not scored under the other counting rules:

- The component name and other identifiers
- The prompted comment about not revealing accounts (lines 120-121), since comments don't count; its message is row 27

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---:|---:|---:|---:|
| Overall | 87 | 52 | 35 | 59.8% |
| Outcome | 68 | 39 | 29 | 57.4% |
| Method | 19 | 13 | 6 | 68.4% |

Close calls noted: 29
