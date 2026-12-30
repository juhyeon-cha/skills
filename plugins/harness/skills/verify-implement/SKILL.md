---
name: verify-implement
description: Check whether an implementation meets the requested behavior. Use for "요구사항대로 구현됐는지 확인해줘" and before reporting development complete.
---

# Verify the outcome

Map every requested outcome and constraint to an observable result. Include
negative cases and side effects that should be absent. Reuse evidence only
while relevant code, inputs and environment remain unchanged.

Exercise the closest available real entry point. Select applicable checks:

- Web or mobile UI — operate the changed flow in a browser, simulator or device.
  Inspect relevant viewport sizes and error or empty states. Confirm the final
  state in the app even if an isolated story passed.
- API or CLI — send representative valid and invalid inputs in an authorized
  test environment. Inspect responses, exit status and persisted effects.
  For cross-repository changes check the consumer and provider together.
- Documents — render the target format, check links and factual claims against
  sources, then walk through the reader's intended decision or action.
- Performance — repeat comparable workloads and report units and variability.

Respect permissions. Label substitutes and their limits. A mock, screenshot,
build or passing unit test alone cannot establish end-to-end behavior.
Report each outcome as verified, unmet or untested with concise evidence.
Failed required checks and unverified requirements preclude completion.
For verification-only requests, report without modifying files.
