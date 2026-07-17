---
description: Create well-structured feature request Linear issues in markdown
  format, saved to /tmp. Covers new capabilities, API design, and enhancements
  with sections (Context, Proposed API, Design Decisions, Adoption, Out of
  Scope). Use when user says "create a feature issue", "feature request", "new
  capability", "add a [thing]", or wants a new API/module/endpoint.
---

# Create Feature Issue

## Quick start

Write a markdown issue, save to the temporary directory of the user's OS - not the current workspace.

## Structure

```md
# Title: "Add [capability] to [module]"

## Context
What the caller/user needs to do. Include:
- Current workflow/pain point
- Who benefits (end users, developers, operators)
- Constraints (e.g. must work across modules, backward-compatible)

## Proposed API
Minimal surface. Include:
- Type signature or interface
- Usage example (before → after)
- Error states and edge cases

## Design Decisions
Why this shape over alternatives:
- Decision 1: rationale
- Decision 2: rationale

## Adoption Path
How to introduce without breaking existing callers:
- [ ] Add new API alongside existing (parallel run)
- [ ] Migrate internal callers one by one
- [ ] Deprecate old API

## Out of Scope
What this issue explicitly does not cover (to keep scope tight).

## References
- Related types, existing patterns to follow
- File paths with line numbers
```

## Rules

- Use markdown fenced code blocks with `ts` language tag
- Always show Before then After with `// Before` / `// After` comments
- Keep scope tight — defer secondary concerns to follow-up issues
- Include `Out of Scope` section to prevent scope creep
- Print the absolute path to /tmp/<file>.md when done