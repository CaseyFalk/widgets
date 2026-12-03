# Decision coverage rules

Decision coverage compares what a prompt defined with what the code resulting from it actually decided.

You need three things: the prompt, the code, and an **outcome snapshot**: a short list of what someone can currently do with the result.

These rules involve judgment. The goal is that two careful people following them reach similar scores, not identical ones. Scores are only comparable when they use the same rules and the same snapshot.

## Step 1: Find the decisions

Go through the code and count something as a decision if both are true:

- A reasonable developer might have done it differently.
- You can name a plausible consequence, now or later.

Counting rules:

- **One per purpose.** Each separate thing the code accomplishes is its own decision, even if it uses the same technique. Repeating a technique for the same purpose counts once.
- **Split it if a prompt could state one part without the other.** Requiring a number, a capital, and a special character are three decisions. Side-by-side fields and two-column rules are two.
- **Group purely visual values.** All the spacing counts as one decision, and so do all the text sizes.

Don't count:

- Names, formatting, or comments
- Anything the code doesn't do
- Anything the language or framework requires
- Anything forced by instructions outside the prompt (list these separately)
- Anything that exists only because of where the result is being shown. These are meta, not part of what was asked for. For the account form, that means choices made only to fit the visualizer's container, or only because of its inline-styling and single-file requirements.

## Step 2: Who made it?

Ask: **could the AI have done this differently and still followed the prompt exactly?**

- **No:** the prompt made it. Different wording is fine, so "at least 10 characters" defines `length >= 10`.
- **Yes:** the AI made it.

Common meaning counts. If nearly everyone understands a term to include something, the prompt defined it, and it isn't a separate decision. "Password field" means a masked field.

If a prompt defines only part of something, split it. "Validate the password" defines that validation exists, but the rule itself is the AI's.

## Step 3: Is it visible?

An **outcome decision** is **what** a thing does. A **method decision** is **how** it does it, and is hidden.

Ask: **if this changed to a working alternative, would what the result does change, for anyone using it in any condition?** Someone using it can see, hear, and interact with it, but can't inspect the code or its network traffic.

- **Yes:** it's an outcome decision.
- **No:** it's a method decision.

Examples:

| Decision | Visibility | Why |
|---|---|---|
| Validating on submit or on blur | Outcome | It changes when the error appears |
| Turning off browser validation | Outcome | It changes which error messages appear |
| Button hover color and cursor | Outcome | It changes what someone sees with a mouse |
| Dark mode and narrow-screen behavior | Outcome | It changes what someone sees in those conditions |
| The exact email pattern | Outcome | It changes which addresses are accepted |
| Sending a POST request | Method | It's how the data gets sent |
| A 409 status meaning the email is taken | Method | It's how the form knows, and someone only sees the message |
| Clearing the password from memory | Method | Nothing changes for someone using it |

A decision's visibility can change when the desired outcomes do. If friends later need to see each other's recipes, where the data is stored becomes an outcome decision. The decision itself hasn't changed.

## Step 4: Score it

| Score | Calculation |
|---|---|
| Code score | All decisions |
| Prompt score | Decisions the prompt made |
| Gap | Code score minus prompt score |
| Coverage | Prompt score ÷ code score |

Show each of these overall, then split by outcome and method decisions.

## Tie-breakers

- **Unsure who made it:** the AI did, because the prompt didn't clearly define it.
- **Unsure if it's what or how:** it's a method decision, because nothing clearly shows it changes what the result does.
- **Note every close call,** so the reasoning can be challenged.

## Outcome snapshot for the account form

All levels use the same list, so their scores can be compared. The list is a prompt for what to check, not a limit: if something changes what the form does in a condition not listed here, it's still an outcome decision.

- The form loads at 700px wide.
- The form loads on a narrow screen.
- The form loads with the system in dark mode.
- Someone uses it with a mouse.
- Someone submits it empty.
- Someone submits an invalid email.
- Someone submits a password that breaks the rules.
- Someone creates an account successfully.
- Someone uses an email that's already taken.
- The server returns an error.
- The connection fails.
- Someone uses it with only a keyboard or a screen reader.
