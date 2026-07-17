---
description: Create well-structured Linear issues in markdown format, saved to
  /tmp. Covers bug reports, feature requests, tech debt, and improvement
  proposals with consistent sections (Problem, Solution, Scope, References). Use
  when user says "create a Linear issue", "write an issue", "file a ticket", or
  asks to save a structured markdown document to /tmp.
---

# Create Linear Issue

## Quick start

Write a markdown issue, save to the temporary directory of the user's OS - not the current workspace.

## Structure

```md
# Title: imperative, descriptive

## Problem
What's wrong. Include:
- Concrete code snippets with ❌ annotations
- File paths and line numbers
- Impact (silent failure, inconsistency, fragility)

## Solution
Proposed fix. Include:
- Architecture decision (where, what package)
- Before/after code examples
- Migration strategy (incremental steps)

## Scope
- [ ] Checklist of actionable subtasks

## References
- File paths with line numbers
```

## Patterns by issue type

### Bug / inconsistency
- Show 3+ examples of the broken pattern across the codebase
- Show the correct/should-be pattern
- Note the silent impact (e.g. "onSend hook never reads this field")

### Feature request
- What does the caller/consumer want?
- What's the minimal API surface?
- How does it compose with existing patterns?

### Tech debt / standardization
- Count variants found (e.g. "4 response shapes in use")
- Name the single standard to converge on
- List every file that needs migration

## Rules

- Use markdown fenced code blocks with `ts` language tag
- Annotate wrong patterns with `// ❌` comments in code blocks
- Print the absolute path to /tmp/<file>.md when done