# Commit conventions

TML uses [Conventional Commits](https://www.conventionalcommits.org) across all product repos. This is enforced automatically via commitlint + husky. Type and subject problems are blocked before they reach the repo; repo-specific scope validation may be configured as either an error or a warning.

---

## Format

```
type(scope): short description

optional body — explain the why, not the what

optional footer
```

The subject line (first line) is mandatory. Body and footer are optional but encouraged for anything non-trivial.

---

## Types

| Type | When to use |
|---|---|
| `feat` | New feature visible to users or other services |
| `fix` | Bug fix (something was broken, now it isn't) |
| `refactor` | Code restructure with no behaviour change |
| `perf` | Performance improvement |
| `test` | Adding, updating, or fixing tests |
| `docs` | Documentation, README, skill and agent files, comments |
| `chore` | Deps, config, tooling, maintenance |
| `ci` | CI/CD pipeline changes |
| `style` | Formatting only — whitespace, semicolons, etc. |
| `revert` | Reverts a previous commit |
| `wip` | Work in progress — only for draft PRs, never merge to main |

**The type describes the outcome, not the technique.** A refactor that also fixes a bug is a `fix`. A performance improvement that adds a feature is a `feat`.

---

## Scopes

Scopes narrow down which part of the system changed. Always use a scope when it adds clarity.

**Scopes are defined per repo**, not in this shared config. Each product repo has its own `commitlint.config.cjs` that extends or copies the shared base rules and declares its own scope list. This means:

- The `go` monorepo lists its microservices (`auth`, `alerts`, `controller`, `performance`, `offer`, …)
- The `cms` repo lists its own areas (`ui`, `api`, `db`, …)
- Adding a new microservice or module only requires editing that repo's local config — no changes to `tml-skills`

The shared config still enforces that scopes are **lowercase**. Everything else is up to the repo. GO keeps unknown scopes at warning level so commits are not blocked while the scope list catches up.

**To define scopes for your repo**, open `commitlint.config.cjs` at the root and edit the `scope-enum` array. Use `commits/commitlint.config.template.cjs` as the starting point for a new repo.

**Cross-cutting scopes** — include these in every repo's list:

| Scope | Covers |
|---|---|
| `deps` | Dependency updates |
| `config` | Project-level config files |
| `ci` | CI/CD pipeline changes |

**Good scope names** are short, stable, and map to a real part of the system — a service, module, layer, or product area. Avoid overly generic names (`misc`, `various`) or ones that duplicate the type (`feat-auth`).

---

## Examples

```bash
# Feature with scope
feat(auth): add refresh token rotation

# Bug fix
fix(api): handle null user object in /trips endpoint

# Dependency bump
chore(deps): bump mantine from 7.3.0 to 7.4.0

# Performance — explains why in the body
perf(db): add compound index on trips collection

Added index on { userId: 1, createdAt: -1 } to speed up
the driver history query that was causing timeouts.

Fixes: #342

# CI pipeline change (no scope needed)
ci: add skill-aware code review step to PR pipeline

# Skill update in tml-skills
docs(skills): update frontend skill with new section structure

# Breaking change with ! notation
feat(api)!: rename /trips endpoint to /journeys

BREAKING CHANGE: all clients must update from /api/v1/trips
to /api/v1/journeys. A redirect will be in place for 30 days.

# Revert
revert: feat(auth): add refresh token rotation

Reverts commit abc1234.
Reason: causing session issues on mobile clients.
```

---

## Writing good subject lines

**Use imperative mood** — write the commit as if it's an instruction:
- ✅ `add refresh token rotation`
- ❌ `added refresh token rotation`
- ❌ `adds refresh token rotation`

**Be specific** — the subject line should answer *what changed*:
- ✅ `fix(api): handle null user in /trips endpoint`
- ❌ `fix(api): fix bug`
- ❌ `update`

**Max 72 characters.** If you can't fit it, the change is probably too big and should be split into multiple commits.

---

## Writing good bodies

Use the body to explain **why** the change was made, not what — the diff shows the what. Especially useful for:

- Non-obvious decisions: *"Used X instead of Y because..."*
- Context for reviewers: *"This is a temporary solution until..."*
- Linking to issues: `Fixes: #123` or `Refs: #456`

Separate the body from the subject with a blank line.

---

## AI-assisted commit messages

**VS Code + Copilot:** click the sparkle icon in the Source Control panel. Use this guide as the reference when reviewing the generated message.

**Cursor:** use `@git` in chat:
```
@git generate a conventional commit message for these staged changes
```
Once the repo has a good commit history, Cursor's sparkle (✨) icon will also follow the convention automatically.

**Claude:** commit message generation follows the convention when the `tml-context` and `tml-commit` skills are available.

AI-generated messages are a starting point — always read them before committing. The scope especially may need manual adjustment.

---

## Enforcement

Commitlint runs automatically via a husky `commit-msg` hook on every commit. If the message fails:

```
✖ subject may not be empty [subject-empty]
✖ type may not be empty [type-empty]

✖ found 2 problems, 0 warnings
ⓘ help: https://github.com/tmlmobilidade/tml-skills/blob/main/commits/README.md
```

Fix the message and commit again. The error output tells you exactly what's wrong.

To bypass in an emergency (not recommended):
```bash
git commit --no-verify -m "your message"
```

---

## Changelogs and versioning

With consistent commit history, the following are possible automatically:

- **CHANGELOG.md generation** — tools like `conventional-changelog` parse the history
- **Semantic versioning** — `feat` = minor bump, `fix` = patch bump, `BREAKING CHANGE` = major bump
- **Release automation** — `semantic-release` can tag, publish, and announce releases from CI

These aren't configured yet, but the commit discipline makes them a future one-liner to set up.
