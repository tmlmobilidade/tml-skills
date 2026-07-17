---
name: create-draft-pr
description: Create a draft pull request on GitHub from the current branch, extracting the Linear issue key from the branch name for context. Use when user says "create a draft PR", "open draft PR", "draft pull request", or asks to open a new pull request.
---

# Create Draft PR

## Workflow

### 1. Get current branch name

```bash
git rev-parse --abbrev-ref HEAD
```

### 2. Extract Linear issue key

Extract the issue key from the branch name. Support these patterns:

| Branch pattern | Extracted key |
|---|---|
| `go-655-add-api-cache` | `GO-655` |
| `GO-655-something` | `GO-655` |
| `feat/go-123-description` | `GO-123` |
| `fix/GO-456-bug` | `GO-456` |
| `feature/iso-789-task` | `ISO-789` |
| `chore/GO-999-maintenance` | `GO-999` |

- Search for `/\b[A-Z]+-\d+\b/i` — case-insensitive match for `{prefix}-{number}`
- Normalize the key to uppercase
- If no key found, skip to step 3 but note in the PR body

### 3. Read the Linear issue

Use `linear_get_issue` with the extracted key (e.g., `GO-655`).

If the issue doesn't exist or the API fails, proceed without it — note in the PR description.

Record:
- Issue title
- Issue description (the **why** and **what**)
- Labels (may hint at PR type)

### 4. Get the diff from `prd`

```bash
git fetch origin
git diff origin/prd --stat
git log origin/prd..HEAD --oneline
```

Read key files from the diff to understand what changed, especially new interfaces, types, and public API surfaces.

### 5. Determine PR type and scope

Derive type from the branch prefix using these rules:

| Branch prefix | PR type |
|---|---|
| `feat/` | `feat` |
| `fix/` | `fix` |
| `refactor/` | `refactor` |
| `perf/` | `perf` |
| `test/` | `test` |
| `docs/` | `docs` |
| `chore/` | `chore` |
| `ci/` | `ci` |
| `style/` | `style` |
| `revert/` | `revert` |
| No prefix | `feat` (default) |

Scope is the module or package name (e.g., `api`, `alerts`, `mongo`, `redis`, `api-cache`). Derive from the diff — the area most changed.

### 6. Craft the PR description

Generate a description from the diff + Linear issue:

- **Summary**: 1-2 sentences covering what and why (from Linear issue description)
- **Changes**: Bullet list of meaningful changes grouped by area
- **Linear link**: The issue URL, with `Closes GO-XXX` if the issue is open

### 7. Create the draft PR

Use `github_create_pull_request` with:

| Parameter | Value |
|---|---|
| `owner` | `tmlmobilidade` |
| `repo` | `go` |
| `head` | Current branch name |
| `base` | `prd` |
| `title` | `type(scope): description` — imperative, ≤72 chars, no trailing period |
| `body` | Description crafted in step 6 |
| `draft` | `true` |

If the GitHub MCP returns a 403 (org token restriction), retry with:

```bash
gh pr create --repo tmlmobilidade/go \
  --base prd \
  --head "$BRANCH" \
  --title "$TITLE" \
  --body "$BODY" \
  --draft
```

### 8. Confirm

Print the PR URL and confirm with the user.

## Examples

### Branch: `go-655-add-apicache-interface-to-tmlmobilidadego-interfaces-api`

1. Extracts key: `GO-655`
2. Reads issue: "Add goDb interface to go-mongo" (already Done, but provides context)
3. Diff shows: 10 files, +339/-12 — new `APICache` interface, Redis client, mongo fixes
4. Type: `feat` (no prefix), scope: `api-cache`
5. Title: `feat(api-cache): add Redis-based API cache interface with client`
6. Body: summary from issue + diff changes + `Closes GO-655`
7. Creates draft PR with `base: prd`

### Branch: `fix/go-123-null-pointer-in-alerts`

1. Extracts key: `GO-123`
2. Reads issue description about null pointer crash
3. Diff shows null check additions in alerts module
4. Type: `fix`, scope: `alerts`
5. Title: `fix(alerts): handle null pointer in batch processor`

## Type reference

| Type | When to use |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | Code change, no new feature or bug fix |
| `perf` | Performance improvement |
| `test` | Adding or updating tests |
| `docs` | Documentation only |
| `chore` | Maintenance, dependency bumps, config changes |
| `ci` | CI/CD pipeline changes |
| `style` | Formatting only, no logic change |
| `revert` | Reverts a previous commit |
| `wip` | Work in progress — draft PRs only, never merge to main |
