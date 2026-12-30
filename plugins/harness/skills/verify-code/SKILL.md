---
name: verify-code
description: Review a diff or commit for defects and regressions, including "이 커밋 리뷰해". Select checks during development.
---

# Review the change

Inspect the requested range or working diff, including new files. Trace affected
callers, contracts and failure paths. Look for regressions, data loss, access
violations, partial writes, unnecessary complexity and deviations from project
conventions. Prioritize concrete consequences over stylistic preferences.

Run required project checks and tests for the most consequential paths. Inspect
their output for unexpected targets, skips or empty suites. When changing a check,
exercise a valid and an invalid case and confirm the intended failure reason.
For bug fixes, show the regression test distinguishes broken and fixed behavior
when feasible, preserving user work.

Use fresh independent review when required or when it materially reduces risk
and delegation is authorized. Give the reviewer the exact scope and expected
outcome. Assess findings against the code and report any unmet review requirement.

Return actionable findings in severity order with location, triggering input,
impact and evidence. If none, state the inspected scope and gaps. For a standalone
review, stop without edits. During development, recheck fixes and affected callers.
