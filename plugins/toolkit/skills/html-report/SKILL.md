---
name: html-report
description: Create or revise HTML reports, presentation sheets, roadmaps and decision briefs, including linked multi-page reports. Use for requests like "보고서 만들어줘", "발표 장표로 정리해줘" or "논의 결과를 HTML로 공유해줘".
---

# HTML reports

Write in Korean unless asked otherwise. Start with the answer the reader needs.
Use the supplied material to distinguish decisions, proposals and open questions.
Keep units, periods, comparison baselines and sources close to the evidence.
Ask only when a missing fact would change the answer.

Give each fact one home across the report. Count one outcome once, even if several records or steps describe it.
If the headline says it, use the space below for evidence or consequences.
Cut any block whose removal costs the reader nothing. Keep AI conversation history, prompts, handoffs,
tool logs and drafting notes out of the files, including comments and metadata.

Write the HTML directly. Choose the shape from the material. These examples
illustrate editorial choices, with no required fields or section counts.

- One change can stand alone. “토요일에도 도서 반납이 가능합니다” needs only
  “3월부터 10시–16시, 1층 안내대에서 받습니다.”
- For a roadmap, show what unlocks the next step. “4월 · 두 지점에서 시범 운영
  → 반납 누락이 2주 연속 0건이면 전 지점으로 확대”. Keep conditional dates open.
- For a decision, show the cost of the choice. “야간에는 무인함만 운영합니다.
  추가 인건비는 들지 않지만 파손 도서는 다음 날 직원이 확인합니다.”
- For working HTML examples, see [a comparison](preview.html) or
  [a compact decision](template.html) when useful.

Prefer one standalone file for one question. When readers need separate views
or the user requests multiple files, give each page a distinct job. For example,
`index.html` states the launch scope, `schedule.html` shows milestones and
`support.html` lists escalation contacts. Put the same top menu on every page
with relative links, a route home and `aria-current="page"` on the active link.

Make the files work offline. Use readable type, clear hierarchy and text labels
for color cues. Open the entry file locally, check wide and narrow layouts,
and follow every menu link from each page. Share the entry path and any
untested behavior. For multiple pages, deliver the folder together.
