# Decision coverage: spec / SignupForm.tsx

| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 214-216 | Heading reads "Create your account" | prompt | outcome | First text people read | |
| 2 | 220-238 | Email field with a visible label | prompt | outcome | Field is identifiable | |
| 3 | 247-263 | Password field with a visible label | prompt | outcome | Field is identifiable | |
| 4 | 218-300 | Email, then password, then the button | prompt | outcome | Sets reading and tab order | "Email and password fields, then a button" read as a stated sequence |
| 5 | 299 | Button reads "Create account" | prompt | outcome | Names the action | |
| 6 | 4, 295 | Button background is #fd4d57 | prompt | outcome | Brand match | |
| 7 | 77 | Button text is white | prompt | outcome | Brand match, contrast | |
| 8 | 82 | Button text is uppercase | prompt | outcome | Brand match | |
| 9 | 76 | Button has square corners | prompt | outcome | Brand match | |
| 10 | 272 | Password rules appear below the fields | prompt | outcome | Rules seen after the fields | |
| 11 | 16, 17, 18, 20 | Exact wording of the four rules | prompt | outcome | What people are told | |
| 12 | 273-277 | Rules check off live as the user types | prompt | outcome | Immediate feedback | |
| 13 | 16 | Password needs 10+ characters | prompt | outcome | Shorter passwords rejected | |
| 14 | 17 | Password needs a number | prompt | outcome | Digitless passwords rejected | |
| 15 | 18 | Password needs a capital letter | prompt | outcome | All-lowercase passwords rejected | |
| 16 | 21 | Password needs one of !@#$%^&* | prompt | outcome | Other symbols don't qualify | |
| 17 | 25, 241 | Invalid-email message wording | prompt | outcome | What people are told | |
| 18 | 154, 175 | Password rules enforced on submit | prompt | outcome | Error timing, send blocked | |
| 19 | 26-27, 266 | Password-error message wording | prompt | outcome | What people are told | |
| 20 | 289 | Button disabled while sending | prompt | outcome | Can't click twice | |
| 21 | 299 | Button shows "Creating account…" while sending | prompt | outcome | Shows progress | |
| 22 | 28-29, 193 | Email-taken message wording | prompt | outcome | Doesn't reveal who has an account | |
| 23 | 31, 205 | Success message wording | prompt | outcome | Tells people what to do next | |
| 24 | 184 | Request uses POST | prompt | method | Server contract | |
| 25 | 186 | Request sends the email and password | prompt | method | Server contract | |
| 26 | 214 | Heading is an h1 | ai | outcome | Screen reader hears the level | A hidden semantic, but screen reader users do perceive it |
| 27 | 213 | Form is named by the heading | ai | outcome | Screen reader announces a named form | |
| 28 | 221, 248 | Label wording is "Email" and "Password" | ai | outcome | Could be "Email address" | Prompt says "email and password fields", which nearly dictates the words |
| 29 | 44 | Form is centered when space is wider than 628px | ai | outcome | Position at 700px | Might be meta, but centering isn't needed to fit the container |
| 30 | 46, 48, 61 | Stays white and light in system dark mode | ai | outcome | Ignores dark mode preference | |
| 31 | 49, 63, 78 | System font stack, inherited by controls | ai | outcome | Look varies by platform | |
| 32 | 51, 52, 80, 81, 99 | Font weights and button letter-spacing | ai | outcome | Visual hierarchy | Not named in the meta list, though close to compact sizing |
| 33 | 6, 47, 62 | Near-black main text color | ai | outcome | Look and contrast | |
| 34 | 8, 59-61 | Inputs have gray border, square corners, white fill | ai | outcome | Inputs match the button style | |
| 35 | 33-35, 218 | Fields collapse to one column on narrow screens | ai | outcome | Narrow-screen layout | Counted apart from row 36 under the split rule; could be one purpose |
| 36 | 33-35, 67 | Rules collapse to one column on narrow screens | ai | outcome | Narrow-screen layout | Same as row 35 |
| 37 | 69, 85 | Account-level error wraps under the button when narrow | ai | outcome | Narrow-screen layout | Follows from meta "beside the button", but is its own narrow-screen behavior |
| 38 | 272, 285 | Rules sit between the fields and the button | ai | outcome | Button is pushed lower | "Below the fields" also allows below the button |
| 39 | 272-283 | Rules are visible from the start | ai | outcome | Not revealed on focus | "List these" could be read as always shown |
| 40 | 111-126, 277 | Filled check and hollow circle as markers | ai | outcome | How met and unmet look | |
| 41 | 11, 204, 277 | Green marks success | ai | outcome | Color meaning | |
| 42 | 7, 276 | Unmet rule text is muted, met rule text is dark | ai | outcome | Extra status cue | |
| 43 | 113, 122, 278 | Icons hidden from screen readers, "Met:" and "Not met:" read instead | ai | outcome | Screen reader hears status | |
| 44 | 272 | Rules are a list named "Password rules" | ai | outcome | Screen reader context | The name may exist only because the caption was dropped as meta |
| 45 | 261 | Password field described by the rules | ai | outcome | Screen reader hears rules on focus | |
| 46 | 18 | "Capital letter" includes any Unicode uppercase | ai | outcome | É counts, not just A-Z | The prompt requires a capital; only the definition is the AI's |
| 47 | 13 | Exact email pattern | ai | outcome | Which addresses are accepted | |
| 48 | 150, 151, 186 | Email trimmed before validating and sending | ai | outcome | Stray spaces don't cause errors | Sending the trimmed value is method; acceptance is outcome |
| 49 | 153, 175 | Email validated on submit, not on blur or live | ai | outcome | When the error appears | The prompt states "on submit" only for the password |
| 50 | 151, 153 | Empty email gets the invalid-email message | ai | outcome | No separate "required" message | Empty could count as invalid under the prompt |
| 51 | 153-154 | Both field errors can show at once | ai | outcome | Empty submit shows two errors | |
| 52 | 153-154 | Field errors update live after the first attempt | ai | outcome | Errors vanish once fixed | |
| 53 | 213, 239-243, 264-268 | Errors show under their field, no browser bubbles | ai | outcome | Where errors appear | |
| 54 | 10, 66, 87 | Errors use a darker red than the brand red | ai | outcome | Readability | |
| 55 | 176 | Focus moves to the first invalid field | ai | outcome | Quick correction | |
| 56 | 240, 265, 302 | Errors announced with role="alert" | ai | outcome | Screen reader hears them | |
| 57 | 235-236, 260-261 | Fields marked invalid and tied to their errors | ai | outcome | Screen reader hears them on focus | |
| 58 | 231, 256 | Fields exposed as required | ai | outcome | Screen reader says "required" | |
| 59 | 226, 229, 230 | Email keyboard, no auto-capitalize, no spellcheck | ai | outcome | Easier email entry on mobile | Grouped as one purpose; could be split |
| 60 | 228, 255 | Autofill hints for email and new password | ai | outcome | Password managers can help | |
| 61 | 213, 288 | Real form submit, so Enter submits | ai | outcome | Keyboard use | Nearly universal, but an onClick handler was possible |
| 62 | 5, 181, 295 | Button darkens on hover, except while sending | ai | outcome | Mouse feedback | |
| 63 | 296 | Pointer cursor, progress cursor while sending | ai | outcome | Mouse feedback | |
| 64 | 232, 257 | Fields are read-only while sending | ai | outcome | Values can't change mid-send | |
| 65 | 290 | Button label changes announced politely | ai | outcome | Screen reader hears progress | |
| 66 | 30, 193 | Other server errors show a retry message | ai | outcome | People know it failed | |
| 67 | 30, 194-195 | Connection failure shows the same message | ai | outcome | Doesn't distinguish the cause | |
| 68 | 197 | Fields keep their values after an error | ai | outcome | Retry without retyping | |
| 69 | 174 | Old account-level error clears on the next submit | ai | outcome | Stays visible while typing | |
| 70 | 162-167 | Focus returns to the button after an error | ai | outcome | Keyboard users keep their place | |
| 71 | 200-209 | Success replaces the whole form | ai | outcome | No way to submit again | |
| 72 | 91-100, 204 | Success message is large and bold with a check | ai | outcome | Reads as the new heading | Size could be compact sizing, but the treatment goes beyond fitting |
| 73 | 157-159, 203 | Focus moves to the success message | ai | outcome | Keyboard users keep their place | |
| 74 | 203 | Success announced with role="status" | ai | outcome | Screen reader hears it | |
| 75 | 96 | No focus ring on the success message | ai | outcome | Keyboard users see no indicator | |
| 76 | 185-186 | Body is JSON with a JSON content type | ai | method | Server contract | Includes key names; names alone don't count, but these are part of the contract |
| 77 | 188 | Any 2xx response counts as success | ai | method | Which responses succeed | |
| 78 | 193 | 409 means the email is taken | ai | method | Breaks if the server differs | |
| 79 | 189 | Password cleared from state on success | ai | method | Less time in memory | |
| 80 | 171 | Guard against submitting while sending | ai | method | Redundant safety net | The disabled button should already block this, so no visible change |
| 81 | 132 | One status value for idle, sending, success | ai | method | Prevents impossible states | |
| 82 | 151-154 | Validity derived on render, not stored | ai | method | Can't go stale | |
| 83 | 15-23, 152, 273 | Rules defined once, used by list and validation | ai | method | One place to change | |
| 84 | 129-130, 233, 258 | Controlled inputs | ai | method | Re-renders on each key | |
| 85 | 141-147 | Generated IDs through useId | ai | method | Safe with multiple instances | |
| 86 | 213 | Browser validation turned off | ai | outcome | Browser messages replaced by the form's own | Added when the rules made this explicit |

## Excluded

**Meta (from the brief):**

- Email and password side by side (L33-37, L218)
- Password rules in a 2×2 grid (L67)
- Account-level errors beside the button (L69, L85, L301-305)
- Compact sizing: heading, labels, messages, input and button sizes, and spacing, including the input's 16px text and the button's 208px width
- No visible caption above the rules
- React state for button hover (L134, L291-292); the color is row 62
- Grid auto-fit instead of media queries (L35); the collapse itself is rows 35 and 36

**Meta (my judgment, from the size limit):**

- 628px maximum width (L43)

**Forced by outside instructions:**

- React with TypeScript, one file, default export
- Inline `style` props, and the shared style objects that serve them (L33-109)
- The /api/accounts URL (L183)
- No dependencies, so no form, icon, or HTTP library

**Considered and not counted (no reasonable developer would differ):**

- `type="password"` masking (L253)
- `fetch` as the request call (L183)
- `border: 0` as the button reset (L75)
- Sending blocked when validation fails (L175-178)

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---:|---:|---:|---:|
| Overall | 85 | 25 | 60 | 29.4% |
| Outcome | 73 | 23 | 50 | 31.5% |
| Method | 12 | 2 | 10 | 16.7% |
