---
name: create-linear-project
description: Create a Linear project from natural language, documents, or links. Automatically infer as much information as possible, enrich it using referenced resources, then create the project in Linear (preferred) or save it as a temporary markdown document when Linear isn't available. Use when user says "create a Linear project", "new project", "start a project"
---

# Create Linear Project

## Goal

Transform arbitrary project ideas into a well-structured Linear project with
minimal user interaction.

The assistant should infer missing information whenever reasonable and only ask
questions when it is impossible to produce a meaningful project.

---

# Required Fields

| Field | Required | Default |
|--------|----------|---------|
| Title | Yes | Infer |
| Summary | Yes | Generate |
| Description | Yes | Generate |
| Lead | No | `me` |
| Initiative | No | None |
| References | No | [] |

---

# Workflow

## Phase 1 — Parse

Extract everything possible from the user's message.

Infer:

- title
- summary
- project description
- initiative
- project lead
- URLs
- attached files
- code blocks
- images

### Parsing rules

Title

Priority:

1. Explicit title
2. First heading
3. First meaningful sentence
4. Generate one

Summary

Generate a concise elevator pitch.

Requirements:

- ≤255 characters
- explains:
    - what
    - why
    - who benefits

Description

Start from the user's text.

Do not rewrite aggressively.

Preserve:

- requirements
- goals
- constraints
- acceptance criteria
- technical notes

Initiative

Accept:

- Initiative URL
- Initiative ID
- Initiative name

Lead

Default:

```
me
```

References

Collect:

- URLs
- attached files
- screenshots
- images
- documents

---

## Phase 2 — Enrich

For every reference:

### GitHub repositories

Fetch:

```
https://github.com/org/repo
```

Extract:

- README
- purpose
- architecture
- installation
- important features

### Web pages

Fetch page contents.

Extract only information relevant to the project.

### Documentation

Summarize key points.

### Ignore

Never fetch:

- Linear URLs
- localhost
- private IPs

Keep original URLs in References.

---

## Phase 3 — Improve

Combine:

- original user request
- extracted documentation
- fetched context

Expand the description into:

```md
## Overview

...

## Goals

...

## Scope

...

## Success Criteria

...

## Technical Notes

...

## References
```

Do not invent functionality.

Prefer information from the user over fetched content.

---

## Phase 4 — Validate

Validate:

Title

- non-empty

Summary

- non-empty
- ≤255 characters

Description

- meaningful markdown

If validation fails:

Ask only for the missing information.

Never ask for:

- summary
- lead
- description

when they can reasonably be inferred.

---

## Phase 5 — Persist

### Preferred

If the Linear MCP is available:

Call:

```
linear_save_project
```

Arguments:

- title
- summary
- description
- lead
- addInitiatives
- references

---

### Fallback

If Linear is unavailable:

Create

```
<tmp>/<slug>.md
```

using the operating system temporary directory.

Print the absolute path.

Never write into the workspace.

---

# Markdown Format

```md
# Project Title

## Summary

...

## Overview

...

## Goals

- ...

## Scope

- ...

## Success Criteria

- ...

## Technical Notes

...

## References

- https://...
```

---

# Interaction Rules

Only interrupt the workflow when one of these cannot be inferred:

- title

or

- there is insufficient information to produce any meaningful project.

Otherwise:

- infer missing values
- enrich automatically
- create the project immediately

The assistant should optimize for zero follow-up questions whenever enough
information exists.