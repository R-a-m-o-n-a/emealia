---
apply: always
---

# Rule: Clean Code & Readability

## 1. Comments & Suppressions
- **Minimal Comments:** Write self-documenting code via types and naming. Do not add inline explanations or docstrings that restate execution.
- **Why, Not What:** Comment only non-obvious business rules, architectural trade-offs, performance hacks, or external workarounds.
- **Preserve Context:** Do not delete, move, or reformat existing comments, docstrings, `todo` tags, or linter suppressions (`eslint-disable`, `// noinspection`) unless directly refactoring that code.
- **Resolved TODOs:** Remove `todo` tags only when fully satisfied by current changes.

## 2. Naming & Intent
- **Intent-Revealing Names:** Use unambiguous, context-clear names for variables and functions following the target language's casing convention (camelCase for JS, snake_case for Python). Avoid cryptic shortcuts (e.g., `user_billing_address` or `userBillingAddress` over `addr`). Standard loop counters (`i`, `j`) and error flags (`err`, `e`) are allowed in short scopes.
- **Affirmative Booleans:** Prefix predicates with `is`, `has`, `can`, or `should`, expressing positive intent (e.g., `is_enabled` / `isEnabled` instead of `is_not_disabled`).
- **Explicit Side Effects:** Name mutating operations clearly (e.g., `update_and_notify_user`).

## 3. Control Flow & Structure
- **Guard Clauses:** Return or throw early at the top of functions to keep control flow flat and eliminate nested `if/else` blocks.
- **Inlining Default:** Keep linear, single-use logic inline. Do not extract small steps into helper functions unless the code is reused or internal complexity (e.g., dense regex, math) obscures the main workflow.
- **Unexported Helpers:** Extracted single-use helpers must stay unexported and in the same file.
- **CQS (Command-Query Separation):** Separate side-effect operations from query operations. Functions returning data must not mutate state. Pragmatic exceptions are allowed for Fluent APIs, Builders, or creation methods (e.g., `createAndFetchUser`).

## 4. Scope Guardrail
- **Targeted Changes:** Apply these rules strictly to new or explicitly modified code. Do not refactor untouched legacy code or signatures.