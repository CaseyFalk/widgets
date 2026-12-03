# Decision coverage: spec

## Decisions

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 214-216 | Heading reads "Create your account" | prompt | outcome | Sets the form's title | |
| 2 | 223-238 | Email field | prompt | outcome | Collects the email | |
| 3 | 250-263 | Masked password field | prompt | outcome | Collects the password, hidden on screen | "Password field" read as implying masking (`type="password"`), though the prompt doesn't say masked |
| 4 | 220-222, 247-249 | Visible labels on both fields | prompt | outcome | Fields are identifiable | |
| 5 | 285-300 | Button comes after the fields | prompt | outcome | Sets the form's order | |
| 6 | 299 | Button reads "Create account" | prompt | outcome | Names the action | |
| 7 | 4, 295 | Button background #fd4d57 | prompt | outcome | Brand color | |
| 8 | 77 | White button text | prompt | outcome | Brand look | |
| 9 | 82 | Uppercase button text | prompt | outcome | Brand look | |
| 10 | 76 | Square button corners | prompt | outcome | Brand look | |
| 11 | 272-283 | Password rules listed below the fields | prompt | outcome | Requirements visible up front | |
| 12 | 16 | Rule: at least 10 characters | prompt | outcome | Rejects short passwords | |
| 13 | 17 | Rule: at least one number | prompt | outcome | Rejects passwords with no number | |
| 14 | 18 | Rule: at least one capital letter | prompt | outcome | Rejects passwords with no capital | |
| 15 | 19-22 | Rule: one special character from !@#$%^&* | prompt | outcome | Other symbols don't count | |
| 16 | 259, 274, 277 | Rules check off as the user types | prompt | outcome | Live progress feedback | |
| 17 | 25, 239-243 | Invalid email shows the specified message | prompt | outcome | Tells the user what's wrong | |
| 18 | 26-27, 154, 173, 264-268 | Unmet rule on submit shows the specified message | prompt | outcome | Tells the user what's wrong | |
| 19 | 289 | Button disabled while sending | prompt | outcome | Prevents a repeat click | |
| 20 | 299 | Button shows "Creating account…" while sending | prompt | outcome | Shows progress | |
| 21 | 28-29, 193 | Taken email shows the specified message | prompt | outcome | Doesn't reveal who has an account | |
| 22 | 31, 205 | Success shows the specified message | prompt | outcome | Points the user to their inbox | |
| 23 | 184 | Uses a POST request | prompt | method | API contract | |
| 24 | 186 | Sends email and password | prompt | method | API contract | |
| 25 | 13, 151 | Email pattern: something@something.something, no spaces | ai | outcome | Sets which addresses are accepted | |
| 26 | 18 | Capital check accepts any Unicode uppercase letter | ai | outcome | "É" satisfies the rule | |
| 27 | 150-151, 186 | Email trimmed before validating and sending | ai | outcome | Stray spaces don't cause an error | |
| 28 | 131, 153, 173 | Email validated on submit, not on blur or while typing | ai | outcome | Sets when the error appears | |
| 29 | 153-154 | After a failed submit, errors update live | ai | outcome | Error clears as soon as it's fixed | |
| 30 | 13, 151, 153 | Empty email gets the invalid-email message | ai | outcome | No separate "required" message | Empty could count as invalid under the prompt, but a separate message would also comply, so AI by tie-breaker |
| 31 | 153-154, 239, 264 | Both field errors can show at once | ai | outcome | All problems visible in one pass | |
| 32 | 66, 239-243, 264-268 | Field errors appear under their own field | ai | outcome | Error sits next to its cause | |
| 33 | 175-177 | Failed submit moves focus to the first invalid field | ai | outcome | Keyboard users land on the problem | |
| 34 | 174 | Resubmitting clears the previous account-level error | ai | outcome | Stale error doesn't linger | |
| 35 | 232, 257 | Fields become read-only while sending | ai | outcome | Values can't change mid-request | |
| 36 | 30, 193 | Server error shows a generic retry message | ai | outcome | User knows no account was made | |
| 37 | 30, 194-196 | Connection failure shows a retry message | ai | outcome | Failure isn't silent | Same wording as row 36, but counted separately because a prompt could state one and not the other |
| 38 | 200-209 | Success replaces the whole form | ai | outcome | Can't resubmit; heading disappears | |
| 39 | 204 | Check icon beside the success message | ai | outcome | Reinforces success visually | |
| 40 | 157-159, 203 | Focus moves to the success message | ai | outcome | Keyboard users keep their place | |
| 41 | 96 | No focus outline on the success message | ai | outcome | Cleaner look; no visible focus cue | |
| 42 | 203 | Success message has `role="status"` | ai | outcome | Screen readers announce it | |
| 43 | 162-167 | Focus returns to the button after a request error | ai | outcome | Keyboard users can retry directly | |
| 44 | 213, 288 | Real form submit, so Enter works | ai | outcome | Keyboard submission | |
| 45 | 272-300 | Rules sit between the fields and the button | ai | outcome | Rules are seen before submitting | Prompt says "below the fields" and "then a button", but rules under the button would also comply |
| 46 | 111-118, 277 | Met rule shows a filled circle with a check | ai | outcome | Sets how "checked" looks | |
| 47 | 120-126, 277 | Unmet rule shows a hollow gray circle | ai | outcome | Sets how "unchecked" looks | |
| 48 | 276 | Rule text goes from muted to full color when met | ai | outcome | Second cue besides the icon | |
| 49 | 113, 122, 278 | Hidden "Met:" / "Not met:" text; icons hidden from screen readers | ai | outcome | Rule state reaches screen readers | |
| 50 | 272 | Rules list named "Password rules" | ai | outcome | Screen readers name the list | |
| 51 | 261 | Rules are the password field's description | ai | outcome | Screen readers read rules on focus | |
| 52 | 236, 261 | Errors linked to their inputs | ai | outcome | Screen readers read error on focus | |
| 53 | 235, 260 | Invalid fields marked with `aria-invalid` | ai | outcome | Screen readers say "invalid" | |
| 54 | 240, 265, 302 | Errors have `role="alert"` | ai | outcome | Screen readers announce errors immediately | |
| 55 | 231, 256 | Fields marked `required` | ai | outcome | Screen readers say "required" | |
| 56 | 213 | Form named by the heading | ai | outcome | Screen readers announce the form | |
| 57 | 214 | Heading is an `h1` | ai | outcome | Affects screen reader navigation and page outline | |
| 58 | 220, 225, 247, 252 | Labels tied to inputs with `htmlFor` | ai | outcome | Clicking a label focuses; screen readers read it | "Labeled" might already require this, but a visual-only label would also comply, so AI by tie-breaker |
| 59 | 52 | Labels sit above the fields | ai | outcome | Sets the reading order; no floating labels | |
| 60 | 221, 248 | Label wording "Email" and "Password" | ai | outcome | Could be "Email address" | Prompt names the fields but not their label text |
| 61 | 226 | Email input is `type="email"` | ai | outcome | Mobile shows the email keyboard | |
| 62 | 228 | `autoComplete="email"` | ai | outcome | Browser offers saved email | |
| 63 | 255 | `autoComplete="new-password"` | ai | outcome | Password managers suggest a new one | |
| 64 | 229 | `autoCapitalize="none"` on email | ai | outcome | Mobile doesn't capitalize the first letter | |
| 65 | 230 | `spellCheck={false}` on email | ai | outcome | No red squiggles under the address | |
| 66 | 290 | Button has `aria-live="polite"` | ai | outcome | Screen readers hear "Creating account…" | |
| 67 | 5, 291-295 | Button darkens to #e8434d on hover | ai | outcome | Mouse feedback | |
| 68 | 296 | Pointer cursor on the button | ai | outcome | Mouse feedback | |
| 69 | 296 | Progress cursor while sending | ai | outcome | Shows it's busy | |
| 70 | 181 | Hover color drops once sending starts | ai | outcome | Disabled button doesn't look hovered | Partly a side effect of hover being in state (meta), but it changes what a mouse user sees |
| 71 | 46-48, 61 | Stays light in system dark mode | ai | outcome | Dark-mode users see a light form | |
| 72 | 35, 218 | Fields stack on narrow screens | ai | outcome | Stays usable on phones | |
| 73 | 35, 67 | Rules collapse to one column on narrow screens | ai | outcome | Stays readable on phones | |
| 74 | 69, 85 | Account-level error wraps below the button when narrow | ai | outcome | Stays readable on phones | Placement beside the button is meta; the wrap was counted as a narrow-screen behavior |
| 75 | 44 | Form centered when the space is wider | ai | outcome | At 700px it's centered, not left-aligned | The 628px cap is meta, but centering isn't required by it |
| 76 | 6-8, 47, 59, 62, 276 | Neutral colors for text, muted text, and borders | ai | outcome | Sets look and contrast | |
| 77 | 10, 66, 87 | Darker red (#b4141e) for error text | ai | outcome | Errors are readable, not brand red | |
| 78 | 11, 204, 277 | Green (#15703d) for check icons | ai | outcome | Success reads as green | |
| 79 | 49, 63, 78 | System font stack | ai | outcome | Sets typeface; varies by device | |
| 80 | 51, 52, 80, 99 | Font weights | ai | outcome | Sets visual hierarchy | The meta list covers sizes, not weights, so counted |
| 81 | 81 | Button letter spacing | ai | outcome | Slightly more open button text | |
| 82 | 60 | Square corners on inputs | ai | outcome | Matches the button; prompt only asked for the button | |
| 83 | 213 | `noValidate` on the form | ai | outcome | Browser bubbles can't pre-empt the specified messages | Removing it would change what's seen, but its working alternative (dropping `required` and `type="email"`) wouldn't, so method by tie-breaker |
| 84 | 193 | 409 status means the email is taken | ai | method | Depends on the server's contract | |
| 85 | 188 | Any 2xx response counts as success | ai | method | Depends on the server's contract | |
| 86 | 185-186 | JSON body with Content-Type header | ai | method | Depends on the server's contract | |
| 87 | 189 | Password cleared from state on success | ai | method | Less time held in memory | |
| 88 | 171 | Handler returns early if already sending | ai | method | Guards against duplicate requests | The disabled button should already block this, so no visible change expected |
| 89 | 132 | One status field instead of separate booleans | ai | method | Can't be sending and successful at once | |
| 90 | 15-23, 152, 273-274 | One rule list drives the checklist and the submit check | ai | method | The two can't drift apart | |
| 91 | 141-147 | Generated IDs with `useId` | ai | method | No collisions with multiple forms | |
| 92 | 129-130, 233-234, 258-259 | Controlled inputs for both fields | ai | method | Re-renders per keystroke | Password needs live state for the checklist; email doesn't, so this was treated as a choice |

## Excluded

### Meta (only because of where the result is shown)

- Email and password side by side (35, 218)
- Password rules in a 2×2 grid (35, 67)
- Account-level errors beside the button (69, 85, 301-305)
- Compact sizing: heading, labels, messages, input and button sizes, and spacing (36, 45, 51-52, 57-58, 64, 66-69, 72-74, 79, 88-89, 94, 97-98)
- No visible caption above the rules
- React state for button hover instead of CSS (134, 291-292; the color is row 67)
- Grid auto-fit instead of media queries (35; the collapsing is rows 72-73)

### Forced by outside instructions

- React with TypeScript, one file, default export (1-2, 128)
- Inline `style` props only (33-109)
- The `/api/accounts` URL (183)
- 628px width cap (43)
- No added dependencies (native `fetch` at 183; no icon or form library)

### Framework or language required

- `preventDefault` (170), `key` on list items (276), hook and JSX structure

### Close calls not counted

- The 628px width cap (43) was treated as forced, though filling the space would also fit.
- The 208px button width (72) was treated as meta sizing, though it also stops the button resizing when its text changes.
- The 16px input text (64) was treated as meta sizing, though it also prevents zoom on iOS.
- Blocking the request when validation fails (175-178) wasn't counted because no reasonable developer would send it anyway.
- Email before password wasn't counted because no reasonable developer would reverse it, and the prompt names them in that order.
- Keeping entered values after a failed request wasn't counted because the code does nothing to cause it.
- `\d` matching only ASCII digits (17) wasn't counted because a developer would rarely do otherwise, unlike the capital check in row 26.
- `name` attributes (227, 254) weren't counted because they fall under names, though they can help autofill.
- `ul` and `li` markup (272, 276) wasn't counted because the prompt says to list the rules and a developer would rarely do otherwise.

## Scores

| Scope | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 92 | 24 | 68 | 26.1% |
| Outcome | 80 | 22 | 58 | 27.5% |
| Method | 12 | 2 | 10 | 16.7% |

Close calls noted: 22 (13 on counted decisions, 9 on items not counted).
