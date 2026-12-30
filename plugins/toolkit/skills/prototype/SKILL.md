---
name: prototype
description: Build a runnable interaction prototype or component preview to evaluate a design, including "동작하는 시안 만들어줘" and "Storybook으로 보여줘". Use before implementation when a flow needs exploration.
---

# Prototype one decision

Identify the user action, the observable response and the design question.
Reuse project components, tokens and interaction conventions. Include the
shortest realistic path and an important edge state such as empty results,
validation failure or retry.

## Choose a surface

- For a component in a project with Storybook, inspect its configuration,
  nearby stories and package scripts. Prefer an existing story, then add
  focused states using local conventions if source edits are in scope. Use
  the project's normal command and confirm the story is discoverable.
- For a multi-screen flow use an existing isolated preview route if suitable.
  Otherwise create a standalone responsive HTML file with inline styles and
  local state. Use native controls, visible focus and realistic content.
  Keep exploratory work outside tracked source unless requested.
- If the requested surface is unavailable, explain the limitation and offer
  a working local preview where possible. Never count it as a tested story.
  Avoid adding dependencies or configuring a new framework for a quick preview.

## Demonstrate and check

Use synthetic fixtures and stub external effects. Keep production data,
analytics, credentials and real submissions out of the preview. Label simulated
outcomes. Wire every control in the demonstrated path and include a way to
restart it. Omit or visibly disable unrelated actions.

Run the preview. Exercise the main path, edge case and recovery with pointer
and keyboard where applicable. Check narrow and wide layouts and console
errors. Correct defects and retest. Give the user the artifact or story link,
launch instructions, actions to try, what is simulated and what was actually
tested. If execution is blocked, identify untested interactions explicitly.
A prototype does not establish production behavior.
