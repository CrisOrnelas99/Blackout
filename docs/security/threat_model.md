# BLACKOUT — Threat Model and Security Design Specification
![[download 6.svg]]
**Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Status:** Threat Modeling and Security Design  
**Methodology:** STRIDE  
**Security Approach:** Secure by Design, Defense in Depth, Least Privilege  
**Architecture:** Hybrid Service-Oriented Architecture

**Related Documents:**

- Software Requirements Specification
    
- Software Design Document
    
- Use Case Specification
    
- Database Design Specification
    
- API Design Specification
    
- Frontend Design Specification
    
- Repository and Code Architecture Specification
    

---

# 1. Security Overview

Blackout is an AI-native Integrated Security Environment designed to support authorized application security assessments.

Due to the nature of its functionality, Blackout will process untrusted application content, sensitive HTTP transactions, authentication information, discovered application resources, and externally generated AI responses.

The system shall incorporate security throughout its software development lifecycle rather than relying exclusively on security testing after implementation.

This document identifies potential threats against Blackout, establishes security controls, defines trust boundaries, and provides a foundation for security validation.

# 2. Security Objectives

- Protect sensitive assessment information.
    
- Maintain application and database integrity.
    
- Maintain availability during security operations.
    
- Prevent unauthorized privileged application access.
    
- Isolate untrusted target application content.
    
- Enforce authorized security testing boundaries.
    
- Protect internal service communication.
    
- Prevent unauthorized external information disclosure.
    
- Limit the impact of individual service failures.
    
- Protect application dependencies and build infrastructure.
    
- Establish traceable security-relevant operations.
    
- Support secure future architectural expansion.
    

# 3. Threat Modeling Scope

## 3.1 In-Scope Components

|Component|Technology|
|---|---|
|Desktop Application|Electron|
|Trusted Frontend|React, TypeScript|
|Integrated Browser|Chromium, WebContentsView|
|Browser Instrumentation|Chrome DevTools Protocol|
|Desktop Communication|Electron IPC|
|Core Service|Go, Gin|
|Repository Layer|GORM|
|Crawler Microservice|Go, Gin|
|AI Agent Microservice|Go, Gin|
|Database|PostgreSQL|
|Container Environment|Docker, Docker Compose|
|External AI Integration|LLM Provider API|
|Source Code Repository|GitHub|
|Development Pipeline|GitHub Actions|

## 3.2 Out-of-Scope Capabilities

- Enterprise multi-user authentication
    
- Role-based access control
    
- Multi-tenant cloud infrastructure
    
- Autonomous AI penetration testing
    
- MCP tool orchestration
    
- External browser proxying
    
- Cloud security assessment
    
- Source code analysis
    
- Collaborative assessment environments
    

These capabilities shall undergo separate threat modeling before future implementation.

## 3.3 Security Assumptions

- Blackout initially operates as a local-first desktop application.
    
- The primary user is responsible for obtaining testing authorization.
    
- Target websites and captured application data are untrusted.
    
- External AI responses are untrusted.
    
- Backend services communicate through authenticated interfaces.
    
- PostgreSQL access is restricted to the Core Service during normal application operation.
    
- The underlying operating system and container runtime are maintained securely.
    
- Testing scope configuration represents user-declared authorization rather than independent proof of legal permission.
    

A fully compromised host operating system is outside the primary protection guarantees of the MVP.

# 4. Security Principles

|Principle|Application|
|---|---|
|Confidentiality|Protect assessment data and credentials|
|Integrity|Prevent unauthorized modification of application information|
|Availability|Maintain functionality during failures|
|Least Privilege|Grant only necessary permissions|
|Defense in Depth|Establish multiple independent security controls|
|Separation of Concerns|Maintain distinct security responsibilities|
|Fail Secure|Reject unsafe operations when authorization cannot be determined|
|Secure Defaults|Enable protective settings by default|
|Zero Implicit Trust|Authenticate and validate component interactions|
|Data Minimization|Collect and transfer only necessary information|
|Complete Mediation|Validate privileged operations at execution boundaries|

# 5. Asset Identification

## 5.1 Asset Classification

|Classification|Description|
|---|---|
|Public|Information intended for public access|
|Internal|Nonpublic operational information|
|Confidential|Sensitive assessment or application information|
|Restricted|Credentials, tokens, secrets, and highly sensitive information|

## 5.2 Asset Register

|Asset ID|Asset|Classification|Primary Location|
|---|---|---|---|
|A-001|Blackout source code|Public|GitHub|
|A-002|Assessment project information|Confidential|PostgreSQL|
|A-003|Target application information|Confidential|PostgreSQL|
|A-004|Testing scope configurations|Confidential|PostgreSQL|
|A-005|Captured HTTP requests|Confidential / Restricted|PostgreSQL|
|A-006|Captured HTTP responses|Confidential / Restricted|PostgreSQL|
|A-007|Authentication cookies|Restricted|Chromium / Captured traffic|
|A-008|Authorization headers|Restricted|Captured traffic|
|A-009|Browser session data|Restricted|Chromium storage|
|A-010|Database credentials|Restricted|Core Service configuration|
|A-011|Service authentication credentials|Restricted|Trusted service configuration|
|A-012|AI provider API credentials|Restricted|AI Agent configuration|
|A-013|AI conversation information|Confidential / Restricted|PostgreSQL|
|A-014|Approved AI context|Confidential / Restricted|Core and AI services|
|A-015|Discovered endpoints|Confidential|PostgreSQL|
|A-016|Operational logs|Internal / Confidential|Application services|
|A-017|Database backups|Confidential / Restricted|Protected storage|
|A-018|CI/CD credentials|Restricted|GitHub Actions|
|A-019|Application build artifacts|Public / Internal|Build and release systems|
|A-020|Container images|Public / Internal|Container registry or local storage|

Captured HTTP information may contain credentials, personally identifiable information, application secrets, or proprietary business information.

Its classification shall depend on the information contained within each transaction.

# 6. Threat Actors

|Actor ID|Threat Actor|Potential Objective|
|---|---|---|
|TA-001|Malicious Target Application|Compromise Blackout through untrusted web content|
|TA-002|Unauthorized Local Application|Access backend APIs or assessment information|
|TA-003|Network-Based Attacker|Intercept or manipulate network communication|
|TA-004|Compromised Dependency|Introduce malicious application behavior|
|TA-005|Compromised Backend Service|Access unrelated resources or manipulate operations|
|TA-006|Malicious AI Context|Influence AI behavior through untrusted content|
|TA-007|Compromised AI Provider|Expose or manipulate submitted information|
|TA-008|Unauthorized Repository Contributor|Introduce malicious source code or pipeline changes|
|TA-009|Accidental User Misconfiguration|Cause unintended security operations or disclosure|
|TA-010|Unauthorized Host User|Access locally stored assessment data|

# 7. System Decomposition

## 7.1 External Entities

|Entity ID|Entity|Description|
|---|---|---|
|E-001|Security Professional|Authorized Blackout user|
|E-002|Target Web Application|Untrusted external or local assessment target|
|E-003|External AI Provider|External language model processing service|
|E-004|GitHub|Source code and development automation platform|
|E-005|Dependency Registry|External software dependency provider|

## 7.2 Application Processes

|Process ID|Process|Responsibility|
|---|---|---|
|P-001|React Renderer|Trusted application interface|
|P-002|Electron Main Process|Privileged desktop operations|
|P-003|Chromium Target Renderer|Untrusted website rendering|
|P-004|Core Service|Business logic and data ownership|
|P-005|Crawler Microservice|Authorized application discovery|
|P-006|AI Agent Microservice|Contextual AI analysis|
|P-007|CI/CD Pipeline|Software validation, builds, and releases|

## 7.3 Data Stores

|Store ID|Data Store|Responsibility|
|---|---|---|
|DS-001|PostgreSQL|Persistent assessment information|
|DS-002|Chromium Session Storage|Cookies, cache, and authentication state|
|DS-003|Service Configuration|Runtime settings and credentials|
|DS-004|Crawler Job Store|Temporary crawl execution information|
|DS-005|Operational Logs|Application and security event information|
|DS-006|Git Repository|Source code and configuration history|
|DS-007|Build Artifact Storage|Application packages and container images|

# 8. Trust Boundaries

Trust boundaries identify locations where data or operations move between components with different privilege levels or security assumptions.

|Boundary ID|Boundary|Security Concern|
|---|---|---|
|TB-001|Target website to Chromium renderer|Untrusted website execution|
|TB-002|Target renderer to Electron Main Process|Privileged application access|
|TB-003|React renderer to preload and main process|IPC authorization|
|TB-004|Electron to Core Service|Local API authentication|
|TB-005|Core Service to Crawler Microservice|Crawl authorization and service identity|
|TB-006|Core Service to AI Agent Microservice|Approved context and service identity|
|TB-007|Core Service to PostgreSQL|Database authorization and integrity|
|TB-008|Crawler and HTTP Executor to target applications|Outbound destination authorization|
|TB-009|AI Agent to external AI provider|External information disclosure|
|TB-010|Containers to host operating system|Resource and privilege isolation|
|TB-011|Source code to CI/CD environment|Supply chain integrity|
|TB-012|Build infrastructure to distributed artifacts|Release integrity|
|TB-013|Captured content to trusted React interface|Unsafe content rendering|

Internal components shall not be considered automatically trustworthy merely because they operate on the same machine or Docker network.

# 9. Data Flow Modeling

|Flow ID|Source|Destination|Data|
|---|---|---|---|
|DF-001|User|React Renderer|User input and security instructions|
|DF-002|React Renderer|Electron Main|Approved IPC commands|
|DF-003|Electron Main|Chromium|Browser operations and CDP commands|
|DF-004|Target Application|Chromium|Website content and network responses|
|DF-005|Chromium|Electron Main|Browser events and captured traffic|
|DF-006|Electron Main|React Renderer|Browser state and transaction information|
|DF-007|Electron Main|Core Service|Authenticated API requests|
|DF-008|Core Service|PostgreSQL|Database queries and persistent records|
|DF-009|Core Service|Crawler Service|Authorized crawl jobs and scope rules|
|DF-010|Crawler Service|Target Application|Authorized discovery requests|
|DF-011|Crawler Service|Core Service|Crawl progress and discovery results|
|DF-012|Core Service|AI Agent Service|User instructions and approved context|
|DF-013|AI Agent Service|External AI Provider|Authorized AI request data|
|DF-014|External AI Provider|AI Agent Service|AI-generated responses|
|DF-015|AI Agent Service|Core Service|AI analysis results|
|DF-016|Core Service|Target Application|Authorized manual HTTP requests|
|DF-017|GitHub|CI/CD Pipeline|Source code and configuration|
|DF-018|Dependency Registries|Build Environment|Application dependencies|
|DF-019|CI/CD Pipeline|Artifact Storage|Built application artifacts|

All information crossing a trust boundary shall receive appropriate validation, authentication, authorization, or isolation.

# 10. Threat Modeling Methodology

Blackout will utilize STRIDE to identify and categorize potential security threats.

|Category|Security Property|Description|
|---|---|---|
|Spoofing|Authentication|Impersonating an authorized identity|
|Tampering|Integrity|Modifying information without authorization|
|Repudiation|Accountability|Denying responsibility for an operation|
|Information Disclosure|Confidentiality|Exposing information without authorization|
|Denial of Service|Availability|Preventing normal system operation|
|Elevation of Privilege|Authorization|Obtaining unauthorized privileges|

STRIDE categories will be applied to relevant application processes, data flows, data stores, external entities, and trust boundaries.

Individual threats may belong to multiple STRIDE categories.

# 11. Risk Assessment Methodology

## 11.1 Likelihood

|Score|Level|Description|
|---|---|---|
|1|Rare|Requires exceptional conditions|
|2|Unlikely|Possible but requires significant prerequisites|
|3|Possible|Could occur under realistic conditions|
|4|Likely|Expected exposure under normal operation|
|5|Almost Certain|Highly probable without appropriate controls|

## 11.2 Impact

|Score|Level|Description|
|---|---|---|
|1|Negligible|Minimal operational consequences|
|2|Minor|Limited disruption or information exposure|
|3|Moderate|Significant feature disruption or data compromise|
|4|Major|Serious assessment data or application compromise|
|5|Severe|Host compromise, major credential exposure, or widespread impact|

## 11.3 Risk Calculation

Risk Score = Likelihood × Impact

|Score|Risk Level|
|---|---|
|1–4|Low|
|5–9|Medium|
|10–15|High|
|16–25|Critical|

The initial scores represent estimated inherent risk before proposed mitigations are implemented.

Residual risk shall be reassessed after security controls have been implemented and verified.

# 12. STRIDE Threat Register

## 12.1 Desktop and Browser Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-001|Target website accesses privileged Electron functionality|E|4|5|20 — Critical|
|T-002|Unauthorized renderer sends privileged IPC commands|S, E|4|5|20 — Critical|
|T-003|Captured HTTP content executes within the trusted interface|T, E|4|5|20 — Critical|
|T-004|Malicious browser navigation accesses restricted local resources|I, E|3|5|15 — High|
|T-005|Browser session information leaks between projects|I|3|4|12 — High|
|T-006|Malicious downloads or external protocol handlers trigger unsafe operations|E|3|5|15 — High|
|T-007|Unauthorized access to browser debugging interfaces|I, E|3|5|15 — High|
|T-008|Excessive network events exhaust desktop resources|D|4|3|12 — High|
|T-009|Intercepted requests remain indefinitely paused|D|3|3|9 — Medium|
|T-010|Vulnerable Electron or Chromium dependency compromises application security|E|3|5|15 — High|

## 12.2 Core Service and API Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-011|Unauthorized local application invokes Core Service APIs|S, E|4|4|16 — Critical|
|T-012|Untrusted website initiates unauthorized local API operations|S, T|4|4|16 — Critical|
|T-013|Cross-project resource access exposes assessment information|I, E|3|4|12 — High|
|T-014|Malformed input causes unsafe backend behavior|T, D|3|4|12 — High|
|T-015|Unsafe query construction permits SQL injection|T, I|3|5|15 — High|
|T-016|Unrestricted request execution accesses protected infrastructure|I, E|4|5|20 — Critical|
|T-017|Redirected destinations bypass testing scope|E|4|4|16 — Critical|
|T-018|DNS resolution changes bypass destination validation|E|3|5|15 — High|
|T-019|Stale scope configurations authorize prohibited operations|T, E|3|4|12 — High|
|T-020|Large requests or responses exhaust application resources|D|4|4|16 — Critical|
|T-021|Detailed API errors disclose internal information|I|3|3|9 — Medium|
|T-022|Security-relevant operations cannot be adequately traced|R|3|3|9 — Medium|

## 12.3 Microservice and Container Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-023|Unauthorized service impersonates the Core Service|S|3|4|12 — High|
|T-024|Service requests are modified without authorization|T|3|4|12 — High|
|T-025|Private microservice interfaces become externally accessible|I, E|3|4|12 — High|
|T-026|Container receives unnecessary host privileges|E|3|5|15 — High|
|T-027|Compromised container accesses unrelated application services|I, E|3|5|15 — High|
|T-028|Service failure interrupts unrelated security capabilities|D|3|3|9 — Medium|
|T-029|Duplicate job submissions cause repeated operations|T, D|3|3|9 — Medium|
|T-030|Service credentials leak through configuration or logs|I|3|5|15 — High|

## 12.4 Crawler Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-031|Crawler follows unauthorized destinations|E|4|4|16 — Critical|
|T-032|Unbounded crawling exhausts resources|D|4|4|16 — Critical|
|T-033|Malicious HTML or oversized content disrupts parsing|T, D|3|4|12 — High|
|T-034|Crawl operations unintentionally modify target state|T|3|4|12 — High|
|T-035|Crawler follows links to protected local infrastructure|I, E|4|5|20 — Critical|
|T-036|Interrupted crawl produces misleading successful status|T|3|3|9 — Medium|
|T-037|Crawl results contain malicious content affecting the interface|T, E|3|4|12 — High|

## 12.5 AI Security Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-038|Captured application content contains indirect prompt injection|T|4|3|12 — High|
|T-039|Sensitive assessment information is submitted without approval|I|4|5|20 — Critical|
|T-040|AI provider credentials are exposed|I|3|5|15 — High|
|T-041|AI-generated content executes within the trusted interface|T, E|3|5|15 — High|
|T-042|AI context includes information from unrelated projects|I|3|4|12 — High|
|T-043|AI-generated observations are treated as confirmed vulnerabilities|T|4|3|12 — High|
|T-044|Excessive AI requests cause resource or financial exhaustion|D|3|4|12 — High|
|T-045|External AI provider becomes unavailable|D|4|2|8 — Medium|
|T-046|Previously approved AI context changes before submission|T, I|3|4|12 — High|

## 12.6 Database Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-047|Unauthorized component accesses PostgreSQL|I, E|3|5|15 — High|
|T-048|Database credentials become compromised|I|3|5|15 — High|
|T-049|Database relationships permit cross-project associations|T, I|3|4|12 — High|
|T-050|Assessment information is modified or deleted unintentionally|T|3|4|12 — High|
|T-051|Captured credentials remain exposed in database volumes or backups|I|4|5|20 — Critical|
|T-052|Excessive HTTP body storage exhausts disk capacity|D|4|4|16 — Critical|
|T-053|Database failure results in inconsistent assessment records|T, D|3|4|12 — High|

## 12.7 Software Supply Chain Threats

|Threat ID|Threat|STRIDE|L|I|Risk|
|---|---|---|---|---|---|
|T-054|Vulnerable dependency introduces exploitable functionality|E|4|5|20 — Critical|
|T-055|Malicious dependency introduces unauthorized code execution|T, E|3|5|15 — High|
|T-056|Credentials are committed to the GitHub repository|I|4|5|20 — Critical|
|T-057|Malicious source code changes enter the primary branch|T|3|5|15 — High|
|T-058|GitHub Actions workflow is compromised|T, E|3|5|15 — High|
|T-059|Container image contains vulnerable or malicious components|T, E|3|5|15 — High|
|T-060|Distributed application artifacts are modified|T|3|5|15 — High|
|T-061|Excessive CI/CD permissions expose repository resources|E|3|5|15 — High|

All threat entries are initially identified and unverified. No mitigation shall be marked effective until corresponding security tests have been completed.

# 13. Security Control Register

|Control ID|Control|
|---|---|
|SC-001|Chromium sandboxing and context isolation|
|SC-002|Restricted Electron IPC interfaces|
|SC-003|IPC sender and argument validation|
|SC-004|Safe rendering of captured and AI-generated content|
|SC-005|Project-specific browser session isolation|
|SC-006|Restricted navigation, permission, download, and protocol handling|
|SC-007|Protected CDP access|
|SC-008|Authenticated local API communication|
|SC-009|Authenticated internal microservice communication|
|SC-010|Project-specific resource authorization|
|SC-011|Structured request validation|
|SC-012|Default-deny active testing scope|
|SC-013|Destination, DNS, and redirect validation|
|SC-014|Request, response, and resource limits|
|SC-015|Parameterized database operations|
|SC-016|Database access restrictions|
|SC-017|Secure credential management|
|SC-018|Sensitive data storage protection|
|SC-019|Security-aware operational logging|
|SC-020|Container least privilege|
|SC-021|Private service networking and controlled egress|
|SC-022|Crawl cancellation and execution limits|
|SC-023|AI context review and approval|
|SC-024|Sensitive information redaction|
|SC-025|AI capability restrictions|
|SC-026|AI output validation and unverified observation labeling|
|SC-027|Database constraints and transaction integrity|
|SC-028|Service failure isolation|
|SC-029|Dependency security scanning|
|SC-030|Secrets detection|
|SC-031|Static application security testing|
|SC-032|Container image scanning|
|SC-033|Protected CI/CD workflows|
|SC-034|Build artifact integrity validation|
|SC-035|Data retention and deletion controls|
|SC-036|Safe interception lifecycle management|
|SC-037|Security update management|
|SC-038|Job identity and duplicate submission protection|
|SC-039|Standardized sanitized error responses|
|SC-040|Backup and recovery controls|

# 14. Desktop and Browser Security Design

## 14.1 Electron Security Configuration

The integrated browser shall operate with security protections enabled.

Required controls include:

- Disable Node.js integration for untrusted target content.
    
- Enable context isolation.
    
- Enable process sandboxing.
    
- Maintain browser web security protections.
    
- Restrict permission requests.
    
- Restrict external protocol handling.
    
- Prevent unauthorized window creation.
    
- Avoid automatic execution of downloaded files.
    
- Maintain separate trusted and untrusted web contents.
    
- Keep Electron and Chromium dependencies updated.
    

Normal target application security headers shall not be removed merely to enable embedding.

The trusted Blackout interface shall maintain an appropriate Content Security Policy.

## 14.2 IPC Security

IPC shall provide explicitly defined privileged operations.

Security requirements include:

- Validate the originating web contents and frame.
    
- Validate IPC arguments at runtime.
    
- Restrict operations to approved channels.
    
- Restrict privileged responses to authorized consumers.
    
- Reject malformed or unauthorized messages.
    
- Prevent arbitrary command execution.
    
- Prevent unrestricted filesystem operations.
    
- Prevent generic access to Electron internal APIs.
    

The trusted React renderer shall receive only the necessary preload interface.

Untrusted target websites shall not receive this interface.

## 14.3 CDP Security

Chrome DevTools Protocol provides powerful browser control capabilities.

CDP access shall remain restricted to trusted Electron components.

- Do not expose an unrestricted remote debugging port.
    
- Do not expose arbitrary CDP command execution through the renderer.
    
- Validate permitted browser instrumentation operations.
    
- Associate intercepted requests with the correct project and browser session.
    
- Validate modified request destinations before forwarding.
    
- Safely resolve paused requests during shutdown, failure, or project switching.
    
- Restrict retained browser network information according to configured limits.
    

## 14.4 Untrusted Content Rendering

Captured HTTP content, discovered resources, and AI responses shall be treated as data rather than executable application content.

- Render captured HTML and scripts as technical text.
    
- Sanitize supported rich-text and Markdown rendering.
    
- Prevent unsafe HTML injection.
    
- Restrict automatic external resource loading.
    
- Require controlled handling of external links.
    
- Validate URLs before passing them to privileged navigation operations.
    

## 14.5 Browser Session Security

- Maintain distinct browser storage partitions for assessment projects.
    
- Prevent accidental sharing of cookies between projects.
    
- Provide controlled browser session clearing.
    
- Remove associated browser storage when applicable projects are deleted.
    
- Avoid unnecessary duplication of authentication state in PostgreSQL.
    
- Prevent target content from accessing Blackout application storage.
    

# 15. Backend API Security Design

## 15.1 Authentication

Blackout will initially utilize application-to-service authentication instead of traditional multi-user authentication.

The Electron Main Process shall authenticate to the Core Service.

The Core Service shall authenticate to the Crawler and AI Agent microservices.

For MS-01, the initial mechanism is independently generated service credentials
supplied through protected runtime configuration.

Credentials shall not be accessible to target websites or unnecessarily exposed to the trusted React renderer.

During the empty MS-01 development foundation, application-to-service
authentication is not yet active. In that state, the API shall bind to the host
loopback interface and expose only non-sensitive liveness and readiness endpoints.
Project, target, and scope operations shall remain unavailable until authentication
is implemented and enforced. A loopback binding limits network exposure but does
not authenticate other local processes.

## 15.2 Authorization

Authentication alone shall not authorize every operation.

The service layer shall validate:

- Requested operation permissions.
    
- Project resource ownership.
    
- Testing scope.
    
- Current operation state.
    
- Resource limits.
    
- External data transfer approval.
    

Authorization shall not rely exclusively on frontend controls.

## 15.3 Input Validation

Gin controllers shall validate incoming request structures.

Service components shall validate business rules and authorization requirements.

Validation shall include:

- UUID identifiers
    
- Required DTO attributes
    
- String lengths
    
- HTTP methods
    
- URL schemes
    
- Destination URLs
    
- Header representations
    
- Pagination parameters
    
- Request size limits
    
- Crawl configuration limits
    
- AI context limits
    

## 15.4 Error Handling

API errors shall use consistent application error representations.

External API responses shall not reveal:

- Stack traces
    
- Database connection strings
    
- Internal credentials
    
- Raw database errors
    
- AI provider API keys
    
- Unnecessary service configuration information
    

Detailed diagnostic information shall remain available only through appropriately protected logging.

## 15.5 Local API Protection

The Core Service shall expose only the required local application interface.

The design shall account for malicious websites attempting to communicate with localhost or other private network interfaces.

Required protections include:

- Strong application authentication.
    
- Restricted host binding.
    
- Appropriate origin and host validation where applicable.
    
- Strict content-type and request validation.
    
- Protection against cross-origin state-changing requests.
    
- No reliance on CORS as the sole security mechanism.
    
- No unauthenticated sensitive operations.
    

# 16. Target Scope and Outbound Request Security

Blackout intentionally performs HTTP requests against user-selected destinations.

Consequently, conventional server-side request forgery protections must be adapted to distinguish authorized testing targets from protected Blackout infrastructure.

## 16.1 Scope Enforcement

All active security operations shall utilize current project authorization rules.

The policy shall:

- Deny active testing by default.
    
- Apply explicit allow and deny rules.
    
- Give matching deny rules precedence.
    
- Normalize URLs before evaluation.
    
- Match hostnames using appropriate hostname boundaries.
    
- Require explicit subdomain authorization.
    
- Validate applicable schemes, ports, and paths.
    
- Reject indeterminate authorization results.
    

## 16.2 Destination Validation

Authorized URL validation shall be supplemented with network destination validation.

Executing components shall account for:

- DNS resolution changes
    
- Redirected destinations
    
- IPv4 and IPv6 addresses
    
- Localhost destinations
    
- Private network destinations
    
- Link-local addresses
    
- Protected internal service addresses
    
- Cloud metadata services
    
- Unsupported URL schemes
    

Private and local targets may be necessary for legitimate security labs.

Such destinations shall be permitted only when explicitly authorized and compatible with infrastructure protection policies.

Blackout's own backend services, database, debugging interfaces, and administrative infrastructure shall remain protected from ordinary assessment operations.

## 16.3 Redirect Handling

Redirected destinations shall not inherit authorization automatically.

Manual HTTP execution and crawling shall validate each redirect destination before following it.

Modified browser requests shall maintain applicable testing authorization.

## 16.4 Scope Changes

Scope updates shall invalidate affected authorization decisions.

Running operations shall be revalidated or canceled when relevant scope rules change.

The crawler shall receive sufficient scope version information to detect outdated authorization.

## 16.5 Shared Security Policy

The Core Service, Crawler Microservice, and privileged Electron browser components shall enforce consistent scope semantics.

Shared policy test fixtures shall verify that independently implemented validation components produce consistent authorization decisions.

# 17. Microservice Security Design

## 17.1 Service Authentication

The Crawler and AI Agent microservices shall accept requests only from authorized application components.

Service-specific authentication credentials shall be used where practical.

Compromise of one service credential shall not automatically authorize every backend interface.

## 17.2 Communication Security

Internal service communication shall utilize:

- Defined API contracts
    
- Authentication
    
- Request validation
    
- Operation identifiers
    
- Appropriate timeouts
    
- Resource limits
    
- Consistent error handling
    

The need for TLS between local containers shall be evaluated against the deployment threat model.

Remote or externally distributed deployment shall require a separate transport security assessment.

## 17.3 Service Isolation

- The Crawler shall not directly access PostgreSQL.
    
- The AI Agent shall not directly access PostgreSQL.
    
- The Crawler shall not receive AI provider credentials.
    
- The AI Agent shall not receive database credentials.
    
- The AI Agent shall not independently execute security testing operations.
    
- Service access shall remain limited to necessary interfaces.
    
- Service failures shall not unnecessarily interrupt unrelated functionality.
    

## 17.4 Job Integrity

Crawler job submission shall utilize unique identifiers.

Duplicate submissions shall not unintentionally create additional executions.

Canceled, failed, or interrupted jobs shall remain distinguishable from successfully completed jobs.

# 18. Crawler Security Design

## 18.1 Execution Limits

Crawler jobs shall enforce configurable maximum values for:

- Crawl depth
    
- Request count
    
- Execution duration
    
- Concurrent requests
    
- Response body size
    
- Discovered resource count
    
- Temporary job memory usage
    

Exact default limits shall be determined during implementation and performance testing.

## 18.2 Authorized Discovery

The crawler shall:

- Accept authorized crawl jobs.
    
- Validate the starting destination.
    
- Validate discovered destinations before visiting them.
    
- Revalidate redirected destinations.
    
- Reject prohibited infrastructure addresses.
    
- Stop when configured execution limits are reached.
    
- Support controlled cancellation.
    

## 18.3 Target State Protection

The initial crawler shall use non-destructive discovery behavior.

It shall not automatically submit forms or intentionally execute state-changing operations.

HTTP methods commonly considered safe do not guarantee that a target application will avoid state changes. This limitation shall remain documented.

## 18.4 Untrusted Content Handling

The crawler shall safely process malformed and oversized application content.

Discovered URLs and metadata shall be validated before persistent storage or frontend rendering.

# 19. AI Security Design

## 19.1 AI Trust Model

The AI Agent shall initially operate as a contextual security assistant.

AI-generated outputs shall not be treated as trusted application instructions.

Target application content may contain misleading information, malicious instructions, or prompt injection attempts.

## 19.2 Context Approval

Before externally submitting assessment information:

1. The user selects relevant project resources.
    
2. The Core Service validates project ownership.
    
3. The system prepares an external context preview.
    
4. Sensitive information is identified and excluded by default where practical.
    
5. The user reviews the proposed context.
    
6. The user approves the applicable information.
    
7. The Core Service validates that the approved information has not changed.
    
8. The AI Agent submits only approved context.
    

Approval shall apply to the actual external request information, including any supplied conversation history.

## 19.3 Sensitive Information Protection

Potential sensitive context includes:

- Authorization headers
    
- Cookies
    
- Session tokens
    
- API keys
    
- Passwords
    
- Personal information
    
- Internal application URLs
    
- Confidential request and response bodies
    

The system shall minimize unnecessary external information transfers.

Redaction mechanisms shall support user review because automated sensitive information detection cannot guarantee complete identification.

External provider data retention and processing policies shall be evaluated before provider integration.

## 19.4 Prompt Injection Mitigation

The AI Agent shall:

- Clearly distinguish user instructions from target application data.
    
- Treat externally obtained content as untrusted context.
    
- Avoid placing secrets within model instructions.
    
- Restrict available AI capabilities.
    
- Validate AI outputs before any application use.
    
- Prevent AI-generated content from overriding application authorization.
    
- Maintain external data transfer restrictions independently of model behavior.
    

Prompt formatting alone shall not be considered sufficient protection against prompt injection.

## 19.5 AI Capability Restrictions

The initial AI Agent shall not have direct access to:

- Electron IPC
    
- CDP command execution
    
- Target HTTP execution
    
- Crawler job initiation
    
- PostgreSQL
    
- Local filesystem operations
    
- Operating system commands
    
- MCP tools
    

Future autonomous AI functionality shall require a separate threat model and authorization design.

## 19.6 AI Output Handling

AI-generated responses shall be presented as advisory information.

- Potential vulnerabilities shall remain unverified.
    
- AI-generated commands shall not execute automatically.
    
- AI-generated HTML shall not execute within the trusted interface.
    
- Security recommendations shall require independent evaluation.
    

## 19.7 AI Resource Protection

- Apply request timeouts.
    
- Limit submitted context size.
    
- Limit concurrent AI operations.
    
- Apply appropriate token and usage limits.
    
- Handle unavailable providers gracefully.
    
- Prevent uncontrolled automatic retries.
    

# 20. Database Security Design

## 20.1 Database Access

The Core Service shall maintain exclusive normal application access to PostgreSQL.

Dedicated application credentials shall utilize least privilege.

Administrative and migration privileges should remain separate from ordinary runtime privileges.

PostgreSQL shall not be publicly exposed.

## 20.2 GORM Security

The repository layer shall:

- Utilize parameterized query conditions.
    
- Avoid constructing SQL directly from untrusted strings.
    
- Validate dynamic sorting and filtering attributes.
    
- Apply appropriate project ownership filters.
    
- Use database transactions for related operations.
    
- Handle database errors safely.
    
- Restrict GORM usage to persistence components.
    

GORM shall not be considered automatic protection against all SQL injection risks.

## 20.3 Database Integrity

Database constraints shall enforce:

- Primary key uniqueness
    
- Foreign key integrity
    
- Required attributes
    
- Supported status values
    
- Valid numerical limits
    
- Appropriate resource relationships
    
- Project-specific association consistency
    

Related operations shall utilize transactions where atomic persistence is required.

## 20.4 Sensitive Assessment Data

HTTP traffic may contain restricted authentication information.

Security controls shall address:

- Database volume permissions
    
- Host storage encryption
    
- Backup protection
    
- HTTP body retention limits
    
- Sensitive credential storage
    
- Controlled data export
    
- Project deletion behavior
    

Application-level encryption of selected sensitive fields remains a pending design decision.

## 20.5 Data Retention

The system shall establish controlled retention behavior for:

- Captured HTTP transactions
    
- Browser session information
    
- Crawl results
    
- AI conversations
    
- Operational logs
    
- Database backups
    

Deleting application records shall not be represented as guaranteed secure erasure from all backups or physical storage.

# 21. Container and Infrastructure Security

## 21.1 Container Privileges

Backend containers shall:

- Run as non-root users where practical.
    
- Avoid privileged execution.
    
- Avoid unnecessary Linux capabilities.
    
- Avoid mounting the Docker socket.
    
- Avoid unnecessary host filesystem mounts.
    
- Utilize restricted writable directories.
    
- Utilize read-only filesystems where compatible.
    
- Apply CPU and memory limits.
    

## 21.2 Container Networking

Network access shall reflect service responsibilities.

|Component|Required Communication|
|---|---|
|Core Service|Desktop, PostgreSQL, Crawler, AI Agent, authorized targets|
|Crawler|Core Service and authorized targets|
|AI Agent|Core Service and approved AI providers|
|PostgreSQL|Core Service and controlled administrative operations|

Network segmentation shall reduce unnecessary lateral service access.

Docker Compose network membership alone shall not be considered a complete outbound network security policy.

## 21.3 Container Images

- Utilize maintained base images.
    
- Minimize unnecessary runtime packages.
    
- Apply multi-stage builds where appropriate.
    
- Scan container images.
    
- Protect build and runtime secrets.
    
- Maintain controlled dependency versions.
    
- Update vulnerable components according to assessed risk.
    

## 21.4 Service Availability

- Implement service health checks.
    
- Configure operation timeouts.
    
- Support graceful shutdown.
    
- Limit resource consumption.
    
- Identify interrupted operations.
    
- Avoid uncontrolled restart or retry behavior.
    

# 22. Secrets and Configuration Management

Secrets may include:

- PostgreSQL credentials
    
- Internal service authentication credentials
    
- Local API authentication credentials
    
- External AI provider API keys
    
- CI/CD credentials
    
- Release signing credentials
    

## Required Controls

- Do not hardcode secrets in source code.
    
- Do not commit actual environment files.
    
- Maintain example configuration files without secret values.
    
- Restrict secret access to required components.
    
- Avoid embedding secrets within container images.
    
- Avoid exposing secrets through frontend state.
    
- Exclude secrets from routine logs.
    
- Rotate compromised credentials.
    
- Use protected runtime configuration.
    

Local development environment files may be supported, but production secret storage and distribution mechanisms require further design.

# 23. Security Logging and Accountability

## 23.1 Security-Relevant Events

|Event|Recorded Information|
|---|---|
|Application startup|Timestamp and component status|
|Authentication failure|Component, timestamp, and request identifier|
|Scope rule modification|Project, rule identifier, and operation|
|Out-of-scope rejection|Project, operation, and rejection reason|
|Crawl initiation|Job identifier, project, and configured limits|
|Crawl cancellation|Job identifier and final status|
|AI context submission|Project, request identifier, and approval metadata|
|Project deletion|Project identifier and operation result|
|Service failure|Service, request identifier, and error category|
|Security control failure|Relevant component and failure category|

## 23.2 Sensitive Logging Restrictions

Routine diagnostic logs shall not include:

- Authentication tokens
    
- Passwords
    
- API keys
    
- Database credentials
    
- Complete authentication cookies
    
- Unnecessary HTTP bodies
    
- Unnecessary AI prompts or approved context
    
- Sensitive URL query values
    

## 23.3 Log Integrity

Logs shall utilize consistent timestamps and request identifiers.

Log content derived from external input shall be sanitized or safely structured.

Local operational logs shall not be represented as tamper-proof audit records.

A dedicated immutable audit system remains outside the initial MVP scope.

# 24. Software Supply Chain Security

## 24.1 Source Code Protection

- Utilize version control.
    
- Protect the main branch.
    
- Review significant source code changes.
    
- Require applicable automated checks.
    
- Restrict unnecessary repository permissions.
    
- Protect repository and account credentials.
    

## 24.2 Dependency Management

- Maintain Go and npm dependency manifests.
    
- Maintain dependency lock or checksum files.
    
- Utilize trusted dependency sources.
    
- Review unnecessary dependencies.
    
- Scan dependencies for known vulnerabilities.
    
- Review dependency updates before integration.
    

## 24.3 CI/CD Security

GitHub Actions workflows shall:

- Utilize least privilege token permissions.
    
- Restrict access to secrets.
    
- Validate untrusted contribution workflows.
    
- Utilize trusted and appropriately pinned third-party actions.
    
- Perform automated security validation.
    
- Protect release operations.
    
- Avoid executing untrusted contribution code with privileged credentials.
    

## 24.4 Candidate Security Tools

|Tool|Responsibility|
|---|---|
|Semgrep|Static application security testing|
|Gitleaks|Secrets detection|
|govulncheck|Go vulnerability analysis|
|Dependabot|Dependency update monitoring|
|Trivy|Container and dependency security scanning|
|golangci-lint|Go code quality checks|
|ESLint|TypeScript and React code quality|

Specific pipeline implementations shall be defined in the DevSecOps Pipeline Design Specification.

## 24.5 Release Integrity

Future distributed application artifacts should utilize:

- Controlled release workflows
    
- Artifact checksums
    
- Dependency and image version tracking
    
- Software Bill of Materials
    
- Artifact signing where appropriate
    
- Release provenance where practical
    

Final release signing mechanisms remain pending.

# 25. Threat Mitigation Traceability

|Threats|Associated Security Controls|
|---|---|
|T-001, T-004, T-006|SC-001, SC-006|
|T-002|SC-002, SC-003|
|T-003, T-037, T-041|SC-004|
|T-005|SC-005, SC-035|
|T-007|SC-007|
|T-008|SC-014|
|T-009|SC-036|
|T-010|SC-029, SC-037|
|T-011, T-012|SC-008, SC-011|
|T-013, T-042|SC-010|
|T-014|SC-011, SC-014|
|T-015|SC-015|
|T-016, T-017, T-018|SC-012, SC-013, SC-021|
|T-019|SC-012, SC-022|
|T-020|SC-014|
|T-021|SC-039|
|T-022|SC-019|
|T-023, T-024|SC-009, SC-021|
|T-025|SC-008, SC-009, SC-021|
|T-026, T-027|SC-020, SC-021|
|T-028, T-045|SC-028|
|T-029|SC-038|
|T-030, T-040, T-048|SC-017, SC-019|
|T-031, T-035|SC-012, SC-013, SC-021|
|T-032, T-033|SC-014, SC-022|
|T-034|SC-022|
|T-036|SC-028, SC-038|
|T-038|SC-025, SC-026|
|T-039, T-046|SC-023, SC-024|
|T-043|SC-026|
|T-044|SC-014|
|T-047|SC-016, SC-017|
|T-049, T-053|SC-027|
|T-050|SC-027, SC-035, SC-040|
|T-051|SC-018, SC-024, SC-035, SC-040|
|T-052|SC-014, SC-035|
|T-054|SC-029, SC-037|
|T-055|SC-029, SC-031, SC-033|
|T-056|SC-017, SC-030|
|T-057, T-058, T-061|SC-033|
|T-059|SC-032, SC-037|
|T-060|SC-034|

These mappings represent proposed mitigation relationships rather than verified security guarantees.

# 26. Security Test Plan

|Test ID|Security Test|Expected Result|
|---|---|---|
|ST-001|Target website attempts privileged Electron access|Access denied|
|ST-002|Unauthorized renderer submits IPC command|Command rejected|
|ST-003|Captured HTML contains executable script|Displayed without execution|
|ST-004|AI response contains unsafe active content|Content cannot execute|
|ST-005|Target requests restricted browser permissions|Permission denied unless explicitly supported|
|ST-006|Switch between projects with active browser sessions|Session information remains isolated|
|ST-007|Request Core API without authentication|Request rejected|
|ST-008|Submit unauthorized microservice request|Request rejected|
|ST-009|Request a resource from another project|Resource access rejected|
|ST-010|Submit invalid or malformed API data|Controlled validation error|
|ST-011|Submit database injection test input|Input cannot alter query structure|
|ST-012|Execute an out-of-scope HTTP request|Operation rejected|
|ST-013|Follow redirect to an unauthorized destination|Redirect blocked|
|ST-014|Resolve a target to a prohibited infrastructure address|Operation rejected|
|ST-015|Change scope while a crawl is running|Affected job revalidated or canceled|
|ST-016|Crawl reaches maximum request count|Further discovery stops|
|ST-017|Cancel active crawler job|Job terminates safely|
|ST-018|Crawl receives oversized response|Applicable limit enforced|
|ST-019|Disable interception with pending requests|Pending requests safely resolved|
|ST-020|Stop the Crawler Microservice|Unrelated functionality remains available|
|ST-021|Stop the AI Agent Microservice|Manual assessment functionality remains available|
|ST-022|Simulate database failure|Persistent operations fail safely|
|ST-023|Submit AI context without approval|External transfer prevented|
|ST-024|Change context after approval|Renewed approval required|
|ST-025|Submit context containing test credentials|Restricted data excluded unless explicitly approved|
|ST-026|Provide indirect prompt injection test content|Authorization and tool restrictions remain effective|
|ST-027|Submit repeated AI requests beyond configured limits|Applicable limits enforced|
|ST-028|Attempt direct database access from Crawler|Access denied|
|ST-029|Inspect container runtime privileges|Unnecessary privileges absent|
|ST-030|Inspect publicly exposed service interfaces|Only necessary interfaces exposed|
|ST-031|Verify routine log contents|Restricted secrets absent|
|ST-032|Simulate conflicting database operations|Relational integrity preserved|
|ST-033|Delete project containing assessment resources|Applicable data and session cleanup performed|
|ST-034|Scan dependencies and container images|Findings identified and evaluated|
|ST-035|Submit test secret to security scanner|Detection mechanism identifies test secret|
|ST-036|Validate CI/CD permissions|Least privilege configuration confirmed|

All active security verification shall utilize authorized and controlled test environments.

# 27. Risk Treatment

|Treatment|Description|
|---|---|
|Mitigate|Introduce controls to reduce likelihood or impact|
|Avoid|Remove the functionality or unsafe behavior|
|Accept|Document remaining risk and justification|
|Transfer|Assign applicable risk through external arrangements|

## Risk Treatment Rules

- Critical risks shall be prioritized before affected functionality is released.
    
- High risks shall receive documented mitigation and verification.
    
- Medium risks shall be evaluated according to implementation priorities.
    
- Low risks may be monitored or accepted with appropriate justification.
    
- Residual risk shall be documented after mitigation.
    
- Risk acceptance shall not substitute for required security controls.
    

# 28. MVP Security Priorities

## Priority 1 — Browser Security

- Chromium isolation
    
- Restricted Electron IPC
    
- Protected CDP access
    
- Safe rendering of captured data
    
- Project-specific browser sessions
    

## Priority 2 — API and Scope Security

- Local API authentication
    
- Private microservice authentication
    
- Project resource authorization
    
- Default-deny testing scope
    
- Destination and redirect validation
    

## Priority 3 — Data Protection

- Database access restrictions
    
- GORM query security
    
- Credential management
    
- Sensitive HTTP storage protection
    
- Resource and retention limits
    

## Priority 4 — Microservice Security

- Container least privilege
    
- Service network isolation
    
- Crawl execution limits
    
- Service failure handling
    

## Priority 5 — AI Security

- Context approval
    
- Sensitive information protection
    
- Prompt injection mitigation
    
- Restricted AI capabilities
    
- Safe output presentation
    

## Priority 6 — Supply Chain Security

- Secrets detection
    
- Dependency scanning
    
- Static security analysis
    
- Container scanning
    
- Protected CI/CD workflows
    

Security priorities shall be implemented alongside their corresponding functional capabilities.

# 29. Security Release Criteria

Before releasing the Blackout MVP:

- Target websites are isolated from privileged application functionality.
    
- Electron IPC operations are authenticated through trusted process boundaries and validated.
    
- CDP interfaces are not unnecessarily exposed.
    
- Backend APIs require appropriate authentication.
    
- Private microservice interfaces are protected.
    
- Project resource ownership is enforced.
    
- Active security testing requires valid scope authorization.
    
- Redirected and resolved destinations are validated.
    
- Protected infrastructure cannot be targeted through ordinary assessment workflows.
    
- Crawler jobs enforce configured execution limits.
    
- HTTP capture and body storage enforce resource limits.
    
- AI context requires appropriate approval.
    
- AI functionality cannot autonomously execute privileged operations.
    
- Database access is restricted.
    
- Sensitive credentials are absent from routine logs.
    
- Required security tests pass.
    
- Dependencies and container images undergo security scanning.
    
- Critical identified risks are resolved or the affected functionality is withheld.
    
- Remaining risks are documented.
    

# 30. Incident Response and Vulnerability Handling

## 30.1 Security Incident Categories

- Credential exposure
    
- Unauthorized backend access
    
- Assessment data disclosure
    
- Testing scope bypass
    
- Browser isolation failure
    
- Malicious dependency discovery
    
- Compromised build infrastructure
    

## 30.2 Initial Response Procedure

1. Identify the affected component and security impact.
    
2. Disable or isolate affected functionality where appropriate.
    
3. Preserve relevant diagnostic information securely.
    
4. Revoke or rotate compromised credentials.
    
5. Identify the underlying vulnerability.
    
6. Implement corrective changes.
    
7. Verify the correction through security testing.
    
8. Update the threat model and relevant documentation.
    
9. Notify affected parties where applicable.
    

## 30.3 Vulnerability Reporting

A SECURITY.md file should document:

- Supported application versions
    
- Vulnerability reporting instructions
    
- Appropriate reporting channels
    
- Responsible disclosure expectations
    
- Security update information
    

# 31. Threat Model Maintenance

The threat model shall be reviewed when significant architectural or functional changes occur.

Review triggers include:

- Introduction of a new backend service
    
- Changes to browser integration
    
- Changes to IPC permissions
    
- Changes to testing scope logic
    
- Changes to database ownership
    
- Introduction of new AI capabilities
    
- Introduction of MCP or autonomous tool execution
    
- Changes to external provider integration
    
- Changes to deployment architecture
    
- Discovery of a security vulnerability
    
- Introduction of new privileged operations
    

Threat status shall progress through:

- Identified
    
- Mitigation Planned
    
- In Progress
    
- Implemented
    
- Verified
    
- Accepted
    
- Closed
    

Threat records shall remain traceable to relevant controls and security tests.

# 32. Pending Security Design Decisions

    
- Service authentication credential distribution
    
- Internal transport encryption requirements
    
- Browser permission policy
    
- Browser download handling
    
- Protected infrastructure destination policy
    
- Scope policy consistency mechanism
    
- Container outbound network restrictions
    
- Database encryption strategy
    
- Sensitive HTTP data retention defaults
    
- Browser session storage protection
    
- Secret storage implementation
    
- Backup encryption and recovery
    
- AI provider data retention requirements
    
- AI context redaction implementation
    
- Operational log retention
    
- Maximum HTTP request and response sizes
    
- Crawler concurrency limits
    
- AI request and usage limits
    
- Dependency security acceptance policy
    
- Application signing and release integrity mechanisms
    
- Residual risk acceptance criteria
    

# 33. Security References

- Microsoft Security Development Lifecycle — Secure by Design  
    [https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design](https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design)
    
- Electron Security Documentation  
    [https://www.electronjs.org/docs/latest/tutorial/security/](https://www.electronjs.org/docs/latest/tutorial/security/)
    
- Electron Context Isolation  
    [https://www.electronjs.org/docs/latest/tutorial/context-isolation/](https://www.electronjs.org/docs/latest/tutorial/context-isolation/)
    
- OWASP Server-Side Request Forgery Prevention Cheat Sheet  
    [https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html)
    
- OWASP LLM Prompt Injection Prevention Cheat Sheet  
    [https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)
    
- OWASP Top 10 for LLM Applications — Prompt Injection  
    [https://genai.owasp.org/llm2026/llm012026-prompt-injection/](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
    

# 34. Review Notes

- Additional assets:
    
- Additional threat actors:
    
- Additional trust boundaries:
    
- Threats to reconsider:
    
- Risk rating modifications:
    
- Additional security controls:
    
- Security implementation concerns:
    
- Accepted residual risks:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
