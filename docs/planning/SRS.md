# BLACKOUT — Software Requirements Specification

**Product:** Blackout Integrated Security Environment (ISE)  
**Document status:** Planning baseline  
**Product release:** Initial MVP  
**Last revised:** 2026-12-14

## 1. Purpose

Blackout is a local-first desktop environment for application security engineers,
penetration testers, and security researchers conducting authorized web application
and API security assessments.

This document defines the current product-requirements baseline for the initial MVP. The
architecture, threat model, testing plan, and DevSecOps plan provide implementation
detail and security rationale; this document defines what the product must do.

Blackout is intended for authorized testing only. Scope configuration represents
user-declared authorization and is not proof of legal permission.

## 2. Product goals

Blackout shall:

- Keep project, target, browser, HTTP, discovery, and AI context connected.
- Support controlled manual application security workflows.
- Enforce testing scope independently of frontend controls.
- Isolate untrusted target content from privileged Blackout functionality.
- Provide advisory AI assistance without autonomous privileged execution.
- Preserve understandable, testable, and reviewable security boundaries.

## 3. MVP scope

The MVP includes:

- Project and workspace management.
- Target registration and project ownership.
- Scope rule management and enforcement.
- An integrated Chromium browser hosted by Electron.
- HTTP capture, inspection, interception, execution, and replay as implemented
  within the approved MVP limits.
- Controlled crawler jobs and endpoint discovery.
- AI-assisted analysis using explicitly approved project context.
- PostgreSQL persistence through the Core Service.
- Local Docker Compose service orchestration.

The MVP does not include:

- Enterprise multi-user authentication or role-based access control.
- Multi-tenant cloud infrastructure.
- Autonomous AI penetration testing or automatic privileged actions.
- MCP orchestration.
- External browser proxying.
- Cloud security assessment.
- Source-code analysis.
- Collaborative assessment environments.
- Findings/evidence management, reporting, or advanced security automation.

## 4. System context and constraints

The system consists of:

- Electron desktop application with React and TypeScript.
- Chromium integrated through Electron `WebContentsView`.
- Chrome DevTools Protocol for trusted browser instrumentation.
- Restricted, typed Electron IPC for privileged desktop operations.
- Go Core Service using the documented layered backend architecture.
- Go Crawler Microservice and AI Agent Microservice.
- PostgreSQL owned and accessed normally by the Core Service.
- Docker Compose for the local service environment.

The Core Service is the primary backend entry point for the desktop application.
The Crawler and AI services do not directly access PostgreSQL. Target content is
untrusted and must never receive Blackout credentials or privileged APIs.

## 5. Actors

| Actor | Description |
|---|---|
| Assessment user | Authorized person operating Blackout manually |
| Trusted desktop application | Electron main, preload, and trusted renderer processes |
| Target application | Untrusted application selected for authorized assessment |
| Core Service | Backend entry point and owner of persisted application data |
| Crawler Microservice | Private service performing controlled discovery jobs |
| AI Agent Microservice | Private service communicating with an external AI provider |
| External AI provider | Untrusted external dependency receiving approved context only |

## 6. Functional requirements

### 6.1 M01 — Project and workspace management

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M01-001 | The user shall create a project with a non-empty name. | Valid projects can be created; invalid names are rejected with a safe validation error. |
| FR-M01-002 | The user shall open, rename, and delete projects. | Operations require valid project ownership and deletion requires confirmation. |
| FR-M01-003 | The system shall associate targets and assessment resources with exactly the applicable project. | Cross-project resource access and association are rejected. |
| FR-M01-004 | The system shall persist project metadata through the Core Service. | Data remains available after application restart when persistence is configured. |
| FR-M01-005 | The application shall display loading, empty, success, and failure states for project operations. | UI state reflects actual operation state and does not report false success. |
| FR-M01-006 | Switching or deleting a project shall safely resolve applicable project-specific active operations. | Active browser/interception work, when present, is stopped, resolved, or explicitly blocked before unsafe transition. |
| FR-M01-007 | The workspace shall display project-owned resources in the Application Explorer. | The explorer shows only resources belonging to the active project. |
| FR-M01-008 | The user shall be able to switch between available security tools in the workspace. | The selected available tool becomes active without leaking project state. |

### 6.2 M02 — Integrated security browser

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M02-001 | The user shall open and close an integrated browser session associated with a project. | Session lifecycle is observable and project association is preserved. |
| FR-M02-002 | The user shall navigate, go back, go forward, reload, and retrieve browser state. | Controls produce the expected browser state or a safe error. |
| FR-M02-003 | The application shall display navigation, loading, and browser failure state. | State is derived from browser events rather than static UI values. |
| FR-M02-004 | Browser-specific operations shall use restricted typed Electron IPC. | Generic IPC is unavailable to renderer code; invalid senders and arguments are rejected. |
| FR-M02-005 | Target content shall remain isolated from the trusted Blackout interface. | Target content cannot access Node.js, trusted preload APIs, credentials, or privileged IPC. |
| FR-M02-006 | Browser security protections shall remain enabled unless an explicitly approved requirement states otherwise. | Context isolation, sandboxing where supported, web security, permission restrictions, and window restrictions are verified. |
| FR-M02-007 | Browser session data shall be isolated between projects where supported. | Session identifiers and storage assignments do not unintentionally cross projects. |

### 6.3 M03 — HTTP Studio

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M03-001 | The system shall capture supported browser request and response activity. | Captured records identify supported request/response metadata and their project. |
| FR-M03-002 | The system shall distinguish unavailable, empty, truncated, and present bodies. | The UI does not represent reconstructed or incomplete data as exact raw capture. |
| FR-M03-003 | The user shall inspect captured requests and responses. | Headers, method, URL, status, timing, and body state are displayed where available. |
| FR-M03-004 | The user shall enable and disable request interception. | Interception state is observable and disabling it resolves pending requests safely. |
| FR-M03-005 | The user shall forward, discard, or modify-and-forward an intercepted request. | Each action has explicit status and cleanup behavior; malformed actions are rejected. |
| FR-M03-006 | The user shall execute and replay supported HTTP requests. | Execution requires current scope authorization and creates an independent transaction record when persisted. |
| FR-M03-007 | Request execution shall enforce timeouts, body-size limits, supported schemes, and redirect validation. | Requests exceeding limits or reaching unauthorized destinations are denied safely. |
| FR-M03-008 | Historical transactions shall remain unchanged by replay or modification. | Replays and modifications create independent records or explicit unsaved state. |
| FR-M03-009 | Credentials, sensitive headers, and bodies shall not appear in routine logs. | Logging tests demonstrate redaction or omission. |

### 6.4 M04 — Target scope management

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M04-001 | The user shall define project-scoped allow and deny rules. | Rules validate supported schemes, hosts, ports, paths, and rule types. |
| FR-M04-002 | Active testing shall be denied by default. | No applicable allow rule results in denial. |
| FR-M04-003 | Matching deny rules shall take precedence over allow rules. | Conflict fixtures consistently resolve to deny. |
| FR-M04-004 | Scope evaluation shall normalize URL components and avoid unrestricted substring matching. | Host, port, scheme, and path boundary tests produce deterministic results. |
| FR-M04-005 | Subdomain authorization shall require explicit configuration. | A parent hostname rule does not silently authorize subdomains. |
| FR-M04-006 | Scope shall be enforced by the Core Service and privileged execution components. | Frontend-only bypass attempts do not authorize operations. |
| FR-M04-007 | Redirected and resolved destinations shall be independently validated. | Unauthorized redirects, private destinations, and protected Blackout infrastructure are rejected. |
| FR-M04-008 | Scope changes shall invalidate affected authorization decisions. | Active operations are revalidated or canceled when relevant rules change. |

### 6.5 M05 — Web crawler and sitemap

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M05-001 | The user shall start and cancel project-scoped crawl jobs. | Jobs expose distinct pending, running, completed, canceled, failed, and interrupted states as applicable. |
| FR-M05-002 | Crawl jobs shall validate scope before execution and at applicable destinations. | Out-of-scope URLs and unauthorized redirects are not crawled. |
| FR-M05-003 | Crawl jobs shall enforce configured execution limits. | Invalid, zero, or excessive limits are rejected; runtime limits are enforced. |
| FR-M05-004 | The crawler shall use non-destructive discovery behavior by default. | It does not intentionally submit forms or perform state-changing operations. |
| FR-M05-005 | Discovered resources shall be validated before persistence or rendering. | Malformed, duplicate, oversized, and cross-project results are handled safely. |
| FR-M05-006 | The Core Service shall own persistence of crawler results. | The crawler does not directly access PostgreSQL. |
| FR-M05-007 | Service failure shall not incorrectly report successful completion. | Failure, cancellation, and interruption remain distinguishable. |

### 6.6 M06 — AI security agent

| ID | Requirement | Acceptance criteria |
|---|---|---|
| FR-M06-001 | The user shall create project-scoped AI conversations and messages. | Conversation and message ownership is enforced. |
| FR-M06-002 | The user shall explicitly select and approve context before external submission. | Approval applies to the exact submitted context and can be withdrawn before submission. |
| FR-M06-003 | The system shall minimize and protect context transferred to an external provider. | Credentials and unnecessary sensitive data are excluded or redacted where practical. |
| FR-M06-004 | AI responses shall be presented as advisory observations. | AI output is not represented as a confirmed vulnerability. |
| FR-M06-005 | AI-generated instructions shall not autonomously execute privileged operations. | No automatic browser, crawler, request, or security-tool action occurs from model output alone. |
| FR-M06-006 | External AI failure shall not interrupt unrelated manual security operations. | Timeout, provider failure, and malformed responses produce recoverable application errors. |
| FR-M06-007 | Target content and AI output shall be treated as untrusted data. | Rendered content cannot execute trusted application commands or privileged HTML. |

## 7. Cross-cutting security requirements

| ID | Requirement | Verification |
|---|---|---|
| SEC-001 | All trust-boundary inputs shall be authenticated, authorized, validated, or isolated as applicable. | Security tests and architectural review |
| SEC-002 | Core, Crawler, and AI service interfaces shall not be unnecessarily exposed to the host network. | Configuration and integration inspection |
| SEC-003 | PostgreSQL shall not be publicly exposed and normal application access shall be restricted to the Core Service. | Deployment and integration tests |
| SEC-004 | Service and provider secrets shall be supplied through approved secure configuration and shall not be committed or placed in frontend-managed state or browser storage. Target cookies and session credentials may remain in Chromium-managed session storage when required for authorized browser use. | Secret scanning and configuration review |
| SEC-005 | Logs shall use safe structured data and shall exclude credentials, tokens, sensitive headers, and unnecessary assessment content. | Logging tests and review |
| SEC-006 | Protected Blackout infrastructure, metadata services, debugging interfaces, and administrative destinations shall not be targetable through ordinary workflows. | Destination-validation tests |
| SEC-007 | Security-relevant failures shall fail closed where authorization is indeterminate. | Negative and failure-path tests |
| SEC-008 | Security controls shall be independently tested and shall not rely solely on UI behavior. | Cross-component security tests |

## 8. Nonfunctional requirements

| ID | Requirement |
|---|---|
| NFR-001 | The application shall provide understandable loading, empty, error, and confirmation states for user operations. |
| NFR-002 | The trusted interface shall support keyboard-accessible and readable workflows consistent with the frontend specification. |
| NFR-003 | Operations shall expose sufficient state to distinguish pending, active, successful, failed, canceled, and interrupted work. |
| NFR-004 | The system shall use bounded request, response, crawler, AI, and persistence resources. Exact limits shall be configuration or implementation decisions recorded before the affected feature is released. |
| NFR-005 | Components shall degrade independently where practical; crawler or AI failure shall not unnecessarily interrupt manual workflows. |
| NFR-006 | Persisted data shall preserve project ownership, referential integrity, deterministic ordering, and documented deletion behavior. |
| NFR-007 | APIs shall use versioned, documented contracts and standardized safe errors. |
| NFR-008 | Implemented functionality shall have the applicable unit, integration, contract, security, and acceptance coverage required by its risk and component boundaries. |
| NFR-009 | Tests shall use reproducible controlled fixtures, disposable data, mock AI providers, and no real assessment credentials or traffic. |
| NFR-010 | Releases shall pass required formatting, static analysis, dependency, secret, container, migration, and security checks applicable to the implemented components. |
| NFR-011 | Performance thresholds shall be finalized from documented baseline measurements before they become release gates. |
| NFR-012 | Supported operating systems, runtime versions, packaging, and distribution requirements shall be explicitly approved before release packaging. |

## 9. Initial implementation milestone

The first implementation milestone is **MS-01 — Secure Workspace Foundation**. It is
not a separate technical proof of concept.

It shall include:

- Project creation, listing, opening, renaming, and deletion.
- Target registration under a project.
- Initial allow/deny scope rule management.
- Persistence of the MS-01 data model through the Core Service.
- Initial Electron workspace shell and trusted renderer boundary.
- Project ownership, validation, safe errors, and security logging behavior.

MS-01 is complete when its applicable functional, security, database, API, frontend,
and acceptance tests pass; cross-project access is rejected; migrations execute
successfully; and documentation and traceability are updated.

Browser capture, interception, crawler, and AI functionality shall be implemented
as later milestones governed by their applicable requirements above. Browser
behavior shall be validated as part of the relevant implementation milestone.

## 10. Acceptance and release criteria

An implemented requirement is accepted only when:

- Its observable behavior matches the requirement and acceptance criteria.
- Applicable positive, negative, boundary, authorization, and failure tests pass.
- Security-sensitive behavior has corresponding security verification.
- No critical security defect remains in the affected functionality.
- High-risk findings have documented treatment or the affected capability is withheld.
- API, database, frontend, threat-model, testing, and DevSecOps documentation are synchronized.
- Skipped, blocked, and not-run tests are reported separately from passed tests.

The MVP release additionally requires successful builds, required integration tests,
security scans, migration validation, browser isolation tests, scope enforcement
tests, AI context approval tests, deployment validation, and documented residual risk.

## 11. Traceability rules

Every requirement in this document shall map to at least one backlog item and one
verification method. Functional requirements shall map to applicable use cases,
API contracts, database entities, and test cases. Security requirements shall map
to threats, controls, and security tests.

Stable identifiers shall not be reused for different requirements. Requirement
changes shall be reviewed for impact on architecture, threat model, database,
API, frontend, testing, and DevSecOps documentation.

## 12. MS-01 technical baseline

The following choices are finalized for MS-01 because they are already established
in the project specifications:

- Backend language: Go.
- Initial Go toolchain: Go 1.27.5 for MS-01 development; update to supported
  security patches within the selected Go release line.
- Core Service framework: Gin, as named by the DevSecOps and testing specifications.
- Persistence: PostgreSQL through the Core Service, using the documented repository
  boundary and GORM conventions.
- Desktop: Electron with React and TypeScript.
- Initial desktop build runtime: Node.js 24.24.0 LTS for TypeScript and desktop
  tooling.
- Initial Electron baseline: stable Electron 45.8.2, which bundles Node.js 24.24.0;
  apply supported security patches and review the stable Electron line when updating
  the desktop manifest.
- Initial development OS: Windows. Supported packaged release operating systems
  remain undecided and must be approved and tested before distribution.
- Frontend build: Vite for MS-01, using the existing frontend technology candidates.
- Backend communication: versioned REST/JSON through the Core Service.
- Desktop privileged communication: restricted, typed Electron IPC.
- Local services: Docker Compose.
- Frontend tests: Vitest and React Testing Library for applicable MS-01 tests.
- Backend tests: Go's standard testing facilities and PostgreSQL integration tests.
- Local API authentication: application-to-service authentication using independently
  generated service credentials supplied through protected runtime configuration.
  Credentials remain in trusted Electron main/Core Service processes and never enter
  target content, URLs, or ordinary renderer state.
- Migration policy: version-controlled database migrations using `golang-migrate` for
  MS-01; query and driver alternatives remain deferred unless implementation requires
  a documented change.

MS-01 shall not add a UI component library, state-management library, editor,
external AI provider, crawler framework, or browser automation dependency.

## 13. Deferred decisions

The following require explicit approval before the affected capability is finalized:

- Internal microservice authentication and credential distribution.
- Supported packaged release operating systems and distribution formats.
- Database driver/query alternatives and final physical schema.
- URL normalization and complete scope matching semantics.
- Protected infrastructure destination policy details.
- Browser permissions, downloads, session storage, and persistence behavior.
- HTTP body, header, redirect, retention, cancellation, and size-limit details.
- Frontend packaging, styling, state, API client, editor, and later-stage test tooling.
- OpenAPI tooling and internal contract versioning.
- Crawler concurrency, recovery, and discovery-history behavior.
- AI provider retention, redaction, request limits, and response streaming.
- Dependency vulnerability thresholds, security exceptions, signing, and release integrity.

Deferred decisions shall not be silently resolved in implementation. The selected
option and rationale shall be recorded in the appropriate architecture, security,
testing, or DevSecOps document.

## 14. Authoritative references

- `docs/architecture/API_spec.md`
- `docs/architecture/database_spec.md`
- `docs/architecture/frontend_spec.md`
- `docs/security/threat_model.md`
- `docs/development/testing.md`
- `docs/development/devsecops.md`
- `docs/planning/use_case.md`
- `docs/planning/backlog.md`
- `docs/architecture/SDD.md`
