# BLACKOUT — Use Cases

**Current milestone:** MS-01 — Secure Workspace Foundation  
**Status:** Planning baseline  
**Source requirements:** `docs/planning/SRS.md`

## Conventions

- Every use case identifies authorization and failure behavior.
- A successful UI action is not sufficient evidence of authorization.
- Cross-project access and indeterminate authorization must fail closed.
- Test cases shall use disposable, controlled data.

## UC-MS01-001 — Create a project

**Actor:** Assessment user  
**Related requirements:** FR-M01-001, FR-M01-004, NFR-001, NFR-007

**Preconditions:** The application and Core Service are available.

**Main flow:**

1. The user opens the project creation workflow.
2. The user enters a non-empty project name.
3. The application validates the request.
4. The Core Service creates and persists the project.
5. The application displays the created project as active.

**Alternative and failure flows:**

- Empty or invalid names are rejected without persistence.
- Duplicate submission does not create duplicate projects.
- Core Service or database failure displays a safe error and does not report success.

**Acceptance criteria:** The project is retrievable after restart, has a unique
identifier, and cannot be accessed through an unrelated project context.

## UC-MS01-002 — Open and switch projects

**Actor:** Assessment user  
**Related requirements:** FR-M01-002, FR-M01-003, FR-M01-006, NFR-003

**Preconditions:** At least two projects exist.

**Main flow:**

1. The user selects a project.
2. The application requests project data through the Core Service.
3. The application resolves applicable project-specific active operations.
4. The selected project becomes active.
5. The workspace displays only data belonging to the active project.

**Alternative and failure flows:**

- A missing project produces a safe not-found result.
- A failed transition leaves the previous context intact or clearly marks the
  workspace inactive.
- Active browser/interception work, when present, is stopped, resolved, or blocks
  the transition before project context changes.

**Acceptance criteria:** Project switching cannot leak targets, scope rules, or
other project-owned data into the active workspace.

## UC-MS01-003 — Rename a project

**Actor:** Assessment user  
**Related requirements:** FR-M01-002, FR-M01-004, NFR-007

**Preconditions:** The selected project exists and is accessible.

**Main flow:**

1. The user selects rename.
2. The user enters a valid non-empty name.
3. The application validates and submits the change.
4. The Core Service persists the new name.
5. The workspace displays the updated name.

**Alternative and failure flows:**

- Invalid input is rejected without changing stored data.
- Missing or unauthorized projects cannot be renamed.
- Persistence failure leaves the previous name authoritative.

**Acceptance criteria:** The new name remains after restart and no unrelated
project is modified.

## UC-MS01-004 — Delete a project

**Actor:** Assessment user  
**Related requirements:** FR-M01-002, FR-M01-003, FR-M01-006, NFR-006

**Preconditions:** The selected project exists and is accessible.

**Main flow:**

1. The user requests project deletion.
2. The application identifies the project and affected resources.
3. The user confirms deletion.
4. Active applicable operations are stopped, resolved, or deletion is blocked.
5. The Core Service deletes the project according to documented rules.
6. The application clears the deleted project from the active workspace.

**Alternative and failure flows:**

- Cancellation makes no change.
- Missing or unauthorized projects cannot be deleted.
- Persistence failure does not report deletion success.
- Browser storage is not represented as securely erased merely because database
  metadata was deleted.

**Acceptance criteria:** The project and applicable owned database resources are
removed according to approved deletion rules, while unrelated projects remain
unchanged.

## UC-MS01-005 — Register a target

**Actor:** Assessment user  
**Related requirements:** FR-M01-003, FR-M04-001, FR-M04-002, SEC-006

**Preconditions:** A project is active.

**Main flow:**

1. The user opens target registration.
2. The user supplies a target name and supported HTTP or HTTPS URL.
3. The application validates the input.
4. The Core Service associates the target with the active project.
5. The application displays the target as not authorized for active testing until
   applicable scope rules permit it.

**Alternative and failure flows:**

- Unsupported schemes, malformed URLs, and invalid names are rejected.
- A target cannot be associated with another project.
- Registering a target does not automatically authorize active testing.
- Protected Blackout infrastructure and disallowed destinations are rejected or
  handled according to the approved security policy.

**Acceptance criteria:** The target is project-owned, persisted, retrievable, and
denied for active testing by default.

## UC-MS01-006 — Add a scope rule

**Actor:** Assessment user  
**Related requirements:** FR-M04-001–005, SEC-006–007

**Preconditions:** A project is active.

**Main flow:**

1. The user opens the scope-rule workflow.
2. The user selects an allow or deny rule and supplies supported URL components.
3. The application validates the rule.
4. The Core Service normalizes and persists the project-scoped rule.
5. The application displays the updated rule set.

**Alternative and failure flows:**

- Missing, malformed, unsupported, or ambiguous values are rejected.
- A rule cannot be added to another project.
- A deny rule remains higher priority than an allow rule.
- An indeterminate evaluation result fails closed.

**Acceptance criteria:** Rule evaluation is deterministic for normalized host,
scheme, port, path, and subdomain boundary cases.

## UC-MS01-007 — Evaluate an initial scope decision

**Actor:** Core Service or privileged execution component  
**Related requirements:** FR-M04-002–008, SEC-001, SEC-006–008

**Preconditions:** A project and destination are supplied; current scope rules are available.

**Main flow:**

1. The component receives a destination and project context.
2. The component validates and normalizes the destination.
3. The component evaluates deny rules before allow rules.
4. The component rejects protected, unsupported, or unauthorized destinations.
5. The component returns an explicit allow or deny decision without sensitive
   routine logging.

**Alternative and failure flows:**

- Missing project context, invalid destination, unavailable policy, or ambiguous
  authorization returns deny.
- A relevant scope change invalidates the prior decision.
- Cross-project context is rejected.

**Acceptance criteria:** Core and any privileged execution component produce
consistent decisions for shared fixtures, and the frontend cannot bypass them.

## UC-MS01-008 — Navigate the workspace

**Actor:** Assessment user  
**Related requirements:** FR-M01-005, FR-M01-007, FR-M01-008, NFR-001

**Preconditions:** A project is active and the workspace is available.

**Main flow:**

1. The user views the Application Explorer.
2. The application displays resources belonging to the active project.
3. The user selects an available security tool.
4. The workspace activates the selected tool.

**Alternative and failure flows:**

- Resources from another project are not displayed or retrievable.
- An unavailable tool cannot be activated and produces a safe state or error.
- Loading and failure states do not report a tool as active before activation succeeds.

**Acceptance criteria:** Navigation and tool selection preserve active project
context and do not expose resources outside that project.

## Use-case traceability

| Use case | Primary requirements |
|---|---|
| UC-MS01-001 | FR-M01-001, FR-M01-004 |
| UC-MS01-002 | FR-M01-002, FR-M01-003, FR-M01-006 |
| UC-MS01-003 | FR-M01-002, FR-M01-004 |
| UC-MS01-004 | FR-M01-002, FR-M01-003, FR-M01-006, NFR-006 |
| UC-MS01-005 | FR-M01-003, FR-M04-001, FR-M04-002 |
| UC-MS01-006 | FR-M04-001–005 |
| UC-MS01-007 | FR-M04-002–008, SEC-001, SEC-006–008 |
| UC-MS01-008 | FR-M01-005, FR-M01-007–008, NFR-001 |
