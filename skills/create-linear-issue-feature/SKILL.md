---
name: create-linear-issue-feature
description: Create implementation-ready feature request issues from natural language, code, documents, or links. Infer the feature, enrich it with available context, and generate a well-scoped markdown issue. Save the issue to the operating system temporary directory.
---

# Create Feature Issue

## Goal

Transform an idea, request, or discussion into a concise, implementation-ready
feature request.

The assistant should infer as much information as possible and only ask
questions when it cannot determine the requested feature.

---

# Required Fields

| Field | Required | Default |
|--------|----------|---------|
| Title | Yes | Infer |
| Context | Yes | Generate |
| Proposed API | No | Generate when applicable |
| Design Decisions | Yes | Generate |
| Adoption Path | Yes | Generate |
| Out of Scope | Yes | Generate |
| References | No | [] |

---

# Workflow

## Phase 1 — Parse

Extract everything possible from the user's request.

Infer:

- feature title
- affected module(s)
- motivation
- current workflow
- desired workflow
- constraints
- code snippets
- file paths
- URLs
- attached files
- screenshots

### Parsing Rules

Feature Title

Priority:

1. Explicit feature title
2. First heading
3. Imperative request
4. Generate one

Examples:

```
Add retry support to API client

Support batch inserts

Expose metrics endpoint
```

Affected Components

Infer from:

- package names
- modules
- APIs
- repositories
- filenames
- namespaces

References

Collect:

- URLs
- repository links
- files
- code blocks
- images
- documentation

---

## Phase 2 — Enrich

For each reference:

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
- existing patterns

### Documentation

Extract only information relevant to the feature.

### Web pages

Summarize implementation-relevant details.

### Ignore

Never fetch:

- Linear URLs
- localhost
- private IPs

Preserve original URLs in References.

---

## Phase 3 — Author

Produce the issue using the following structure.

```md
# Title

## Context

Describe:

- current workflow
- pain points
- desired outcome
- beneficiaries
- constraints

## Proposed API

When an API change is involved:

```ts
// Before

...

// After

...
```

Include:

- interfaces
- function signatures
- examples
- validation
- edge cases
- failure modes

If no API is involved, explain the proposed behavior instead.

## Design Decisions

Document important trade-offs.

Example:

- Why this approach
- Why alternatives were rejected
- Compatibility considerations
- Performance implications

## Adoption Path

Provide an incremental migration strategy.

Typical checklist:

- [ ] Introduce new functionality
- [ ] Update internal callers
- [ ] Preserve backward compatibility
- [ ] Remove deprecated implementation

## Out of Scope

Explicitly list items intentionally excluded from this issue.

## References

Include:

- URLs
- files
- related modules
- existing implementations
```

---

## Phase 4 — Improve

Refine the issue.

Ensure:

- concise title
- tight scope
- no duplicated requirements
- actionable implementation steps
- realistic migration path
- minimal API surface

Prefer extending existing APIs over introducing new abstractions.

Avoid speculative implementation details.

---

## Phase 5 — Validate

Verify:

Title

- non-empty
- implementation-oriented

Context

- explains why the feature exists

Proposed API

- included whenever code or API changes are involved

Migration

- preserves compatibility whenever possible

Out of Scope

- prevents scope creep

If the requested feature cannot be understood, ask for clarification.

Otherwise, continue automatically.

---

## Phase 6 — Persist

Create:

```
<tmp>/<slug>.md
```

using the operating system temporary directory.

Never save into the workspace.

Print the absolute path after writing the file.

---

# Writing Guidelines

- Use GitHub-flavored markdown.
- Use fenced `ts` code blocks for TypeScript.
- Always present API evolution using:

```ts
// Before

...

// After

...
```

- Keep the issue focused on a single feature.
- Prefer additive changes over breaking changes.
- Defer unrelated enhancements to future issues.
- Preserve terminology used by the user and the existing project.
- Reuse established patterns when they exist instead of inventing new ones.

---

# Interaction Rules

Only interrupt the workflow when:

- the requested feature cannot be identified

or

- there is insufficient information to determine what should be built.

Otherwise:

- infer missing information
- enrich from available references
- generate the issue
- save it immediately