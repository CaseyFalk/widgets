# Decision coverage: feature

| number | code line(s) | decision | made by | visibility | consequence | close call |
|---|---|---|---|---|---|---|
| 1 | 96-107, 141 | A signup form that creates an account when submitted | prompt | outcome | Form has a working purpose | "Signup form" implies submitting, but the prompt doesn't say so and the endpoint comes from outside instructions |
| 2 | 146-172 | Email field | prompt | outcome | Email can be entered | |
| 3 | 181-216 | Password field | prompt | outcome | Password can be entered | |
| 4 | 29-35, 86-89 | The password gets validated | prompt | outcome | Bad passwords are caught | |
| 5 | 13 | Password minimum of 8 characters | ai | outcome | Sets which passwords pass | |
| 6 | 13 | Length counted in code points, not UTF-16 units | ai | outcome | Emoji passwords count differently | Only shows at the edge, but it does change which passwords pass |
| 7 | 14 | Password must contain a letter | ai | outcome | Digit-only passwords fail | |
| 8 | 15 | Password must contain a number | ai | outcome | Letter-only passwords fail | |
| 9 | 14-15 | Letters and numbers from any script count | ai | outcome | Non-English passwords pass | |
| 10 | 82-89 | Validation runs in the browser and blocks the request | ai | outcome | Errors appear without a server round trip | "Validate" might imply blocking; tie-breaker gives it to the AI |
| 11 | 22-24, 30-32 | Different messages for empty and invalid values | ai | outcome | Error says what's wrong | |
| 12 | 31-33 | Password error is a general summary, not the failed rule | ai | outcome | User must read the checklist | Short wording is meta, but the general-versus-specific choice isn't clearly size-driven |
| 13 | 22 | Email is required | ai | outcome | Empty email is rejected | |
| 14 | 23, 82 | Email format is validated at all | ai | outcome | Prompt asked only for password validation | |
| 15 | 23 | Exact email pattern | ai | outcome | Sets which addresses pass | |
| 16 | 21, 91 | Email whitespace is trimmed before checking and sending | ai | outcome | Pasted spaces don't cause errors | |
| 17 | 79 | All field errors appear on submit | ai | outcome | Empty submit flags both fields | |
| 18 | 167-170, 204-211 | Errors also appear when leaving a field | ai | outcome | Earlier feedback than submit | |
| 19 | 169, 208 | Leaving an empty field doesn't flag it | ai | outcome | Tabbing through stays quiet | |
| 20 | 68-73 | Once shown, errors update on each keystroke | ai | outcome | Errors clear as soon as fixed | |
| 21 | 207-208 | Moving to Show/Hide doesn't flag the password | ai | outcome | No error while reaching the toggle | |
| 22 | 83, 87 | Failed submit focuses the first invalid field | ai | outcome | Keyboard users land on the problem | |
| 23 | 141 | Browser's built-in validation turned off | ai | outcome | Custom errors replace native bubbles | |
| 24 | 228-243 | Password rules are shown before typing | ai | outcome | User knows rules up front | |
| 25 | 230 | Checklist updates as you type | ai | outcome | Live progress toward valid | |
| 26 | 231-237 | Three rule states: met, failing, neutral | ai | outcome | Failing appears only after an error | |
| 27 | 237 | Rule state also shown with a symbol, not just color | ai | outcome | Readable without color vision | |
| 28 | 237-239 | Screen readers hear "met" or "not met" per rule | ai | outcome | Rule status is available non-visually | |
| 29 | 198 | Rules linked to the password field as its description | ai | outcome | Rules are read on focus | |
| 31 | 217-225 | Show/Hide password toggle exists | ai | outcome | User can check typing | |
| 32 | 224 | Toggle uses words, not an icon | ai | outcome | Takes more room, clearer meaning | |
| 33 | 220 | Toggle's screen reader name says what it does to the password | ai | outcome | Clear spoken label | |
| 34 | 184, 214, 362-367 | Toggle sits inside the password field | ai | outcome | Changes field look and text room | |
| 35 | 93 | Password is re-masked on submit | ai | outcome | Not left exposed during the request | |
| 36 | 152 | Email input type (email keyboard on phones) | ai | outcome | Mobile keyboard shows @ | "Email field" may define this; tie-breaker gives it to the AI |
| 37 | 154, 190 | Autofill hints for email and new password | ai | outcome | Managers can suggest passwords | |
| 38 | 155-156, 191-193 | Autocapitalize, autocorrect, and spellcheck off | ai | outcome | Phones don't alter typed values | |
| 39 | 157, 194 | Fields marked required for assistive tech | ai | outcome | Screen readers announce required | Native check is off, so the only effect is spoken |
| 40 | 77 | Repeat submits during a request are ignored | ai | outcome | No duplicate attempt or false 409 | Mostly under the hood, but a repeat could surface a false "taken" error |
| 41 | 254 | Button stays focusable while submitting (aria-disabled) | ai | outcome | Keyboard focus isn't lost | |
| 42 | 158, 195 | Fields are read-only during the request | ai | outcome | Values can't change mid-send | |
| 43 | 263 | Button says "Creating account…" while submitting | ai | outcome | Shows work is happening | |
| 44 | 260 | Progress cursor while submitting | ai | outcome | Mouse users see waiting | |
| 45 | 18, 100 | Request gives up after 15 seconds | ai | outcome | Sets how long a hang lasts | |
| 46 | 70, 110-111 | Taken-email error appears under the email field | ai | outcome | Error sits by its cause | Could be size-driven, but it isn't in the reported meta list, which covers errors beside submit |
| 47 | 112 | Taken email moves focus to the email field | ai | outcome | Ready to correct right away | |
| 48 | 56, 70, 82 | Taken address is remembered and blocks resubmitting it | ai | outcome | No repeat of a known failure | |
| 49 | 38-40 | Own message for rejected details | ai | outcome | Tells user to check entries | |
| 50 | 41 | Own message for too many attempts | ai | outcome | Tells user to wait | |
| 51 | 42 | Generic message for other server errors | ai | outcome | Blames server, invites retry | |
| 52 | 116-119 | Connection message, also used for timeouts | ai | outcome | Slow server reads as a connection problem | |
| 53 | 80, 164, 201 | Server errors clear on edit or resubmit | ai | outcome | Stale errors don't linger | |
| 54 | 265 | Server errors announced at once (role alert) | ai | outcome | Screen readers interrupt with them | |
| 55 | 174, 244 | Field errors announced politely (aria-live) | ai | outcome | Screen readers wait their turn | |
| 56 | 160, 197 | Fields exposed as invalid (aria-invalid) | ai | outcome | Spoken invalid state | |
| 57 | 161, 198 | Error text linked to its field | ai | outcome | Error read with the field | |
| 58 | 122-127 | Success replaces the form with "Account created" | ai | outcome | No redirect or sign-in step | |
| 59 | 128-131 | Success screen shows the registered email | ai | outcome | User can spot a typo | |
| 60 | 64-66, 125 | Focus moves to the success heading | ai | outcome | Screen readers hear the result | |
| 61 | 142 | Form heading "Create your account" as a top-level heading | ai | outcome | Sets page title and structure | |
| 62 | 263 | Submit button says "Create account" | ai | outcome | Sets the action wording | |
| 63 | 146-148, 181-183 | Visible labels above fields, tied to the inputs | ai | outcome | Labels stay visible and are spoken | |
| 64 | 4-10 | Color palette (ink, gray, blue, red, green) | ai | outcome | Sets look and contrast | |
| 65 | 300-302 | Stays light in system dark mode | ai | outcome | Bright form on a dark system | |
| 66 | 316, 344, 381 | On narrow screens, fields stack and rows wrap | ai | outcome | Stays usable on phones | Side-by-side is meta, but stacking below it isn't needed for the size limit |
| 67 | 297 | Form fills available width, with no card or max width | ai | outcome | Wide screens stretch the fields | May be partly fit-driven, but it isn't on the reported meta list |
| 68 | 296 | Content is vertically centered | ai | outcome | Sets position on tall screens | Tied to the meta minimum height, but centering isn't required by it |
| 69 | 303-304 | System font stack | ai | outcome | Sets look across devices | |
| 70 | 311, 326, 375, 397, 412 | Font weights | ai | outcome | Sets visual emphasis | |
| 71 | 281-282, 369-370, 392-393 | Borders and corner radius | ai | outcome | Sets control appearance | |
| 72 | 287-288 | Look of the input focus ring | ai | outcome | Keyboard users see position | |
| 73 | 274, 281 | Invalid fields get a red border and ring | ai | outcome | Marks the problem field | |
| 74 | 255-256, 259-260, 376 | Hover color and pointer cursors | ai | outcome | Mouse users see it's clickable | |
| 75 | 389 | Fixed-width submit button, not full-width | ai | outcome | Label change doesn't shift layout | Could fall under meta compact sizing, but width isn't named there |
| 76 | 97 | Sends a POST request | ai | method | Must match the endpoint | |
| 77 | 98-99 | JSON encoding | ai | method | Must match the endpoint | |
| 78 | 99 | Body holds only email and password | ai | method | Sets server contract | |
| 79 | 100 | AbortSignal.timeout rather than AbortController | ai | method | Older browsers can't use it | |
| 80 | 103 | Any 2xx response counts as success | ai | method | Sets what counts as created | |
| 81 | 110 | 409 means the email is taken | ai | method | Must match the endpoint | |
| 82 | 38 | 400 and 422 mean rejected details | ai | method | Must match the endpoint | |
| 83 | 41 | 429 means rate limited | ai | method | Must match the endpoint | |
| 84 | 104 | Password cleared from state on success | ai | method | Shorter time in memory | |
| 85 | 12-16, 31, 229-230 | One rule list drives checks and checklist | ai | method | Rules and display can't drift | |
| 86 | 51-52, 159, 196 | Controlled inputs in React state | ai | method | Re-renders on every keystroke | |
| 87 | 58 | One status value rather than separate booleans | ai | method | Prevents conflicting states | |
| 88 | 68-73 | Errors computed on render, not stored | ai | method | Errors can't go stale | |
| 89 | 46, 136-138, 151, 187 | Generated element IDs | ai | method | Safe with multiple copies | |
| 90 | 207, 219 | Data attribute identifies the toggle | ai | method | Breaks if the attribute is removed | |

## Excluded

**Forced by outside instructions**

- React with TypeScript, one file, default export
- Inline `style` props, including the style objects
- The `/api/accounts` URL
- No form, validation, or request libraries

**Meta, from the brief**

- Fields side by side
- Server errors beside the submit button
- Two lines reserved under each field (lines 173, 227, 329-334)
- Compact text sizes, control heights, and spacing, including the one-line checklist (lines 279, 286, 299, 309, 318, 324, 330-333, 338-339, 345, 366-367, 374, 383-384, 390, 396, 403-404, 410-411, and the `nowrap` on line 235)
- Short error wording
- The minimum height (line 298)
- Email ellipsis on the success screen (lines 409, 413-414)
- React state for hover and focus (lines 55, 59, 166, 168, 203, 205, 255-256)

**Meta, inferred from the above**

- `minWidth: 0` on field and error containers (lines 145, 180, 265), and the error area's `flex` sizing, which only fit the side-by-side and beside-submit layouts
- Close call: the `title` on the success email (line 129). It exists only to recover text cut off by the meta ellipsis.
- Close call: 16px input text (line 286). It also prevents zoom on iPhones, but the brief lists text sizes as meta.

**Not counted for other reasons**

- Close call: entered values stay after a failed request. The code simply doesn't clear them, and the rules exclude what the code doesn't do.
- Close call: `fetch` rather than XHR. No plausible consequence, given no dependencies are allowed.
- Framework or language needs, with no real alternative: `preventDefault`, refs for focus, and `type="button"` on the toggle
- Things the code doesn't do: no special-character rule, maximum length, confirm-password field, dark styling, or reading the response body

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 90 | 4 | 86 | 4.4% |
| Outcome | 75 | 4 | 71 | 5.3% |
| Method | 15 | 0 | 15 | 0% |

Close calls: 17 (13 in the table, 4 in the exclusions).
