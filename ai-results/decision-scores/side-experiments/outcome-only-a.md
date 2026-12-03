| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 4, 169, 191-192, 230-231, 233, 288 | Static colors: page, text, typed text, field, border, button | prompt | outcome | Sets the form's look and contrast | Grouped as purely visual by analogy with spacing and text sizes; state colors are kept separate |
| 2 | 194, 234, 289 | Font stack, used by fields and button too | prompt | outcome | Typeface varies by platform | |
| 3 | 195, 201, 235, 245, 275, 290, 296 | All text sizes | prompt | outcome | Sets hierarchy and fit | |
| 4 | 196, 246, 276, 297 | All line heights | prompt | outcome | Sets text density and height | Kept apart from text sizes because a prompt could state one without the other |
| 5 | 202, 219, 291 | All font weights | prompt | outcome | Sets emphasis | |
| 6 | 190, 200, 208-209, 228, 241-242, 251, 273 | All spacing | prompt | outcome | Sets density and fit | |
| 7 | 218, 226, 255, 283 | Fixed dimensions: label column, field, mark slot, button | prompt | outcome | Sets alignment and target size | |
| 8 | 231-232, 286-287 | Borders and square corners | prompt | outcome | Sets control shape | |
| 9 | 189 | Form fills the available width | prompt | outcome | Adapts to the container | |
| 10 | 94-175 | Order: heading, rows, rules, error, button | prompt | outcome | Sets reading and tab flow | |
| 11 | 97, 118, 213 | Label sits left of its field | prompt | outcome | Uses less height | |
| 12 | 214 | Label vertically centered with its field | prompt | outcome | Label lines up with field | |
| 13 | 223 | Fields fill the remaining width | prompt | outcome | Fields are aligned and wide | |
| 14 | 224 | Fields can shrink below default width | prompt | outcome | No overflow when narrow | |
| 15 | 282 | Button is full width | prompt | outcome | Larger target | |
| 16 | 174, 292 | Button uppercase with 0.04em letter spacing | prompt | outcome | Button text styling | |
| 17 | 171 | Pointer cursor on the button | prompt | outcome | Signals clickable | |
| 18 | 165-166, 169 | Button darkens to #e8434d on hover | prompt | outcome | Mouse feedback | |
| 19 | 193 | Fixed light appearance in dark mode | prompt | outcome | Dark mode looks the same | |
| 20 | 94 | Heading text | prompt | outcome | Names the task | |
| 21 | 94 | Heading is level 1 | prompt | outcome | Screen reader navigation | |
| 22 | 99, 120 | Label text | prompt | outcome | Names the fields | |
| 23 | 174 | Button text "CREATE ACCOUNT" | prompt | outcome | Names the action | |
| 24 | 11-14, 145 | Four rule texts shown | prompt | outcome | Tells people the requirements | |
| 25 | 239-240 | Rules in two columns | prompt | outcome | Saves height | |
| 26 | 239-240 | Rules fill row by row | prompt | outcome | Sets rule order | |
| 27 | 240 | Columns start at equal widths | prompt | outcome | Balanced columns | |
| 28 | 136 | Rule list starts at the content's left edge | prompt | outcome | Full width for rules | |
| 29 | 250, 259-262 | Wrapped rule text stays beside the mark | prompt | outcome | Clean wrapping | |
| 30 | 142, 256 | ○ and ✓ marks, centered in their slot | prompt | outcome | Shows rule state | |
| 31 | 141 | Mark color by state | prompt | outcome | Met rules stand out | |
| 32 | 127, 138 | Marks update on every keystroke | prompt | outcome | Live feedback | |
| 33 | 6 | Exact email pattern | prompt | outcome | Sets accepted addresses | |
| 34 | 45, 64 | Surrounding whitespace is not trimmed and fails | prompt | outcome | Rejects padded emails | |
| 35 | 11 | Password needs 10 or more characters | prompt | outcome | Sets accepted passwords | |
| 36 | 11 | Length counts characters as people see them | prompt | outcome | Emoji counts as one | |
| 37 | 12 | Password needs a digit 0-9 | prompt | outcome | Sets accepted passwords | |
| 38 | 13 | Password needs a capital A-Z, not accented | prompt | outcome | Sets accepted passwords | |
| 39 | 14 | Password needs one of !@#$%^&* | prompt | outcome | Sets accepted passwords | |
| 40 | 88 | Browser validation messages turned off | prompt | outcome | Only the form's errors appear | |
| 41 | 87, 89, 163 | Enter in a field submits | prompt | outcome | Keyboard submit | |
| 42 | 42-55, 89-92 | Nothing is checked until submit | prompt | outcome | No early errors | |
| 43 | 45-55 | Email is checked before password | prompt | outcome | Sets which error shows | |
| 44 | 26, 155-159 | Only one error at a time | prompt | outcome | Less noise, but sequential fixes | |
| 45 | 46 | Invalid email message | prompt | outcome | Explains the problem | |
| 46 | 50-53 | Invalid password message | prompt | outcome | Explains the problem | |
| 47 | 274 | Error color #b3261e | prompt | outcome | Error stands out | |
| 48 | 112, 127, 155 | Error stays while typing | prompt | outcome | Can show a stale error | Implemented by the change handlers leaving the error alone, so it is close to something the code doesn't do |
| 49 | 59 | Error clears when a valid submit starts | prompt | outcome | Old error is gone during creation | |
| 50 | 43 | Second click does nothing while creating | prompt | outcome | No duplicate accounts | |
| 51 | 174 | Button reads "CREATING ACCOUNT…" | prompt | outcome | Shows progress | |
| 52 | 170 | Button dims to 70% while creating | prompt | outcome | Shows it's unavailable | |
| 53 | 171 | Not-allowed cursor while creating | prompt | outcome | Shows it's unavailable | |
| 54 | 103-116, 122-131 | Fields can still be typed in while creating | prompt | outcome | Edits are possible mid-request | No disabled attribute, so it is close to something the code doesn't do |
| 55 | 169 | No hover color while creating | prompt | outcome | Button doesn't look clickable | |
| 56 | 43 | Enter does nothing while creating | prompt | outcome | No duplicate submit | |
| 57 | 69 | Message for an email already taken | prompt | outcome | Points toward signing in | |
| 58 | 70-71 | Other server failures show the generic message | prompt | outcome | Invites a retry | |
| 59 | 73-74 | Connection failure shows the generic message | prompt | outcome | Invites a retry | |
| 60 | 24-25, 71, 74 | Typed values stay after a generic failure | prompt | outcome | No retyping | |
| 61 | 86 | Success replaces the form | prompt | outcome | Prevents another submit | |
| 62 | 181 | Success message text | prompt | outcome | Tells people the next step | |
| 63 | 86, 181 | Focus isn't moved on success | prompt | outcome | Keyboard users aren't moved to the message | No focus call exists, so this could be read as something the code doesn't do; counted because the prompt names it and it affects keyboard use |
| 64 | 98, 119 | Fields announced with their labels | prompt | outcome | Screen reader names fields | |
| 65 | 98, 119 | Clicking a label focuses its field | prompt | outcome | Larger click target | |
| 66 | 129 | Password field described by the rules | prompt | outcome | Requirements read on focus | |
| 67 | 140 | Rule changes announced politely | prompt | outcome | Doesn't interrupt typing | |
| 68 | 140, 146 | Full rule text read with ", met" or ", not met" | prompt | outcome | State is clear by ear | |
| 69 | 141 | Marks aren't read aloud | prompt | outcome | No symbol noise | |
| 70 | 136 | Rules announced as a list | prompt | outcome | Screen reader hears structure | role="list" treated as part of this outcome because Safari would otherwise drop list semantics; could be its own AI decision |
| 71 | 154 | Errors announced immediately | prompt | outcome | Errors can't be missed | |
| 72 | 180 | Success announced as a status update | prompt | outcome | Success is heard politely | |
| 73 | 107 | Saved email offered on the email field | prompt | outcome | Faster entry | |
| 74 | 125 | New password suggested on the password field | prompt | outcome | Stronger passwords | |
| 75 | 106 | Email keyboard on phones | prompt | outcome | Easier mobile entry | |
| 76 | 108 | Email field doesn't auto-capitalize | prompt | outcome | No altered address | |
| 77 | 109 | Email field doesn't autocorrect | prompt | outcome | No altered address | |
| 78 | 110 | Email field doesn't spellcheck | prompt | outcome | No red underlines | |
| 79 | 113, 128 | Field at fault announced as invalid | prompt | outcome | Screen reader finds the problem | |
| 80 | 114, 129 | Error read as part of the field's description | prompt | outcome | Error heard on focus | |
| 81 | 156 | A repeated error is announced again | prompt | outcome | Retry failures aren't silent | |
| 82 | 129, 146 | Password description includes each rule's current state | prompt | outcome | State heard on focus | |
| 83 | 164 | Button stays focusable while creating | prompt | outcome | Focus isn't lost | Split from row 84 although one attribute does both, because a prompt could state either alone |
| 84 | 164 | Button announced as unavailable while creating | prompt | outcome | Screen reader hears the state | |
| 85 | 105 | Email input is type text, not type email | ai | outcome | Whitespace reaches validation | The prompt's whitespace rule nearly forces it, but it never names the type; AI by tie-breaker |
| 86 | 165 | Touch doesn't trigger the hover color | ai | outcome | No stuck hover on touch | Could be the common meaning of "hover" or a side effect of the meta hover approach; it changes what touch users see, so counted |
| 87 | 229 | Native field appearance removed | ai | outcome | No platform styling on fields | Could be read as required by the prompt's exact field styling; AI by tie-breaker |
| 88 | 240 | Columns can't grow to fit long rule text | ai | outcome | Rule wrapping on narrow screens | "Start at equal widths" leaves later behavior open; counted as narrow-screen behavior |
| 89 | 24-25, 69 | Typed values stay after the email-taken error | ai | outcome | No retyping | The prompt's "what was typed stays" sits in the generic-failure bullet; AI by tie-breaker |
| 90 | 69, 81, 113-114 | Taken email counts as the email field's fault | ai | outcome | Email announced invalid after 409 | "Field at fault" probably covers it but doesn't say so; AI by tie-breaker |
| 91 | 81-82, 113, 128 | Invalid state lasts as long as the error | ai | outcome | Field stays announced invalid while edited | The prompt sets the visible error's lifetime, not the invalid state's |
| 92 | 129 | Password description reads the error before the rules | ai | outcome | Sets screen reader order | |
| 93 | 62 | Sends a POST request | ai | method | Must match the endpoint | |
| 94 | 63-64 | Sends a JSON body with a matching header | ai | method | Must match the endpoint | |
| 95 | 64 | Body field names email and password | ai | method | Must match the endpoint | |
| 96 | 66 | Any 2xx status means success | ai | method | Could misread a partial success | |
| 97 | 68 | 409 means the email is taken | ai | method | Other status breaks the message | |
| 98 | 30, 43, 57, 76 | Ref guard against double submit | ai | method | Blocks submits before a re-render | |
| 99 | 8, 11 | Intl.Segmenter for character counting | ai | method | Depends on browser support | |
| 100 | 10-15, 49, 137-138 | One rule array drives display and validation | ai | method | Rules can't drift apart | |
| 101 | 21, 26, 39 | Single error object in state | ai | method | Simpler error handling | |
| 102 | 24-25, 111-112, 126-127 | Controlled inputs | ai | method | Re-render on each keystroke | |
| 103 | 32-36 | Generated ids from useId | ai | method | No id collisions | |
| 104 | 154, 180 | Live regions stay mounted | ai | method | Announcements fire reliably | |
| 105 | 154 | role="alert" for immediate announcement | ai | method | Depends on screen reader support | Nearly identical to an assertive live region, so it may not count as a real choice |
| 106 | 21, 39, 156 | Attempt key remounts the error node | ai | method | Enables re-announcement | |

## Excluded

Meta:

- React state from pointer events used for hover, instead of CSS (line 29, 165-166). The touch exclusion in the same handler is counted as row 86.
- The 1px, zero-opacity inline span for the hidden ", met" text (lines 266-270). The text itself is counted as row 68.
- Margins instead of flex gap for the 8px spacing (lines 200, 209, 242, 273). The values are counted as row 6.
- The browser's default focus ring.

Forced by outside instructions:

- React with TypeScript, one file, default export.
- Inline `style` props throughout.
- The /api/accounts URL (line 61).
- No backend and no added dependencies.
- The 628px by 254px fit: no choice beyond those above was reported as made for it.

Also not counted:

- Masked password field (line 124). It is the common meaning of "password field", so it isn't a separate decision. Close call, because this prompt also states it outright.
- "Nothing else appears on screen", because that is something the code doesn't do.
- `preventDefault` on submit (line 90), which any in-page submit requires.

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 106 | 84 | 22 | 79.2% |
| Outcome | 92 | 84 | 8 | 91.3% |
| Method | 14 | 0 | 14 | 0% |

Close calls noted: 16 (15 in the table, 1 in the exclusions).
