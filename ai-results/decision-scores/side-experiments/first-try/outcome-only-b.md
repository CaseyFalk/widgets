# Decision coverage: outcome-only

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 28-29, 47-49, 77, 86, 233 | Fixed color palette: page, text, field, button, error | prompt | outcome | Sets overall look | |
| 2 | 27, 45, 59-60, 66, 82, 156, 179, 218 | All spacing values | prompt | outcome | Sets density | |
| 3 | 32-33, 35-36, 52, 63-64, 77, 88 | All text sizes and line heights | prompt | outcome | Sets legibility | |
| 4 | 36, 38, 89 | Font weights: heading, labels, button | prompt | outcome | Sets hierarchy | |
| 5 | 31, 51, 87 | System font throughout, including controls | prompt | outcome | Matches the OS | |
| 6 | 31 | Exact font stack and fallback order | ai | outcome | Font differs on some systems | Prompt says only "system font"; visible only where entries differ |
| 7 | 26 | Content fills available width | prompt | outcome | Scales with container | |
| 8 | 154 | Heading with its text | prompt | outcome | Names the form | |
| 9 | 154 | Heading is level 1 | ai | outcome | Screen reader hears level | |
| 10 | 154-240 | Order: heading, email, password, rules, error, button | prompt | outcome | Sets reading order | |
| 11 | 37, 156-177, 179-194 | Labels sit left of fields | prompt | outcome | Horizontal rows | |
| 12 | 38 | Fixed 68px label column | prompt | outcome | Fields align | |
| 13 | 37 | Labels vertically centered with fields | prompt | outcome | Label alignment | |
| 14 | 158, 181 | Label text "Email" and "Password" | prompt | outcome | Names the fields | |
| 15 | 40 | Fields fill remaining width | prompt | outcome | Field width flexes | |
| 16 | 41 | Fields may shrink below their default width | ai | outcome | No overflow when narrow | |
| 17 | 43, 81 | Control heights: 32px fields, 34px button | prompt | outcome | Control size | |
| 18 | 49-50, 84-85 | Borders and square corners | prompt | outcome | Control shape | |
| 19 | 186 | Password text is masked | prompt | outcome | Hides typed password | Common meaning of "password field", but the prompt also states it, so counted |
| 20 | 8-12, 209 | Show four rules with their text | prompt | outcome | Requirements visible up front | |
| 21 | 55, 58 | Rules in two columns | prompt | outcome | Rule block is compact | |
| 22 | 55, 58, 198 | Rules fill row by row | ai | outcome | Changes which rule sits where | |
| 23 | 58 | Columns start at equal width | ai | outcome | Sets where the right column starts | Line 58 is meta for growth only; equal width is not explained by the size limit |
| 24 | 203 | ○ when unmet, ✓ when met | prompt | outcome | Shows rule state | |
| 25 | 202 | Mark color by state | prompt | outcome | Reinforces rule state | |
| 26 | 67 | Marks in a 14px centered slot | prompt | outcome | Marks line up | |
| 27 | 66-67 | Wrapped rule text hangs beside the mark | ai | outcome | Narrow-screen wrapping differs | Only seen when a rule wraps; flex may just implement the prompt's slot |
| 28 | 199 | Marks update on every keystroke | prompt | outcome | Live password feedback | |
| 29 | 79-80 | Button is full width | prompt | outcome | Button spans form | |
| 30 | 238 | Button reads "CREATE ACCOUNT" | prompt | outcome | Names the action | |
| 31 | 90-91 | Button uppercase with 0.04em letter spacing | prompt | outcome | Button text style | |
| 32 | 234 | Pointer cursor on button | prompt | outcome | Signals clickable with a mouse | |
| 33 | 233 | Button darkens to #e8434d on hover | prompt | outcome | Hover feedback | |
| 34 | 233 | No hover color while submitting | ai | outcome | Pending button stays flat | |
| 35 | 30 | Fixed light appearance in dark mode | prompt | outcome | Dark mode looks the same | |
| 36 | 4, 116 | Email pattern | prompt | outcome | Sets accepted addresses | |
| 37 | 116, 165 | Email not trimmed, so outer whitespace fails; uses a text input | prompt | outcome | Spaces get rejected | `type="email"` looks like a free choice, but browsers trim it, which would break the prompt |
| 38 | 8 | Password needs 10 or more characters | prompt | outcome | Minimum length | |
| 39 | 8 | Length counted in code points | ai | outcome | An emoji counts once | "Characters" could be read as defining this; tie-breaker gives it to the AI |
| 40 | 9 | Password needs a digit 0-9 | prompt | outcome | Other digits rejected | |
| 41 | 10 | Password needs a capital A-Z | prompt | outcome | Accented capitals rejected | |
| 42 | 13 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols rejected | |
| 43 | 153 | Browser validation turned off | prompt | outcome | No native bubbles | |
| 44 | 153, 227 | Enter submits like clicking | prompt | outcome | Keyboard submission works | |
| 45 | 111-123 | Validate only on submit | prompt | outcome | No early errors | |
| 46 | 17, 117 | Email error text | prompt | outcome | Explains the failure | |
| 47 | 18-19, 121 | Password error text | prompt | outcome | Explains the failure | |
| 48 | 116-123 | Email checked before password | prompt | outcome | Decides which error shows | |
| 49 | 98, 220 | Only one error at a time | prompt | outcome | Never stacks messages | |
| 50 | 172, 189, 220 | Error stays while typing, until next submit | prompt | outcome | Message can go stale | |
| 51 | 125 | Valid submit clears the error | prompt | outcome | Old error disappears | |
| 52 | 218 | No gap held for an absent error | prompt | outcome | Layout grows on error | "Any error" and 8px apart imply this, but it is not stated outright |
| 53 | 113, 228 | Button can't be clicked while submitting | prompt | outcome | Stops a second click | |
| 54 | 228 | Uses `aria-disabled`, not `disabled` | ai | outcome | Button keeps keyboard focus | |
| 55 | 113 | Enter ignored while submitting | ai | outcome | Stops a keyboard resubmit | "Same as clicking" plus "can't be clicked" may imply this; tie-breaker gives it to the AI |
| 56 | 103, 113, 127, 139 | Synchronous ref guards against double submit | ai | method | Blocks same-tick duplicates | |
| 57 | 238 | Button reads "CREATING ACCOUNT…" | prompt | outcome | Shows progress | |
| 58 | 235 | Button dims to 70% | prompt | outcome | Shows progress | |
| 59 | 234 | Not-allowed cursor while submitting | prompt | outcome | Signals unavailable | |
| 60 | 162-193 | Fields stay editable while submitting | prompt | outcome | Typing continues during request | Satisfied by not disabling them; counted as behavior, not an absence |
| 61 | 139-140 | Form returns to normal after a failure | prompt | outcome | Retry is possible | |
| 62 | 96-97, 135, 137 | Typed values stay after a general failure | prompt | outcome | No retyping needed | |
| 63 | 96-97, 135 | Typed values stay after a taken email | ai | outcome | Password stays filled in | The prompt's "stays" sentence sits in the general-failure bullet only |
| 64 | 130 | Sends a POST | ai | method | Depends on the API contract | |
| 65 | 131-132 | JSON body with email and password | ai | method | Depends on the API contract | |
| 66 | 134 | Any 2xx response means success | ai | method | Sets what counts as created | |
| 67 | 135 | 409 means the email is taken | ai | method | Depends on the API contract | |
| 68 | 20, 135 | Taken-email message | prompt | outcome | Points toward signing in | |
| 69 | 21, 135 | General message for other server errors | prompt | outcome | Invites a retry | |
| 70 | 21, 136-137 | General message for a lost connection | prompt | outcome | Invites a retry | |
| 71 | 149 | Success message text | prompt | outcome | Directs to inbox | |
| 72 | 152 | Success replaces the form | prompt | outcome | No resubmitting | |
| 73 | 157, 180 | Fields announced with their labels | prompt | outcome | Screen reader names fields | |
| 74 | 157, 180 | Real label elements | ai | outcome | Clicking a label focuses its field | The prompt asks only for announcing; click-to-focus is what makes this visible |
| 75 | 191 | Password field described by the rules | prompt | outcome | Rules read on focus | |
| 76 | 205 | Rule changes read politely, in full | prompt | outcome | Non-interrupting updates | |
| 77 | 210 | ", met" or ", not met" after each rule | prompt | outcome | Spoken rule state | |
| 78 | 202 | Marks hidden from screen readers | prompt | outcome | Symbols not read | |
| 79 | 197, 201 | Rules announced as a list | prompt | outcome | Gives list count and context | |
| 80 | 197, 201 | `ul` with explicit `role="list"` | ai | method | Survives Safari's list stripping | Other markup could announce the same; the prompt's list outcome is counted in 79 |
| 81 | 218 | Errors use an alert | prompt | outcome | Announced immediately | |
| 82 | 148 | Success uses a status role | prompt | outcome | Announced as status | |
| 83 | 148, 218 | Live regions mounted before their text | ai | method | More reliable announcements | Could change whether a message is heard; unsure, so method |
| 84 | 99, 114, 220 | Repeated error announced again per submit | ai | outcome | Retry failure is heard | "Announced immediately" may already cover repeats; tie-breaker gives it to the AI |
| 85 | 205 | One live region per rule | ai | method | Each rule announced separately | |
| 86 | 208 | Rule text replaced by key when state changes | ai | method | Full text read more reliably | Affects screen readers that ignore `aria-atomic`; a working alternative would sound the same |
| 87 | 66, 68-76, 210 | Clip technique hides the suffix visually | ai | method | Stays readable by assistive tech | |
| 88 | 173, 190 | Invalid state exposed on the failing field | ai | outcome | Field announced as invalid | |
| 89 | 174, 191 | Error linked to the failing field | ai | outcome | Error reread on focus | |
| 90 | 191, 197, 210 | Password description includes each rule's current state | ai | outcome | Focus reads ", not met" | Follows from reusing the rules list; arguably part of "described by the rules" |
| 91 | 167 | Saved emails offered | prompt | outcome | Browser autofill works | |
| 92 | 187 | New password suggested | prompt | outcome | Password manager prompts | |
| 93 | 166 | Email keyboard on phones | prompt | outcome | Shows @ key | |
| 94 | 168 | Autocapitalize off on email | ai | outcome | Phone leaves first letter alone | |
| 95 | 169 | Autocorrect off on email | ai | outcome | Address isn't rewritten | |
| 96 | 170 | Spellcheck off on email | ai | outcome | No red underline | |
| 97 | 46 | Native field appearance removed | ai | method | Guards against platform styling | May change rendering on some platforms, but nothing clearly shows it; unsure, so method |
| 98 | 105-109 | Generated element IDs | ai | method | No ID collisions | |
| 99 | 96-97, 171-172, 188-189 | Both fields controlled through React state | ai | method | Rerenders on every keystroke | |
| 100 | 6-15, 120, 198 | One rule table for display and validation | ai | method | Display and validation can't drift | |
| 101 | 98, 173-174, 190-191 | Error stored as text and compared to find the field | ai | method | Field state depends on strings | |
| 102 | 98-101 | Separate state flags instead of one status | ai | method | Impossible states are possible | |

## Excluded

### Forced by outside instructions

- React with TypeScript, a single file, and the default export
- Inline `style` props, including the shared `styles` object
- The /api/accounts URL (line 129)
- No dependencies
- The 628px by 254px size limit, beyond the meta choices below

### Meta

- Right rule column that can grow in a wider system font (line 58, the `minmax(max-content, 1fr)` part)
- React state and mouse handlers for hover (lines 102, 229-230)
- The browser's default focus ring

### Not counted under other rules

- `satisfies`, `key` props, imports, and other language or framework requirements
- `preventDefault` (line 112), which is part of making the form submit in place under decision 44
- `box-sizing`, margin and padding resets, and `fontFamily: 'inherit'`, which are folded into the prompt's stated sizes and font
- Names and comments
- Anything the code doesn't do, such as request timeouts or a narrow-screen layout change
- Close call: focus doesn't move on success. The prompt states it, but the code has no focus handling, so it counts as something the code doesn't do.
- Close call: `name` attributes on the fields (lines 164, 185). They could help password managers, but I treated them as names.

## Scores

| Group | Code score | Prompt score | Gap | Coverage |
|---|---|---:|---|---|
| Overall | 102 | 67 | 35 | 65.7% |
| Outcome | 86 | 67 | 19 | 77.9% |
| Method | 16 | 0 | 16 | 0.0% |

Close calls noted: 19 (17 in the table, 2 in the exclusions).
