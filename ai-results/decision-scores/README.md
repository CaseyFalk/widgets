# Decision scores

Each level was scored by two independent agents following `../decision-coverage-rules.md`. The component shows the average of each pair. `*-brief.md` is what each pair received.

Three things were changed by hand after scoring, once the rules were settled, and the score summaries inside the scorecards don't reflect them. Count the table rows instead:

- Masking is part of a "password field", so separate masking rows were removed from `feature-a`, `detailed-a`, `react-a`, and `react-b`. Goal keeps its row, because its prompt never mentions a password.
- Turning off browser validation is an outcome decision, so it changed from method in `spec-a`.
- That decision was missing from `goal-a` and `spec-b`, so it was added.

Thorough and Exhaustive were written to reach about 80% and as close to 100% as possible. Each prompt contains the full prompt before it. Exhaustive took two tries: the first scored 91–94%, so the decisions the scorers found left over were added to its prompt, and it was rebuilt and rescored. These are the final scorecards.
