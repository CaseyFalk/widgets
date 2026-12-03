# Decision coverage: method-only

| Number | Code line(s) | Decision | Made by | Visibility | Consequence | Close call |
|---|---|---|---|---|---|---|
| 1 | 212 | Component is a function declaration | prompt | method | Hoisting and code style | |
| 2 | 212-400 | One component, no child or helper components | prompt | method | Harder to reuse parts | One file is an outside instruction, but no children comes only from the prompt |
| 3 | 213-216 | Each piece of data in its own useState | prompt | method | Many setters to coordinate | |
| 4 | 316, 341 | Controlled input values | prompt | method | Re-render on each keystroke | |
| 5 | 217-220 | Separate boolean state for each flag | prompt | method | Impossible state combinations possible | |
| 6 | 3-26 | Constants at module level before the component | prompt | method | Shared, not recreated per render | |
| 7 | 8-15 | Rules are an array of text and check objects | prompt | method | Rules easy to add | |
| 8 | 3-5 | Patterns stored as regular expressions | prompt | method | Patterns reusable and testable | |
| 9 | 17-26 | Colors in named constants | prompt | method | One place to retheme | |
| 10 | 11, 13, 14 | Checks use regex tests or length comparisons | prompt | method | Limits what rules can express | |
| 11 | 28-210 | All styles in one module-level object | prompt | method | Styles centralized, away from markup | |
| 12 | 210 | Styles checked with satisfies against a CSSProperties record | prompt | method | Typos caught at compile time | Type import on line 1 treated as required by this, not counted separately |
| 13 | 295-296, 328, 353-357, 388 | State-dependent styles merged with object spread | prompt | method | Later keys override earlier ones | |
| 14 | 227 | Submit handled by an async function inside the component | prompt | method | Closes over current state | |
| 15 | 227 | Handler typed with SubmitEvent | prompt | method | Typed event access | |
| 16 | 228 | preventDefault called first | prompt | method | Later errors cannot trigger reload | Omitting it reloads the page, but that isn't a working alternative |
| 17 | 232-233 | Validity computed inline in handler, not derived state | prompt | method | Validity unavailable to render | |
| 18 | 245 | Request sent with fetch | prompt | method | No client library features | Split from await because a prompt could state either |
| 19 | 245 | Request awaited | prompt | method | Linear control flow | Split from fetch because a prompt could state either |
| 20 | 246 | POST method | prompt | method | Must match endpoint | |
| 21 | 247 | Content-Type application/json header | prompt | method | Server parses as JSON | |
| 22 | 248 | Body from JSON.stringify of a flat object | prompt | method | Must match endpoint shape | |
| 23 | 249 | Catch returning null instead of try/catch | prompt | method | Failure becomes a null result | |
| 24 | 250 | In-flight flag cleared right after fetch settles | prompt | method | Flag cannot stay stuck | |
| 25 | 252, 254 | Result inspected with optional chaining | prompt | method | Null result is safe | Split from ok-first because a prompt could state either |
| 26 | 252 | ok property checked first | prompt | method | Success takes precedence | Split from optional chaining because a prompt could state either |
| 27 | 254 | 409 status means email taken | prompt | method | Depends on server contract | |
| 28 | 315, 340 | Every input has a name attribute | prompt | method | Inputs addressable by name | Browsers may use name for autofill, but autocomplete is set too, so method |
| 29 | 3-5 | Patterns kept simple, no lookaheads or length caps | prompt | method | Easier to read, more permissive | Partly a negative rule, and pattern complexity can affect acceptance; tie-breaker gives method |
| 30 | 290 | List rendered by mapping over its array | prompt | method | List follows the data | Split from key because a prompt could state either |
| 31 | 292 | List keyed by rule text | prompt | method | Duplicate text would collide | Split from map because a prompt could state either |
| 32 | 296, 300, 302 | Check functions called inline during render | prompt | method | Rechecked on every render | |
| 33 | 267, 268, 376 | Conditional and for optional content | prompt | method | Avoids else branches | |
| 34 | 222-225 | IDs generated with useId | prompt | method | No collisions across instances | |
| 35 | 311-330, 336-359 | Labels wrap inputs, no htmlFor | prompt | method | Association without IDs | |
| 36 | 364-369, 382-387 | Hover styles set directly from mouse handlers, no state | prompt | method | No re-render, state-driven style can overwrite | |
| 37 | 317, 342 | Input handlers are inline arrow functions | prompt | method | New function each render | |
| 38 | 265 | Root is a div that always stays mounted | prompt | method | Children can persist across states | Split from the conditional, since an early return could keep the same root |
| 39 | 271 | Contents swapped with a conditional, no early return | prompt | method | One return path | Split from the root rule, since an early return could keep the same root |
| 40 | 248 | Body holds email and password keys only | ai | method | Must match endpoint fields | Prompt defines the flat shape, not contents; brief says body counts |
| 41 | 215-217, 376 | Error state shape: two strings, one boolean | ai | method | Password message cannot vary | |
| 42 | 233 | Validation reuses displayed rules with every | ai | method | Display and validation cannot diverge | |
| 43 | 231, 240, 256 | Focus via querySelector on captured form | ai | method | Depends on input names | |
| 44 | 6, 10, 11 | Length held in a constant shared with rule text | ai | method | Copy and check stay aligned | Close to a naming choice, counted because a literal was allowed |
| 45 | 43-51 | Visually hidden technique using clip-path | ai | method | Browser support differences | |
| 46 | 266-269 | Status region stays mounted, only its text changes | ai | method | Announcements fire more reliably | May change what a screen reader hears; tie-breaker gives method |
| 47 | 232-239 | Validation runs on submit | prompt | outcome | Errors appear only after submitting | Prompt says compute any validity in the submit handler, which rules out blur, despite saying behavior is the AI's |
| 48 | 313-329 | Email field exists | ai | outcome | Accounts identified by email | |
| 49 | 338-358 | Password field exists | ai | outcome | Password sign-in assumed | |
| 50 | 312, 337 | Visible "Email" and "Password" labels | ai | outcome | Fields clearly named | |
| 51 | 314 | Email input type | ai | outcome | Mobile email keyboard | |
| 52 | 322 | Email autocomplete hint | ai | outcome | Browser offers saved emails | Split from new-password because the effects differ |
| 53 | 347 | new-password autocomplete hint | ai | outcome | Password managers suggest passwords | Split from email hint because the effects differ |
| 54 | 323, 348 | Spellcheck turned off | ai | outcome | No squiggles on entries | |
| 55 | 324, 349 | required attribute on both inputs | ai | outcome | Screen readers announce required | With noValidate it only affects assistive technology |
| 56 | 310 | Browser validation turned off | ai | outcome | Custom messages replace native ones | |
| 57 | 3 | Exact email pattern | ai | outcome | Decides accepted addresses | |
| 58 | 6, 11 | Minimum password length of 8 | ai | outcome | Decides accepted passwords | |
| 59 | 13 | Password needs a letter | ai | outcome | Digit-only passwords rejected | |
| 60 | 4 | Letter means any Unicode letter | ai | outcome | Non-Latin passwords accepted | Split from requiring a letter; `\d` for numbers not split because it's the near-universal reading |
| 61 | 14 | Password needs a number | ai | outcome | Letter-only passwords rejected | |
| 62 | 232-239 | Empty fields get same errors as invalid ones | ai | outcome | No separate required message | Overlaps with message wording, counted because empty handling could differ alone |
| 63 | 236-237 | Both fields validated and flagged together | ai | outcome | All problems shown at once | |
| 64 | 284 | Heading wording | ai | outcome | Sets the form's purpose | |
| 65 | 286 | Intro line wording | ai | outcome | Promises a short form | |
| 66 | 287-307 | Password rules shown before typing | ai | outcome | Rules known up front | |
| 67 | 288 | Rules title wording | ai | outcome | Introduces the list | |
| 68 | 10, 13, 14 | Rule wording | ai | outcome | How requirements read | |
| 69 | 296, 300 | Rules show met status live while typing | ai | outcome | Progress visible before submitting | |
| 70 | 295, 300 | Unmet rules turn red with a cross after failed submit | ai | outcome | Shows what to fix | |
| 71 | 299-301 | Rule status has glyphs as well as color | ai | outcome | Readable without color vision | |
| 72 | 302 | Screen reader text says Met or Not met | ai | outcome | Rule status announced | |
| 73 | 273, 299 | Decorative glyphs hidden from screen readers | ai | outcome | Symbols not read aloud | |
| 74 | 236 | Invalid email message wording | ai | outcome | Gives an example format | |
| 75 | 376 | Invalid password message wording | ai | outcome | Points to the rules | |
| 76 | 255 | Email taken message wording | ai | outcome | Reveals account exists, suggests sign-in | |
| 77 | 258 | Server error message wording | ai | outcome | Blames server, invites retry | |
| 78 | 260 | Connection failure message wording | ai | outcome | Separates network from server | |
| 79 | 331-333, 375-377 | Field errors shown directly below their field | ai | outcome | Error tied to its field | Reserved slot is meta, but placing errors by the field isn't only a fit choice |
| 80 | 392-394 | General errors shown below the submit button | ai | outcome | Seen near the action | Reserved slot is meta, but this placement isn't only a fit choice |
| 81 | 139-141, 328, 356 | Invalid inputs get a red border | ai | outcome | Problem field stands out | |
| 82 | 319, 344 | Field error clears when that field is edited | ai | outcome | Error disappears before recheck | |
| 83 | 320, 345 | General error clears when either field is edited | ai | outcome | Stale failure disappears | |
| 84 | 235 | General error clears on resubmit | ai | outcome | No stale error during retry | |
| 85 | 240 | Focus moves to first invalid field | ai | outcome | Keyboard users land on problem | |
| 86 | 256 | Focus moves to email after a 409 | ai | outcome | Ready to correct email | Same technique as 85, split because the trigger differs and a prompt could state either |
| 87 | 331, 375, 392 | Errors announced through role alert | ai | outcome | Screen readers hear them immediately | |
| 88 | 326, 351 | aria-invalid on inputs | ai | outcome | Invalid state announced | |
| 89 | 327, 352 | Inputs described by their error messages | ai | outcome | Error read on focus | Split from rules description because a prompt could state either |
| 90 | 352 | Password described by the rules | ai | outcome | Rules read on focus | Split from error description because a prompt could state either |
| 91 | 283, 310 | Form named by the heading | ai | outcome | Form landmark announced with name | |
| 92 | 276, 283 | Headings are h1 | ai | outcome | Heading navigation and hierarchy | |
| 93 | 289 | Rules are a semantic list | ai | outcome | Announced as a list | |
| 94 | 218, 339, 360-373 | Show/hide password toggle exists | ai | outcome | Typed password can be checked | |
| 95 | 137, 142-146 | Toggle sits inside the password field | ai | outcome | Space reserved in the input | |
| 96 | 372 | Toggle says Show or Hide | ai | outcome | Text instead of an icon | |
| 97 | 362 | Toggle has fuller accessible name | ai | outcome | Screen readers hear its purpose | |
| 98 | 364-369 | Toggle darkens on hover | ai | outcome | Mouse feedback | |
| 99 | 390 | Submit button wording | ai | outcome | Names the action | |
| 100 | 390 | Button wording changes while submitting | ai | outcome | Progress shown | |
| 101 | 382-387 | Submit button darkens on hover | ai | outcome | Mouse feedback | |
| 102 | 155, 173 | Pointer cursor on buttons | ai | outcome | Mouse users see clickability | |
| 103 | 175-178, 388 | Busy button dims with progress cursor | ai | outcome | Waiting state visible | |
| 104 | 381 | aria-disabled instead of disabled while busy | ai | outcome | Button keeps keyboard focus | |
| 105 | 229 | Repeat submits ignored while busy | ai | outcome | No duplicate attempts | |
| 106 | 325, 350 | Inputs read-only while busy | ai | outcome | Values frozen during request | |
| 107 | 266-269 | Screen reader status for progress and success | ai | outcome | Non-visual users hear progress | |
| 108 | 271-279 | Success screen replaces the form | ai | outcome | No way back to form | |
| 109 | 276-277 | Success wording | ai | outcome | Sets tone and confirms | |
| 110 | 278 | Success screen shows the email | ai | outcome | Typos can be noticed | |
| 111 | 189-199, 273-275 | Green check mark on success | ai | outcome | Success clear at a glance | |
| 112 | 180-187 | Success content centered | ai | outcome | Reads as a confirmation | |
| 113 | 17-26 | Color palette | ai | outcome | Sets the look and contrast | White background is meta and excluded; the rest of the palette is counted |
| 114 | 64, 70, 79, 90, 117, 133, 153, 160, 171, 196, 204 | Text sizes | ai | outcome | Legibility; 16px inputs avoid iOS zoom | Compact sizing is meta, but it names inputs and spacing, not text sizes |
| 115 | 66, 81, 103, 119, 134, 154, 172, 197, 206 | Font weights | ai | outcome | Sets hierarchy | |
| 116 | 41, 132, 152, 170 | System font stack | ai | outcome | Looks native per platform | |
| 117 | 36 | Hairline border around the form | ai | outcome | Reads as a card | |
| 118 | 37, 59, 129, 149, 167, 193 | Rounded corners | ai | outcome | Softer look | |
| 119 | 105-108, 164-174 | Full-width submit button | ai | outcome | Larger target, strong emphasis | May follow from the meta layout, but not listed there |
| 120 | 33, 55-57, 109 | On narrow screens, panel stays 248px and form column shrinks | ai | outcome | Form column gets cramped | Two columns are meta, but the shrink behavior isn't listed |

## Excluded

### Meta

- Two-column layout, with heading and rules left and fields right (52-61, 105-111, 282-308)
- Rules beside the password field instead of under it (287-307)
- One-line reserved slot under each field and the button, and copy kept short to fit (157-163, 331, 375, 392)
- Compact sizing, including 36px inputs and tight spacing (58, 69, 78, 110, 125-127, 159, 165, 186, 192, 202)
- Ellipsis on long emails on the success screen (200-209)
- Fixed light theme and explicit white background (38, 40, 130)
- Native focus ring, with no custom focus styles

### Forced by outside instructions

- React with TypeScript, one file, default export (1, 212)
- Styling only through inline style props (all `style` attributes)
- The `/api/accounts` URL (245)
- Fitting 628px by 254px: root `maxWidth` and `height` (34-35)
- No added dependencies

### Required by the language or framework

- Type imports needed by the required types (1)
- A `key` being present on mapped items, as distinct from what it's keyed by (292)
- `type="button"` on the toggle, needed so a working toggle doesn't submit the form (361)

### Things the code doesn't do

- No useReducer, useEffect, useRef, context, or form library
- No reading of the response body
- No clearing of state after a response
- No request timeout

The prompt asked for these, but the rules don't count what the code doesn't do. Keeping state after a response and not reading the body do have visible effects, so scoring them would raise the prompt's outcome count.

## Scores

| Split | Code score | Prompt score | Gap | Coverage |
|---|---:|---:|---:|---:|
| Overall | 120 | 40 | 80 | 33.3% |
| Outcome | 74 | 1 | 73 | 1.4% |
| Method | 46 | 39 | 7 | 84.8% |
