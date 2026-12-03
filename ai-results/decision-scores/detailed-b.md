# Decision coverage: detailed

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 156-158 | Heading reads "Create your account" | prompt | outcome | Sets the form's title | |
| 2 | 160-176 | Labeled email field | prompt | outcome | Collects the email | |
| 3 | 185-201 | Labeled password field, masked | prompt | outcome | Collects the password | Masking is not stated, but `type="password"` is what "password field" normally means |
| 4 | 212, 235 | Submit button reads "Create account" | prompt | outcome | Names the action | |
| 5 | 11, 225 | Button is brand red #fd4d57 | prompt | outcome | Sets the button color | |
| 6 | 226 | Button text is white | prompt | outcome | Sets the text color | |
| 7 | 231 | Button text is uppercase | prompt | outcome | Changes how the label reads | |
| 8 | 223 | Button has square corners | prompt | outcome | Sets the button shape | |
| 9 | 24 | Password needs at least 10 characters | prompt | outcome | Rejects short passwords | |
| 10 | 25 | Password needs a number | prompt | outcome | Rejects passwords without one | |
| 11 | 26 | Password needs a capital letter | prompt | outcome | Rejects passwords without one | |
| 12 | 27 | Password needs a special character | prompt | outcome | Rejects passwords without one | |
| 13 | 4-5, 98, 207 | Invalid password shows the specified message | prompt | outcome | Explains the rejection | |
| 14 | 3, 97, 182 | Invalid email shows the specified message | prompt | outcome | Explains the rejection | |
| 15 | 161, 186 | Label wording is "Email" and "Password" | ai | outcome | Sets the visible wording | The prompt could be read as defining these, but "Email address" also follows it |
| 16 | 160, 165, 185, 190 | Labels tied to inputs with `htmlFor` and `id` | ai | outcome | Clicking focuses; screen readers name fields | "Labeled" may imply this, but an unassociated label also follows it |
| 17 | 55, 160-163, 185-188 | Labels sit above inputs | ai | outcome | Sets the form's scan pattern | |
| 18 | 33-34, 64-65, 160-208 | Fields stack in one column | ai | outcome | Sets the layout | |
| 19 | 139, 156 | Headings use `h1` | ai | outcome | Changes screen reader navigation | |
| 20 | 100-101, 150-153, 212 | Real form submit, so Enter works | ai | outcome | Keyboard users can submit from a field | |
| 21 | 151 | Native browser validation turned off | ai | outcome | Custom messages replace browser bubbles | |
| 22 | 167 | Email input uses `type="email"` | ai | outcome | Mobile shows an email keyboard | |
| 23 | 169, 194 | Fields marked `required` | ai | outcome | Screen readers announce required | With `noValidate` on, its only effect is on assistive technology |
| 24 | 168, 193 | Autocomplete set to `email` and `new-password` | ai | outcome | Autofill and password managers work | |
| 25 | 19 | Exact email pattern | ai | outcome | Decides which addresses pass | |
| 26 | 19, 120 | Email trimmed before checking and sending | ai | outcome | Stray spaces don't cause rejection | |
| 27 | 26 | Any Unicode uppercase counts as a capital | ai | outcome | Accepts capitals like "É" | |
| 28 | 25 | Only ASCII digits count as a number | ai | outcome | Other numeral systems don't qualify | `\d` is the default, so few developers would weigh this as a choice |
| 29 | 27 | Special means not a letter, number, or space | ai | outcome | Decides which characters qualify | |
| 30 | 104 | Fields are checked on submit | ai | outcome | Sets when errors appear | |
| 31 | 172, 197 | Fields are also checked on blur | ai | outcome | Errors appear before submitting | |
| 32 | 172, 197 | Leaving an empty field shows no error | ai | outcome | Tabbing through stays quiet | |
| 33 | 97-98, 182, 207 | Empty fields use the invalid message | ai | outcome | No separate "required" message | |
| 34 | 95-98 | Errors update as you type once shown | ai | outcome | Errors clear as soon as fixed | |
| 35 | 106-113 | Invalid fields block the request | ai | outcome | Invalid data never reaches the server | The password "must" wording implies this; the email wording only says to show a message |
| 36 | 104 | Both field errors appear together on submit | ai | outcome | All problems are visible at once | |
| 37 | 106-112 | Focus moves to the first invalid field | ai | outcome | Keyboard and screen reader users land on it | |
| 38 | 177-183, 202-208 | Field messages sit below their field | ai | outcome | Ties each error to its field | The reserved space is meta; the placement itself is not forced by it |
| 39 | 6-7, 207 | Password rules hint shown before any error | ai | outcome | Rules are known before typing | |
| 40 | 13, 180, 205, 239 | Darker red for error text | ai | outcome | Errors stay readable on white | |
| 41 | 175, 200 | Invalid fields get a red border | ai | outcome | Marks the problem field | |
| 42 | 173, 198 | `aria-invalid` on fields | ai | outcome | Screen readers announce invalid state | |
| 43 | 174, 199 | `aria-describedby` links messages to fields | ai | outcome | Screen readers read the hint or error | |
| 44 | 179, 204 | Field messages use `aria-live="polite"` | ai | outcome | Errors are announced politely | |
| 45 | 238 | Server errors use `role="alert"` | ai | outcome | Errors are announced immediately | |
| 46 | 152 | Form named by its heading | ai | outcome | Screen readers announce a named form | |
| 47 | 213-214 | Busy state uses ARIA rather than native `disabled` | ai | outcome | Button stays focusable and looks unchanged | Partly how it is built, but keyboard and screen reader behavior differs |
| 48 | 235 | Button reads "Creating…" while submitting | ai | outcome | Shows that work is underway | |
| 49 | 102 | Repeat submits ignored while one is running | ai | outcome | Prevents duplicate attempts | Only visible on a double submit, where it avoids a false "taken" error |
| 50 | 232 | Wait cursor while submitting | ai | outcome | Mouse users see it's busy | |
| 51 | 232 | Pointer cursor on the button | ai | outcome | Signals clickable to mouse users | |
| 52 | 12, 225 | Darker hover color, off while submitting | ai | outcome | Gives mouse feedback | |
| 53 | 105 | Old server error clears on resubmit | ai | outcome | Stale errors don't linger | |
| 54 | 135-147 | Success replaces the form with a confirmation | ai | outcome | No redirect, and no form left to resubmit | |
| 55 | 140-143 | Success wording | ai | outcome | Sets the confirmation message | |
| 56 | 139 | Focus moves to the success heading | ai | outcome | Screen readers announce success | |
| 57 | 51 | No outline on the focused heading | ai | outcome | No visible ring on success | |
| 58 | 8, 126 | Message for an email that's already taken | ai | outcome | Tells people what to fix | |
| 59 | 9, 126 | Generic message for server errors | ai | outcome | Prompts a retry | |
| 60 | 9, 128-129 | Connection failures show a message | ai | outcome | Failure isn't silent | Same copy as 59; split because a prompt could state one without the other |
| 61 | 14-15, 41, 72 | Neutral text colors | ai | outcome | Sets the text palette | |
| 62 | 40-41, 71-72 | Fixed light colors, even in dark mode | ai | outcome | Form stays white in dark mode | The code sets these colors but contains no explicit dark mode logic |
| 63 | 42-43, 73, 227 | System font stack, inherited by inputs and button | ai | outcome | Sets the typeface | |
| 64 | 50, 59, 229 | Font weights | ai | outcome | Sets the visual hierarchy | |
| 65 | 57, 142, 228, 239 | Remaining text sizes | ai | outcome | Sets the text scale | Compact sizing is meta; these sizes were not named in it |
| 66 | 74 | 16px input text | ai | outcome | Prevents iOS focus zoom | Input sizing is meta, but the code gives a non-meta reason for this value |
| 67 | 230 | Letter spacing on the button | ai | outcome | Changes how the label reads | |
| 68 | 219-220 | Button height and minimum width | ai | outcome | Button keeps its width while busy | Compact sizing may have influenced this; not named as meta |
| 69 | 16, 68 | 1px gray field border | ai | outcome | Sets field definition and contrast | |
| 70 | 69-70, 224 | Square fields, native appearance removed | ai | outcome | Fields match the button | |
| 71 | 39, 67, 221 | Remaining spacing | ai | outcome | Sets the density | Small gaps are meta; inner padding and side gutter may not be |
| 72 | 36, 65 | Fluid width for form and fields | ai | outcome | Fits narrow screens | May be tied to fitting the container, but only the maximum width is listed as meta |
| 73 | 118 | Sends a POST request | ai | method | Must match the endpoint | |
| 74 | 119-120 | JSON body with `email` and `password` | ai | method | Must match the endpoint | Format and field names could be split; kept whole as one body contract |
| 75 | 122 | `response.ok` means success | ai | method | Any 2xx status counts as created | |
| 76 | 126 | 409 means the email is taken | ai | method | Must match the endpoint | |
| 77 | 123 | Password cleared from state on success | ai | method | Shortens its time in memory | |
| 78 | 85-86, 170-171, 195-196 | Controlled inputs with `useState` | ai | method | Re-renders on each keystroke | |
| 79 | 87, 95-98 | Touched flags with validity derived on render | ai | method | No stored error state to sync | |
| 80 | 92-93, 107, 111, 164, 189 | Refs used to move focus | ai | method | Avoids DOM lookups by id | |
| 81 | 139 | Ref callback focuses the heading | ai | method | No effect hook needed | |
| 82 | 130-131 | `finally` resets the submitting state | ai | method | Can't get stuck busy | |
| 83 | 18-29 | Validation in pure module-level functions using regex | ai | method | Easy to test and reuse | Borders on structure and style, but inlining was a real alternative |
| 84 | 3-16 | Copy and colors held in module constants | ai | method | One place to change them | Borders on naming and formatting, but literals were a real alternative |

## Excluded

### Meta

- Compact sizing: heading and input sizes, 12px field messages, and small gaps (lines 47-49, 56, 66, 78-81)
- A one-line space reserved under each field (line 78)
- Server errors beside the button, with the button left-aligned and not full width (lines 210, 218, 239)
- A 628px maximum width, a 254px minimum height, and vertically centered content (lines 35, 37-38)
- React mouse handlers for the hover color (lines 91, 215-216); the color itself is scored in 52

### Forced by outside instructions

- React with TypeScript, in one file with a default export (lines 1, 84)
- Inline `style` props only, including the shared style objects that serve them (lines 31-82)
- The `/api/accounts` URL (line 117)
- No backend built
- No added dependencies, so no form, validation, or HTTP library

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 84 | 14 | 70 | 16.7% |
| Outcome | 72 | 14 | 58 | 19.4% |
| Method | 12 | 0 | 12 | 0% |
