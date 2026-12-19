# BLACKOUT — Software Design Description

**Product:** Blackout Integrated Security Environment (ISE)  
**Document status:** Planning baseline  
**Current milestone:** MS-01 — Secure Workspace Foundation  
**Source requirements:** `docs/planning/SRS.md`

## 1. Purpose

This document describes the approved high-level design for MS-01. It defines
component boundaries, ownership, communication, trust boundaries, and test seams.

The design prioritizes simplicity, high cohesion, low coupling, explicit security
boundaries, and incremental growth. It does not define implementation details for
browser capture, request interception, crawling, or AI integration beyond the
boundaries required to accommodate those later milestones.

## 2. Design principles

- Keep each component responsible for one clear concern.
- Depend on stable interfaces at process and persistence boundaries.
- Keep security decisions close to the operation they protect.
- Prefer direct, understandable flows over speculative abstractions.
- Introduce packages and dependencies only when required by an implemented feature.
- Keep transport DTOs separate from domain and persistence models.
- Make invalid, unauthorized, and indeterminate operations fail closed.
- Make behavior observable through explicit results and safe errors.
- Keep future modules behind boundaries without building them prematurely.

## 3. MS-01 scope

MS-01 contains:

- Project creation, retrieval, rename, and deletion.
- Target registration and project ownership.
- Scope-rule creation, validation, persistence, and evaluation.
- Core Service REST/JSON endpoints.
- PostgreSQL persistence owned by the Core Service.
- Initial Electron workspace shell and trusted renderer boundary.
- Restricted typed IPC required by the initial workspace.
- Unit, integration, contract, security, and applicable acceptance tests.

MS-01 excludes browser traffic capture, request interception, HTTP execution,
crawling, sitemap discovery, AI provider communication, and advanced workspace
customization.

## 4. System context

```text
Assessment User
      |
      v
Trusted Electron UI
  Renderer <-> Preload <-> Main Process
      |                         |
      | REST/JSON               | Restricted browser IPC boundary
      v                         v
Core Service              Future browser capability
  Router -> Middleware -> Controller -> Service -> Repository
                                      |
                                      v
                                  PostgreSQL
```

The Core Service is the authoritative backend entry point. The renderer does not
access PostgreSQL. The Electron main process owns privileged desktop operations.
Target content is not part of the trusted application path.

## 5. Component responsibilities

### 5.1 Electron desktop application

The desktop application provides the trusted user interface and process boundary.

- The renderer presents UI state and invokes typed preload operations.
- The preload exposes only explicitly approved, narrow IPC functions.
- The main process owns privileged desktop operations and trusted backend access.
- Target web content, when introduced, remains separate from the trusted renderer.

The renderer must not contain authorization logic as the sole enforcement point,
access PostgreSQL, access service credentials, or expose generic IPC.

### 5.2 Core Service

The Core Service owns application rules and normal persistence access.

- Router maps versioned REST routes.
- Middleware handles applicable authentication, request validation, logging, and
  request processing.
- Controllers translate HTTP requests and responses.
- Services implement project, target, and scope business rules.
- Repositories abstract PostgreSQL persistence.
- DTOs define transport contracts.
- Models represent internal domain and persistence data.
- Mappers convert between DTOs and internal models where needed.
- Errors define safe, consistent application failures.

Controllers do not access repositories directly. Services do not depend on HTTP
request or response objects. Repositories do not determine HTTP status codes.

### 5.3 PostgreSQL

PostgreSQL stores project-owned application data. Normal application access is
restricted to the Core Service. The initial schema contains:

- `project`
- `target`
- `scope_rule`

Database constraints enforce identity, required fields, foreign keys, ownership,
and applicable uniqueness and check rules. Application validation remains required;
database constraints are defense in depth.

## 6. MS-01 repository and package boundaries

The repository uses separate top-level areas for the API, desktop application,
crawler, AI agent, and project documentation. The current API and desktop
directories are organized as follows; create additional implementation
directories only when a corresponding approved feature needs them.

```text
blackout/
├── api/
│   ├── common/        # small API-wide helpers
│   ├── controller/    # HTTP routes, binding, and response mapping
│   ├── middleware/    # request processing and security middleware
│   ├── migrations/    # versioned PostgreSQL schema changes
│   ├── model/         # domain and persistence models
│   ├── platform/      # configuration, runtime, context, transactions, bootstrap
│   ├── repository/    # PostgreSQL persistence
│   ├── service/       # application and business rules
│   ├── tests/         # API-level collections and integration support
│   ├── main.go        # API process entry point
│   └── Dockerfile
├── desktop/           # Electron application and its UI
├── crawler/           # later milestone; add implementation when approved
├── ai-agent/          # later milestone; add implementation when approved
└── docs/
```

Go unit tests remain alongside the package code they test as `*_test.go`; the
`api/tests/` directory is for API-level test assets such as Bruno collections and
integration-test support. Electron main, preload, renderer, and any safe shared
contracts should be organized within `desktop/` according to the selected
Electron tooling, preserving their trust boundaries.

The folder names do not change component ownership. The following boundaries must
remain: renderer-to-preload, desktop-to-Core-Service, controller-to-service,
service-to-repository, and Core-Service-to-PostgreSQL. The API owns migrations
because its Core Service owns the PostgreSQL schema and applies the migration
workflow. The root `crawler/` and `ai-agent/` folders are reserved for later
milestones; this SDD does not authorize implementing them in MS-01.

## 7. Communication contracts

### 7.1 Desktop to Core Service

- Use versioned REST/JSON through the Core Service.
- Use separate request and response DTOs.
- Return standardized safe application errors.
- Do not expose database models directly.
- Apply project authorization in the Core Service for every project-owned request.
- Keep credentials out of URLs and routine logs.

MS-01 uses application-to-service authentication with independently generated
service credentials supplied through protected runtime configuration. The Core
Service rejects unauthenticated sensitive operations. Credentials remain in trusted
Electron main/Core Service processes and are not exposed to target content, URLs,
or ordinary renderer state. Internal microservice authentication remains deferred.

### 7.2 Renderer to Electron main process

- Use explicit typed IPC channels only.
- Validate sender, frame, channel, and arguments at runtime.
- Do not expose generic `send`, `invoke`, or Electron API access to the renderer.
- Return structured results with safe error information.
- Keep privileged operations in the main process.

MS-01 requires only the IPC needed for the initial workspace shell. Browser
navigation, capture, and interception channels belong to later milestones.

## 8. Core data flow

### 8.1 Create project

```text
Renderer
  -> typed API client
  -> Core Service router
  -> request validation middleware
  -> project controller
  -> project service
  -> project repository
  -> PostgreSQL
  -> mapped response DTO
  -> renderer state
```

Each boundary validates the information relevant to its responsibility. The
service performs business validation and authorization; the repository persists
only validated domain data.

### 8.2 Evaluate scope

```text
Operation request
  -> current project context
  -> normalize destination
  -> reject unsupported/protected destination
  -> evaluate deny rules
  -> evaluate allow rules
  -> explicit allow or deny
```

Scope evaluation denies by default, gives deny rules precedence, requires explicit
subdomain authorization, and returns deny when authorization is indeterminate.
Scope decisions are not permanent authorization tokens. A relevant scope change
invalidates affected decisions.

## 9. Security architecture

- Target content is untrusted and isolated from trusted Electron processes.
- Node.js integration is disabled for untrusted target content.
- Context isolation, sandboxing where supported, web security, permission
  restrictions, and window restrictions remain enabled.
- CDP and privileged Electron APIs are not exposed to the renderer or target content.
- Project ownership is checked in the service layer and repository queries.
- Scope enforcement is performed by the executing component, not only the UI.
- Protected Blackout infrastructure, metadata services, debugging interfaces, and
  unauthorized private destinations are denied through destination validation.
- Service and provider secrets remain outside frontend-managed state and target
  content. Chromium-managed target cookies may remain in Chromium session storage.
- Logs exclude credentials, tokens, sensitive headers, and unnecessary assessment data.
- Security failures fail closed where authorization is unavailable or ambiguous.

## 10. Error handling

The Core Service shall return a consistent error structure containing only safe
client-facing information. Errors shall distinguish, where applicable:

- Invalid input.
- Unauthenticated or unauthorized access.
- Missing resource.
- Scope denial.
- Conflict or duplicate operation.
- Dependency or persistence failure.
- Internal failure.

Detailed diagnostics belong in protected structured logs. External input in logs
must be safely structured or sanitized. Error responses must not disclose secrets,
database details, stack traces, or unnecessary assessment data.

## 11. Persistence and deletion

- Migrations are version-controlled and managed with `golang-migrate` for MS-01.
- Migrations are applied before dependent service startup.
- Apply migrations through an explicit one-shot command; normal API startup does
  not alter the database schema.
- Project-owned records contain an enforceable project relationship.
- Deletion behavior is explicit and tested for each owned entity.
- Related deletion is transactional where atomicity is required.
- Database metadata deletion is not represented as guaranteed secure erasure from
  backups or physical storage.
- Browser storage is outside PostgreSQL ownership and requires separate privileged
  Electron handling when browser functionality is implemented.

## 12. Configuration and local operation

Configuration shall be supplied through environment or approved secure local
configuration mechanisms. It shall distinguish development, test, and runtime
settings. Defaults must be safe for local development.

Local development uses a tracked root `.env.example` and an ignored root `.env`.
The initial template contains only `POSTGRES_DB=blackout_dev`,
`POSTGRES_USER=blackout_dev`, a placeholder `POSTGRES_PASSWORD`, and
`API_PORT=8080`. The local PostgreSQL port is not published to the host. Application
authentication credentials and external provider secrets are not part of E0.

The clean-checkout workflow is explicit: use PowerShell `Copy-Item .env.example .env`,
replace the database password with a random local value, then run
`docker compose up --build` from the repository root for the API and PostgreSQL.
Before Compose setup is available, run the API locally with `go run .` from `api/`;
it exposes only `/health/live` and `/health/ready` on `127.0.0.1:8080`. Install and
start the desktop separately with `npm ci` and `npm run dev` from `desktop/`.
The desktop development server binds to `127.0.0.1` and starts Electron with
context isolation, sandboxing, disabled Node integration, web security, denied
permission requests, and blocked external navigation/windows. `npm run build`
creates the renderer assets and `npm start` opens the built desktop shell.
`docker compose down` stops the services and retains the named
database volume; deleting local database data requires the deliberate
`docker compose down --volumes` command. Dependency installation is not triggered
by container startup.

Docker Compose is the local service orchestration boundary. PostgreSQL must not be
publicly exposed. For the MS-01 development setup, Compose runs the Core Service API
and PostgreSQL as separate services; the Electron desktop runs as a process on the
host operating system. Windows is the initial development OS. Packaged release
platforms remain undecided and must be tested before distribution. Test
configuration must use disposable data and must not contain real credentials or
assessment traffic.

The desktop connects to the local API at `http://127.0.0.1:8080` by default. Compose
publishes the API port on the host loopback interface only; the API may listen on
the container interface internally. Until application-to-service authentication
is implemented, the API exposes only non-sensitive liveness and readiness routes.
Project, target, and scope operations must not be exposed without authentication.
Complete the authentication story before exposing any project operation; its
placement in a later-numbered epic does not make unauthenticated exposure acceptable.

Apply database migrations through an explicit one-shot development command before
starting the API when a schema is present. API process startup must not silently
change the database schema. The exact command is documented with the implementation
manifests.

The initial development toolchain is Go 1.27.5, Node.js 24.24.0 LTS, and stable
Electron 45.8.2 with the existing React and TypeScript stack. Keep security patches
current and review the supported stable release line when updating pinned versions.

MS-01 verification uses Go formatting, focused Go tests, Go static checks, and
PostgreSQL integration tests for the Core Service. Frontend verification uses the
approved Vite, Vitest, and React Testing Library baseline. Current API and desktop
startup commands are recorded above. The desktop `npm test` script currently runs
focused Electron security-policy tests with Node's built-in test runner; additional
lint, formatting, and test scripts will be introduced with their corresponding
approved tooling and implementation stories.

## 13. Testing architecture

MS-01 tests shall be organized around observable boundaries:

- Service tests for validation, ownership, deletion, and scope decisions.
- Repository tests against controlled PostgreSQL for database-specific behavior.
- API contract tests for DTOs, status codes, and safe errors.
- Electron tests for preload exposure, sender validation, argument validation, and
  trusted/untrusted process boundaries.
- Acceptance tests for the MS-01 use cases.
- Security tests for cross-project access, deny-by-default scope, protected
  destinations, secret handling, and fail-closed behavior.

Tests shall be deterministic, isolated, disposable, and mapped to SRS IDs. SQLite
shall not be the sole substitute for PostgreSQL integration testing.

## 14. Observability and failure behavior

Operations shall expose safe states sufficient to distinguish pending, successful,
failed, canceled, and interrupted work where applicable. Logs shall include useful
request or operation identifiers without sensitive assessment content.

A Core Service or database failure shall not be represented as successful UI state.
The system shall preserve the last known safe project context during failed project
transitions.

## 15. Deferred design boundaries

The following remain outside the MS-01 design baseline:

- Supported packaged release platforms and distribution formats.
- Internal microservice authentication implementation.
- Database driver/query alternatives and final physical schema.
- Final physical schema details beyond MS-01 entities.
- Browser session persistence and storage-clearing behavior.
- HTTP capture, interception, body limits, redirects, and replay internals.
- Crawler job execution, recovery, concurrency, and discovery history.
- AI provider integration, context redaction implementation, and usage limits.
- Frontend packaging, styling, state management, API client, and editor choices.

Deferred decisions shall be recorded in the relevant architecture, security,
testing, or DevSecOps document before the affected milestone begins.

## 16. Design verification

This SDD is consistent with the current baseline when:

- SRS requirements map to backlog items and use cases.
- Project ownership is enforced at API and persistence boundaries.
- Scope evaluation is centralized as a domain policy and independently enforced.
- Electron privileged functionality is isolated behind typed IPC.
- PostgreSQL remains owned by the Core Service.
- Tests can replace external boundaries without weakening security assertions.
- No MS-01 component depends directly on a later crawler, AI, or browser subsystem.

## 17. References

- `docs/planning/SRS.md`
- `docs/planning/backlog.md`
- `docs/planning/use_case.md`
- `docs/architecture/API_spec.md`
- `docs/architecture/database_spec.md`
- `docs/architecture/frontend_spec.md`
- `docs/security/threat_model.md`
- `docs/development/testing.md`
- `docs/development/devsecops.md`
