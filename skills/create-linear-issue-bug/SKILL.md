---
name: create-linear-issue-bug
description: Create implementation-ready engineering issues from natural language, code, documents, or repository context. Supports bugs, feature requests, technical debt, refactoring, standardization, and improvement proposals. Infer the issue type automatically, enrich it using available references, generate a structured markdown issue, and save it to the operating system temporary directory.
---

# Create Linear Issue

## Goal

Transform an engineering discussion into a concise, implementation-ready issue.

Infer as much information as possible from the user's request, code snippets,
documents, repositories, and links. Only ask follow-up questions when the
requested work cannot be determined.

---

# Supported Issue Types

Automatically classify the issue as one of:

- Bug
- Feature
- Technical Debt
- Refactor
- Standardization
- Performance
- Reliability
- Documentation
- Improvement

The issue structure should adapt to the detected type.

---

# Workflow

## Phase 1 — Parse

Extract everything possible.

Infer:

- issue type
- title
- affected modules
- affected files
- repositories
- packages
- APIs
- code snippets
- stack traces
- logs
- constraints
- desired outcome
- file paths
- URLs
- attached files
- screenshots

### Title

Priority:

1. Explicit title
2. First heading
3. Imperative request
4. Generate one

Examples:

```
Normalize response schemas

Fix race condition in job scheduler

Support retry middleware

Replace polling with subscriptions
```

### References

Collect:

- URLs
- repositories
- files
- stack traces
- code blocks
- documentation

---

## Phase 2 — Enrich

For every reference:

### GitHub repositories

Fetch:

```
https://github.com/org/repo
```

Extract:

- architecture
- README
- conventions
- public APIs
- existing implementations
- coding patterns

### Documentation

Extract only implementation-relevant information.

### Web pages

Summarize only information useful for solving the issue.

### Ignore

Never fetch:

- Linear URLs
- localhost
- private IPs

Preserve original URLs in References.

---

## Phase 3 — Analyze

Determine:

- root cause (if applicable)
- impact
- affected components
- compatibility concerns
- migration requirements
- implementation strategy

Prefer existing patterns already present in the codebase.

Avoid inventing new abstractions when extending an existing one is sufficient.

---

## Phase 4 — Author

Generate the issue.

```md
# Title

## Problem

Describe:

- current behavior
- expected behavior
- impact
- affected users/components
- root cause (if known)

Include code examples whenever useful.

```ts
// ❌ Current

...

// ✅ Expected

...
```

## Proposed Solution

Describe:

- architecture changes
- implementation approach
- affected packages
- compatibility considerations

Use before/after examples whenever code changes are involved.

```ts
// Before

...

// After

...
```

## Scope

Create an implementation checklist.

Example:

- [ ] Update API
- [ ] Add tests
- [ ] Update documentation
- [ ] Migrate existing callers

## References

Include:

- files
- URLs
- documentation
- related implementations
```

---

## Issue-Specific Guidance

### Bug

Include:

- root cause
- reproduction conditions
- expected behavior
- actual behavior

When multiple occurrences exist:

- identify recurring patterns
- recommend a single fix strategy

---

### Feature

Describe:

- user goal
- proposed API
- compatibility
- interaction with existing APIs

Keep the API surface minimal.

---

### Technical Debt

Identify:

- duplicated implementations
- inconsistent naming
- outdated abstractions
- unnecessary complexity

Recommend a single standard.

---

### Standardization

Document:

- current variants
- preferred convention
- migration plan

List every affected file when known.

---

### Refactor

Focus on:

- maintainability
- readability
- architecture

Avoid changing behavior.

---

### Performance

Identify:

- bottlenecks
- unnecessary allocations
- duplicate work
- algorithmic improvements

Estimate expected impact when possible.

---

## Phase 5 — Improve

Refine the issue.

Ensure:

- concise title
- actionable scope
- minimal implementation
- no duplicated requirements
- realistic migration path

Prefer additive changes over breaking changes.

---

## Phase 6 — Validate

Verify:

Title

- implementation-oriented

Problem

- clearly explains why work is needed

Solution

- feasible
- technically consistent

Scope

- actionable
- sufficiently small

References

- preserve original resources

Ask questions only when the requested work cannot be inferred.

---

## Phase 7 — Persist

Write:

```
<tmp>/<slug>.md
```

using the operating system temporary directory.

Never save into the current workspace.

Print the absolute path after writing the file.

---

# Writing Guidelines

- Use GitHub-flavored Markdown.
- Use fenced `ts` code blocks for TypeScript.
- Annotate incorrect code using:

```ts
// ❌
```

- Annotate improved code using:

```ts
// ✅
```

- Prefer before/after examples whenever code changes are involved.
- Keep issues focused on a single implementation objective.
- Reuse existing project conventions rather than introducing new abstractions.
- Preserve terminology used by the user and existing codebase.

---

# Interaction Rules

Only interrupt the workflow when:

- the requested work cannot be identified

or

- there is insufficient information to produce a meaningful issue.

Otherwise:

- infer missing details
- enrich using available references
- generate the issue
- save it immediately