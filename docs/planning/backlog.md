# BLACKOUT — Agile Product Backlog

**Current milestone:** MS-01 — Secure Workspace Foundation  
**Current epic:** MS01-E0 — Repository and Development Foundation  
**Backlog status:** Living document  
**Requirements baseline:** `docs/planning/SRS.md`

## How we use this backlog

- Organize work as **milestones → epics → user stories**.
- Keep epics outcome-focused. Refine an epic before starting work in it; do not
  fully specify every future epic in advance.
- Write stories small enough to implement, test, review, and accept independently.
- Give each story a stable ID and links to SRS requirements and use cases.
- Refine scope, acceptance criteria, dependencies, priority, and estimates with the
  user as understanding improves. Record decisions in the relevant specification.
- Do not silently change an approved SRS requirement. If a product requirement
  changes, update the SRS and affected traceability before or with the backlog change.
- Keep deferred capabilities visible as future epics, without treating their
  placeholder descriptions as implementation commitments.

## Story statuses

| Status | Meaning |
|---|---|
| Draft | Captured idea or work candidate; needs refinement. |
| Ready | Scope, acceptance criteria, dependencies, and relevant security concerns are clear enough to start. |
| In Progress | Work has started. |
| In Review | Implementation and evidence are ready for review. |
| Done | Acceptance criteria are met, applicable tests pass, and required documentation is synchronized. |
| Blocked | Work cannot proceed; record the blocking decision or dependency. |

Priority uses `Must`, `Should`, and `Could`. Do not add estimates or sprint dates
until the team chooses a planning cadence and has enough implementation evidence.

## Definition of Ready

A story is Ready when:

- It has a clear user or engineering outcome and SRS mapping.
- Its acceptance criteria are observable and testable.
- Dependencies and affected components are identified.
- Relevant authorization, ownership, trust-boundary, and failure behavior are
  understood.
- Required design decisions are resolved or the story explicitly includes their
  resolution.
- The story can be delivered without silently expanding milestone scope.

## Definition of Done

A story is Done when:

- Acceptance criteria are met and reviewed.
- Applicable positive, negative, boundary, authorization, and failure tests pass.
- Security-sensitive behavior has verification evidence.
- No critical security issue remains in the story's functionality.
- API, schema, configuration, and UI behavior are documented where applicable.
- SRS, use-case, threat-model, test, and other traceability links are synchronized.
- Skipped or blocked checks are reported accurately.

## MS-01 — Secure Workspace Foundation

**Outcome:** Users can manage isolated assessment projects, register targets,
configure initial scope rules, and use the initial trusted desktop workspace.

**In scope:** project lifecycle, project ownership, target registration, scope-rule
management and evaluation, Core Service persistence, initial Electron workspace,
and the tests and local configuration required for these capabilities.

**Out of scope:** browser traffic capture, request interception, HTTP execution or
replay, crawler execution, sitemap discovery, AI conversations/provider access,
and advanced workspace customization.

### Epic MS01-E0 — Repository and development foundation

**Outcome:** Contributors can build, run, and verify the empty Blackout applications
locally using a documented, repeatable setup. This epic contains groundwork only;
it does not implement project, target, or scope functionality.

| Story | Engineering outcome | SRS / design mapping | Acceptance criteria | Depends on | Priority | Status |
|---|---|---|---|---|---|---|
| MS01-E0-S1 | Establish the approved repository layout for the API, desktop UI, and reserved later components. | SDD §6; MS01-E0 | The API uses the existing top-level `api/` area and its documented package folders; the Electron application is under `desktop/`; `crawler/` and `ai-agent/` remain reserved for later milestones; Go unit tests stay beside the packages they test and `api/tests/` holds API-level test assets; no `cmd/`, `internal/`, or duplicate root `database/` layout is introduced. | Confirmed implementation baseline | Must | Done |
| MS01-E0-S2 | Record the local development OS assumptions and runtime versions needed to build the API and desktop UI. | NFR-012; SRS §12 and deferred decisions | Windows is recorded as the initial development OS; Go 1.27.5, Node.js 24.24.0 LTS, and stable Electron 45.8.2 are recorded for the initial toolchain; React and TypeScript remain the approved UI stack; packaged release platform support remains open and separate from local development support. | MS01-E0-S1 | Must | Done |
| MS01-E0-S3 | Add minimal API and desktop application manifests with empty startup entry points. | SRS §12; SDD §§5–7 | The API and desktop UI each have a documented, repeatable development start command; the API entry point is `api/main.go`; the Electron application is rooted under `desktop/`; only approved dependencies are used; before service authentication exists, only liveness/readiness routes are available and no project, target, or scope operation is exposed. | MS01-E0-S2 | Must | Done |
| MS01-E0-S4 | Provide a local Docker Compose environment with API and PostgreSQL containers. | SEC-002–003; NFR-010; SDD §12; testing §8.4 | Compose starts the API and PostgreSQL as two services and reports their readiness; the API is published to the Windows host on `127.0.0.1:8080` only; database access is limited to the intended local development boundary; credentials come from untracked local configuration; only synthetic development data is used; the Electron desktop runs as a host process; migrations use a separate explicit one-shot command and never run implicitly on API startup; crawler and AI-agent containers are not part of E0. | MS01-E0-S2, MS01-E0-S3 | Must | Done |
| MS01-E0-S5 | Define safe environment configuration examples and local setup instructions. | SEC-004; NFR-009–010; SDD §12 | Track a root `.env.example` with `POSTGRES_DB=blackout_dev`, `POSTGRES_USER=blackout_dev`, a placeholder `POSTGRES_PASSWORD`, and `API_PORT=8080`; keep the real root `.env` out of Git; setup copies the example to `.env` and the developer sets a local random database password; expose PostgreSQL only on the Compose network; include no application-authentication or provider secrets in E0 configuration. | MS01-E0-S2 | Must | Done |
| MS01-E0-S6 | Add focused GitHub Actions CI for the API and desktop foundation. | OPS-DD-001; NFR-010 | One workflow runs on pull requests to `main`, pushes to `main`, and manual dispatch; separate API, desktop, and security jobs use least privilege (`contents: read`) and full-SHA-pinned actions; checks format, build, and run available deterministic tests; no production secrets, artifact upload, SARIF upload, or release publishing are used. | MS01-E0-S3 | Should | In Progress |
| MS01-E0-S7 | Add approved baseline security and dependency checks to CI. | NFR-010; DevSecOps §§13–15 | Gitleaks blocks on any detected secret; `govulncheck` blocks on reported reachable Go vulnerabilities; `npm audit` blocks high/critical findings; once the API image exists, Trivy blocks high/critical image findings; medium/low findings are reported for review without blocking; Semgrep and Dependabot are deferred from the initial E0 workflow. | MS01-E0-S3, MS01-E0-S6 | Should | In Progress |
| MS01-E0-S8 | Document and verify the clean-checkout developer workflow. | NFR-009–010; SDD §12 | On Windows, use `Copy-Item .env.example .env`, set a local random database password, start API and PostgreSQL with `docker compose up --build`, install desktop dependencies with `npm ci` in `desktop/`, and start the desktop with `npm run dev`; `docker compose down` stops services while preserving the database volume; data deletion requires a separate explicit `docker compose down --volumes` command; migrations, when introduced, run as an explicit one-shot step before API startup. | MS01-E0-S3–S5 | Must | In Progress |

**Epic completion:** A clean checkout can start the empty desktop UI on the Windows
host and the API and PostgreSQL as two local Compose services; configuration
contains no real secrets; focused CI checks run with least privilege; setup and
verification steps are documented. Docker-based integration tests may require a
local Docker runtime, but ordinary unit/build CI does not require live assessment
targets or paid provider credentials. Crawler and AI-agent runtime packaging is
deferred to their respective milestones.

### Epic MS01-E1 — Project lifecycle

**Outcome:** A user can create and manage persisted assessment projects.

| Story | User story | SRS / use case | Acceptance criteria | Depends on | Priority | Status |
|---|---|---|---|---|---|---|
| MS01-E1-S1 | As an assessment user, I can create a named project so I can organize an assessment. | FR-M01-001, FR-M01-004; UC-MS01-001 | Valid names create one persisted project; empty/invalid names fail safely; duplicate submission does not create duplicates; the route is not exposed until MS01-E4-S2 application-to-service authentication is implemented and enforced. | API/schema contract; MS01-E4-S2 must precede route exposure | Must | Ready |
| MS01-E1-S2 | As an assessment user, I can list and open projects so I can resume work. | FR-M01-002–005; UC-MS01-002 | The project list and opened project reflect persisted data; missing projects return a safe not-found result; only the selected project's data is shown. | MS01-E1-S1 | Must | Ready |
| MS01-E1-S3 | As an assessment user, I can rename a project so its purpose remains clear. | FR-M01-002, FR-M01-004; UC-MS01-003 | A valid rename persists; invalid names fail without altering the previous value; unrelated projects are unchanged. | MS01-E1-S1 | Should | Ready |
| MS01-E1-S4 | As an assessment user, I can delete a project after confirmation so obsolete assessment data is removed according to policy. | FR-M01-002–003, FR-M01-006; UC-MS01-004 | Cancellation changes nothing; confirmed deletion follows documented ownership/deletion rules; active applicable work is resolved or blocks deletion; unrelated projects remain intact. | Deletion policy and MS01-E1-S1 | Should | Needs refinement |

### Epic MS01-E2 — Targets and scope rules

**Outcome:** Each project has its own registered targets and explicit authorization
rules; active testing is denied unless currently authorized.

| Story | User story | SRS / use case | Acceptance criteria | Depends on | Priority | Status |
|---|---|---|---|---|---|---|
| MS01-E2-S1 | As an assessment user, I can register a target in my active project so I can organize authorized assessment work. | FR-M01-003, FR-M04-001–002; UC-MS01-005 | Only supported HTTP/HTTPS URLs and valid target data are accepted; target ownership is enforced; registering a target alone does not authorize active testing. | MS01-E1; destination policy | Must | Needs refinement |
| MS01-E2-S2 | As an assessment user, I can add and manage project-scoped allow and deny rules so the authorized scope is explicit. | FR-M04-001; UC-MS01-006 | Rule type and URL components are validated; rules are associated with the correct project; malformed or ambiguous rules are rejected. | MS01-E2-S1; scope contract | Must | Needs refinement |
| MS01-E2-S3 | As the system, I deny active testing by default and apply deny rules before allow rules. | FR-M04-002–003; UC-MS01-007 | No matching allow rule means deny; deny wins conflicts; missing or indeterminate policy means deny. | MS01-E2-S2 | Must | Needs refinement |
| MS01-E2-S4 | As the system, I evaluate normalized destinations and redirects against current scope so authorization cannot be reused incorrectly. | FR-M04-004–008; UC-MS01-007 | Host/scheme/port/path boundaries are deterministic; subdomains require explicit authorization; redirects/resolved destinations are revalidated; policy changes invalidate affected decisions. | MS01-E2-S3; destination policy | Must | Needs refinement |

### Epic MS01-E3 — Trusted desktop workspace

**Outcome:** Users have a secure desktop shell that can display project-owned
workspace information and invoke approved operations.

| Story | User story | SRS / use case | Acceptance criteria | Depends on | Priority | Status |
|---|---|---|---|---|---|---|
| MS01-E3-S1 | As an assessment user, I can launch the Blackout workspace so I can access project workflows in the desktop application. | FR-M02-004–006; NFR-001–003 | Main, preload, and trusted renderer boundaries are established; security protections are enabled; only narrow typed IPC is exposed. | Approved local setup and runtime baseline | Must | Ready |
| MS01-E3-S2 | As an assessment user, I can see project-owned resources and switch between available tools so I can navigate my active workspace. | FR-M01-005, FR-M01-007–008; UC-MS01-008 | Only active-project resources appear; unavailable tools cannot claim activation; loading, empty, success, and failure states reflect actual outcomes. | MS01-E1-S2; MS01-E3-S1 | Should | Ready |
| MS01-E3-S3 | As the system, I reject IPC calls from untrusted senders or with invalid arguments. | FR-M02-004–006; SEC-001, SEC-008 | Sender, frame, channel, and arguments are validated; unauthorized or malformed calls fail safely; target content has no privileged bridge. | MS01-E3-S1 | Must | Ready |

### Epic MS01-E4 — Persistence, contracts, and verification

**Outcome:** MS-01 data, APIs, configuration, and security behavior are repeatable
and verifiable.

| Story | User story | SRS / use case | Acceptance criteria | Depends on | Priority | Status |
|---|---|---|---|---|---|---|
| MS01-E4-S1 | As a developer, I can apply versioned schema migrations so local environments have the required MS-01 schema. | FR-M01-004; NFR-006, NFR-010 | Project, target, and scope-rule schema is created using version-controlled migrations; constraints enforce integrity; disposable PostgreSQL validates the migration. | Data contract | Must | Ready |
| MS01-E4-S2 | As the trusted desktop application, I authenticate to the Core Service using protected runtime configuration. | SEC-001–004; UC-MS01-001–007 | Missing/invalid credentials cannot access protected operations; credentials are absent from URLs, target content, logs, and ordinary renderer state. | Local authentication contract and config baseline | Must | Ready |
| MS01-E4-S3 | As a maintainer, I can verify project, target, and scope behavior with deterministic tests. | FR-M01-001–008, FR-M04-001–008, NFR-008–009 | Unit, PostgreSQL integration, API contract, and relevant acceptance/security tests cover positive, negative, boundary, cross-project, and fail-closed behavior. | Relevant feature stories | Must | Ready |
| MS01-E4-S4 | As a maintainer, I can review MS-01 security and documentation evidence before completion. | SEC-001–008, NFR-010; all MS-01 use cases | No critical security issue remains; residual risks and test status are recorded; affected planning, architecture, security, and testing documents agree. | All MS-01 stories | Must | Draft |

## Refinement notes

The backlog is intentionally refined epic by epic. Before an epic starts, review its
stories with the user and update their scope, acceptance criteria, dependencies,
priority, and status. Changes discovered during implementation should be captured
here and mapped back to the SRS; update the SRS only when the underlying product
requirement changes.

Open refinement topics for MS-01:

- Exact request/response schemas, route paths, and error codes for project, target,
  and scope-rule operations.
- Exact URL normalization and protected-destination policy needed before scope
  evaluation stories become Ready.
- Project deletion and retention behavior.
- Supported packaged release platforms and distribution formats.
- Exact protected runtime configuration mechanism and development credential setup.
- Final physical schema details and migration recovery procedure.
- Which security tools are available in the initial workspace shell.

These topics do not authorize new dependencies or features. Resolve each only as
the relevant epic is refined.

## Future milestone placeholders

These entries reserve traceability for later planning. Their stories and acceptance
criteria will be created when each milestone is prioritized.

| Milestone | Epic placeholder | SRS mapping |
|---|---|---|
| MS-02 | Integrated browser and session management | FR-M02-001–007 |
| MS-03 | HTTP Studio | FR-M03-001–009 |
| MS-04 | Crawler and sitemap | FR-M05-001–007 |
| MS-05 | AI security agent | FR-M06-001–007 |
| MS-06 | MVP integration and release readiness | SEC-001–008, NFR-001–012 |
