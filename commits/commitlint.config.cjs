// tml-skills/commits/commitlint.config.cjs
// Reference base config — documents the TML commit rules.
// Each product repo extends @commitlint/config-conventional directly
// and defines its own scope list. See commitlint.config.template.cjs.
// Docs: https://commitlint.js.org

/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],

  rules: {
    // ─── Types ───────────────────────────────────────────
    // Defines the allowed commit types for TML.
    // 'feat' and 'fix' drive semantic versioning (semver).
    'type-enum': [
      2, // error (blocks commit)
      'always',
      [
        'feat',     // new feature for the user
        'fix',      // bug fix for the user
        'refactor', // code change that neither fixes a bug nor adds a feature
        'perf',     // performance improvement
        'test',     // adding or updating tests
        'docs',     // documentation only (includes skill updates in tml-skills)
        'chore',    // maintenance, dependency bumps, config changes
        'ci',       // CI/CD pipeline changes
        'style',    // formatting, missing semi-colons (no logic change)
        'revert',   // reverts a previous commit
        'wip',      // work in progress — for draft PRs only, never merge to main
      ],
    ],

    // ─── Scopes ──────────────────────────────────────────
    // scope-enum is intentionally absent from this shared config.
    // Each product repo defines its own scope list by extending this file.
    // See commits/commitlint.config.template.cjs for the pattern.
    //
    // Scope format is still enforced: must be lowercase.
    'scope-case': [2, 'always', 'lower-case'],

    // ─── Subject line ─────────────────────────────────────
    'subject-max-length': [2, 'always', 72],
    'subject-min-length': [2, 'always', 10],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'], // no period at end

    // ─── Type formatting ──────────────────────────────────
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],

    // ─── Body ─────────────────────────────────────────────
    'body-max-line-length': [1, 'always', 100], // warning, not error
    'body-leading-blank': [2, 'always'],         // blank line between subject and body

    // ─── Footer ───────────────────────────────────────────
    'footer-leading-blank': [2, 'always'],
    'footer-max-line-length': [1, 'always', 100],
  },

  // Friendly help text shown when a commit fails validation
  helpUrl: 'https://github.com/tmlmobilidade/tml-skills/blob/main/commits/README.md',
};
