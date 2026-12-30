# Choose evidence by the question

Use available specialist skills when useful. When absent, work directly with
the project and local tools. A focused regression test can be enough.

| Question | Approach |
|---|---|
| Does the interaction work? | Use the existing Storybook or app. For a proposed flow, use `toolkit:prototype` or a local interactive mock with synthetic data. |
| How do alternatives differ? | Use `toolkit:visual-comparison` or a side-by-side HTML page. Keep input, viewport and scale comparable. For performance, record conditions, units and repeated runs. |
| Will consumers break? | Check callers and examples. Use `toolkit:api-contract-diff` on comparable snapshots when available and exercise the integration. |
| Who needs to understand the change? | Use `toolkit:writing-for-humans` or write directly for the reader's next action. Diagram non-obvious dependencies. Reserve `toolkit:html-report` for a formal report. |

Keep exploratory outputs outside tracked source unless they are deliverables or
project conventions call for them. Inspect rendered output before sharing it.
Label mocks and missing baselines. Verify the actual implementation separately.
