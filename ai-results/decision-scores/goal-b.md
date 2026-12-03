# Decision coverage: goal

Prompt: "Let people create an account."

## Decisions

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 275-280, 298-382 | People can create an account | prompt | outcome | Core capability exists | Prompt defines the capability only; everything about its form is split out below |
| 2 | 302-315 | Collect a single name field | ai | outcome | Extra sign-up step, one-name data | |
| 3 | 316-335 | Collect an email address | ai | outcome | Email becomes the identity | "Account" implies an identifier, but not clearly an email |
| 4 | 336-362 | Collect a password | ai | outcome | Rules out passwordless sign-up | Passwordless would also satisfy the prompt |
| 5 | 17, 302-336 | Field order: name, email, password | ai | outcome | Sets visual and tab order | |
| 6 | 300 | Heading "Create your account" as an h1 | ai | outcome | Names the page | h1 semantics folded in rather than split out |
| 7 | 182-184 | Visible labels above inputs | ai | outcome | Labels stay visible while typing | |
| 8 | 375 | Submit button says "Create account" | ai | outcome | Sets expected action | |
| 9 | 269-271 | Validate in the browser on submit, blocking the request | ai | outcome | Errors appear before any request | |
| 10 | 34 | Name required | ai | outcome | Empty names rejected | |
| 11 | 35 | Email required | ai | outcome | Empty emails rejected | |
| 12 | 36 | Email pattern: non-spaces, @, dot | ai | outcome | Sets which addresses pass | |
| 13 | 37 | Password required | ai | outcome | Empty passwords rejected | |
| 14 | 38 | Password minimum of 8 characters | ai | outcome | Sets which passwords pass | |
| 15 | 33-39 | Report all invalid fields at once | ai | outcome | Fewer submit retries | |
| 16 | 34-38 | Validation message wording | ai | outcome | Sets how people fix errors | |
| 17 | 267 | Trim name and email | ai | outcome | Blank-only names rejected, stray spaces ignored | |
| 18 | 331-334 | Also check non-empty email on blur | ai | outcome | Email error appears earlier | |
| 19 | 258-261, 268 | Clear errors when editing or resubmitting | ai | outcome | Stale errors disappear | |
| 20 | 251-256 | Move focus to the first invalid field | ai | outcome | Faster keyboard correction | |
| 21 | 207 | Show field errors beneath each field | ai | outcome | Errors sit by their cause | |
| 22 | 200 | Red border on invalid inputs | ai | outcome | Invalid field stands out | |
| 23 | 20, 177, 347 | Always-visible password hint | ai | outcome | Rule known before submit | |
| 24 | 177 | Error replaces the hint | ai | outcome | Hint hidden during an error | |
| 25 | 132 | Reserve a message row under fields | ai | outcome | Layout doesn't jump on error | May exist partly for the fixed height, but isn't on the meta list |
| 26 | 299 | Turn off native validation bubbles | ai | outcome | Custom messages replace browser ones | |
| 27 | 340 | Password masked by default | ai | outcome | Hidden from onlookers | |
| 28 | 354-361 | Show/hide password toggle | ai | outcome | Typos easier to catch | |
| 29 | 137-151, 348, 360 | Toggle is text inside the input | ai | outcome | Sets its look and placement | Placement could be meta, but isn't on the meta list |
| 30 | 307, 321, 341 | Autocomplete tokens | ai | outcome | Autofill and password managers work | |
| 31 | 322-323, 342-343 | No autocapitalize or spellcheck on email and password | ai | outcome | Fewer mobile typing errors | |
| 32 | 320 | Email input type | ai | outcome | Mobile email keyboard appears | |
| 33 | 367-372 | Submit hover color and pointer cursor | ai | outcome | Mouse feedback | |
| 34 | 192-202 | Focus ring look, red when invalid | ai | outcome | Keyboard position visible | |
| 35 | 24-30 | Color palette: ink, gray, blue, red, green | ai | outcome | Sets overall look and contrast | |
| 36 | 94, 128, 147, 160 | System font stack | ai | outcome | Matches each device | |
| 37 | 100-101, 115, 149, 162 | Font weights and heading tracking | ai | outcome | Sets text hierarchy | Text sizes are meta, but weights aren't listed |
| 38 | 91, 126, 145, 158 | Rounded corners | ai | outcome | Sets visual character | |
| 39 | 89-91 | White card with a thin border | ai | outcome | Form reads as a panel | |
| 40 | 93 | Stay light in system dark mode | ai | outcome | No dark theme | |
| 41 | 82 | Width shrinks with the screen | ai | outcome | Fits narrow screens | The 628 maximum is forced; shrinking below it isn't |
| 42 | 265 | Ignore repeat submits while sending | ai | outcome | Prevents duplicate requests and false errors | Mostly hidden, but a double click would otherwise surface an error |
| 43 | 375 | "Creating account…" while sending | ai | outcome | Shows work in progress | |
| 44 | 371-372 | Lighter button and progress cursor while sending | ai | outcome | Shows work in progress | |
| 45 | 309, 325, 345 | Inputs read-only while sending | ai | outcome | Values can't change mid-request | |
| 46 | 366 | Button stays focusable while sending (aria-disabled) | ai | outcome | Keyboard focus isn't lost | |
| 47 | 296 | Success screen replaces the form | ai | outcome | No path to resubmit | |
| 48 | 222-225 | Green check icon on success | ai | outcome | Quick visual confirmation | |
| 49 | 227, 230 | Success wording | ai | outcome | Sets the confirmation tone | |
| 50 | 230 | Show the created email on success | ai | outcome | Typos can be noticed | |
| 51 | 221 | Centered success layout | ai | outcome | Sets its look | |
| 52 | 218, 226 | Move focus to the success heading | ai | outcome | Keyboard and screen reader continuity | |
| 53 | 221 | Announce success through role="status" | ai | outcome | Screen readers hear success | |
| 54 | 22, 55 | 5xx shows one generic message | ai | outcome | Server details stay hidden | Meta covers its shortness, not having a generic message |
| 55 | 21, 289-290 | Connection failure has its own message | ai | outcome | Separates network from server trouble | Meta covers its shortness, not having a separate message |
| 56 | 19, 279 | Give up after 15 seconds | ai | outcome | Hung requests end in an error | Existence and duration counted once |
| 57 | 56 | Rate-limit message | ai | outcome | Explains why to wait | |
| 58 | 61 | Taken-email message shown on the email field | ai | outcome | Points to the fix | |
| 59 | 59-60, 288 | Show server field errors on their fields | ai | outcome | Server rules appear in context | |
| 60 | 63-65 | Other 4xx responses show the server's text | ai | outcome | Server controls wording; text could be unfriendly | |
| 61 | 65 | Fallback "check your details" message | ai | outcome | Vague when no text is sent | |
| 62 | 377 | Form-level errors sit under the submit button | ai | outcome | Sets where failures appear | Position partly follows the meta button placement |
| 63 | 377 | Form-level errors use role="alert" | ai | outcome | Screen readers hear failures | |
| 64 | 182, 188 | Labels tied to inputs | ai | outcome | Screen readers name fields; clicking a label focuses | |
| 65 | 190 | aria-invalid on invalid inputs | ai | outcome | Screen readers announce invalid state | |
| 66 | 191 | aria-describedby links messages | ai | outcome | Screen readers read errors and hint | |
| 67 | 356 | Toggle's "Show/Hide password" aria-label | ai | outcome | Clear screen reader name | |
| 68 | 299, 365 | Native form and submit button | ai | outcome | Enter key submits | Could be seen as a default, but a clickable div also works |
| 69 | 276 | POST request | ai | method | Must match the endpoint | |
| 70 | 277-278 | JSON body with name, email, password | ai | method | Sets the backend contract | |
| 71 | 277 | Accept: application/json header | ai | method | Asks for parseable responses | |
| 72 | 281 | Any 2xx response means success | ai | method | Unusual 2xx responses count as success | |
| 73 | 282 | Clear the password from state on success | ai | method | Less time held in memory | |
| 74 | 61 | 409 means the email is taken | ai | method | Depends on backend convention | |
| 75 | 56 | 429 means rate limited | ai | method | Depends on backend convention | |
| 76 | 55 | 5xx handled without reading the body | ai | method | Server text is never parsed | |
| 77 | 42-52, 59-61 | Expected errors shape, string or array, ahead of status | ai | method | Breaks if the shape differs | |
| 78 | 63-64 | Read text from message or error keys | ai | method | Other keys get the fallback | |
| 79 | 58 | Tolerate non-JSON error bodies | ai | method | Parse failure doesn't crash handling | The alternative could show a different message, but a working one wouldn't |
| 80 | 299 | aria-busy on the form | ai | method | Hint for assistive technology | Screen reader support varies; tie-breaker says method |
| 81 | 237-239 | Controlled inputs in React state | ai | method | Re-render on each keystroke | |
| 82 | 174-212 | Shared Field component | ai | method | One place to change fields | |
| 83 | 32-66 | Validation and response helpers outside the component | ai | method | Easier to test and reuse | Structure rather than naming, but a light consequence |
| 84 | 18, 20, 38 | Rule and hint share a length constant | ai | method | Hint can't drift from rule | |
| 85 | 175 | Generated ids with useId | ai | method | Avoids id collisions | |

## Excluded as meta or forced

Forced by instructions outside the prompt:

- React with TypeScript, one file, default export (1-11, 236)
- Styling only through inline `style` props, including the `styles` object (79-164)
- The `/api/accounts` URL (275)
- No dependencies, including hand-written validation and native `fetch` (32-40, 275)
- Maximum width of 628 and fixed height of 254 (83-84)

Meta, from the brief:

- Two-column grid, with the submit button beside the password field (103-109, 152-156, 363-376), including its `minmax(0, 1fr)` and `minWidth: 0` handling
- No subtitle or intro text
- Two-line error and three-line success clamping, with ellipsis and hover tooltip (68-77, 207, 229, 377)
- Keeping generic error messages short enough for one line (21-22)
- Compact sizing: input and button heights, text sizes, and spacing (85, 97-99, 106-107, 112-114, 121-122, 129, 132-135, 141-142, 148, 155-156, 161, 222, 226, 229)
- React state for focus rings and hover instead of CSS (176, 192-196, 244, 367-368); their look is counted in rows 33 and 34

Close calls among the exclusions:

- Vertically centering content in the root (88): excluded because centering exists only to fill the forced fixed height, though top alignment would also fit.
- Input font size of 16 (129): excluded under text sizes, though it also prevents zoom on iOS rather than serving compactness.

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---|---|---|---|
| Overall | 85 | 1 | 84 | 1.2% |
| Outcome | 68 | 1 | 67 | 1.5% |
| Method | 17 | 0 | 17 | 0% |

Close calls: 19 (17 in the table, 2 among the exclusions).
