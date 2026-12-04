# AGENTS.md — JavaScript Workshop

## Scope and teaching approach

- Audience: experienced Java developers. Teach JavaScript, not programming fundamentals. TypeScript and React are separate later courses.
- Teach through live coding. Use slides only for genuinely theoretical or visual concepts; do not duplicate code on slides.
- Preserve the agreed teaching order and priority-driven depth. Do not require attendees to understand features that have not yet been taught. Explain unavoidable syntax locally and defer the deeper model explicitly.
- Use conventional `if/else`, `switch`, `for` and `while` constructs naturally; no dedicated lessons for them. Teach `for...of` and `for...in` explicitly.
- Prefer independent small experiments and reusable datasets over forcing every concept into an application.

## Files and instructor notes

- Each numbered exercise has a matching solution directory. Use the same identifier and descriptive name in both trees. Use numbered kebab-case directory names (e.g. `01-getting-started`), consistent with the HTML and CSS courses. JavaScript identifiers retain camelCase.
- Provide executable starters with only the code needed for the unit. Do not require the attendee to have completed a previous unit.
- Use `Notes.md` in the exercise as glanceable presenter cues: add, replace, run, ask, observe, explain, refactor and restore. Include exact code snippets where needed and concise expected results. Starting point contains only the initial URL.
- Temporary error experiments must be explicitly removed or reverted before continuing. Solutions must represent the exact final working state of the notes.
- Prefer plain browser JavaScript, classic external scripts and strict mode until the module lesson. No dependencies or build tools for early units.
- Use English, four-space indentation, semicolons, single quotes for ordinary JavaScript strings and template literals where appropriate. Keep starters uncluttered.
- Verify syntax, file references and execution in the intended environment; compare the notes' final state with the solution. Report validation limitations. Do not modify unrelated files.
