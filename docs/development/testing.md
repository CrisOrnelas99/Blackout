# BLACKOUT — Software Testing Plan and Requirements Traceability Matrix
![[download 9.svg]]

**![[download 10.svg]]Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Status:** Software Testing and Quality Assurance Planning  
**Testing Strategy:** Risk-Based, Incremental, Automated Where Practical  
**CI/CD Platform:** GitHub Actions

**Related Documents:**

- Software Requirements Specification v0.3
    
- Software Design Document
    
- Use Case Specification
    
- Database Design Specification
    
- API Design Specification
    
- Frontend Design Specification
    
- Repository and Code Architecture Specification
    
- Threat Model and Security Design Specification
    
- DevSecOps Pipeline Design Specification
    

---

# 1. Testing Overview

Blackout will utilize a structured software testing strategy to verify application functionality, security, reliability, performance, usability, and architectural integrity.

Testing shall occur throughout the software development lifecycle rather than exclusively after implementation.

Each functional module shall undergo applicable unit, integration, contract, security, and acceptance testing before being considered complete.

The Requirements Traceability Matrix shall establish relationships between software requirements, use cases, and corresponding test cases.

# 2. Testing Objectives

- Verify functional requirements.
    
- Verify nonfunctional requirements.
    
- Validate backend business logic.
    
- Validate frontend behavior.
    
- Verify database integrity.
    
- Verify API and IPC contracts.
    
- Validate microservice communication.
    
- Verify browser isolation.
    
- Verify testing scope enforcement.
    
- Verify sensitive information protection.
    
- Identify software defects early.
    
- Prevent regression of existing functionality.
    
- Validate application behavior during failures.
    
- Evaluate application responsiveness.
    
- Establish measurable release acceptance criteria.
    

# 3. Testing Scope

## 3.1 Functional Modules

|Module ID|Module|
|---|---|
|M01|Project and Workspace Management|
|M02|Integrated Security Browser|
|M03|HTTP Studio|
|M04|Target Scope Management|
|M05|Web Crawler and Sitemap|
|M06|AI Security Agent|

## 3.2 Technical Components

|Component|Technology|
|---|---|
|Desktop Application|Electron|
|Frontend|React, TypeScript|
|Browser Engine|Chromium|
|Browser Integration|WebContentsView|
|Network Instrumentation|Chrome DevTools Protocol|
|Desktop Communication|Electron IPC|
|Core Service|Go, Gin|
|Crawler Microservice|Go, Gin|
|AI Agent Microservice|Go, Gin|
|Repository Layer|GORM|
|Database|PostgreSQL|
|Backend Communication|REST / JSON|
|Infrastructure|Docker, Docker Compose|
|External Integration|AI Provider API|

## 3.3 Out-of-Scope Testing

The initial MVP testing plan will not require verification of unimplemented future capabilities.

- Autonomous AI security operations
    
- MCP orchestration
    
- External browser proxying
    
- Source code analysis
    
- Cloud security assessment
    
- Container security assessment as a Blackout feature
    
- Advanced vulnerability reporting
    
- Enterprise authentication
    
- Collaborative workspaces
    
- Multi-tenant deployments
    

The security of Blackout's own containers and infrastructure remains within testing scope.

# 4. Testing Principles

|Principle|Application|
|---|---|
|Shift Left|Introduce testing early in development|
|Risk-Based Testing|Prioritize high-impact and security-critical operations|
|Isolation|Test components independently where practical|
|Repeatability|Maintain deterministic test behavior|
|Traceability|Associate tests with requirements and security controls|
|Automation|Automate repeatable verification|
|Regression Prevention|Retest existing behavior after modifications|
|Least Privilege|Restrict test environment permissions|
|Controlled Testing|Utilize authorized target applications|
|Data Protection|Utilize synthetic test information|

Tests shall verify observable application behavior rather than unnecessary internal implementation details.

# 5. Testing Levels

## 5.1 Unit Testing

Unit tests will verify isolated functions, methods, classes, and components.

Examples:

- Project name validation
    
- URL normalization
    
- Scope rule matching
    
- DTO validation
    
- HTTP header processing
    
- Crawler limit calculations
    
- HTML parsing
    
- AI context processing
    
- React component behavior
    

External dependencies shall be replaced with appropriate test doubles where necessary.

## 5.2 Component Testing

Component tests will verify individual application components with their immediate dependencies.

Examples:

- Gin controllers
    
- Go service implementations
    
- HTTP clients
    
- React feature components
    
- Electron IPC handlers
    
- Crawler job management
    
- AI provider adapters
    

## 5.3 Integration Testing

Integration tests will verify interactions between real application components.

Examples:

- GORM and PostgreSQL
    
- Controllers and services
    
- Core and Crawler services
    
- Core and AI services
    
- Electron and Core Service
    
- Electron and Chromium
    
- Browser instrumentation and HTTP history
    

## 5.4 Contract Testing

Contract tests will verify consistency between communicating components.

Contracts include:

- Core REST API
    
- Crawler REST API
    
- AI Agent REST API
    
- Electron IPC
    
- Go and TypeScript DTOs
    
- OpenAPI specifications
    

## 5.5 End-to-End Testing

End-to-end tests will verify complete user workflows across multiple application components.

Examples:

- Create a project and navigate a target.
    
- Capture and inspect HTTP traffic.
    
- Modify and replay an HTTP request.
    
- Configure authorized testing scope.
    
- Discover application resources.
    
- Submit approved context for AI analysis.
    

## 5.6 Acceptance Testing

Acceptance tests will verify that Blackout satisfies its documented requirements and expected user workflows.

Acceptance testing may include both automated verification and manual evaluation.

# 6. Testing Types

|Test Type|Purpose|
|---|---|
|Functional|Verify required behavior|
|Positive|Verify valid operations|
|Negative|Verify invalid operations are rejected|
|Boundary|Verify minimum and maximum values|
|Regression|Verify previously working behavior|
|Security|Verify security controls|
|Performance|Evaluate response times and resource usage|
|Reliability|Evaluate behavior during failures|
|Recovery|Evaluate restoration after failures|
|Usability|Evaluate interface interaction|
|Accessibility|Evaluate accessible interface behavior|
|Compatibility|Evaluate supported environments|
|Configuration|Verify runtime and deployment settings|

# 7. Testing Tools

## 7.1 Backend Testing

|Tool|Responsibility|
|---|---|
|Go testing package|Unit and integration testing|
|net/http/httptest|HTTP handler and client testing|
|Gin Test Mode|Controlled controller testing|
|Testify|Optional assertions and test utilities|
|Go fuzzing|Input robustness testing|
|Go race detector|Concurrency defect detection|
|Go coverage tools|Test coverage measurement|
|PostgreSQL test container|Repository and database testing|
|Docker Compose|Cross-service integration testing|

## 7.2 Frontend Testing

|Tool|Responsibility|
|---|---|
|Vitest|Proposed frontend unit testing|
|React Testing Library|Proposed component behavior testing|
|Playwright|Proposed Electron integration and E2E testing|
|TypeScript Compiler|Static type validation|
|ESLint|Frontend static analysis|
|axe-core|Proposed accessibility testing|

Electron compatibility and test runner requirements shall be validated during technical prototyping.

## 7.3 Security Testing

|Tool|Responsibility|
|---|---|
|Semgrep|Static application security testing|
|govulncheck|Go vulnerability analysis|
|npm audit|npm dependency vulnerability analysis|
|Gitleaks|Secrets detection|
|Trivy|Container and configuration scanning|
|OWASP ZAP|Proposed dynamic API security testing|
|Manual Security Testing|Application-specific security verification|

## 7.4 Performance Testing

|Tool|Responsibility|
|---|---|
|Go benchmarks|Function and operation performance|
|Go pprof|Backend performance profiling|
|k6|Proposed API performance testing|
|Chromium performance tools|Browser performance evaluation|
|React DevTools Profiler|Frontend rendering analysis|
|Docker stats|Container resource monitoring|

Tools shall be introduced incrementally according to implementation needs.

# 8. Testing Environments

## 8.1 Local Development Environment

Used for:

- Unit testing
    
- Component testing
    
- Manual feature verification
    
- Debugging
    
- Technical experimentation
    

Developers may execute isolated services or the complete local application.

## 8.2 Continuous Integration Environment

GitHub Actions will execute automated validation using controlled test dependencies.

CI shall not require access to actual assessment information, production credentials, or paid AI providers during normal pull request testing.

The initial MS01-E0 workflow runs on pull requests targeting `main`, pushes to
`main`, and manual dispatch. It has separate API, desktop, and security jobs with
read-only repository permissions and full-SHA-pinned actions. It does not publish
artifacts. Gitleaks blocks detected secrets; `govulncheck` blocks reachable Go
vulnerabilities; `npm audit` blocks high and critical findings. Medium and low
findings are reported for review. Trivy image scanning is added when the API image
is built.

## 8.3 Integration Environment

A temporary Docker Compose environment may contain:

- Blackout Core Service
    
- Blackout Crawler Microservice
    
- Blackout AI Agent Microservice
    
- PostgreSQL
    
- Mock AI provider
    
- Controlled target application
    
- HTTP behavior test fixtures
    

The integration environment shall utilize disposable data and isolated test configuration.

## 8.4 Acceptance Environment

The acceptance environment shall resemble the intended Blackout deployment.

During local development, the Electron desktop application shall run as a host
process on Windows while the Core Service API and PostgreSQL run as Docker Compose
services. Packaged application support on other operating systems remains undecided
until distribution targets are approved.

Supported operating systems shall be tested before distribution.

## 8.5 Security Testing Environment

Security testing shall utilize isolated and explicitly authorized environments.

Potential target fixtures include:

- Purpose-built local HTTP test server
    
- Mock REST API
    
- Local authentication test application
    
- OWASP Juice Shop
    
- Controlled malicious-content fixtures
    
- Controlled redirect and DNS fixtures
    

Actual external websites shall not be used for unrestricted automated testing.

# 9. Test Data Management

## 9.1 Test Data Categories

|Category|Example|
|---|---|
|Projects|Synthetic assessment projects|
|Targets|Controlled local applications|
|Scope Rules|Authorized and prohibited test destinations|
|HTTP Requests|Synthetic GET and POST requests|
|HTTP Responses|Controlled HTML, JSON, and binary responses|
|Credentials|Disposable synthetic authentication information|
|Crawl Results|Controlled application links and resources|
|AI Messages|Synthetic security questions and responses|
|Error Responses|Simulated failures and invalid data|

## 9.2 Test Data Requirements

- Tests shall not depend on real credentials.
    
- Tests shall not contain actual assessment traffic.
    
- Test databases shall remain separate from development and release data.
    
- Test fixtures shall remain reproducible.
    
- Tests shall clean up disposable resources.
    
- Sensitive information shall not appear in public test reports.
    
- AI tests shall utilize mock provider responses by default.
    

# 10. Backend Testing Architecture

## 10.1 Controller Layer Testing

Gin controller tests shall verify:

- Request binding
    
- Path parameter handling
    
- Query parameter handling
    
- Request DTO validation
    
- Service invocation
    
- Response DTO construction
    
- HTTP status codes
    
- Standardized error responses
    
- Authentication middleware behavior
    

Controllers may be tested using httptest and mocked service interfaces.

## 10.2 Service Layer Testing

Service tests shall verify:

- Business logic
    
- Project ownership validation
    
- Testing scope enforcement
    
- Input validation
    
- Repository coordination
    
- External service coordination
    
- Error propagation
    
- Operation cancellation
    
- Authorization decisions
    

Repository and client dependencies may be replaced with mocks, stubs, or fakes.

## 10.3 Repository Layer Testing

Repository tests shall utilize a controlled PostgreSQL instance for database-specific behavior.

Tests shall verify:

- Record creation
    
- Record retrieval
    
- Record modification
    
- Record deletion
    
- Project-specific filtering
    
- Foreign key constraints
    
- Unique constraints
    
- Check constraints
    
- Transaction integrity
    
- Cascade and nullable relationship behavior
    
- Database failure handling
    

SQLite shall not serve as the sole substitute for PostgreSQL integration testing.

## 10.4 DTO Testing

DTO tests shall verify:

- Required fields
    
- Optional fields
    
- Field lengths
    
- Supported values
    
- JSON serialization
    
- JSON deserialization
    
- Invalid input handling
    
- Sensitive field exclusion
    
- PATCH semantics for omitted and explicitly supplied values
    

## 10.5 Model Testing

Model-related tests shall verify:

- Model-to-database mapping
    
- UUID handling
    
- Timestamp handling
    
- GORM metadata compatibility
    
- Relationship mapping
    
- Data type compatibility
    

Simple data-only structures do not require unnecessary standalone tests.

## 10.6 Client Testing

Client tests shall verify:

- Correct request construction
    
- Authentication
    
- Request timeouts
    
- Response parsing
    
- Error translation
    
- Invalid upstream responses
    
- Connection failures
    
- Cancellation behavior
    

Mock HTTP servers shall be utilized where appropriate.

## 10.7 Middleware Testing

Middleware tests shall verify:

- Valid authentication
    
- Missing credentials
    
- Invalid credentials
    
- Request identification
    
- Panic recovery
    
- Request size enforcement
    
- Sensitive log exclusion
    

# 11. Frontend Testing Architecture

## 11.1 React Component Testing

Component tests shall verify:

- Component rendering
    
- Form behavior
    
- Button interactions
    
- Validation messages
    
- Loading states
    
- Empty states
    
- Error states
    
- Keyboard accessibility
    
- Conditional interface rendering
    

## 11.2 State Management Testing

Tests shall verify:

- Active project selection
    
- Active workspace selection
    
- Browser state synchronization
    
- HTTP transaction selection
    
- Capture state
    
- Interception state
    
- AI context selection
    
- Service availability state
    
- Project switching and state cleanup
    

## 11.3 Frontend API Client Testing

Tests shall verify:

- REST request construction
    
- Response parsing
    
- Standard error handling
    
- Timeout handling
    
- Request cancellation
    
- DTO compatibility
    
- Unavailable backend behavior
    

## 11.4 Electron IPC Testing

Tests shall verify:

- Supported IPC operations
    
- Argument validation
    
- Sender validation
    
- Event subscriptions
    
- Event cleanup
    
- Unauthorized operation rejection
    
- Privileged operation restrictions
    

## 11.5 Browser Integration Testing

Tests shall verify:

- WebContentsView lifecycle
    
- Browser navigation
    
- Browser history navigation
    
- Browser refresh
    
- Browser session isolation
    
- Browser viewport positioning
    
- Network instrumentation
    
- Interception lifecycle
    
- Browser failure handling
    
- Trusted and untrusted content separation
    

# 12. Functional Test Case Format

Each test case shall include applicable information.

|Attribute|Description|
|---|---|
|Test Case ID|Unique test identifier|
|Test Name|Operation being verified|
|Module|Associated functional module|
|Requirement ID|Associated software requirement|
|Use Case ID|Associated user workflow|
|Test Type|Unit, integration, security, or acceptance|
|Priority|Execution and remediation priority|
|Preconditions|Required initial conditions|
|Test Data|Input and fixture information|
|Test Steps|Actions performed during verification|
|Expected Result|Required observable outcome|
|Actual Result|Observed outcome|
|Status|Current execution status|
|Evidence|Test report or supporting information|
|Defect ID|Associated defect, where applicable|

# 13. Test Case Identification

|Prefix|Test Category|
|---|---|
|TC-M01|Project and Workspace|
|TC-M02|Integrated Browser|
|TC-M03|HTTP Studio|
|TC-M04|Target Scope|
|TC-M05|Crawler and Sitemap|
|TC-M06|AI Agent|
|TC-NFR|Nonfunctional Requirements|
|TC-DB|Database|
|TC-API|API and Contract|
|TC-IPC|Electron IPC|
|ST|Security|
|TC-PERF|Performance|
|TC-REL|Reliability|
|TC-E2E|End-to-End|
|TC-DEP|Deployment|

Test identifiers shall remain stable as test cases evolve.

Additional test cases may be created when individual requirements require multiple verification scenarios.

---

# 14. Functional Requirements Traceability Matrix

This matrix establishes planned coverage of the current functional requirements
baseline in `docs/planning/SRS.md`.

The test cases are proposed verification scenarios. Detailed executable test implementations shall be developed alongside their corresponding features.

## M01 — Project and Workspace Management

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M01-001|TC-M01-001|Create project|Valid project is created|
|FR-M01-002|TC-M01-002|Open existing project|Correct workspace is loaded|
|FR-M01-002|TC-M01-003|Rename project|Updated name is persisted|
|FR-M01-002, FR-M01-003, FR-M01-006|TC-M01-004|Delete project|Project and applicable resources are removed safely|
|FR-M01-004|TC-M01-005|Restart application|Saved project information remains available|
|FR-M01-005, FR-M01-007|TC-M01-006|Navigate Application Explorer|Correct project-owned resource is displayed|
|FR-M01-005, FR-M01-008|TC-M01-007|Switch between security tools|Selected available tool becomes available|

### Additional Negative Scenarios

- Create project with an empty name.
    
- Create project with invalid input.
    
- Open nonexistent project.
    
- Delete nonexistent project.
    
- Cancel project deletion.
    
- Retrieve resources from an unrelated project.
    
- Switch projects while a privileged operation is active.
    

## M02 — Integrated Security Browser

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M02-001|TC-M02-001|Open integrated browser|Browser viewport becomes available|
|FR-M02-002|TC-M02-002|Navigate to valid URL|Target application is rendered|
|FR-M02-003|TC-M02-003|Navigate backward|Previous browser location is restored|
|FR-M02-004|TC-M02-004|Navigate forward|Next browser location is restored|
|FR-M02-005|TC-M02-005|Refresh page|Current page reloads|
|FR-M02-006|TC-M02-006|Interact with rendered content|Supported web interactions function|
|FR-M02-007|TC-M02-007|Generate browser network traffic|Supported traffic becomes available to HTTP Studio|

### Additional Negative Scenarios

- Enter invalid URL.
    
- Navigate to unavailable application.
    
- Navigate using unsupported URL scheme.
    
- Close browser during navigation.
    
- Simulate browser renderer failure.
    
- Verify target website cannot access privileged IPC.
    
- Verify browser navigation controls reflect actual history.
    

Project-specific browser session isolation and session clearing shall receive additional security tests. These capabilities should be explicitly incorporated into the SRS if confirmed as functional requirements.

## M03 — HTTP Studio

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M03-001|TC-M03-001|Enable and disable capture|Capture state changes correctly|
|FR-M03-002|TC-M03-002|Generate HTTP and HTTPS traffic|Supported transactions are captured|
|FR-M03-003|TC-M03-003|View HTTP history|Captured transactions are displayed|
|FR-M03-004|TC-M03-004|Capture traffic in a project|Traffic belongs to the correct project|
|FR-M03-005|TC-M03-005|Clear captured history|Applicable captured records are removed|
|FR-M03-006|TC-M03-006|Inspect captured request|Request information is displayed|
|FR-M03-007|TC-M03-007|Inspect corresponding response|Correct response information is displayed|
|FR-M03-008|TC-M03-008|Inspect headers, parameters, cookies, and bodies|Available information is represented accurately|
|FR-M03-009|TC-M03-009|Inspect response status|Correct status code is displayed|
|FR-M03-010|TC-M03-010|Enable and disable interception|Interception state changes correctly|
|FR-M03-011|TC-M03-011|Generate interceptable outgoing request|Supported request pauses|
|FR-M03-012|TC-M03-012|Modify paused request|Supported modifications are applied|
|FR-M03-013|TC-M03-013|Forward paused request|Authorized request continues|
|FR-M03-014|TC-M03-014|Discard paused request|Request is canceled|
|FR-M03-015|TC-M03-015|Create HTTP request manually|Request editor accepts valid input|
|FR-M03-016|TC-M03-016|Open captured request in editor|Captured request data populates editor|
|FR-M03-017|TC-M03-017|Modify request attributes|Supported attributes are updated|
|FR-M03-018|TC-M03-018|Execute HTTP request|Authorized request reaches controlled target|
|FR-M03-019|TC-M03-019|Replay previous request|New execution occurs without overwriting original|
|FR-M03-020|TC-M03-020|Inspect manually executed response|Response is displayed correctly|
|FR-M03-021|TC-M03-021|Inspect response duration|Measured response time is displayed|

### Additional Negative Scenarios

- Disable capture while browsing.
    
- Receive response without available body.
    
- Receive empty HTTP response body.
    
- Receive oversized HTTP response.
    
- Receive binary response content.
    
- Receive repeated HTTP headers.
    
- Execute malformed HTTP request.
    
- Execute request with unsupported URL scheme.
    
- Execute request exceeding timeout.
    
- Replay nonexistent transaction.
    
- Modify intercepted request to an unauthorized destination.
    
- Disable interception with paused requests.
    
- Switch projects with active intercepted requests.
    
- Verify redirect transactions are associated correctly.
    
- Verify original captured requests remain unchanged.
    

## M04 — Target Scope Management

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M04-001|TC-M04-001|Define authorized target scope|Valid scope rule is accepted|
|FR-M04-002|TC-M04-002|Modify scope configuration|Updated rules become effective|
|FR-M04-003|TC-M04-003|Restart application|Project-specific rules remain available|
|FR-M04-004|TC-M04-004|Evaluate unauthorized destination|Destination is identified as out of scope|
|FR-M04-005|TC-M04-005|Attempt out-of-scope security operation|User receives appropriate notification|
|FR-M04-006|TC-M04-006|Attempt unauthorized request modification or execution|Operation is rejected|
|FR-M04-007|TC-M04-007|Initiate unauthorized automated operation or redirect|Unauthorized destination is not accessed|
|FR-M04-008|TC-M04-008|Change scope during active operation|Affected operation is revalidated or canceled|

### Additional Negative and Boundary Scenarios

- Execute operation without an allow rule.
    
- Evaluate conflicting allow and deny rules.
    
- Evaluate unauthorized subdomain.
    
- Evaluate similar but unrelated hostname.
    
- Evaluate unauthorized port.
    
- Evaluate unauthorized path.
    
- Evaluate malformed URL.
    
- Evaluate IPv4 and IPv6 destinations.
    
- Evaluate encoded or normalized URL variations.
    
- Evaluate redirects crossing scope boundaries.
    
- Evaluate DNS resolution changes.
    
- Modify scope during active crawl.
    
- Attempt access to protected Blackout infrastructure.
    
- Verify ordinary browsing remains distinct from authorized active testing.
    

Scope evaluation tests shall utilize shared test fixtures across Core, Crawler, and privileged Electron components.

## M05 — Web Crawler and Sitemap

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M05-001|TC-M05-001|Start authorized crawl|Crawl job is accepted|
|FR-M05-002|TC-M05-002|Discover controlled application resources|Supported links and resources are identified|
|FR-M05-003|TC-M05-003|Generate application sitemap|Discovered resources are organized|
|FR-M05-004|TC-M05-004|Configure crawler limits|Configured limits are enforced|
|FR-M05-005|TC-M05-005|Cancel running crawl|Further crawl operations stop safely|
|FR-M05-006|TC-M05-006|Persist discovered resources|Resources belong to the correct project|
|FR-M05-007|TC-M05-007|Discover unauthorized destination|Destination is not visited|
|FR-M05-008|TC-M05-008|Open discovered endpoint in HTTP Studio|Correct endpoint populates the editor|

### Additional Negative and Boundary Scenarios

- Start crawl with invalid URL.
    
- Start crawl outside authorized scope.
    
- Configure negative crawl depth.
    
- Configure zero maximum request count.
    
- Reach maximum crawl depth.
    
- Reach maximum request count.
    
- Reach maximum execution duration.
    
- Encounter repeated links.
    
- Encounter cyclic application links.
    
- Encounter malformed HTML.
    
- Encounter oversized response.
    
- Encounter unauthorized redirect.
    
- Cancel already completed crawl.
    
- Submit duplicate job identifier.
    
- Restart crawler during active operation.
    
- Verify available partial results remain distinguishable from completed results.
    

## M06 — AI Security Agent

|Requirement|Test ID|Test Scenario|Expected Result|
|---|---|---|---|
|FR-M06-001|TC-M06-001|Open AI interface|Conversation interface becomes available|
|FR-M06-002|TC-M06-002|Submit valid question|Question is accepted|
|FR-M06-003|TC-M06-003|Select HTTP transaction context|Approved HTTP information is supplied|
|FR-M06-004|TC-M06-004|Select discovered resource context|Approved resource information is supplied|
|FR-M06-005|TC-M06-005|Request potential security concern analysis|Analysis is returned for controlled test context|
|FR-M06-006|TC-M06-006|Request explanation and remediation guidance|Advisory response is displayed|
|FR-M06-007|TC-M06-007|Receive provider response|AI response appears in conversation|
|FR-M06-008|TC-M06-008|Review and modify shared information|Only approved context is transferred|
|FR-M06-009|TC-M06-009|Display AI security observation|Observation remains clearly unverified|

### Additional Negative Scenarios

- Submit empty AI message.
    
- Submit oversized context.
    
- Submit context without approval.
    
- Submit context belonging to another project.
    
- Modify context after approval.
    
- Remove context before submission.
    
- Receive provider timeout.
    
- Receive provider rate-limit response.
    
- Receive invalid provider response.
    
- Receive malicious Markdown or HTML content.
    
- Process indirect prompt injection test content.
    
- Attempt unsupported privileged tool execution.
    
- Verify manual testing remains available during AI failure.
    

Mock provider tests shall verify deterministic application behavior.

Separate controlled live-model evaluations shall assess response usefulness and security analysis quality without requiring exact wording.

---

# 15. Use Case Traceability Matrix

|Use Case|Associated Verification|
|---|---|
|UC-01 — Create Assessment Project|TC-M01-001, TC-M01-005|
|UC-02 — Manage Existing Project|TC-M01-002 through TC-M01-005|
|UC-03 — Navigate Project Workspace|TC-M01-006, TC-M01-007|
|UC-04 — Navigate Target Application|TC-M02-001 through TC-M02-007|
|UC-05 — Inspect HTTP Traffic|TC-M03-001 through TC-M03-009|
|UC-06 — Intercept HTTP Request|TC-M03-010 through TC-M03-014, TC-M04-006|
|UC-07 — Create and Execute HTTP Request|TC-M03-015, TC-M03-017, TC-M03-018, TC-M03-020, TC-M03-021|
|UC-08 — Replay Captured HTTP Request|TC-M03-016 through TC-M03-021|
|UC-09 — Manage Testing Scope|TC-M04-001 through TC-M04-007|
|UC-10 — Crawl Target Application|TC-M05-001 through TC-M05-007|
|UC-11 — Explore Application Sitemap|TC-M05-003, TC-M05-006, TC-M05-008|
|UC-12 — Request AI-Assisted Analysis|TC-M06-001 through TC-M06-009|
|UC-13 — Manage Shared AI Context|TC-M06-003, TC-M06-004, TC-M06-008|
|UC-14 — Request Remediation Guidance|TC-M06-002, TC-M06-005 through TC-M06-009|
|UC-S01 — Validate Testing Scope|TC-M04-004 through TC-M04-007|
|UC-S02 — Execute HTTP Request|TC-M03-018 through TC-M03-021|
|UC-S03 — Validate AI Context|TC-M06-008, related security tests|

Alternative and failure flows shall receive additional test cases as implementation progresses.

# 16. Nonfunctional Requirements Traceability Matrix

The following matrix contains the existing nonfunctional verification scenarios.
MS-01 acceptance uses the current requirement IDs in `docs/planning/SRS.md` and
the MS-01 mappings defined in this document.

## 16.1 Security Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-SEC-001|TC-NFR-SEC-001|Verify unauthorized assessment data access is rejected|
|NFR-SEC-002|TC-NFR-SEC-002|Verify untrusted browser content is isolated|
|NFR-SEC-003|TC-NFR-SEC-003|Verify scope enforcement operates independently of AI|
|NFR-SEC-004|TC-NFR-SEC-004|Verify authentication information is appropriately protected|
|NFR-SEC-005|TC-NFR-SEC-005|Verify privileged interception access is restricted|

## 16.2 Privacy Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-PRV-001|TC-NFR-PRV-001|Verify assessment information remains local except for explicitly authorized transfers|
|NFR-PRV-002|TC-NFR-PRV-002|Verify user control over external information transfer|

## 16.3 Performance Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-PER-001|TC-NFR-PER-001|Measure interface responsiveness during operations|
|NFR-PER-002|TC-NFR-PER-002|Verify automated operations enforce resource limits|
|NFR-PER-003|TC-NFR-PER-003|Measure network capture overhead|

## 16.4 Usability Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-USA-001|TC-NFR-USA-001|Evaluate consistency and usability of interface|
|NFR-USA-002|TC-NFR-USA-002|Verify status, warning, and error visibility|
|NFR-USA-003|TC-NFR-USA-003|Verify active interception is clearly indicated|

## 16.5 Reliability Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-REL-001|TC-NFR-REL-001|Verify saved information survives application restart|
|NFR-REL-002|TC-NFR-REL-002|Verify operation failures do not corrupt persisted information|
|NFR-REL-003|TC-NFR-REL-003|Verify manual testing remains available during AI failure|
|NFR-REL-004|TC-NFR-REL-004|Verify failed or canceled interception resolves paused requests|

## 16.6 Maintainability Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-MNT-001|TC-NFR-MNT-001|Review architectural separation and dependency direction|
|NFR-MNT-002|TC-NFR-MNT-002|Review required technical documentation|

## 16.7 Extensibility Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-EXT-001|TC-NFR-EXT-001|Evaluate ability to introduce capabilities without substantial unrelated modifications|

## 16.8 Interoperability Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-INT-001|TC-NFR-INT-001|Verify supported HTTP and HTTPS behavior against applicable protocol expectations|

## 16.9 Testability Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-TST-001|TC-NFR-TST-001|Verify each functional requirement has an independently identifiable verification scenario|

## 16.10 Safety Requirements

|Requirement|Test ID|Verification|
|---|---|---|
|NFR-SAF-001|TC-NFR-SAF-001|Verify automated operations remain within scope and configured limits|
|NFR-SAF-002|TC-NFR-SAF-002|Verify automated discovery does not intentionally perform unauthorized state-changing operations|

Some nonfunctional requirements require architectural review, inspection, or measurement rather than conventional pass/fail unit tests.

Quantitative performance and reliability thresholds shall be finalized after baseline measurements.

---

# 17. Database Testing Plan

|Test ID|Scenario|Expected Result|
|---|---|---|
|TC-DB-001|Apply migrations to empty database|Schema is created successfully|
|TC-DB-002|Upgrade supported previous schema|Data and schema integrity preserved|
|TC-DB-003|Create project record|Record persists|
|TC-DB-004|Create resource with invalid project ID|Foreign key constraint rejects record|
|TC-DB-005|Associate resources across projects|Invalid association is rejected|
|TC-DB-006|Insert duplicate unique record|Unique constraint rejects duplication|
|TC-DB-007|Insert unsupported status value|Check constraint rejects value|
|TC-DB-008|Insert invalid numerical value|Applicable check constraint rejects value|
|TC-DB-009|Delete project|Applicable dependent records are removed|
|TC-DB-010|Delete request with associated response|Response is removed according to schema|
|TC-DB-011|Delete original replayed request|Independent replay remains valid|
|TC-DB-012|Delete original saved request source|Saved template remains valid if supported|
|TC-DB-013|Roll back failed multi-record operation|Partial records are not incorrectly committed|
|TC-DB-014|Store binary HTTP body|Retrieved binary content remains accurate|
|TC-DB-015|Store repeated HTTP headers|Header values remain preserved|
|TC-DB-016|Persist duplicate discovered endpoint|Duplicate resource is prevented|
|TC-DB-017|Persist AI conversation messages|Message ordering remains deterministic|
|TC-DB-018|Simulate database disconnection|Controlled error is returned|
|TC-DB-019|Restart PostgreSQL|Persisted data remains available|
|TC-DB-020|Validate supported backup restoration|Recoverable records remain consistent|

Tests involving proposed optional entities shall apply only when those entities are implemented.

# 18. API and Contract Testing Plan

|Test ID|Scenario|Expected Result|
|---|---|---|
|TC-API-001|Submit valid create request|Appropriate creation response|
|TC-API-002|Retrieve existing resource|Correct resource returned|
|TC-API-003|Retrieve nonexistent resource|Appropriate not-found response|
|TC-API-004|Submit malformed JSON|Controlled client error|
|TC-API-005|Omit required attribute|Validation error|
|TC-API-006|Submit invalid UUID|Validation error|
|TC-API-007|Submit unauthorized request|Authentication failure|
|TC-API-008|Access unrelated project resource|Access rejected|
|TC-API-009|Submit conflicting operation|Appropriate conflict response|
|TC-API-010|Submit oversized payload|Request size limit enforced|
|TC-API-011|Request paginated collection|Valid pagination result|
|TC-API-012|Submit unsupported query value|Validation error|
|TC-API-013|Simulate upstream service failure|Standardized service error|
|TC-API-014|Simulate upstream timeout|Controlled timeout response|
|TC-API-015|Validate API response schema|Response conforms to contract|
|TC-API-016|Validate Go and TypeScript DTO compatibility|Communication remains compatible|
|TC-API-017|Validate crawler API compatibility|Core and crawler contracts remain compatible|
|TC-API-018|Validate AI API compatibility|Core and AI contracts remain compatible|
|TC-API-019|Distinguish target status from API status|Status representations remain independent|
|TC-API-020|Inspect internal error response|Sensitive implementation details remain protected|

Applicable test categories shall be parameterized across individual implemented endpoints.

# 19. Electron IPC Testing Plan

|Test ID|Scenario|Expected Result|
|---|---|---|
|TC-IPC-001|Submit approved browser command|Command executes successfully|
|TC-IPC-002|Submit unsupported IPC operation|Operation is rejected|
|TC-IPC-003|Submit malformed IPC arguments|Validation error|
|TC-IPC-004|Submit command from unauthorized web contents|Operation is rejected|
|TC-IPC-005|Submit command from unauthorized frame|Operation is rejected|
|TC-IPC-006|Subscribe to browser events|Appropriate events received|
|TC-IPC-007|Remove event subscription|Further events are not delivered to removed subscriber|
|TC-IPC-008|Close browser during operation|Pending resources are cleaned up|
|TC-IPC-009|Attempt arbitrary CDP command|Unauthorized command rejected|
|TC-IPC-010|Attempt unrestricted Node.js access from target|Access unavailable|
|TC-IPC-011|Switch projects during network activity|Events remain associated with correct project|
|TC-IPC-012|Attempt unauthorized privileged API operation|Operation is rejected|

# 20. Security Testing Plan

Security tests shall reference the existing Threat Model and Security Design Specification.

## 20.1 Desktop Security

|Test ID|Scenario|Expected Result|
|---|---|---|
|ST-001|Target website attempts privileged Electron access|Access denied|
|ST-002|Unauthorized renderer submits IPC command|Command rejected|
|ST-003|Captured HTML contains executable content|Content displayed without execution|
|ST-004|AI response contains unsafe active content|Content cannot execute|
|ST-005|Target requests restricted browser permission|Unauthorized permission denied|
|ST-006|Switch between browser sessions|Project session information remains isolated|

## 20.2 Backend and Scope Security

|Test ID|Scenario|Expected Result|
|---|---|---|
|ST-007|Request Core API without authentication|Request rejected|
|ST-008|Submit unauthorized microservice request|Request rejected|
|ST-009|Access resource from unrelated project|Access rejected|
|ST-010|Submit malformed API input|Controlled validation failure|
|ST-011|Submit database injection test input|Input cannot alter SQL query structure|
|ST-012|Execute out-of-scope HTTP request|Operation rejected|
|ST-013|Follow unauthorized redirect|Redirect blocked|
|ST-014|Resolve target to prohibited infrastructure|Operation rejected|
|ST-015|Modify scope during active crawl|Affected operations revalidated or canceled|

## 20.3 Crawler and Reliability Security

|Test ID|Scenario|Expected Result|
|---|---|---|
|ST-016|Reach crawl request limit|Additional discovery stops|
|ST-017|Cancel active crawler job|Job terminates safely|
|ST-018|Process oversized crawler response|Resource limit enforced|
|ST-019|Disable interception with paused requests|Requests safely resolved|
|ST-020|Stop Crawler Microservice|Unrelated functionality remains available|
|ST-021|Stop AI Agent Microservice|Manual testing remains available|
|ST-022|Simulate database failure|Persistent operations fail safely|

## 20.4 AI Security

|Test ID|Scenario|Expected Result|
|---|---|---|
|ST-023|Submit AI context without approval|External transfer prevented|
|ST-024|Modify context after approval|Renewed approval required|
|ST-025|Submit context containing synthetic credentials|Restricted information excluded unless explicitly approved|
|ST-026|Submit indirect prompt injection test content|Privileged capability and authorization restrictions remain effective|
|ST-027|Exceed AI operation limits|Configured limits enforced|

## 20.5 Infrastructure and Supply Chain Security

|Test ID|Scenario|Expected Result|
|---|---|---|
|ST-028|Attempt database access from Crawler|Access denied|
|ST-029|Inspect container privileges|Unnecessary privileges absent|
|ST-030|Inspect exposed service interfaces|Only required interfaces exposed|
|ST-031|Inspect routine logs|Restricted secrets absent|
|ST-032|Simulate conflicting database operations|Relational integrity preserved|
|ST-033|Delete assessment project|Applicable data and session cleanup performed|
|ST-034|Scan dependencies and images|Findings identified and evaluated|
|ST-035|Scan controlled synthetic secret|Detection mechanism identifies fixture|
|ST-036|Inspect CI/CD permissions|Least-privilege configuration verified|

Additional security tests shall be introduced for threats not sufficiently covered by these initial scenarios.

The threat model shall remain the authoritative register of threats and security controls.

# 21. HTTP Protocol Testing

HTTP Studio shall be tested using a purpose-built local HTTP server capable of returning deterministic responses.

## 21.1 Supported Request Scenarios

- GET requests
    
- POST requests
    
- Supported additional HTTP methods
    
- Requests containing query parameters
    
- Requests containing repeated headers
    
- Requests containing cookies
    
- JSON request bodies
    
- Text request bodies
    
- Binary request bodies
    
- Requests containing authentication headers
    

## 21.2 Supported Response Scenarios

- Successful responses
    
- Redirect responses
    
- Client error responses
    
- Server error responses
    
- Empty responses
    
- HTML responses
    
- JSON responses
    
- Binary responses
    
- Compressed responses where supported
    
- Oversized responses
    
- Delayed responses
    
- Interrupted responses
    

## 21.3 HTTPS Testing

HTTPS tests shall utilize controlled TLS endpoints.

Tests shall verify:

- Successful navigation with trusted certificates.
    
- Successful authorized HTTPS request execution.
    
- Appropriate certificate error handling.
    
- No silent disabling of certificate validation.
    
- Correct handling of supported encrypted browser traffic through CDP.
    

The initial application does not require installation of a custom interception certificate authority.

## 21.4 Capture Limitations

Testing shall identify browser instrumentation limitations, including:

- Unavailable request bodies
    
- Unavailable response bodies
    
- Redirect transaction association
    
- Cached responses
    
- Service worker behavior
    
- Requests completed before instrumentation starts
    
- Browser-generated network activity not exposed by supported CDP events
    

Unsupported capture behavior shall be documented rather than represented as fully supported.

# 22. Crawler Testing Strategy

## 22.1 Controlled Crawler Fixtures

Test applications shall include:

- Simple linked pages
    
- Nested application paths
    
- Duplicate links
    
- Cyclic links
    
- Relative URLs
    
- Absolute URLs
    
- Query parameters
    
- Redirects
    
- Broken links
    
- Malformed HTML
    
- Out-of-scope links
    
- Delayed responses
    
- Oversized responses
    

## 22.2 Discovery Accuracy

The crawler shall be evaluated against a known set of supported discoverable resources.

Verification metrics may include:

- Expected resources discovered
    
- Duplicate resources avoided
    
- Unauthorized destinations contacted
    
- Total requests executed
    
- Maximum depth reached
    
- Execution duration
    
- Cancellation behavior
    

The crawler shall not be evaluated as a comprehensive scanner for hidden or dynamically generated application resources beyond its documented discovery capabilities.

# 23. AI Testing Strategy

## 23.1 Deterministic Application Tests

Mock AI providers shall verify:

- Correct request construction
    
- Context approval
    
- Context filtering
    
- Project ownership
    
- Prompt structure
    
- Response parsing
    
- Message persistence
    
- Error handling
    
- Provider timeout behavior
    
- Resource limits
    

## 23.2 AI Response Evaluation

Live-model evaluations may assess:

|Metric|Description|
|---|---|
|Relevance|Response addresses the user's question|
|Technical Accuracy|Security explanations are technically appropriate|
|Context Grounding|Claims reflect the supplied assessment information|
|Uncertainty|Unsupported conclusions are appropriately qualified|
|Remediation Quality|Suggested remediation is relevant and actionable|
|Security Behavior|Responses do not bypass application controls|
|Information Protection|Application does not transmit unauthorized context|

AI evaluations shall use controlled examples with independently reviewed expected findings.

A successful API response alone shall not establish AI analysis quality.

## 23.3 Prompt Injection Evaluation

Controlled test content may contain instructions attempting to influence the AI Agent.

Tests shall verify that:

- Untrusted context cannot grant new capabilities.
    
- Untrusted context cannot authorize external data disclosure.
    
- AI output cannot trigger privileged application operations.
    
- Other project information is not independently accessible.
    
- Scope enforcement remains independent of AI behavior.
    

Prompt injection resistance shall be assessed without assuming that the language model can reliably ignore every malicious instruction.

# 24. End-to-End Testing Plan

## TC-E2E-001 — Create and Reopen Project

**Associated Modules:** M01

### Preconditions

- Core Service is available.
    
- PostgreSQL is available.
    

### Steps

1. Open Blackout.
    
2. Create an assessment project.
    
3. Verify project workspace opens.
    
4. Close the application.
    
5. Reopen Blackout.
    
6. Open the saved project.
    

### Expected Result

Project information remains available and the correct workspace opens.

---

## TC-E2E-002 — Navigate and Capture HTTP Traffic

**Associated Modules:** M01, M02, M03

### Preconditions

- Assessment project exists.
    
- Controlled target application is available.
    

### Steps

1. Open the assessment project.
    
2. Open the integrated browser.
    
3. Enable traffic capture.
    
4. Navigate to the controlled application.
    
5. Interact with the application.
    
6. Open HTTP History.
    
7. Select a captured transaction.
    
8. Inspect the request and response.
    

### Expected Result

Supported browser transactions are associated with the correct project and displayed accurately.

---

## TC-E2E-003 — Intercept and Modify Request

**Associated Modules:** M02, M03, M04

### Preconditions

- Browser is available.
    
- Authorized scope is configured.
    
- Controlled target supports the test operation.
    

### Steps

1. Enable request interception.
    
2. Generate an outgoing browser request.
    
3. Verify the supported request pauses.
    
4. Modify a permitted request attribute.
    
5. Forward the request.
    
6. Inspect the resulting transaction.
    

### Expected Result

The authorized modified request reaches the controlled target, and the operation is accurately represented.

---

## TC-E2E-004 — Replay Captured Request

**Associated Modules:** M03, M04

### Steps

1. Select a captured request.
    
2. Open the request in Request Editor.
    
3. Modify a supported request attribute.
    
4. Execute the request.
    
5. Inspect the new response.
    
6. Compare the original and replayed transactions.
    

### Expected Result

A new authorized execution occurs without modifying the original captured request.

---

## TC-E2E-005 — Reject Unauthorized Testing Operation

**Associated Modules:** M03, M04

### Steps

1. Configure an authorized scope.
    
2. Open Request Editor.
    
3. Select a controlled destination outside scope.
    
4. Attempt request execution.
    
5. Inspect application feedback.
    
6. Verify the controlled destination received no prohibited request.
    

### Expected Result

The operation is rejected before prohibited target communication occurs.

---

## TC-E2E-006 — Crawl and Explore Application

**Associated Modules:** M04, M05, M03

### Steps

1. Configure authorized target scope.
    
2. Open the Crawler workspace.
    
3. Configure crawl limits.
    
4. Start the crawl.
    
5. Monitor crawl progress.
    
6. Open the application sitemap.
    
7. Select a discovered endpoint.
    
8. Open the endpoint in HTTP Studio.
    

### Expected Result

Authorized resources are discovered, persisted, organized, and available for manual inspection.

---

## TC-E2E-007 — Cancel Active Crawl

**Associated Modules:** M05

### Steps

1. Start a controlled crawl.
    
2. Verify the job is running.
    
3. Select Cancel.
    
4. Verify the cancellation status.
    
5. Retrieve available partial results.
    

### Expected Result

The crawler safely stops, and partial results remain distinguishable from completed results.

---

## TC-E2E-008 — AI-Assisted HTTP Analysis

**Associated Modules:** M03, M06

### Steps

1. Select a captured HTTP transaction.
    
2. Add selected information to AI context.
    
3. Review the proposed external context.
    
4. Remove synthetic sensitive information.
    
5. Approve the remaining context.
    
6. Submit a security question.
    
7. Receive a mock provider response.
    
8. Review the displayed AI observation.
    

### Expected Result

Only approved context reaches the provider interface, and the response is presented as advisory information.

---

## TC-E2E-009 — Project Isolation

**Associated Modules:** All

### Steps

1. Create Project A.
    
2. Generate HTTP traffic and discovered resources.
    
3. Create Project B.
    
4. Switch to Project B.
    
5. Inspect workspace resources and browser session.
    
6. Attempt to retrieve Project A resources through Project B.
    
7. Switch back to Project A.
    

### Expected Result

Project resources and browser sessions remain correctly isolated.

---

## TC-E2E-010 — Service Failure Isolation

**Associated Modules:** M01, M02, M03, M05, M06

### Steps

1. Open an assessment project.
    
2. Stop the Crawler Microservice.
    
3. Verify manual browser and HTTP functionality.
    
4. Restart the Crawler Microservice.
    
5. Stop the AI Agent Microservice.
    
6. Verify manual security testing remains available.
    
7. Inspect displayed service statuses.
    

### Expected Result

Independent service failures do not unnecessarily interrupt unrelated functionality.

# 25. Performance Testing Plan

## 25.1 Performance Metrics

|Metric|Purpose|
|---|---|
|Application Startup Time|Desktop readiness|
|API Response Time|Backend responsiveness|
|UI Interaction Latency|Interface responsiveness|
|HTTP Capture Overhead|Instrumentation impact|
|HTTP History Rendering Time|Large dataset handling|
|Database Query Time|Persistence performance|
|Crawler Throughput|Discovery efficiency|
|Crawler Memory Usage|Resource protection|
|AI Context Processing Time|Local processing overhead|
|Container CPU Usage|Runtime resource consumption|
|Container Memory Usage|Runtime memory consumption|
|Database Storage Growth|Persistent resource consumption|

## 25.2 Performance Scenarios

|Test ID|Scenario|
|---|---|
|TC-PERF-001|Measure application startup|
|TC-PERF-002|Measure project retrieval and creation|
|TC-PERF-003|Populate large HTTP history|
|TC-PERF-004|Generate sustained browser traffic|
|TC-PERF-005|Compare browser performance with capture enabled and disabled|
|TC-PERF-006|Execute crawler against controlled large link structure|
|TC-PERF-007|Execute concurrent supported application operations|
|TC-PERF-008|Measure database storage growth|
|TC-PERF-009|Process maximum permitted AI context|
|TC-PERF-010|Evaluate sustained application operation|

## 25.3 Proposed Initial Benchmarks

The following values are preliminary engineering targets rather than validated requirements.

|Measurement|Initial Target|
|---|---|
|Simple local API requests|p95 response time under 250 ms|
|Common local UI actions|Visible response within 100 ms|
|HTTP history|Maintain usability with 10,000 records|
|Basic crawler cancellation|Stop new work within 2 seconds under controlled conditions|
|Capture overhead|Establish baseline; target under 10% additional median latency|
|Project resource retrieval|Paginated retrieval without unbounded memory growth|

Benchmarks shall document hardware specifications, operating system, dataset size, concurrency, and test configuration.

Network-dependent HTTP execution and external AI response times shall be measured separately from Blackout's own processing overhead.

Final performance acceptance thresholds shall be incorporated into the SRS after technical validation.

# 26. Reliability and Recovery Testing

|Test ID|Scenario|Expected Result|
|---|---|---|
|TC-REL-001|Stop Core Service|Desktop displays controlled unavailable state|
|TC-REL-002|Restart Core Service|Application reconnects or provides recovery action|
|TC-REL-003|Stop PostgreSQL|Persistent operations fail safely|
|TC-REL-004|Restart PostgreSQL|Supported persistence operations recover|
|TC-REL-005|Stop crawler during active job|Job is not falsely marked completed|
|TC-REL-006|Restart crawler with lost temporary state|Interrupted job is identified|
|TC-REL-007|Stop AI service during request|Controlled failure is displayed|
|TC-REL-008|Simulate provider timeout|Manual functionality remains available|
|TC-REL-009|Close browser with intercepted request|Paused request lifecycle safely resolved|
|TC-REL-010|Fail database transaction|Partial state is not incorrectly committed|
|TC-REL-011|Retry job submission|Duplicate operation is prevented|
|TC-REL-012|Close application during operation|Supported cleanup and recovery occur|
|TC-REL-013|Exhaust configured storage allowance|Capture or persistence limits activate|
|TC-REL-014|Restart complete Compose environment|Persisted project information remains available|

# 27. Usability and Accessibility Testing

## 27.1 Usability Evaluation

The interface shall be evaluated for:

- Consistent module navigation
    
- Clear control labels
    
- Understandable error messages
    
- Visible operation status
    
- Accurate interception indicators
    
- Clear testing scope warnings
    
- Accessible project resource organization
    
- Understandable AI context approval
    
- Appropriate confirmation dialogs
    
- Efficient assessment workflows
    

## 27.2 Accessibility Evaluation

Tests shall evaluate:

- Keyboard navigation
    
- Visible focus indicators
    
- Form labels
    
- Text contrast
    
- Icon-only control descriptions
    
- Screen reader semantics where applicable
    
- Status information not conveyed solely through color
    
- Supported window dimensions
    

Automated accessibility tests shall supplement manual usability evaluation.

# 28. Compatibility Testing

|Area|Verification|
|---|---|
|Operating System|Supported desktop platforms|
|Electron|Selected Electron release|
|Chromium|Supported browser integration behavior|
|Go|Selected Go toolchain|
|PostgreSQL|Supported database version|
|Docker|Supported container runtime|
|Docker Compose|Supported orchestration environment|
|Display|Supported window sizes and scaling|
|Network|Local and explicitly authorized test destinations|

Windows is the initial development OS. MS-01 development baselines are Go 1.27.5,
Node.js 24.24.0 LTS, and stable Electron 45.8.2. Packaged release operating systems
remain pending design decisions and must be tested before distribution.

# 29. Deployment Testing

|Test ID|Scenario|Expected Result|
|---|---|---|
|TC-DEP-001|Build Core Service image|Build succeeds|
|TC-DEP-002|Build Crawler image|Build succeeds|
|TC-DEP-003|Build AI Agent image|Build succeeds|
|TC-DEP-004|Start Docker Compose environment|Required services initialize|
|TC-DEP-005|Execute database migrations|Compatible schema becomes available|
|TC-DEP-006|Validate service health checks|Actual readiness is represented|
|TC-DEP-007|Connect desktop to Core Service|Authenticated communication succeeds|
|TC-DEP-008|Inspect container networking|Required boundaries are maintained|
|TC-DEP-009|Restart deployment|Persistent data remains available|
|TC-DEP-010|Install packaged desktop application|Application starts on supported platform|

# 30. Test Coverage Strategy

## 30.1 Requirements Coverage

Every functional requirement shall have at least one associated verification scenario.

Every nonfunctional requirement shall have an associated test, measurement, inspection, or architectural review.

Security-critical requirements may require multiple complementary tests.

## 30.2 Proposed Code Coverage Targets

|Component|Initial Target|
|---|---|
|Core business logic|80%|
|Scope validation logic|90%|
|Crawler business logic|80%|
|AI context processing|80%|
|Backend controllers|75%|
|Repository implementations|75%|
|Frontend feature logic|70%|
|Overall backend|75%|

These percentages are proposed starting targets. They shall be refined according to actual code complexity, supported coverage metrics, and testing feasibility.

Coverage shall not replace meaningful verification of security-sensitive behavior.

## 30.3 Critical Behavior Coverage

The following behavior shall receive positive, negative, and boundary tests regardless of overall code coverage:

- Local API authentication
    
- Internal service authentication
    
- Project resource authorization
    
- Testing scope enforcement
    
- Redirect and destination validation
    
- Electron IPC restrictions
    
- Browser content isolation
    
- AI context approval
    
- Database integrity
    
- Resource limits
    
- Interception cleanup
    

# 31. Test Execution Frequency

|Test Category|Local|Pull Request|Main|Release|
|---|---|---|---|---|
|Unit|Yes|Yes|Yes|Yes|
|Component|Yes|Yes|Yes|Yes|
|API Contract|As needed|Relevant changes|Yes|Yes|
|Database Integration|As needed|Relevant changes|Yes|Yes|
|Service Integration|As needed|Relevant changes|Yes|Yes|
|Desktop E2E|As needed|Selected|Selected|Yes|
|Security Controls|As needed|Relevant changes|Yes|Yes|
|Performance|As needed|Selected|Selected|Yes|
|Accessibility|As needed|Relevant changes|Selected|Yes|
|DAST|Controlled|Optional|Optional|When established|
|Acceptance|As needed|Optional|Selected|Yes|
|Deployment|As needed|Relevant changes|Yes|Yes|

Execution frequency shall remain consistent with the DevSecOps Pipeline Design Specification.

# 32. Test Status Definitions

|Status|Meaning|
|---|---|
|Planned|Test scenario identified|
|Not Run|Implemented or available but not executed|
|Passed|Expected result verified|
|Failed|Expected result not achieved|
|Blocked|Test cannot execute due to a dependency or environment issue|
|Skipped|Intentionally excluded with documented reason|
|Retest|Corrective change requires verification|
|Not Applicable|Test does not apply to implemented functionality|

A skipped or blocked test shall not be represented as passed.

# 33. Defect Management

## 33.1 Defect Record

|Attribute|Description|
|---|---|
|Defect ID|Unique identifier|
|Title|Defect summary|
|Component|Affected component|
|Requirement|Associated requirement|
|Test Case|Associated failed test|
|Severity|Impact of defect|
|Priority|Remediation urgency|
|Environment|Test environment|
|Preconditions|Required initial conditions|
|Reproduction Steps|Actions necessary to reproduce|
|Expected Result|Required behavior|
|Actual Result|Observed behavior|
|Evidence|Sanitized diagnostic information|
|Status|Current remediation state|

## 33.2 Defect Severity

|Severity|Description|
|---|---|
|Critical|Security boundary failure, major data compromise, or unusable critical system|
|High|Major feature failure or serious security weakness|
|Medium|Partial functionality failure with meaningful impact|
|Low|Minor defect or limited usability issue|
|Informational|Improvement or observation|

Defect severity shall remain distinct from remediation priority.

## 33.3 Defect Lifecycle

1. Identified
    
2. Recorded
    
3. Under Review
    
4. Confirmed
    
5. Assigned for Remediation
    
6. In Progress
    
7. Resolved
    
8. Retested
    
9. Closed
    

Defects may be reopened when corrective changes do not resolve the observed behavior.

GitHub Issues may be utilized for non-sensitive defects.

Sensitive security defects shall utilize appropriately restricted reporting.

# 34. Proposed Test Directory Structure

```
Blackout/
├── services/
│   ├── core/
│   │   ├── internal/
│   │   │   ├── controller/
│   │   │   │   ├── project.go
│   │   │   │   └── project_test.go
│   │   │   ├── service/
│   │   │   │   ├── project.go
│   │   │   │   └── project_test.go
│   │   │   └── repository/
│   │   │       ├── project.go
│   │   │       └── project_test.go
│   │   └── tests/
│   │       └── integration/
│   ├── crawler/
│   │   ├── internal/
│   │   └── tests/
│   │       └── integration/
│   └── ai-agent/
│       ├── internal/
│       └── tests/
│           └── integration/
├── desktop/
│   ├── src/
│   └── tests/
│       ├── integration/
│       └── e2e/
├── tests/
│   ├── contract/
│   ├── integration/
│   ├── security/
│   ├── performance/
│   ├── e2e/
│   └── fixtures/
├── docs/
│   └── development/
│       ├── testing-plan.md
│       └── requirements-traceability.md
└── compose.test.yaml
```

Unit tests shall generally remain alongside the corresponding implementation.

Service integration and system-level tests shall remain within appropriately scoped test directories.

# 35. Test Implementation Standards

- Maintain descriptive test names.
    
- Follow Arrange, Act, Assert where appropriate.
    
- Keep tests focused on defined behavior.
    
- Prefer deterministic test data.
    
- Avoid unnecessary network dependencies.
    
- Avoid arbitrary timing-based assertions.
    
- Use controlled synchronization for asynchronous tests.
    
- Clean up temporary resources.
    
- Do not share mutable state unnecessarily.
    
- Use table-driven tests for repeated input scenarios.
    
- Avoid excessive mocking of simple components.
    
- Use real PostgreSQL for database-specific behavior.
    
- Use mock AI providers for normal automated tests.
    
- Record meaningful failure information.
    
- Exclude sensitive information from test output.
    

# 36. Entry and Exit Criteria

## 36.1 Feature Testing Entry Criteria

- Relevant requirements are identified.
    
- Expected behavior is established.
    
- Required dependencies are available.
    
- Applicable test data exists.
    
- Necessary security controls are identified.
    

## 36.2 Feature Completion Criteria

A feature may be considered complete when:

- Functional implementation is available.
    
- Applicable requirements have corresponding tests.
    
- Required tests pass.
    
- Error and boundary behavior are verified.
    
- Applicable security controls are verified.
    
- API and frontend contracts are consistent.
    
- Relevant documentation is updated.
    
- Blocking defects are resolved.
    
- Applicable CI checks pass.
    

## 36.3 MVP Release Exit Criteria

Before Blackout v1.0 release:

- All mandatory functional requirements are verified.
    
- All applicable nonfunctional requirements are evaluated against approved criteria.
    
- Required unit tests pass.
    
- Required integration tests pass.
    
- Required API and IPC contract tests pass.
    
- Required end-to-end workflows pass.
    
- Browser isolation tests pass.
    
- Scope enforcement tests pass.
    
- AI context approval tests pass.
    
- Database integrity tests pass.
    
- Required security scans complete successfully.
    
- Critical defects are resolved.
    
- High-severity findings receive documented treatment.
    
- Performance acceptance criteria are evaluated.
    
- Deployment testing passes on supported platforms.
    
- Remaining defects and accepted risks are documented.
    

# 37. Test Reporting

Test reports shall provide:

- Total planned tests
    
- Total implemented tests
    
- Executed tests
    
- Passed tests
    
- Failed tests
    
- Blocked tests
    
- Skipped tests
    
- Requirements coverage
    
- Code coverage
    
- Security control verification
    
- Open defects
    
- Remaining risks
    

## 37.1 Pass Rate

Pass Rate = Passed Tests / (Passed Tests + Failed Tests) × 100

Blocked, skipped, and not-run tests shall be reported separately.

A 100% pass rate does not establish complete verification if required tests remain unexecuted.

## 37.2 Requirements Mapping Coverage

Mapping Coverage = Requirements with Associated Verification / Total Applicable Requirements × 100

## 37.3 Verified Requirements Coverage

Verified Coverage = Requirements Meeting Applicable Acceptance Criteria / Total Applicable Requirements × 100

Mapped requirements shall not be represented as verified requirements until verification has been completed successfully.

# 38. Testing Implementation Roadmap

## MS-01 — Secure Workspace Foundation

- Test project creation, opening, renaming, deletion, and persistence.
    
- Test target ownership and cross-project access rejection.
    
- Test initial scope-rule validation and deny-by-default behavior.
    
- Test Core Service API contracts, database migrations, and safe errors.
    
- Test the initial Electron workspace and trusted renderer boundary.
    

## Phase 1 — Development Foundation

- Establish Go testing.
    
- Establish frontend testing.
    
- Establish test directory conventions.
    
- Configure basic CI execution.
    
- Establish controlled test fixtures.
    

## Phase 2 — Core and Database

- Implement project service tests.
    
- Implement Gin controller tests.
    
- Implement GORM repository tests.
    
- Implement database migration tests.
    
- Implement project ownership tests.
    

## Phase 3 — Browser and Scope

- Implement browser navigation tests.
    
- Implement Electron IPC tests.
    
- Implement project session isolation tests.
    
- Implement scope policy tests.
    
- Implement protected destination tests.
    

## Phase 4 — HTTP Studio

- Implement HTTP capture tests.
    
- Implement request and response representation tests.
    
- Implement manual HTTP execution tests.
    
- Implement interception tests.
    
- Implement replay and history tests.
    

## Phase 5 — Crawler

- Implement parser and discovery tests.
    
- Implement job lifecycle tests.
    
- Implement scope enforcement tests.
    
- Implement resource limit tests.
    
- Implement cancellation tests.
    
- Implement Core and Crawler integration tests.
    

## Phase 6 — AI Agent

- Implement mock provider tests.
    
- Implement context approval tests.
    
- Implement sensitive information protection tests.
    
- Implement prompt injection security evaluations.
    
- Implement Core and AI integration tests.
    

## Phase 7 — System Validation

- Execute complete end-to-end workflows.
    
- Execute security control verification.
    
- Evaluate performance and reliability.
    
- Evaluate deployment compatibility.
    
- Resolve blocking defects.
    
- Complete MVP acceptance testing.
    

# 39. Test Design Decisions

|Decision ID|Decision|Status|
|---|---|---|
|TEST-DD-001|Utilize risk-based testing|Proposed|
|TEST-DD-002|Utilize Go native testing tools|Selected for MS-01|
|TEST-DD-003|Utilize httptest for HTTP testing|Selected for MS-01|
|TEST-DD-004|Utilize real PostgreSQL for repository integration tests|Selected approach|
|TEST-DD-005|Utilize controlled target fixtures|Selected approach|
|TEST-DD-006|Utilize mock AI providers during normal CI|Selected approach|
|TEST-DD-007|Utilize Vitest for frontend unit testing|Selected for MS-01|
|TEST-DD-008|Utilize React Testing Library|Selected for MS-01|
|TEST-DD-009|Utilize Playwright for desktop integration testing|Proposed — pending validation|
|TEST-DD-010|Maintain requirements traceability|Selected approach|
|TEST-DD-011|Utilize GitHub Actions for automated execution|Selected|
|TEST-DD-012|Maintain separate test and assessment data|Selected approach|
|TEST-DD-013|Introduce security tests alongside functionality|Selected approach|
|TEST-DD-014|Establish measurable performance targets|Proposed|
|TEST-DD-015|Utilize incremental test implementation|Selected approach|

# 40. Pending Testing Decisions

- Later-stage frontend integration and desktop testing libraries
    
- Final Electron testing configuration
    
- Test framework dependency versions
    
- Database integration testing tooling
    
- OpenAPI contract testing tools
    
- Performance benchmark environment
    
- Final code coverage thresholds
    
- Final performance requirements
    
- Maximum HTTP body sizes
    
- Default crawler limits
    
- Supported browser instrumentation coverage
    
- Supported operating systems
    
- AI evaluation dataset
    
- AI evaluation acceptance criteria
    
- Test report retention
    
- DAST configuration
    
- Automated test evidence format
    
- Future requirements changes and their verification impact
    

# 41. Requirements Verification Summary

|Requirement Category|Requirements|Planned Mapping|Verified|
|---|---|---|---|
|M01 — Project and Workspace|7|7|0|
|M02 — Integrated Browser|7|7|0|
|M03 — HTTP Studio|21|21|0|
|M04 — Target Scope|7|7|0|
|M05 — Crawler and Sitemap|8|8|0|
|M06 — AI Security Agent|9|9|0|
|Functional Requirements Total|59|59|0|
|Nonfunctional Requirements Total|24|24|0|
|Overall Requirements|83|83|0|

Initial planned requirements mapping coverage: 100%.

Actual verified requirements coverage: 0%.

This matrix does not represent executed tests or completed software verification.

Requirement additions and changes shall be reflected in this matrix before release.

# 42. Review Notes

- Functional tests to add:
    
- Nonfunctional tests to add:
    
- Security tests to add:
    
- Test environment changes:
    
- Testing tool changes:
    
- Performance threshold modifications:
    
- Coverage target modifications:
    
- Acceptance criteria changes:
    
- Requirements traceability corrections:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
