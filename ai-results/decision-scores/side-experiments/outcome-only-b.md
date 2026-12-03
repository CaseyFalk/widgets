# Decision coverage: outcome-only

| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 6, 45 | Exact email pattern | prompt | outcome | Which addresses are accepted | |
| 2 | 6, 105 | Whitespace around the email fails: no trim, and `type="text"` so the browser doesn't strip it | prompt | outcome | Padded addresses are rejected | `type="text"` looks like an AI choice, but `type="email"` would strip whitespace and break the prompt's rule |
| 3 | 106 | Email keyboard on phones | prompt | outcome | Easier typing on phones | |
| 4 | 107 | Browser can offer saved emails | prompt | outcome | Autofill is available | |
| 5 | 108 | Email field doesn't auto-capitalize | prompt | outcome | No capitalized first letter | |
| 6 | 109 | Email field doesn't autocorrect | prompt | outcome | Address isn't altered | |
| 7 | 110 | Email field doesn't spellcheck | prompt | outcome | No red underlines | |
| 8 | 124 | Password text is masked | prompt | outcome | Typed text is hidden | |
| 9 | 125 | Browser can suggest a new password | prompt | outcome | Password managers help | |
| 10 | 11 | Password needs 10 or more characters | prompt | outcome | Short passwords are rejected | |
| 11 | 8, 11 | Length counts characters as people see them | prompt | outcome | An emoji counts as one | |
| 12 | 12 | Password needs a digit 0 to 9 | prompt | outcome | Other digits don't count | |
| 13 | 13 | Password needs a capital A to Z | prompt | outcome | Accented capitals don't count | |
| 14 | 14 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't count | |
| 15 | 11-14 | Wording and order of the four rules | prompt | outcome | What people read | |
| 16 | 142 | ○ when unmet, ✓ when met | prompt | outcome | Shows rule state | |
| 17 | 141 | Mark color changes with rule state | prompt | outcome | Shows rule state | |
| 18 | 127, 138 | Rules update on every keystroke | prompt | outcome | Live feedback while typing | |
| 19 | 88 | Browser validation messages off | prompt | outcome | Only the form's own errors appear | |
| 20 | 87-92, 163 | Enter in a field submits, same as clicking | prompt | outcome | Keyboard submission works | |
| 21 | 42-55 | Nothing is checked until submit | prompt | outcome | When errors appear | |
| 22 | 45-55 | Email is checked before password | prompt | outcome | Which error shows first | |
| 23 | 26, 155-159 | Only one error shows at a time | prompt | outcome | No stacked errors | |
| 24 | 46 | Invalid email message | prompt | outcome | What people read | |
| 25 | 50-53 | Invalid password message | prompt | outcome | What people read | |
| 26 | 39, 112, 127 | Error stays while typing, changes only on next submit | prompt | outcome | Stale error can linger | Produced by not clearing it, but it's visible behavior, so counted rather than treated as "code doesn't do" |
| 27 | 59 | A valid submit clears any error | prompt | outcome | Error disappears during creation | |
| 28 | 43 | A second click does nothing while creating | prompt | outcome | No duplicate account requests | |
| 29 | 43 | Enter does nothing while creating | prompt | outcome | No duplicate account requests | |
| 30 | 174 | Button reads "CREATING ACCOUNT…" while creating | prompt | outcome | Shows progress | |
| 31 | 170 | Button dims to 70% while creating | prompt | outcome | Shows it's unavailable | |
| 32 | 171 | Not-allowed cursor while creating | prompt | outcome | Shows it's unavailable | |
| 33 | 103-116, 122-131 | Fields stay editable while creating | prompt | outcome | Typing isn't blocked | No `disabled` attribute to point to, but visible behavior, so counted |
| 34 | 169 | No hover color while creating | prompt | outcome | Button doesn't look clickable | |
| 35 | 164 | Button stays focusable while creating | prompt | outcome | Keyboard focus isn't lost | |
| 36 | 164 | Button announced as unavailable while creating | prompt | outcome | Screen reader users know the state | |
| 37 | 68-69 | Taken email message | prompt | outcome | Points people to sign-in | |
| 38 | 70-72 | Other server failures show the general message | prompt | outcome | People are told to retry | |
| 39 | 73-74 | Lost connection shows the general message | prompt | outcome | People are told to retry | |
| 40 | 75-78 | Form returns to usable after a failure | prompt | outcome | People can retry | |
| 41 | 24-25 | Typed values stay after a failure | prompt | outcome | No retyping | Produced by not resetting state, but visible behavior, so counted |
| 42 | 86 | Success replaces the whole form | prompt | outcome | Form is gone | |
| 43 | 181 | Success message wording | prompt | outcome | What people read | |
| 44 | 180 | Success announced as a status update | prompt | outcome | Screen reader users hear it | |
| 45 | 154 | Errors announced immediately | prompt | outcome | Screen reader users hear them | |
| 46 | 98, 104, 119, 123 | Fields announced with their labels | prompt | outcome | Fields are identifiable | |
| 47 | 98, 104, 119, 123 | Clicking a label focuses its field | prompt | outcome | Larger click target | |
| 48 | 129, 136 | Password field described by the rules | prompt | outcome | Rules are read on focus | |
| 49 | 129, 146 | Description includes each rule's current state | prompt | outcome | State is read on focus | |
| 50 | 140, 146 | Rule changes read politely in full with ", met" or ", not met" | prompt | outcome | Live feedback without looking | |
| 51 | 141 | Marks aren't read aloud | prompt | outcome | Less screen reader noise | |
| 52 | 136 | Rules announced as a list | prompt | outcome | Screen reader users hear the structure | |
| 53 | 113, 128 | Field at fault announced as invalid | prompt | outcome | Screen reader users find the problem | |
| 54 | 114, 129 | Error read as part of the field's description | prompt | outcome | Error is heard on focus | |
| 55 | 156 | A repeated error is announced again | prompt | outcome | Repeat failures aren't silent | |
| 56 | 94 | Heading announced as level 1 | prompt | outcome | Screen reader navigation | |
| 57 | 94 | Heading wording | prompt | outcome | What people read | |
| 58 | 99, 120 | Label wording | prompt | outcome | What people read | |
| 59 | 174 | Button wording in uppercase | prompt | outcome | What people read and hear | Literal capitals rather than a text transform could affect screen readers, but the prompt gives the literal text |
| 60 | 94-175 | Order: heading, rows, rules, error, button | prompt | outcome | Page reading order | |
| 61 | 97-132 | Email row above password row | prompt | outcome | Field order | |
| 62 | 213, 218 | Label sits left of its field in a fixed column | prompt | outcome | Layout of the rows | |
| 63 | 214 | Label vertically centered with its field | prompt | outcome | Alignment of the rows | |
| 64 | 223 | Fields fill the remaining width | prompt | outcome | Field width | |
| 65 | 224 | Fields can shrink below their default width | prompt | outcome | No overflow on narrow screens | |
| 66 | 239-240 | Rules in two columns | prompt | outcome | Layout of the rules | |
| 67 | 240 | Columns start at equal widths | prompt | outcome | Layout of the rules | "Start at" defines only the starting width; holding them equal is split out as 88 |
| 68 | 239 | Rules fill row by row | prompt | outcome | Rule positions | |
| 69 | 136, 243 | Rule list starts at the left edge of the content | prompt | outcome | Not indented under the fields | |
| 70 | 250, 260-261 | Wrapped rule text stays beside the mark | prompt | outcome | Tidy wrapping | |
| 71 | 256 | Mark centered in its slot | prompt | outcome | Marks line up | |
| 72 | 189 | Content fills the available width | prompt | outcome | Form width | |
| 73 | 282 | Button is full width | prompt | outcome | Button width | |
| 74 | 169 | Button darkens on hover | prompt | outcome | Mouse feedback | |
| 75 | 171 | Pointer cursor on the button | prompt | outcome | Mouse feedback | |
| 76 | 191-193 | Fixed light appearance in dark mode | prompt | outcome | Same look in dark mode | |
| 77 | 141, 169, 191-192, 230-233, 274, 288 | All color values (grouped) | prompt | outcome | Overall look | Grouped as purely visual; state-driven changes are 17 and 74 |
| 78 | 190, 200, 208-209, 228, 241-242, 251, 273 | All spacing (grouped) | prompt | outcome | Overall look | Includes zero vertical padding on fields and button, which the prompt doesn't state but doesn't visibly change |
| 79 | 195, 201, 235, 245, 275, 290, 296 | All text sizes (grouped) | prompt | outcome | Overall look | |
| 80 | 196, 246, 276, 297 | All line heights (grouped) | prompt | outcome | Overall look | |
| 81 | 202, 219, 291 | All font weights (grouped) | prompt | outcome | Overall look | |
| 82 | 194, 234, 289 | Font stack, used by fields and button too | prompt | outcome | Overall look | |
| 83 | 218, 226, 255, 283 | Fixed sizes: label column, field, mark slot, button (grouped) | prompt | outcome | Overall look | |
| 84 | 231, 286 | Field border, no button border (grouped) | prompt | outcome | Overall look | |
| 85 | 232, 287 | Square corners (grouped) | prompt | outcome | Overall look | |
| 86 | 292 | Button letter spacing | prompt | outcome | Overall look | |
| 87 | 165 | Touch doesn't trigger the hover color | ai | outcome | No stuck or flashing color on touch | The hover mechanism is meta, but this condition changes what touch users see, so counted |
| 88 | 240 | `minmax(0, …)` holds columns equal and lets them shrink below their content | ai | outcome | Narrow-screen wrapping of the rules | Prompt says only "start at"; plain `1fr` columns could differ on very narrow screens |
| 89 | 229 | Native field appearance removed | ai | outcome | No native chrome on some browsers | Could be read as required by the prompt's field styling, but the prompt doesn't state it, so the tie-breaker gives it to the AI |
| 90 | 69 | Taken email treated as the email field's fault, so it's invalid and described by the error | ai | outcome | What screen readers announce | Prompt says "field at fault" but doesn't say a taken email qualifies, so the tie-breaker gives it to the AI |
| 91 | 81-82, 113-114, 128-129 | Invalid state stays while the person types | ai | outcome | Corrected field still announced invalid | Prompt says this about the visible error, not the invalid state |
| 92 | 129 | Error read before the rules in the password description | ai | outcome | Order screen readers hear | Prompt requires both parts but no order; changes what's heard, so outcome |
| 93 | 8, 11 | `Intl.Segmenter` to count characters | ai | method | Fails at load on browsers without it | Failure on older browsers would be visible, but the rule compares working alternatives, so method |
| 94 | 10-15, 49, 138 | One rule table drives both display and validation | ai | method | Rules can't drift apart | |
| 95 | 24-25, 111-112, 126-127 | Controlled inputs in React state | ai | method | Re-render on every keystroke | |
| 96 | 26-28 | Separate submitting and created flags instead of one status | ai | method | Harder to extend without bad states | |
| 97 | 21, 38-40, 81-82 | One error object tagged with its field | ai | method | Field state derives from the error | |
| 98 | 30, 43, 57, 76 | Ref guard alongside the submitting state | ai | method | Blocks same-tick double submits | A state-only guard might differ on a very fast double click; unclear, so the tie-breaker makes it method |
| 99 | 32-36 | `useId` for element IDs | ai | method | No ID clashes across instances | |
| 100 | 87-92, 163 | Real form submit event instead of key handlers | ai | method | Simpler Enter handling | Could affect password manager behavior, not clearly, so the tie-breaker makes it method |
| 101 | 62 | POST request | ai | method | Must match the endpoint | |
| 102 | 63-64 | JSON encoding with a Content-Type header | ai | method | Must match the endpoint | |
| 103 | 64 | Body fields `email` and `password` | ai | method | Must match the endpoint | |
| 104 | 66 | Any 2xx response means success | ai | method | How success is recognized | |
| 105 | 68 | 409 status means the email is taken | ai | method | Other codes get the general error | |
| 106 | 154, 180 | Live regions stay mounted | ai | method | Announcements fire reliably | |
| 107 | 21, 39, 156 | Attempt counter remounts the error node | ai | method | Forces the re-announcement | |
| 108 | 154 | `role="alert"` for immediate announcements | ai | method | How errors reach screen readers | An assertive live region should sound the same, but some screen readers could differ, so the tie-breaker makes it method |
| 109 | 140 | Each rule is its own atomic live region | ai | method | How rule changes are announced | One shared region might phrase simultaneous changes differently; not clearly, so the tie-breaker makes it method |
| 110 | 129, 136 | Description reuses the rule list by ID | ai | method | Description stays in sync | A separate hidden description should read the same; not clearly different, so the tie-breaker makes it method |
| 111 | 239-240 | CSS grid for the rule columns | ai | method | Layout technique | |
| 112 | 206-208, 213 | Flexbox for the label and field rows | ai | method | Layout technique | |
| 113 | 250, 255, 260 | Flexbox for mark and rule text | ai | method | Layout technique | |

## Excluded

### Meta

- React state from pointer events for hover, instead of CSS (the touch condition is scored separately as 87)
- The 1px, zero-opacity inline span for the hidden ", met" text
- Margins instead of flex gap for the 8px spacing
- The browser's default focus ring

### Forced by outside instructions

- React with TypeScript, one file, default export
- Inline `style` props only, including the shared style objects they use
- The `/api/accounts` URL, and no backend
- No dependencies, which is why no library handles requests, validation, or character counting
- The 628px by 254px fit, which didn't force anything beyond the meta choices above

### Not counted because the code doesn't do it

- Nothing else on screen (no other fields, links, messages, or effects)
- Focus doesn't move on success. Close call: it's a prompt rule, but there's no line that does it. Items 26, 33, and 41 were counted because they keep visible state or interaction working.
- Heading line height, inherited as 20px. Close call: the prompt doesn't state it and it's visible, but the code never sets it.
- Rules staying in two columns on narrow screens. Close call: there's no line that decides it, and the prompt gives no exception.

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 113 | 86 | 27 | 76.1% |
| Outcome | 92 | 86 | 6 | 93.5% |
| Method | 21 | 0 | 21 | 0.0% |

Close calls noted: 23 (20 in the table, 3 in the exclusions).
