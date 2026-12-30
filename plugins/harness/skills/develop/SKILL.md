---
name: develop
description: Own a requested feature, UI change, bug fix or refactor from investigation through verified delivery. Use for "개발해줘" or "이 버그 고쳐줘" when the user wants implementation.
---

# Develop through verification

1. **Define success.** Translate the request into observable outcomes and constraints.
   Read project instructions, callers, existing behavior and tests. Reproduce bugs.
   Capture a baseline before editing when comparison matters.
2. **Choose the approach.** Check the workspace, branch and existing edits.
   Use the assigned linked worktree for substantial changes. Preserve the main
   checkout and unrelated work. Follow local conventions. For design uncertainty,
   visual changes, documentation, API or performance comparisons, consult
   [development tools](references/development-tools.md) and use the smallest
   useful demonstration. Share progress without waiting for acknowledgment.
3. **Implement.** State reasonable assumptions and proceed. When a product
   decision would materially change the outcome, show the trade-off, recommend
   an option and ask. Continue independent work. Update affected callers,
   configuration and docs together. Add regression tests for consequential paths.
4. **Review and verify automatically.** Read and apply [verify-code](../verify-code/SKILL.md)
   to the change and [verify-implement](../verify-implement/SKILL.md) to the outcome.
   Reuse observations across both. Fix in-scope failures, recheck affected code
   and repeat the affected scenarios until satisfied or concretely blocked.
   If a failure repeats, investigate the cause before another attempt.
5. **Deliver.** State what changed, what was actually exercised, where to inspect
   useful artifacts and what remains unverified. Identify any blocker precisely.
   Never claim success for a failed or unverified requirement.

Follow project and user approval boundaries throughout. Get explicit approval
before deleting files, migrating data, calling external APIs or publishing.
Keep work local unless the user requests the specific remote operation.
