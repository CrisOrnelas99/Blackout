# BLACKOUT — DevSecOps Pipeline Design Specification
![[download 7.svg]]

![[download 8.svg]]

**Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Status:** DevSecOps Planning and Design  
**Repository Strategy:** Monorepo  
**CI/CD Platform:** GitHub Actions  
**Deployment Architecture:** Local-First, Docker Compose  
**Development Methodology:** Incremental, Risk-Driven Development

**Related Documents:**

- Software Requirements Specification
    
- Software Design Document
    
- Use Case Specification
    
- Database Design Specification
    
- API Design Specification
    
- Frontend Design Specification
    
- Repository and Code Architecture Specification
    
- Threat Model and Security Design Specification
    

---

# 1. DevSecOps Overview

Blackout will incorporate DevSecOps practices throughout its software development lifecycle.

Security validation, automated testing, dependency management, and infrastructure security will be integrated into development and delivery workflows rather than performed exclusively before release.

The DevSecOps environment will support the independent development, testing, and building of Blackout's desktop application and backend services.

GitHub Actions will provide the initial continuous integration and continuous delivery environment.

The initial release will prioritize manageable automation rather than complex enterprise deployment infrastructure.

# 2. DevSecOps Objectives

- Automate source code validation.
    
- Maintain consistent development standards.
    
- Identify security vulnerabilities early.
    
- Detect accidentally committed secrets.
    
- Validate application dependencies.
    
- Validate backend service communication.
    
- Maintain database schema integrity.
    
- Identify vulnerable container images.
    
- Protect CI/CD credentials.
    
- Maintain traceable build and release processes.
    
- Prevent broken or unsafe changes from entering the main branch.
    
- Support independent service builds.
    
- Maintain repeatable local deployment.
    
- Reduce manual development overhead.
    
- Support future architectural expansion.
    

# 3. Pipeline Scope

## 3.1 Application Components

|Component|Technology|Pipeline Responsibilities|
|---|---|---|
|Desktop Application|Electron, React, TypeScript|Validation, testing, packaging|
|Core Service|Go, Gin, GORM|Validation, testing, build, container scanning|
|Crawler Microservice|Go, Gin|Validation, testing, build, container scanning|
|AI Agent Microservice|Go, Gin|Validation, testing, build, container scanning|
|Database|PostgreSQL|Migration and integrity testing|
|API Contracts|OpenAPI|Schema and compatibility validation|
|Infrastructure|Docker Compose|Configuration and deployment validation|
|Repository|GitHub|Source control and security monitoring|

## 3.2 Initial Scope Limitations

The initial DevSecOps environment will not require:

- Kubernetes
    
- Cloud deployment infrastructure
    
- Terraform
    
- Distributed build infrastructure
    
- Enterprise secrets management platforms
    
- Service mesh infrastructure
    
- Continuous production deployment
    
- Advanced centralized observability
    
- Commercial security orchestration platforms
    

These technologies may be reconsidered when future deployment requirements justify their introduction.

# 4. DevSecOps Lifecycle

|Phase|Responsibility|
|---|---|
|Plan|Define requirements, risks, and development tasks|
|Code|Implement functionality using secure coding practices|
|Validate|Perform formatting, linting, and structural validation|
|Test|Execute automated software tests|
|Scan|Perform application and dependency security analysis|
|Build|Compile applications and create container images|
|Integrate|Validate communication between system components|
|Release|Prepare validated application artifacts|
|Deploy|Execute controlled local deployment|
|Monitor|Review vulnerabilities, failures, and security findings|
|Improve|Resolve identified defects and refine controls|

Security activities shall occur throughout the lifecycle.

# 5. Technology and Tool Selection

## 5.1 Core DevSecOps Technologies

|Technology|Responsibility|
|---|---|
|Git|Source code version control|
|GitHub|Repository and development management|
|GitHub Actions|CI/CD automation|
|Docker|Backend container builds|
|Docker Compose|Local deployment and integration testing|
|GitHub Container Registry|Proposed container image distribution|
|GitHub Releases|Proposed application artifact distribution|

## 5.2 Code Quality Tools

|Tool|Responsibility|Component|
|---|---|---|
|gofmt|Go source formatting|All Go services|
|go vet|Go static correctness checks|All Go services|
|golangci-lint|Additional Go linting|All Go services|
|ESLint|TypeScript and React linting|Desktop|
|Prettier|Frontend formatting|Desktop|
|TypeScript Compiler|Type checking|Desktop|
|actionlint|GitHub Actions workflow validation|Infrastructure|

## 5.3 Security Testing Tools

|Tool|Security Category|Responsibility|
|---|---|---|
|Semgrep|SAST|Identify insecure source code patterns|
|govulncheck|SCA|Identify known Go vulnerabilities and relevant code usage|
|npm audit|SCA|Identify known npm dependency vulnerabilities|
|Gitleaks|Secrets Detection|Identify exposed credentials|
|Trivy|Container Security|Scan container images and dependencies|
|Trivy|Configuration Security|Identify supported infrastructure misconfigurations|
|Dependabot|Dependency Management|Monitor and propose dependency updates|
|OWASP ZAP|DAST|Test running Blackout HTTP APIs in controlled environments|
|Syft or Trivy|SBOM|Generate software component inventories|
|Cosign|Artifact Signing|Proposed future container signing|

## 5.4 Software Testing Tools

|Tool|Responsibility|
|---|---|
|Go testing package|Backend unit and integration testing|
|Go race detector|Detect supported concurrency-related data races|
|Gin and httptest|HTTP controller and API testing|
|PostgreSQL test container|Repository and database testing|
|Vitest|Proposed frontend unit testing|
|React Testing Library|Proposed React component testing|
|Playwright|Proposed desktop end-to-end testing|

Additional tools shall be introduced only when justified by development requirements.

# 6. Version Control Strategy

## 6.1 Branch Organization

|Branch|Responsibility|
|---|---|
|main|Stable integrated source code|
|feature/*|New functionality|
|fix/*|Defect resolution|
|refactor/*|Internal code improvements|
|security/*|Security-related changes|
|docs/*|Documentation updates|
|ci/*|Pipeline and infrastructure changes|

A permanent development branch is not required for the initial solo development workflow.

## 6.2 Development Workflow

1. Identify a development task or issue.
    
2. Create an appropriate development branch.
    
3. Implement the required changes.
    
4. Execute applicable local validation.
    
5. Commit the changes.
    
6. Push the development branch.
    
7. Create a pull request.
    
8. Execute automated CI and security workflows.
    
9. Review automated findings.
    
10. Resolve blocking issues.
    
11. Merge validated changes into main.
    

## 6.3 Main Branch Protection

The main branch should require:

- Successful required CI checks.
    
- Successful mandatory security checks.
    
- Resolution of applicable blocking findings.
    
- Controlled modification of workflow files.
    
- Prevention of unauthorized force pushes.
    
- Pull request-based changes where practical.
    

Mandatory independent reviewer approval is not required during solo development.

# 7. Pipeline Architecture

## 7.1 Pipeline Strategy

Blackout will utilize component-specific validation workflows combined with shared repository security and system integration workflows.

Each independently running service will support separate builds and tests.

Shared changes affecting API contracts, database migrations, infrastructure, or communication interfaces shall trigger relevant dependent component validation.

## 7.2 Repository Workflow Structure

```
.github/
├── workflows/
│   ├── core-ci.yml
│   ├── crawler-ci.yml
│   ├── ai-agent-ci.yml
│   ├── desktop-ci.yml
│   ├── security.yml
│   ├── integration-ci.yml
│   └── release.yml
├── ISSUE_TEMPLATE/
├── pull_request_template.md
└── dependabot.yml
```

The workflow structure represents the anticipated mature MVP pipeline.

The initial implementation may combine related checks into fewer workflows.

## 7.3 Workflow Responsibilities

|Workflow|Responsibility|
|---|---|
|core-ci|Core Service validation and testing|
|crawler-ci|Crawler Microservice validation and testing|
|ai-agent-ci|AI Agent Microservice validation and testing|
|desktop-ci|React, TypeScript, and Electron validation|
|security|Repository-wide security scanning|
|integration-ci|Database, API, and service integration testing|
|release|Controlled application and container artifact preparation|

# 8. Workflow Triggers

|Trigger|Intended Operations|
|---|---|
|Pull request|Relevant CI, security, and integration checks|
|Push to main|Integrated application validation|
|Version tag|Release artifact validation and preparation|
|Scheduled execution|Dependency and container vulnerability monitoring|
|Manual execution|Controlled testing, scanning, or release operations|

## 8.1 Path-Based Validation

|Changed Path|Relevant Workflow|
|---|---|
|api/**|Core CI|
|crawler/**|Crawler CI|
|ai-agent/**|AI Agent CI|
|desktop/**|Desktop CI|
|api/migrations/**|Core CI and integration CI|
|infrastructure/**|Infrastructure and integration validation|
|compose.yaml|Integration and infrastructure validation|
|.github/workflows/**|Workflow validation and affected CI checks|
|docs/**|Documentation validation, where configured|

The initial MS01-E0 validation is one GitHub Actions workflow triggered by pull
requests targeting `main`, pushes to `main`, and manual dispatch. It has separate
API, desktop, and security jobs. Jobs use `contents: read`; third-party actions are
pinned to full commit SHAs. The workflow may build and test the API and desktop but
does not upload build or SARIF artifacts, publish images, or require production
credentials.

The initial security job runs Gitleaks, `govulncheck`, and `npm audit`. Any detected
secret blocks the workflow. `govulncheck` blocks on reported reachable Go
vulnerabilities. `npm audit` blocks high and critical findings. Medium and low
findings are reported for review without blocking. Add Trivy image scanning when
the API image is available; high and critical image findings block, while medium
and low findings are reported. Semgrep and Dependabot are deferred from the initial
E0 workflow.

Repository-wide security scanning shall account for changes outside component-specific directories.

Required GitHub status checks shall be configured so path-filtered workflows do not leave pull requests permanently blocked.

# 9. Core Service CI Pipeline

## 9.1 Target Component

Technology: Go, Gin, GORM, PostgreSQL

Source Directory: api/

## 9.2 Pipeline Stages

|Stage|Operation|
|---|---|
|Checkout|Retrieve source code|
|Setup|Initialize the approved Go toolchain|
|Dependencies|Download and verify Go modules|
|Formatting|Validate gofmt compliance|
|Static Checks|Execute go vet|
|Linting|Execute configured Go linting|
|Unit Tests|Validate isolated application logic|
|Vulnerability Analysis|Execute govulncheck|
|Database Tests|Validate repository operations|
|API Tests|Validate Gin endpoints|
|Build|Compile Core Service|
|Container Build|Create Core Service image|
|Container Scan|Scan resulting image|

## 9.3 Representative Commands

```
go mod download
go mod verify
go vet ./...
go test ./...
go build .
govulncheck ./...
```

Formatting validation shall detect improperly formatted files without silently modifying CI source code.

The Go race detector may be executed in a supported test environment:

```
go test -race ./...
```

## 9.4 Testing Responsibilities

- Controller request and response handling
    
- DTO validation
    
- Service business logic
    
- Project resource authorization
    
- Testing scope enforcement
    
- GORM repository operations
    
- PostgreSQL constraints
    
- Database transaction integrity
    
- Microservice client communication
    
- Application error handling
    

# 10. Crawler Microservice CI Pipeline

## 10.1 Target Component

Technology: Go, Gin

Source Directory: crawler/

## 10.2 Pipeline Stages

- Initialize Go environment.
    
- Download and verify dependencies.
    
- Validate source formatting.
    
- Execute static analysis and linting.
    
- Execute crawler unit tests.
    
- Execute concurrency and cancellation tests.
    
- Execute testing scope validation tests.
    
- Execute vulnerability analysis.
    
- Build the service binary.
    
- Build the crawler container image.
    
- Scan the resulting container image.
    

## 10.3 Testing Responsibilities

- Crawl job lifecycle
    
- HTML parsing
    
- Link discovery
    
- URL normalization
    
- Scope enforcement
    
- Redirect validation
    
- Destination validation
    
- Duplicate resource detection
    
- Execution limits
    
- Context cancellation
    
- Concurrent worker safety
    
- Temporary job state management
    
- Malformed and oversized content handling
    

Crawler integration tests shall utilize controlled test applications.

The CI pipeline shall not crawl arbitrary public websites.

# 11. AI Agent Microservice CI Pipeline

## 11.1 Target Component

Technology: Go, Gin, External AI Provider API

Source Directory: ai-agent/

## 11.2 Pipeline Stages

- Initialize Go environment.
    
- Download and verify dependencies.
    
- Validate source formatting.
    
- Execute static analysis and linting.
    
- Execute AI service unit tests.
    
- Validate context processing.
    
- Validate provider client behavior.
    
- Execute vulnerability analysis.
    
- Build the service binary.
    
- Build the AI Agent container image.
    
- Scan the resulting container image.
    

## 11.3 Testing Responsibilities

- AI request validation
    
- Approved context processing
    
- Sensitive information handling
    
- Prompt construction
    
- Provider abstraction
    
- Response parsing
    
- Operation timeouts
    
- External provider failures
    
- Context size limitations
    
- AI capability restrictions
    

## 11.4 AI Testing Strategy

Automated CI tests shall utilize mock AI provider implementations by default.

Mock providers will simulate:

- Successful responses
    
- Invalid responses
    
- Provider unavailability
    
- Request timeouts
    
- Rate limits
    
- Oversized responses
    

Live AI integration tests may be executed through controlled manual workflows.

Normal pull request workflows shall not require paid AI provider access or expose real provider credentials.

# 12. Desktop Application CI Pipeline

## 12.1 Target Component

Technology: Electron, React, TypeScript, Chromium

Source Directory: desktop/

## 12.2 Pipeline Stages

|Stage|Operation|
|---|---|
|Checkout|Retrieve source code|
|Setup|Initialize approved Node.js environment|
|Dependencies|Install locked npm dependencies|
|Formatting|Validate frontend formatting|
|Linting|Execute ESLint|
|Type Checking|Validate TypeScript|
|Unit Tests|Validate frontend functionality|
|Component Tests|Validate React components|
|Security Analysis|Scan source and dependencies|
|Build|Build Electron and React application|
|Desktop Tests|Execute supported Electron integration tests|
|Packaging|Prepare platform-specific artifacts when required|

## 12.3 Representative Commands

```
npm ci
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

The npm scripts shall be defined within the desktop package.json file.

Dependency auditing may utilize:

```
npm audit
```

## 12.4 Testing Responsibilities

- React component behavior
    
- Frontend state management
    
- API communication
    
- Electron IPC contracts
    
- Browser navigation
    
- Network capture state
    
- Request interception state
    
- Workspace interactions
    
- Project isolation
    
- Untrusted content rendering
    
- Backend failure handling
    

Electron integration tests may require a suitable graphical environment.

Native operating system runners shall be introduced according to supported application platforms.

# 13. Static Application Security Testing

## 13.1 SAST Overview

Static Application Security Testing shall examine Blackout's source code without requiring the complete system to be running.

Semgrep is the proposed initial SAST tool.

## 13.2 Scanning Scope

- Go source code
    
- TypeScript source code
    
- React components
    
- Electron Main Process
    
- Electron preload interfaces
    
- API controllers
    
- Service authentication logic
    
- GORM query construction
    
- Configuration files
    
- GitHub Actions workflows
    

## 13.3 Security Detection Categories

|Category|Example Concern|
|---|---|
|Injection|Unsafe SQL or command construction|
|Authentication|Missing authentication checks|
|Cryptography|Insecure cryptographic usage|
|Secrets|Hardcoded credentials|
|Input Validation|Unsafe handling of external data|
|Electron Security|Privileged or unsafe renderer configuration|
|Frontend Security|Unsafe HTML rendering|
|HTTP Security|Insecure network communication|
|Workflow Security|Unsafe CI/CD execution patterns|

## 13.4 Project-Specific Rules

Custom Semgrep rules may eventually identify architecture-specific security violations.

Potential rules include:

- GORM access outside repository or database packages.
    
- Unrestricted Electron IPC exposure.
    
- Unsafe Electron security configuration.
    
- Direct use of privileged APIs from renderer components.
    
- Unsafe dynamic SQL construction.
    
- Hardcoded application credentials.
    

Custom rules shall be validated to avoid excessive false positives.

SAST results shall supplement rather than replace code review and security testing.

# 14. Software Composition Analysis

## 14.1 SCA Overview

Software Composition Analysis shall identify known vulnerabilities within Blackout's third-party dependencies.

## 14.2 Dependency Ecosystems

|Ecosystem|Dependency Files|Proposed Tools|
|---|---|---|
|Go|go.mod, go.sum|govulncheck, Dependabot|
|npm|package.json, package-lock.json|npm audit, Dependabot|
|Docker|Dockerfiles and base images|Trivy, Dependabot|
|GitHub Actions|Workflow definitions|Dependabot and workflow review|

## 14.3 Go Vulnerability Management

govulncheck shall analyze Go dependencies and relevant vulnerable code usage.

Each Go service shall be evaluated independently.

Known vulnerable dependencies shall be reviewed according to their actual application exposure and available remediation.

## 14.4 npm Vulnerability Management

npm dependency scanning shall evaluate:

- Electron dependencies
    
- React dependencies
    
- Frontend build dependencies
    
- Development dependencies
    
- Transitive dependencies
    

Runtime and development vulnerabilities shall both be evaluated, with remediation priority based on their security impact.

## 14.5 Dependency Update Policy

- Maintain version-controlled dependency manifests.
    
- Maintain Go checksum and npm lock files.
    
- Review dependency updates before merging.
    
- Avoid unnecessary dependency installation.
    
- Prioritize security updates.
    
- Verify build and test compatibility after updates.
    
- Avoid blindly applying breaking automated upgrades.
    

# 15. Secrets Detection

## 15.1 Secret Categories

Secrets may include:

- AI provider API keys
    
- PostgreSQL credentials
    
- Service authentication tokens
    
- GitHub credentials
    
- Private signing keys
    
- Registry credentials
    
- Development environment secrets
    

## 15.2 Detection Tool

Gitleaks is the proposed initial secrets detection tool.

## 15.3 Detection Locations

- Source code
    
- Configuration files
    
- Environment files
    
- Git commits
    
- Git history
    
- Documentation
    
- Dockerfiles
    
- CI/CD workflows
    

## 15.4 Detection Policy

Confirmed secret exposures shall block integration until appropriately addressed.

If an actual credential is exposed:

1. Revoke or rotate the credential.
    
2. Remove the exposed value from active source code.
    
3. Evaluate whether Git history cleanup is necessary.
    
4. Review possible unauthorized usage.
    
5. Update configuration and security controls.
    
6. Re-execute secrets detection.
    

Removing a credential from a new commit shall not be considered sufficient if it remains valid.

## 15.5 Local Prevention

Optional local Git hooks may provide early secrets detection.

CI scanning shall remain mandatory because local hooks can be bypassed.

# 16. Container Security

## 16.1 Container Scope

|Container|Purpose|
|---|---|
|blackout-core|Central backend functionality|
|blackout-crawler|Application discovery|
|blackout-ai|AI-assisted analysis|
|blackout-db|PostgreSQL persistence|

## 16.2 Container Build Standards

- Utilize maintained base images.
    
- Utilize controlled image versions.
    
- Prefer minimal runtime images.
    
- Utilize multi-stage builds for Go services.
    
- Avoid embedding application secrets.
    
- Run backend processes with restricted privileges.
    
- Avoid unnecessary runtime dependencies.
    
- Maintain service-specific Dockerfiles.
    
- Include appropriate .dockerignore configurations.
    

## 16.3 Container Scanning

Trivy is selected to scan the MS-01 API image once the image build is available.
Container scanning for the crawler and AI Agent will be added with those later
milestones.

Scanning shall evaluate:

- Operating system package vulnerabilities
    
- Supported application dependencies
    
- Known vulnerable runtime components
    
- Container image secrets where configured
    
- Supported image configuration concerns
    

The PostgreSQL image shall also receive vulnerability assessment even though Blackout does not build PostgreSQL itself.

## 16.4 Runtime Configuration Validation

Container security testing shall verify:

- No unnecessary privileged execution
    
- No unnecessary Docker socket access
    
- Restricted host filesystem mounts
    
- Restricted exposed ports
    
- Appropriate resource limits
    
- Protected runtime configuration
    
- Private backend service communication
    
- Persistent database volume configuration
    

Static container scanning does not replace runtime security testing.

# 17. Dynamic Application Security Testing

## 17.1 DAST Overview

Dynamic Application Security Testing shall evaluate supported Blackout HTTP interfaces while the application is running.

OWASP ZAP is a proposed DAST tool for Blackout's own backend APIs.

## 17.2 Initial DAST Targets

- Core Service API
    
- Crawler Microservice API
    
- AI Agent Microservice API
    

Private APIs shall be tested within an isolated environment using appropriately scoped test authentication.

## 17.3 DAST Security Rules

- Use isolated test environments.
    
- Use synthetic assessment projects and credentials.
    
- Avoid scanning production or third-party applications.
    
- Use controlled target fixtures.
    
- Restrict scanner network access.
    
- Prevent unintentional execution of external HTTP operations.
    
- Mock external AI provider communication.
    
- Destroy disposable test resources after execution.
    

Blackout contains APIs that intentionally perform outbound network operations. DAST configurations shall account for these endpoints and prevent unintended external requests.

## 17.4 DAST Execution Strategy

Passive or baseline security scanning may be introduced first.

More comprehensive active API scanning may be introduced after authentication, scope enforcement, and test isolation have been validated.

DAST will not replace Electron-specific security tests.

# 18. Database Migration Pipeline

## 18.1 Migration Validation

PostgreSQL schema changes shall utilize version-controlled migrations.

CI shall verify that migrations:

- Execute successfully against a clean database.
    
- Maintain required constraints.
    
- Maintain foreign key relationships.
    
- Preserve expected data integrity.
    
- Remain compatible with GORM models.
    
- Support upgrading from applicable previous schemas.
    

## 18.2 Database Test Environment

Database integration tests shall use a dedicated disposable PostgreSQL instance.

Test databases shall not contain actual assessment information.

## 18.3 Migration Testing Process

1. Start the test PostgreSQL instance.
    
2. Wait for database readiness.
    
3. Apply schema migrations.
    
4. Load controlled test fixtures.
    
5. Execute repository integration tests.
    
6. Execute database integrity tests.
    
7. Evaluate supported rollback or recovery behavior.
    
8. Remove temporary database resources.
    

Production database credentials shall not be required for CI.

# 19. API Contract Validation

## 19.1 Contract Scope

```
contracts/
├── openapi/
│   ├── core.yaml
│   ├── crawler.yaml
│   └── ai-agent.yaml
└── ipc/
    └── desktop-ipc.md
```

## 19.2 Contract Validation Responsibilities

- Validate OpenAPI document structure.
    
- Validate supported request schemas.
    
- Validate supported response schemas.
    
- Validate required attributes.
    
- Validate expected HTTP status codes.
    
- Validate error representations.
    
- Identify unintended breaking API changes.
    
- Maintain consistency between Go and TypeScript DTOs.
    

## 19.3 Microservice Compatibility

Changes to the Crawler or AI API shall trigger relevant Core Service contract tests.

Changes to the Core Service API shall trigger relevant desktop communication tests.

Changes to Electron IPC contracts shall trigger corresponding desktop integration tests.

Specific contract validation tools remain pending.

# 20. System Integration Pipeline

## 20.1 Integration Environment

A temporary Docker Compose environment will be used to validate backend integration.

The environment may contain:

- Core Service
    
- Crawler Microservice
    
- AI Agent Microservice
    
- PostgreSQL
    
- Mock AI provider
    
- Controlled target web application
    

## 20.2 Integration Configuration

```
compose.yaml
compose.test.yaml
```

The test configuration shall utilize isolated networks, test credentials, temporary database volumes, and controlled external dependencies.

## 20.3 Integration Pipeline Sequence

1. Build the required backend services.
    
2. Initialize the test Compose environment.
    
3. Start PostgreSQL.
    
4. Apply database migrations.
    
5. Start backend services.
    
6. Verify service readiness.
    
7. Start controlled target fixtures.
    
8. Execute API contract tests.
    
9. Execute cross-service integration tests.
    
10. Execute applicable security tests.
    
11. Collect sanitized test results.
    
12. Shut down the test environment.
    
13. Remove disposable test resources.
    

## 20.4 Integration Test Scenarios

|Scenario|Expected Result|
|---|---|
|Create project|Project persisted successfully|
|Configure testing scope|Scope stored and applied|
|Execute authorized HTTP request|Response returned|
|Execute unauthorized request|Operation rejected|
|Initiate crawl|Crawler accepts authorized job|
|Cancel crawl|Job stops safely|
|Retrieve discovered resources|Results associated with correct project|
|Submit AI context|Only approved data processed|
|Stop crawler service|Manual HTTP operations remain available|
|Stop AI service|Manual assessment functionality remains available|
|Database becomes unavailable|Persistent operations fail safely|
|Submit unauthorized service request|Request rejected|

Cleanup shall execute even when tests fail.

# 21. Security Gates

## 21.1 Mandatory Build Gates

The following checks shall block integration when applicable:

|Gate|Failure Condition|
|---|---|
|Compilation|Application does not build|
|Formatting|Required formatting checks fail|
|Linting|Mandatory linting rules fail|
|Unit Testing|Required unit tests fail|
|Integration Testing|Required component interactions fail|
|Contract Validation|Required API contracts are invalid|
|Secrets Detection|Confirmed unapproved secrets detected|
|Security Control Testing|Required security controls fail|
|Security Scanning|Blocking security findings remain unresolved|

## 21.2 Proposed Vulnerability Policy

|Severity|Proposed Treatment|
|---|---|
|Critical|Block release unless formally assessed as non-applicable or safely addressed|
|High|Require remediation or documented risk exception|
|Medium|Create remediation task and evaluate release impact|
|Low|Track and address according to development priorities|
|Informational|Review when relevant|

Scanner severity shall not be treated as the sole determinant of actual application risk.

Reachability, exposure, exploitability, available fixes, compensating controls, and the threat model shall influence remediation decisions.

## 21.3 Security Tool Failures

Mandatory security checks shall not silently pass when scanning tools fail to execute.

Infrastructure failures and unavailable vulnerability databases shall remain distinguishable from clean scan results.

A failed mandatory scan shall require resolution or an explicitly documented exception.

## 21.4 Security Exceptions

Exceptions shall document:

- Finding identifier
    
- Affected component
    
- Severity
    
- Technical justification
    
- Application exposure
    
- Compensating controls
    
- Risk acceptance decision
    
- Remediation plan
    
- Review or expiration date
    

Permanent unrestricted vulnerability suppressions shall be avoided.

# 22. Security Finding Management

## 22.1 Finding Lifecycle

- Identified
    
- Under Review
    
- Confirmed
    
- Remediation Planned
    
- In Progress
    
- Resolved
    
- Verified
    
- Accepted
    
- Closed
    

## 22.2 Finding Categories

- Source code vulnerabilities
    
- Dependency vulnerabilities
    
- Container vulnerabilities
    
- Exposed secrets
    
- Infrastructure misconfigurations
    
- API security weaknesses
    
- Security control failures
    

## 22.3 Finding Tracking

GitHub Issues may be used to track non-sensitive remediation tasks.

Sensitive vulnerability details shall utilize an appropriately restricted reporting mechanism rather than public issues.

Each finding should identify:

|Attribute|Description|
|---|---|
|Finding ID|Unique security finding identifier|
|Component|Affected application or service|
|Source|Scanner or manual assessment|
|Severity|Assessed security severity|
|Description|Identified concern|
|Remediation|Required corrective action|
|Status|Current remediation state|
|References|Applicable advisory or threat model reference|

# 23. CI/CD Infrastructure Security

## 23.1 GitHub Actions Permissions

Workflows shall utilize the minimum necessary permissions.

Read-only repository access shall be preferred for validation workflows.

Write permissions shall be granted only to jobs that require them.

Publishing container images and release artifacts shall remain restricted to authorized release workflows.

## 23.2 Third-Party Actions

- Utilize trusted actions.
    
- Pin third-party actions to verified full-length commit SHAs.
    
- Review action dependencies and permissions.
    
- Monitor updates and known vulnerabilities.
    
- Avoid unnecessary third-party actions.
    

## 23.3 Untrusted Contributions

Pull request workflows shall treat external contribution code as untrusted.

Required protections include:

- Do not expose sensitive credentials to untrusted workflows.
    
- Do not execute untrusted code in privileged release contexts.
    
- Avoid unsafe pull_request_target usage.
    
- Avoid inserting untrusted GitHub context values directly into shell scripts.
    
- Validate workflow inputs.
    
- Restrict artifact publication.
    

## 23.4 Runner Security

GitHub-hosted runners will provide the initial CI execution environment.

Persistent self-hosted runners are not required.

Untrusted pull requests shall not execute on machines containing sensitive assessment information or privileged local resources.

## 23.5 Build Cache Security

Dependency and build caches shall not contain application secrets.

Cache usage shall account for trust boundaries between untrusted validation workflows and privileged release workflows.

# 24. Configuration and Secrets Management

## 24.1 Local Configuration

Local development may utilize environment variables and protected development configuration files.

The repository shall include:

```
.env.example
```

The actual .env file shall remain excluded from Git.

For MS01-E0, the tracked root `.env.example` contains only local PostgreSQL
database name and user, a placeholder database password, and the API host port.
The real root `.env` is local-only. Application-authentication credentials and
provider keys are not included until their owning features are implemented.

## 24.2 Example Configuration Categories

|Configuration|Consumer|
|---|---|
|Database connection settings|Core Service|
|Core API authentication credential|Electron and Core|
|Crawler service credential|Core and Crawler|
|AI service credential|Core and AI Agent|
|AI provider API key|AI Agent|
|Operation limits|Applicable services|

## 24.3 GitHub Actions Secrets

GitHub Actions secrets may support:

- Authorized release credentials
    
- External registry credentials
    
- Application signing credentials
    
- Controlled live AI integration tests
    

Normal pull request validation shall avoid unnecessary secret usage.

## 24.4 Test Credentials

CI shall utilize disposable synthetic credentials.

Actual assessment cookies, authentication tokens, HTTP traffic, AI conversations, and application secrets shall not appear within test fixtures.

# 25. Software Bill of Materials

## 25.1 SBOM Purpose

A Software Bill of Materials will identify software components included within Blackout's distributed artifacts.

## 25.2 Proposed SBOM Scope

- Core Service container image
    
- Crawler Microservice container image
    
- AI Agent container image
    
- Desktop application package
    
- PostgreSQL image references
    

## 25.3 Proposed Formats

- CycloneDX
    
- SPDX
    

Trivy or Syft may be utilized for SBOM generation.

The selected tooling shall be evaluated for adequate coverage of Go, npm, container, and packaged Electron dependencies.

SBOM generation may initially be introduced during the release preparation phase.

# 26. Build Artifact Management

## 26.1 Proposed Build Artifacts

|Artifact|Description|
|---|---|
|Core Service Binary|Compiled Go backend|
|Crawler Binary|Compiled crawler application|
|AI Agent Binary|Compiled AI service|
|Core Container Image|Deployable Core Service|
|Crawler Container Image|Deployable crawler service|
|AI Container Image|Deployable AI Agent service|
|Desktop Package|Packaged Electron application|
|SBOM|Software dependency inventory|
|Security Reports|Sanitized security assessment results|
|Test Reports|Automated validation results|
|Checksums|Artifact integrity verification|

## 26.2 Artifact Security

- Avoid including runtime secrets.
    
- Avoid including actual assessment information.
    
- Maintain identifiable source commit references.
    
- Apply appropriate artifact retention limits.
    
- Restrict release publication permissions.
    
- Verify artifact integrity.
    
- Publish validated artifacts only.
    

# 27. Release and Continuous Delivery

## 27.1 Release Strategy

Blackout will initially utilize controlled continuous delivery.

Successful builds may automatically prepare release artifacts, but publication will require an authorized release operation.

Continuous deployment to production cloud infrastructure is outside the initial scope.

## 27.2 Versioning

Blackout will utilize a consistent versioning strategy based on semantic versioning principles.

Examples:

- v0.1.0 — Secure workspace foundation
    
- v0.2.0 — Integrated browser and scope foundation
    
- v0.3.0 — Initial HTTP Studio
    
- v0.4.0 — Crawler integration
    
- v0.5.0 — AI Agent integration
    
- v1.0.0 — Initial MVP release
    

Exact version milestones may change as development progresses.

## 27.3 Container Image Distribution

GitHub Container Registry is the proposed distribution platform for backend container images.

Proposed image naming:

```
ghcr.io/crisornelas99/blackout-core
ghcr.io/crisornelas99/blackout-crawler
ghcr.io/crisornelas99/blackout-ai
```

Image publication shall be limited to authorized release workflows.

Image versions shall be traceable to source commits.

## 27.4 Desktop Distribution

GitHub Releases is the proposed platform for distributing packaged desktop application artifacts.

Supported operating systems and packaging formats remain subject to implementation and testing.

## 27.5 Release Pipeline Sequence

1. Verify the authorized release version.
    
2. Validate source code and dependencies.
    
3. Execute required automated tests.
    
4. Execute mandatory security scans.
    
5. Build backend container images.
    
6. Scan the exact images intended for publication.
    
7. Build and package the desktop application.
    
8. Generate applicable SBOMs.
    
9. Generate artifact checksums.
    
10. Sign artifacts where supported and configured.
    
11. Prepare release notes.
    
12. Perform final security gate evaluation.
    
13. Publish validated artifacts.
    

# 28. Deployment Strategy

## 28.1 Local Deployment

The Electron Desktop Application will run natively on the user's machine.

Docker Compose will manage the backend services and PostgreSQL.

The initial local deployment workflow may utilize:

```
docker compose up -d
```

Service readiness shall be verified before dependent functionality becomes available.

## 28.2 Deployment Validation

Deployment validation shall verify:

- Backend service startup
    
- PostgreSQL readiness
    
- Database migration compatibility
    
- Internal service connectivity
    
- Required authentication
    
- Desktop-to-Core communication
    
- Service health endpoints
    
- Configuration validity
    
- Restricted network exposure
    

## 28.3 Recovery Strategy

Deployment recovery may involve:

- Restarting an affected service.
    
- Reverting to a previous validated container image.
    
- Restoring compatible database backups.
    
- Disabling affected functionality.
    
- Reinstalling a previous desktop application version.
    

Database rollback shall account for schema compatibility and potential data loss.

Blindly reverting application images after incompatible schema changes shall be avoided.

# 29. Continuous Security Monitoring

Scheduled security workflows may periodically evaluate:

- Go dependency vulnerabilities
    
- npm dependency vulnerabilities
    
- Container image vulnerabilities
    
- Base image updates
    
- GitHub Actions dependency updates
    
- Existing security exceptions
    

Newly disclosed vulnerabilities may affect previously validated releases.

Security monitoring shall continue even when no source code changes are introduced.

Dependabot may provide automated dependency update notifications and pull requests.

# 30. Logging and Pipeline Observability

Pipeline results shall provide sufficient information to identify validation failures.

Relevant reports include:

- Compilation results
    
- Test failures
    
- Test coverage information
    
- Dependency vulnerability findings
    
- Static analysis findings
    
- Secrets detection results
    
- Container scan findings
    
- Integration test results
    
- Build artifact information
    

Pipeline logs shall not expose credentials, actual assessment information, or unnecessary internal configuration.

Security reports uploaded as artifacts shall be reviewed for sensitive information.

# 31. Requirements and Threat Model Traceability

|Security Control|Pipeline Verification|
|---|---|
|SC-001 — Browser isolation|Electron security tests|
|SC-003 — IPC validation|Desktop integration tests|
|SC-008 — Local API authentication|Core API security tests|
|SC-009 — Service authentication|Microservice integration tests|
|SC-010 — Project authorization|Service and repository tests|
|SC-012 — Testing scope|Scope enforcement tests|
|SC-013 — Destination validation|HTTP and crawler security tests|
|SC-015 — Parameterized queries|SAST and repository security tests|
|SC-017 — Credential management|Secrets detection and configuration review|
|SC-020 — Container least privilege|Container configuration validation|
|SC-022 — Crawl execution limits|Crawler integration tests|
|SC-023 — AI context approval|AI and Core integration tests|
|SC-025 — AI capability restrictions|AI security tests|
|SC-027 — Database integrity|Migration and repository tests|
|SC-029 — Dependency scanning|SCA workflows|
|SC-030 — Secrets detection|Gitleaks workflow|
|SC-031 — Static security analysis|Semgrep workflow|
|SC-032 — Container scanning|Trivy workflow|
|SC-033 — Protected CI/CD|Workflow security validation|
|SC-034 — Artifact integrity|Release verification|

This table represents an initial relationship between the threat model and pipeline controls.

# 32. DevSecOps Development Phases

## Phase 1 — Repository Foundation

- Configure GitHub repository.
    
- Configure .gitignore.
    
- Establish branch conventions.
    
- Establish pull request workflow.
    
- Configure basic branch protection.
    
- Create initial GitHub Actions workflow.
    

## Phase 2 — Basic Continuous Integration

- Configure Go formatting validation.
    
- Configure Go static checks.
    
- Configure Go unit testing.
    
- Configure frontend linting.
    
- Configure TypeScript type checking.
    
- Configure application build validation.
    

## Phase 3 — Initial Security Automation

- Configure Gitleaks.
    
- Configure govulncheck.
    
- Configure npm dependency auditing.
    
- Configure Semgrep.
    
- Configure Dependabot.
    

## Phase 4 — Database and Container Integration

- Configure backend Dockerfiles.
    
- Configure Docker Compose.
    
- Configure PostgreSQL integration tests.
    
- Configure migration validation.
    
- Configure Trivy image scanning.
    

## Phase 5 — Microservice Integration

- Establish independent service CI.
    
- Configure API contract validation.
    
- Configure cross-service integration testing.
    
- Configure controlled crawler fixtures.
    
- Configure mock AI provider testing.
    
- Configure service failure testing.
    

## Phase 6 — Advanced Security Validation

- Configure Electron security tests.
    
- Configure scope enforcement tests.
    
- Configure AI context security tests.
    
- Configure container runtime security tests.
    
- Evaluate OWASP ZAP integration.
    

## Phase 7 — Release Automation

- Configure version tagging.
    
- Configure backend image publication.
    
- Configure desktop application packaging.
    
- Configure SBOM generation.
    
- Configure artifact checksums.
    
- Evaluate artifact signing.
    
- Establish security release gates.
    

# 33. MVP DevSecOps Acceptance Criteria

Before the initial release:

- Required applications compile successfully.
    
- Required unit and integration tests pass.
    
- Go and frontend code quality checks pass.
    
- Required security scans complete successfully.
    
- No confirmed unapproved secrets remain exposed.
    
- Critical security risks are resolved or affected functionality withheld.
    
- High-risk findings receive documented treatment.
    
- Backend container images undergo vulnerability scanning.
    
- Database migrations execute successfully.
    
- Required service communication tests pass.
    
- Browser security isolation tests pass.
    
- Testing scope enforcement tests pass.
    
- AI context approval tests pass.
    
- Deployment configuration is validated.
    
- Release artifacts remain traceable to source code.
    
- CI/CD credentials remain appropriately protected.
    
- Remaining security risks are documented.
    

# 34. Design Decisions

|Decision ID|Decision|Status|
|---|---|---|
|OPS-DD-001|Utilize GitHub Actions|Selected|
|OPS-DD-002|Utilize pull request validation|Selected|
|OPS-DD-003|Separate API, desktop, and security CI jobs|Selected|
|OPS-DD-004|Utilize Docker Compose integration environments|Selected|
|OPS-DD-005|Utilize Go formatting and static checks|Selected|
|OPS-DD-006|Utilize Gitleaks for secrets detection|Selected|
|OPS-DD-007|Utilize Semgrep for SAST|Deferred for initial E0 CI|
|OPS-DD-008|Utilize govulncheck for Go vulnerability analysis|Selected|
|OPS-DD-009|Utilize npm dependency auditing|Selected|
|OPS-DD-010|Utilize Trivy for API image scanning after image build is available|Selected|
|OPS-DD-011|Utilize Dependabot|Deferred for initial E0 CI|
|OPS-DD-012|Utilize mock AI providers during normal CI|Proposed|
|OPS-DD-013|Utilize controlled local target fixtures|Selected|
|OPS-DD-014|Utilize mandatory security gates|Selected|
|OPS-DD-015|Utilize GitHub Container Registry|Proposed|
|OPS-DD-016|Utilize GitHub Releases|Proposed|
|OPS-DD-017|Utilize version-controlled database migrations|Selected|
|OPS-DD-018|Introduce security automation incrementally|Selected|
|OPS-DD-019|Utilize continuous delivery rather than automatic production deployment|Selected|
|OPS-DD-020|Evaluate SBOM generation and artifact signing|Proposed|

# 35. Pending Design Decisions

- Supported packaged desktop release platforms and formats
    
- Exact workflow steps and action versions
    
- Exact scanner versions; workflow actions must be pinned to full commit SHAs
    
- Go linting configuration
    
- Security exception approval process
    
- Database migration tooling beyond MS-01
    
- API contract validation tooling
    
- Electron integration testing environment
    
- Container base images
    
- Container registry configuration
    
- SBOM tooling and format
    
- Artifact signing implementation
    
- Release provenance mechanism
    
- CI report retention
    
- Scheduled scan frequency
    
- Test coverage targets
    
- DAST execution configuration
    

# 36. Technical References

- GitHub Actions Documentation  
    [https://docs.github.com/en/actions](https://docs.github.com/en/actions)
    
- GitHub Actions Secure Use Reference  
    [https://docs.github.com/en/actions/reference/security/secure-use](https://docs.github.com/en/actions/reference/security/secure-use)
    
- Go Vulnerability Management  
    [https://go.dev/doc/security/vuln/](https://go.dev/doc/security/vuln/)
    
- Semgrep  
    [https://semgrep.dev/docs/](https://semgrep.dev/docs/)
    
- Gitleaks  
    [https://github.com/gitleaks/gitleaks](https://github.com/gitleaks/gitleaks)
    
- Trivy  
    [https://trivy.dev/docs/](https://trivy.dev/docs/)
    
- Docker Compose  
    [https://docs.docker.com/compose/](https://docs.docker.com/compose/)
    
- OWASP ZAP  
    [https://www.zaproxy.org/docs/](https://www.zaproxy.org/docs/)
    
- Electron Security Documentation  
    [https://www.electronjs.org/docs/latest/tutorial/security/](https://www.electronjs.org/docs/latest/tutorial/security/)
    

# 37. Review Notes

- Tools to add:
    
- Tools to remove:
    
- Pipeline stages to modify:
    
- Security gate modifications:
    
- Testing requirements:
    
- Infrastructure concerns:
    
- Release requirements:
    
- Security exceptions:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
