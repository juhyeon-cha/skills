# skills

juhyeon-cha 의 Claude Code 스킬 플러그인 마켓플레이스. 플러그인은 둘이다 — 개발과 검증을
돕는 `harness`, 낱개 스킬을 모은 `toolkit`.

## 설치

```
/plugin marketplace add juhyeon-cha/skills
/plugin install <플러그인이름>@skills
```

## 플러그인

설명은 각 플러그인의 `plugins/<이름>/.claude-plugin/plugin.json` 이 원본이다.

- `harness` — 요청한 기능을 구현하고, 코드의 회귀 위험과 요구사항 충족 여부를 검증하는 개발 스킬 3종
- `toolkit` — 여러 스킬을 담는 도구 상자. 보고·공유용 HTML 자료 한 장 만들기, 소스에서 API 스펙을 뽑아 카탈로그 화면 만들기, 두 스냅샷의 API 계약 변경 화면 만들기, 성과 기록을 쌓아 대시보드로 뽑기, 사고 기록을 회고 문서로 만들기, PR 본문 쓰기, 발견한 것을 GitHub 이슈로 등재하기, 열린 이슈를 골라 닫기, 독자와 목적에 맞는 업무 문서 쓰기, 화면·설계·성능을 HTML로 비교하기, Storybook이나 HTML로 동작하는 시안 만들기

## harness 사용법

설치 후 작업할 저장소에서 원하는 결과를 설명하면 된다. 별도 설정 파일이나 이슈 등록은 필요 없다.

| 스킬 | 하는 일 | 요청 예시 |
|---|---|---|
| `/harness:develop` | 변경할 코드와 호출부를 살피고 구현한 뒤 아래 두 검증을 진행한다. | “검색어가 비었을 때 전체 목록이 나오게 고쳐줘” |
| `/harness:verify-code` | 변경으로 기존 동작이 깨질 위험을 찾아 관련 검사를 실행한다. | “이 커밋에서 검색 필터가 깨질 수 있는지 리뷰해줘” |
| `/harness:verify-implement` | 요구사항별로 실제 결과를 대조하고 확인하지 못한 부분을 밝힌다. | “공백만 입력해도 전체 목록이 나오는지 확인해줘” |

`develop`은 필요할 때 변경 전 상태를 기록하고 시안이나 비교 자료를 만든다. 툴킷이 없으면 프로젝트의 기존 도구를 쓴다.
제품 방향을 결정해야 할 때는 대안과 추천안을 보여준다. 구현 후에는 실제 동작을 확인하고, 실패한 부분을 고쳐 다시 검증한다.

검토나 검증만 요청하면 파일을 수정하지 않는다. 하네스는 기본 체크아웃 수정이나 원격 반영을
자동 차단하지 않는다. 강제 차단이 필요하면 실행 환경의 권한 설정을 사용한다.

## toolkit 사용법

스킬 11종은 서로 독립이다. 발화 예처럼 요청하면 Claude Code 가 스킬을 고르고, 표의 첫 열
이름으로 직접 부를 수도 있다.

| 스킬 | 용도 | 트리거 발화 예 |
|---|---|---|
| `/toolkit:visual-comparison` | 변경 전후 화면, 설계 대안, 성능 측정 결과를 단일 HTML 파일로 비교한다. | “결제 화면 전후를 비교해줘” |
| `/toolkit:prototype` | 기존 Storybook 또는 로컬 HTML로 조작 가능한 시안을 만든다. | “검색 실패 후 재시도하는 과정을 보여줘” |
| `/toolkit:html-report` | 사내 보고·공유용 HTML 한 장을 `template.html` 의 프리셋(분석·재무·현황·제안)에서 만든다 | "보고서 만들어줘" |
| `/toolkit:api-spec-viewer` | 소스 트리를 정적으로 읽어 API 스펙 스냅샷 JSON 을 뽑고, 검색·필터·스키마 트리가 있는 카탈로그 HTML 로 만든다(Spring Boot · FastAPI) | "이 레포 API 뭐뭐 있는지 뽑아줘" |
| `/toolkit:api-contract-diff` | 스냅샷 JSON 둘(전·후)을 받아 추가·삭제된 엔드포인트와 필드를 색으로 구분한 HTML 로 만든다 | "API 뭐가 바뀌었는지 정리해줘" |
| `/toolkit:brag` | 한 일을 [문제 - 해결 - 결과] 항목으로 `~/.brag/` 에 쌓고, 분기 성과 대시보드 HTML 로 뽑는다 | "이번 분기 한 일 정리해줘" |
| `/toolkit:postmortem` | 사고 기록 하나를 타임라인 · [원인 - 조치 - 예방] 카드 · 액션 아이템의 회고 HTML 로 만든다 | "장애 회고 써줘" |
| `/toolkit:writing-for-humans` | FE·BE·UI/UX·PO·기획 등 독자와 목적에 맞게 업무 문서를 작성·재구성·축약한다 | "개발팀에 전달할 기획서 써줘", "PO가 판단할 수 있게 줄여줘" |
| `/toolkit:writing-pull-request` | PR 본문을 쓴다 — 필수 4절(What / Why / Verification / What the green run does not establish)과 조건부 3절 | "PR 본문 써줘" |
| `/toolkit:plan-issue` | 발견한 결함이나 미결 결정을 GitHub 이슈로 등재한다 — 이슈가 되는 것과 안 되는 것, 본문 골격, 라벨 규칙 | "이슈 등록해줘" |
| `/toolkit:issue-resolution` | 열린 GitHub 이슈 중 막히지 않은 하나를 골라 고치고, 되돌려 증명하고, 닫는다 | "이슈 해결해줘" |

## 플러그인 추가

1. `plugins/<이름>/` 아래에 플러그인을 만든다 (`skills/`, `agents/`, `commands/` 등).
2. `.claude-plugin/marketplace.json` 의 `plugins` 배열에 항목을 추가한다.

```json
{ "name": "<이름>", "source": "./plugins/<이름>", "description": "<한 줄 설명>" }
```

3. `bash scripts/check.sh` 를 돌린다 — 종료 코드 0 이어야 한다. 이것이 이 레포의 게이트다: `claude plugin validate --strict`(마켓플레이스와 `plugins/*/` 각각) · `plugins/`·`tests/` 아래 `*.sh` 전수 shellcheck · 플러그인 설명이 `plugin.json` · `marketplace.json` · 이 README 에서 같은지.

설명은 `plugin.json` 이 원본이다. `marketplace.json` 과 README 의 설명은 거기에 맞춘다.

## 버전

버전은 플러그인마다 따로 매긴다. `plugins/<이름>/.claude-plugin/plugin.json` 의 `version`
하나뿐이고, **레포 전체 버전은 두지 않는다.**

| 무엇을 했나                                        | 어디를 올리나 |
| :------------------------------------------------- | :------------ |
| 플러그인에 **새 스킬**을 추가했다                  | 마이너 (`0.1.0` → `0.2.0`) |
| 기존 스킬을 고쳤다 — 개선·문서 수정·버그 수정      | 패치 (`0.1.0` → `0.1.1`) |
| 쓰던 사람이 자기 것을 고쳐야 하는 변경을 했다      | 메이저 (`0.9.0` → `1.0.0`) |

- 새 플러그인의 첫 버전은 `0.1.0` 이다. 레포에 플러그인이 하나 늘어도 다른 플러그인의
  버전은 건드리지 않는다.
- **아직 아무도 쓰지 않는 플러그인은 버전을 올리지 않는다.** 첫 사용자가 생기기 전의
  변경은 전부 `0.1.0` 에 쌓는다. 올려 봐야 아무에게도 알리는 바가 없다.
- **릴리스는 `/release` 로 한다** (`.claude/skills/release/SKILL.md`). 폭과 CHANGELOG 항목은
  사람이 정하고, 그 뒤의 버전 갱신·validate·커밋·로컬 태그는
  `bash scripts/release.sh <플러그인> <patch|minor|major|initial>` 가 한다.

## 커밋

Conventional Commits 를 쓰고 본문은 한국어로 쓴다. 범위는 플러그인 이름이다 —
`feat(toolkit): …`. 실행해 보지 않은 숫자·주장을 커밋 메시지에 쓰지 않는다.
