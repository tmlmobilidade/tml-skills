// [your-repo]/commitlint.config.cjs
// Starting point for a TML repo commitlint config — edit freely.
//
// Includes the shared TML type/formatting rules and adds the scope list
// specific to this repo. Scopes live here so each repo can grow without
// cross-repo noise.
//
// Docs: https://github.com/tmlmobilidade/tml-skills/blob/main/commits/README.md

/** @type {import('@commitlint/types').UserConfig} */
module.exports = {
  extends: ['@commitlint/config-conventional'],

  rules: {
    // ─── Types ───────────────────────────────────────────────────────
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'refactor',
        'perf',
        'test',
        'docs',
        'chore',
        'ci',
        'style',
        'revert',
        'wip',
      ],
    ],

    // ─── Scopes ────────────────────────────────────────────────────────
    // List every valid scope for this repo. Keep them short and stable.
    // Add new ones as the codebase grows — this is the right place for it.
    //
    // Severity 2 = error (blocks commit). Change to 1 for warning only.
    'scope-enum': [
      2,
      'always',
      [
        // TODO: replace with this repo's actual scopes.
        //
        // Example for a monorepo with microservices (e.g. the go repo):
        // 'auth',          // authentication service
        // 'alerts',        // alerts service
        // 'controller',    // controller service
        // 'performance',   // performance tracking service
        // 'offer',         // offer/pricing service
        //
        // Example for a simpler repo (e.g. cms or website):
        // 'ui',            // frontend components and pages
        // 'api',           // API routes and handlers
        // 'db',            // database schemas and queries
        //
        // Cross-cutting — keep these in every repo:
        'deps',             // dependency updates
        'config',           // project configuration
        'ci',               // CI/CD pipeline
      ],
    ],

    // ─── Subject line ────────────────────────────────────────────────
    'subject-max-length': [2, 'always', 72],
    'subject-min-length': [2, 'always', 10],
    'subject-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],

    // ─── Type and scope formatting ───────────────────────────────────
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],

    // ─── Body ────────────────────────────────────────────────────────
    'body-max-line-length': [1, 'always', 100],
    'body-leading-blank': [2, 'always'],

    // ─── Footer ──────────────────────────────────────────────────────
    'footer-leading-blank': [2, 'always'],
    'footer-max-line-length': [1, 'always', 100],
  },

  helpUrl: 'https://github.com/tmlmobilidade/tml-skills/blob/main/commits/README.md',
};
