---
description: Create Linear projects with title, summary, description,
  initiative, lead, and resource links. Use when user says "create a Linear
  project", "new project", "start a project", or wants to define a project with
  scope, team, or timeline.
---

# Create Linear Project

## Quick start

Gather: name, summary (short description, 255 chars), description (markdown body), initiative, project lead, resource links. If Linear MCP is connected, create the project via `linear_save_project`. If not, save structured markdown to `/tmp/<project-name-slug>.md`.

## Structure

```md
# Project name

## Summary

One-paragraph elevator pitch (what, why, who benefits).

## Description

Detailed scope, goals, success criteria, and context.

## References

- Resource links (URLs, docs, designs)
- Files, images, screenshots
```

## Workflow

1. **Ask user** for: name, summary, description
2. **Ask user** optionally for: initiative, project lead, resource links, files/images
3. **If MCP available**: call `linear_save_project` with collected fields
   - Use `summary` for the project's summary field
   - Use `description` for the project's description field
   - Pass `addInitiatives` if initiative provided
   - Pass `lead` if project lead provided
4. **If no MCP**: write structured markdown to `/tmp/<project-name-slug>.md` and print the path

## Rules

- Summary is required and max 255 characters
- Description can include markdown, code blocks, links
- Print the absolute path to `/tmp/<file>.md` when writing to disk