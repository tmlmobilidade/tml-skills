# tml-skills

> Global AI skills for the TML engineering team. Install once via [Scribe](https://github.com/usescrolls/scribe) and every coding agent you use gets them automatically.

---

## Install

```bash
scribe install tmlmobilidade/tml-skills
```

Scribe symlinks the skills to every coding agent you have installed — Cursor, Claude Code, Copilot, and [38 others](https://github.com/usescrolls/scribe?tab=readme-ov-file#supported-agents). No manual copying, no setup script.

---

## Skills

### `tml-context`
Loads TML organisational context into any AI session — what TML is, what GO is, GitHub orgs, tech stack overview. Run at the start of any session in any tool when working on TML codebases.

### `tml-commit`
Writes a properly formatted TML commit message. Inspects the diff, picks the right type and scope, and produces a message ready to use. Follows the conventional commit format enforced across all TML repos.

### `tml-frontend`
Shared frontend conventions for TML codebases: Next.js App Router, TypeScript, CSS Modules, component structure, context shape, i18n, and common patterns. Use this before repo-specific frontend skills.

---

## Commit conventions

All TML repos follow [Conventional Commits](https://www.conventionalcommits.org):

```
type(scope): short description
```

**Types:** `feat` `fix` `refactor` `perf` `test` `docs` `chore` `ci` `style` `revert` `wip`

**Scopes** are repo-specific. Each repo defines its own list in `commitlint.config.cjs`. Some repos enforce unknown scopes as errors; GO currently treats unknown scopes as warnings so new module names do not block commits before the local list is updated.

See `commits/README.md` for the full guide and `commits/commitlint.config.template.cjs` for the template to use when setting up a new repo.

---

## Repo-level setup

These global skills are the shared layer. Each product repo manages its own:

- **Cursor rules** — `.cursor/rules/*.mdc` for auto-attached AI context
- **Agent skills** — `.cursor/skills/*/SKILL.md` for repo-specific agentic workflows
- **Commit hooks** — `commitlint.config.cjs` + husky, installed automatically via `npm install`
- **MCP config** — `.cursor/mcp.json` for repo-relevant MCP servers

The GO repo (`tmlmobilidade/go`) is the reference implementation for all of the above.

### Referencing Global Skills

After installing with Scribe, agents can use these skills by name, for example `tml-context`, `tml-frontend`, or `tml-commit`. Repo-local Cursor rules should keep using repo files such as `@skills/frontend.md`; those `@...` references are workspace paths, not portable links into another cloned repo.

For repo-specific skills, write explicit prerequisites such as “Use the Scribe-installed `tml-context` and `tml-frontend` skills before this GO-specific skill.” If a tool cannot load Scribe skills by name, the fallback is to copy or symlink the needed global skill into that tool's local skill directory.

---

## Structure

```
tml-skills/
├── README.md
├── commits/
│   ├── README.md                        ← full commit convention guide
│   └── commitlint.config.template.cjs   ← starting point for new repos
└── skills/
    ├── tml-commit/
    │   └── SKILL.md
    ├── tml-context/
    │   └── SKILL.md
    └── tml-frontend/
        └── SKILL.md
```

---

## Credits

Skill distribution powered by [Scribe](https://github.com/usescrolls/scribe) — open source, built by [@nunomen](https://github.com/nunomen).

---

## Maintained by

The TML engineering team.
