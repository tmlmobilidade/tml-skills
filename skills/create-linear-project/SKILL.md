---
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