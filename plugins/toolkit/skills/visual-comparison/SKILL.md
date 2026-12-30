---
name: visual-comparison
description: Create a lightweight standalone HTML comparison for before/after screens, design alternatives, architecture trade-offs or benchmark results. Use for "전후 비교해줘" or "시안별 차이를 HTML로 보여줘".
---

# Show what differs

1. Identify the decision and the evidence available for each side. Use supplied
   captures or observe both versions under matching conditions. Preserve current
   work when recovering a baseline from Git. If one side is missing, label it
   unavailable or show a clearly labeled proposal. Never invent a prior state,
   measurement or screenshot.
2. Choose the clearest comparison:
   - Screens: match viewport, zoom, data and interaction state. Align identical
     regions side by side with captions. Allow inspection at readable size.
   - Alternatives: compare every option against the same criteria. Show the
     consequential trade-off and the condition that changes the recommendation.
   - Measurements: include baseline, result, units, workload and variability.
     Show absolute change and, for a meaningful nonzero baseline, relative change.
     Use a shared scale and mark whether higher or lower is better.
3. Write a single local HTML file in the user's language. Lead with the finding
   or unresolved question. Label each side and distinguish observed facts from
   proposals. Place a short explanation next to each consequential difference.
   Use semantic headings, accessible tables or figures with alt text, responsive
   columns that stack on narrow screens, and labels independent of color.
   Embed styles and approved assets. Escape untrusted text, redact private data
   and avoid external requests. No cover metadata is needed.
4. Open the file locally. Inspect narrow and wide layouts, asset loading,
   keyboard access to any controls and readable labels. Reconcile values and
   captions with the inputs. Return the file path or link, the key difference
   and any limits on comparability or rendering checks. Keep it local unless
   publishing is explicitly authorized.
