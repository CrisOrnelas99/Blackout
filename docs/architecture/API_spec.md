# BLACKOUT — API Design Specification
![[download 3.svg]]
**Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Status:** API and Backend Design  
**Architecture:** Hybrid Service-Oriented Architecture  
**Backend Language:** Go  
**Communication Protocol:** REST / HTTP  
**Data Exchange Format:** JSON

**Related Documents:**

- Software Requirements Specification v0.3
    
- Software Design Document v0.2
    
- Use Case Specification v0.1
    
- Database Design Specification v0.1
    

---

# 1. API Overview

Blackout will utilize REST APIs to facilitate communication between the Electron Desktop Application, Core Service, Web Crawler Microservice, and AI Agent Microservice.

The Core Service will serve as the primary backend entry point for the Desktop Application and will coordinate operations involving the independent microservices.

Browser-specific functionality will utilize restricted Electron Inter-Process Communication (IPC) interfaces rather than REST endpoints where direct browser integration is required.

# 2. Backend Architecture

## 2.1 Layered Architecture

Blackout's Go backend services will utilize a layered architecture with clearly separated responsibilities.

|Layer|Responsibility|
|---|---|
|Router|Maps incoming HTTP requests to controllers|
|Middleware|Authentication, request validation, logging, and request processing|
|Controller|Handles HTTP requests and responses|
|Service|Implements business logic and coordinates operations|
|Repository|Handles database access and persistence|
|DTO|Defines API request and response structures|
|Model|Represents internal domain entities|
|Client|Communicates with external services|
|Mapper|Converts between DTOs and models|
|Configuration|Manages application and environment configuration|
|Errors|Defines and manages application errors|

## 2.2 Controller Layer

The controller layer will handle communication between API consumers and the service layer.

### Responsibilities

- Receive HTTP requests.
    
- Extract path and query parameters.
    
- Deserialize request bodies into DTOs.
    
- Validate request structure.
    
- Invoke appropriate service methods.
    
- Convert service results into response DTOs.
    
- Return appropriate HTTP status codes.
    
- Return standardized API errors.
    

### Constraints

- Controllers shall not directly access PostgreSQL.
    
- Controllers shall not contain substantial business logic.
    
- Controllers shall not directly implement specialized security operations.
    

## 2.3 Service Layer

The service layer will implement application business logic and coordinate system operations.

### Responsibilities

- Execute application business logic.
    
- Enforce business rules.
    
- Validate project resource ownership.
    
- Enforce authorized testing scope.
    
- Coordinate repository operations.
    
- Coordinate microservice communication.
    
- Manage application workflows.
    
- Return domain results and application errors.
    

### Constraints

- Services shall not depend directly on HTTP request or response objects.
    
- Services shall communicate with persistence components through repository interfaces.
    
- Services shall communicate with external components through appropriate client interfaces.
    

## 2.4 Repository Layer

The repository layer will encapsulate persistent database operations.

### Responsibilities

- Create database records.
    
- Retrieve database records.
    
- Update database records.
    
- Delete database records.
    
- Execute parameterized SQL queries.
    
- Manage database transactions where applicable.
    
- Map database records to internal models.
    
- Translate database failures into appropriate application errors.
    

### Constraints

- Repositories shall not contain substantial business logic.
    
- Repositories shall not directly communicate with controllers.
    
- Repositories shall not determine HTTP response status codes.
    
- PostgreSQL repositories shall initially exist exclusively within the Core Service.
    

## 2.5 Data Transfer Objects (DTOs)

DTOs will define structured data exchanged through API interfaces.

### DTO Categories

|Category|Purpose|
|---|---|
|Request DTO|Defines data accepted by an endpoint|
|Response DTO|Defines data returned by an endpoint|
|Filter DTO|Defines filtering and pagination parameters|
|Service Request DTO|Defines requests between backend services|
|Service Response DTO|Defines responses between backend services|
|Error DTO|Defines standardized error responses|

DTOs shall remain separate from internal domain models.

Sensitive internal attributes shall not be exposed through response DTOs unless explicitly required and authorized.

## 2.6 Models

Models will represent internal application entities and domain information.

Potential models include:

- Project
    
- Target
    
- BrowserSession
    
- ScopeRule
    
- HTTPRequest
    
- HTTPResponse
    
- SavedRequest
    
- CrawlSession
    
- Endpoint
    
- AIConversation
    
- AIMessage
    

Models shall not automatically determine the public API response structure.

Persistence-specific models may be introduced when necessary.

## 2.7 Client Layer

The client layer will encapsulate communication with independently running services and external systems.

|Client|Responsibility|
|---|---|
|CrawlerClient|Communicates with the Crawler Microservice|
|AIAgentClient|Communicates with the AI Agent Microservice|
|HTTPClient|Executes authorized HTTP requests against target applications|
|AIProviderClient|Communicates with external AI providers|

Client implementations will manage request construction, response parsing, communication failures, and operation timeouts.

## 2.8 Error Handling

Application errors will be defined independently of HTTP transport concerns.

Potential error categories include:

- Invalid input
    
- Resource not found
    
- Resource conflict
    
- Unauthorized access
    
- Out-of-scope operation
    
- Database failure
    
- External service unavailable
    
- Operation timeout
    
- Internal application error
    

The controller layer will translate application errors into appropriate HTTP responses.

Go error wrapping and sentinel or typed errors may be utilized.

# 3. Layer Communication

## 3.1 Core Service Request Flow

API Request → Router → Middleware → Controller → Service → Repository → PostgreSQL

Database results will return through the repository and service layers.

The controller will convert returned information into an appropriate response DTO.

## 3.2 Microservice Request Flow

API Request → Router → Middleware → Controller → Service → Specialized Operation

The Crawler and AI Agent microservices will not require PostgreSQL repository implementations during the initial release.

Temporary execution state may be managed through internal state management interfaces.

## 3.3 Dependency Management

- Controllers depend on services.
    
- Services depend on repository and client interfaces.
    
- Repositories depend on database connectivity.
    
- Clients depend on external communication mechanisms.
    
- Dependencies will be supplied through constructor-based dependency injection where practical.
    
- Application startup will initialize and connect required dependencies.
    
- Circular dependencies shall be avoided.
    

# 4. API Conventions

## 4.1 General Standards

|Convention|Selection|
|---|---|
|API style|REST|
|API versioning|URI-based versioning|
|Base API path|/api/v1|
|Internal API path|/internal/v1|
|Data format|JSON|
|Content type|application/json|
|JSON naming|snake_case|
|Resource identifiers|UUID|
|Timestamp format|ISO 8601 / RFC 3339 UTC|
|Resource naming|Plural nouns|
|Error format|Standardized JSON error object|
|Pagination|Limit and offset initially|

## 4.2 HTTP Methods

|Method|Purpose|
|---|---|
|GET|Retrieve resources|
|POST|Create resources or initiate operations|
|PATCH|Partially update resources|
|DELETE|Remove resources|

## 4.3 HTTP Status Codes

|Code|Meaning|
|---|---|
|200|Successful operation|
|201|Resource successfully created|
|202|Operation accepted for asynchronous execution|
|204|Successful operation without response content|
|400|Invalid request|
|401|Authentication required or invalid|
|403|Operation forbidden|
|404|Resource not found|
|409|Resource or operation conflict|
|413|Request content exceeds permitted limits|
|422|Request fails semantic validation|
|429|Request or operation limit exceeded|
|500|Internal application error|
|502|Invalid or failed upstream service response|
|503|Required service unavailable|
|504|Upstream operation timeout|

HTTP status codes returned by target applications shall be distinguished from Blackout API status codes.

## 4.4 Pagination

Resource collection endpoints may support:

|Parameter|Purpose|
|---|---|
|limit|Maximum records returned|
|offset|Number of records skipped|
|sort|Requested sorting attribute|
|order|Ascending or descending order|

Default and maximum pagination limits will be established during implementation.

## 4.5 Authentication

The initial release will utilize authenticated local application and service communication rather than traditional multi-user authentication.

For MS-01, the trusted Electron main process and Core Service shall use
independently generated service credentials supplied through protected runtime
configuration. Internal microservice authentication remains deferred.

- The Desktop Application shall authenticate requests to the Core Service.
    
- The Core Service shall authenticate requests to internal microservices.
    
- Untrusted target web content shall not receive service credentials.
    
- Authentication credentials shall not appear in URLs.
    
- Internal service interfaces shall not be unnecessarily exposed to the host network.
    

# 5. Service Interfaces

|Service|Consumers|Interface|
|---|---|---|
|Core Service|Electron Desktop Application|REST API|
|Crawler Microservice|Core Service|Private REST API|
|AI Agent Microservice|Core Service|Private REST API|
|Electron Browser Integration|Trusted Desktop Renderer|Restricted IPC|
|External AI Provider|AI Agent Microservice|Provider HTTPS API|
|PostgreSQL|Core Service|PostgreSQL protocol|

# 6. Core Service API

**Base Path:** /api/v1

The Core Service API will expose project management, assessment data, scope management, HTTP execution, crawler coordination, and AI coordination functionality.

---

## M01 — Project and Workspace Management

### Project Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects|Retrieve existing projects|200|
|POST|/projects|Create an assessment project|201|
|GET|/projects/{project_id}|Retrieve a project|200|
|PATCH|/projects/{project_id}|Update project information|200|
|DELETE|/projects/{project_id}|Delete a project|204|
|GET|/projects/{project_id}/workspace|Retrieve project workspace information|200|

### Target Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/targets|Retrieve project targets|200|
|POST|/projects/{project_id}/targets|Create a target|201|
|GET|/projects/{project_id}/targets/{target_id}|Retrieve a target|200|
|PATCH|/projects/{project_id}/targets/{target_id}|Update a target|200|
|DELETE|/projects/{project_id}/targets/{target_id}|Delete a target|204|

### Controllers

- ProjectController
    
- TargetController
    
- WorkspaceController
    

### Services

- ProjectService
    
- TargetService
    
- WorkspaceService
    

### Repositories

- ProjectRepository
    
- TargetRepository
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CreateProjectRequest|name, description|
|UpdateProjectRequest|name, description|
|CreateTargetRequest|name, base_url, description|
|UpdateTargetRequest|name, base_url, description|
|ListProjectsQuery|limit, offset, sort, order|

### Response DTOs

|DTO|Attributes|
|---|---|
|ProjectResponse|id, name, description, created_at, updated_at|
|ProjectListResponse|items, pagination|
|TargetResponse|id, project_id, name, base_url, description, timestamps|
|TargetListResponse|items, pagination|
|WorkspaceResponse|project, targets, resource summaries|

### Validation and Business Rules

- Project names shall not be empty.
    
- Target URLs shall utilize supported HTTP or HTTPS schemes.
    
- Target resources shall belong to the specified project.
    
- Registering a target shall not automatically authorize active testing.
    
- Project deletion shall coordinate active operations and associated resource deletion.
    

---

## M02 — Integrated Security Browser

Browser navigation and live browser operations will primarily utilize Electron IPC.

REST endpoints will support browser session metadata persistence.

### Browser Session Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/browser-sessions|Retrieve browser session metadata|200|
|POST|/projects/{project_id}/browser-sessions|Register a browser session|201|
|GET|/projects/{project_id}/browser-sessions/{session_id}|Retrieve browser session metadata|200|
|PATCH|/projects/{project_id}/browser-sessions/{session_id}|Update browser session metadata|200|
|DELETE|/projects/{project_id}/browser-sessions/{session_id}|Remove browser session metadata|204|

### Controllers

- BrowserSessionController
    

### Services

- BrowserSessionService
    

### Repositories

- BrowserSessionRepository
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CreateBrowserSessionRequest|name, session_identifier|
|UpdateBrowserSessionRequest|name, ended_at|

### Response DTOs

|DTO|Attributes|
|---|---|
|BrowserSessionResponse|id, project_id, name, session_identifier, created_at, ended_at|
|BrowserSessionListResponse|items, pagination|

### Validation and Business Rules

- Browser sessions shall be associated with individual projects.
    
- Browser session identifiers shall be unique.
    
- Browser credentials and cookies shall remain under Chromium session management.
    
- Deleting database metadata shall not implicitly guarantee removal of Chromium browser storage.
    
- Browser storage clearing shall be coordinated through privileged Electron functionality.
    

Browser session persistence remains deferred until the browser implementation
milestone is defined and its storage behavior is approved.

---

## M03 — HTTP Studio

### HTTP History Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/http/requests|Retrieve captured and executed requests|200|
|POST|/projects/{project_id}/http/transactions|Persist a captured transaction|201|
|POST|/projects/{project_id}/http/transactions/batch|Persist multiple captured transactions|201|
|GET|/projects/{project_id}/http/requests/{request_id}|Retrieve request details|200|
|GET|/projects/{project_id}/http/requests/{request_id}/response|Retrieve associated response|200|
|DELETE|/projects/{project_id}/http/requests/{request_id}|Delete a recorded request|204|
|DELETE|/projects/{project_id}/http/requests|Clear project HTTP history|204|

### HTTP Execution Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|POST|/projects/{project_id}/http/execute|Execute a custom HTTP request|200|
|POST|/projects/{project_id}/http/requests/{request_id}/replay|Replay an existing request|200|

### Saved Request Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/http/saved-requests|Retrieve saved requests|200|
|POST|/projects/{project_id}/http/saved-requests|Save a reusable request|201|
|GET|/projects/{project_id}/http/saved-requests/{saved_request_id}|Retrieve a saved request|200|
|PATCH|/projects/{project_id}/http/saved-requests/{saved_request_id}|Update a saved request|200|
|DELETE|/projects/{project_id}/http/saved-requests/{saved_request_id}|Delete a saved request|204|
|POST|/projects/{project_id}/http/saved-requests/{saved_request_id}/execute|Execute a saved request|200|

### Controllers

- HTTPHistoryController
    
- HTTPExecutionController
    
- SavedRequestController
    

### Services

- HTTPHistoryService
    
- HTTPExecutionService
    
- SavedRequestService
    

### Repositories

- HTTPRequestRepository
    
- HTTPResponseRepository
    
- SavedRequestRepository
    

### Clients

- HTTPClient
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CaptureHTTPTransactionRequest|request, optional response, browser_session_id|
|CaptureHTTPTransactionBatchRequest|transactions|
|ExecuteHTTPRequest|method, url, headers, body, timeout_ms|
|ReplayHTTPRequest|optional request overrides|
|CreateSavedRequest|name, description, source_request_id, method, url, headers, body|
|UpdateSavedRequest|editable saved request attributes|
|HTTPHistoryQuery|method, status_code, source, search, limit, offset|

### Response DTOs

|DTO|Attributes|
|---|---|
|HTTPRequestResponse|id, project_id, method, url, headers, body, source, status, timestamps|
|HTTPResponseDTO|id, request_id, status_code, headers, body, response_time_ms, body_truncated|
|HTTPTransactionResponse|request, optional response|
|HTTPHistoryResponse|items, pagination|
|HTTPExecutionResponse|transaction, execution_status, optional execution_error|
|SavedRequestResponse|id, name, description, method, url, headers, body, timestamps|
|SavedRequestListResponse|items, pagination|

### HTTP Data Representation

HTTP headers will be represented as arrays containing name and value pairs.

HTTP bodies will support text and Base64-encoded binary content.

The API shall distinguish unavailable, empty, and truncated body content.

### Validation and Business Rules

- Requests shall utilize supported URL schemes.
    
- Requests shall belong to the specified project.
    
- Active request execution shall require a valid testing scope.
    
- Redirected destinations shall be independently validated.
    
- Request body and response body sizes shall be limited.
    
- Request execution shall have an appropriate timeout.
    
- Original captured transactions shall remain unchanged during replay.
    
- Each execution shall create an independent request record when persistence is enabled.
    
- Credentials and sensitive headers shall not appear in routine logs.
    
- Clearing traffic history shall not automatically delete independent saved request templates.
    

Batch persistence and saved requests are proposed capabilities that may be deferred if necessary.

Live browser interception shall utilize Electron IPC rather than these REST endpoints.

---

## M04 — Target Scope Management

### Scope Rule Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/scope-rules|Retrieve project scope rules|200|
|POST|/projects/{project_id}/scope-rules|Create a scope rule|201|
|GET|/projects/{project_id}/scope-rules/{rule_id}|Retrieve a scope rule|200|
|PATCH|/projects/{project_id}/scope-rules/{rule_id}|Update a scope rule|200|
|DELETE|/projects/{project_id}/scope-rules/{rule_id}|Delete a scope rule|204|
|POST|/projects/{project_id}/scope/validate|Evaluate a proposed destination|200|

### Controllers

- ScopeController
    

### Services

- ScopeService
    
- ScopeValidationService
    

### Repositories

- ScopeRuleRepository
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CreateScopeRuleRequest|rule_type, scheme, host, port, path, include_subdomains, enabled|
|UpdateScopeRuleRequest|editable scope rule attributes|
|ValidateScopeRequest|url, operation_type|

### Response DTOs

|DTO|Attributes|
|---|---|
|ScopeRuleResponse|id, project_id, rule_type, scheme, host, port, path, include_subdomains, enabled, timestamps|
|ScopeRuleListResponse|items|
|ScopeValidationResponse|authorized, matched_rule_ids, reason|

### Validation and Business Rules

- Active testing shall be denied by default.
    
- Matching deny rules shall take precedence over allow rules.
    
- Destination matching shall utilize normalized URL components.
    
- Subdomain authorization shall require explicit configuration.
    
- Scope validation results shall not function as permanent authorization tokens.
    
- Executing components shall enforce scope independently.
    
- Scope changes shall trigger cancellation or revalidation of affected active operations.
    
- AI-generated instructions shall not override scope restrictions.
    

---

## M05 — Web Crawler and Sitemap

### Crawl Management Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/crawls|Retrieve crawl sessions|200|
|POST|/projects/{project_id}/crawls|Initiate an authorized crawl|202|
|GET|/projects/{project_id}/crawls/{crawl_id}|Retrieve crawl session details|200|
|GET|/projects/{project_id}/crawls/{crawl_id}/progress|Retrieve crawl progress|200|
|GET|/projects/{project_id}/crawls/{crawl_id}/results|Retrieve available crawl results|200|
|POST|/projects/{project_id}/crawls/{crawl_id}/cancel|Request crawl cancellation|202|
|DELETE|/projects/{project_id}/crawls/{crawl_id}|Delete an inactive crawl record|204|

### Endpoint Discovery and Sitemap Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/endpoints|Retrieve discovered endpoints|200|
|GET|/projects/{project_id}/endpoints/{endpoint_id}|Retrieve endpoint details|200|
|DELETE|/projects/{project_id}/endpoints/{endpoint_id}|Remove a discovered endpoint|204|
|GET|/projects/{project_id}/sitemap|Retrieve organized application resources|200|

### Controllers

- CrawlController
    
- EndpointController
    
- SitemapController
    

### Services

- CrawlService
    
- EndpointService
    
- SitemapService
    

### Repositories

- CrawlSessionRepository
    
- EndpointRepository
    

### Clients

- CrawlerClient
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CreateCrawlRequest|target_id, start_url, max_depth, max_requests, max_duration_seconds|
|ListCrawlsQuery|status, limit, offset|
|ListEndpointsQuery|target_id, crawl_id, method, status_code, search, limit, offset|

### Response DTOs

|DTO|Attributes|
|---|---|
|CrawlSessionResponse|id, project_id, target_id, start_url, limits, status, timestamps|
|CrawlProgressResponse|crawl_id, status, requests_completed, resources_discovered, elapsed_time_ms|
|CrawlResultsResponse|crawl_id, status, items, pagination|
|EndpointResponse|id, project_id, target_id, url, method, status_code, content_type, discovery_source, timestamps|
|SitemapResponse|project_id, roots, resources|
|CrawlCancellationResponse|crawl_id, status|

### Validation and Business Rules

- Crawl destinations shall be within the authorized project scope.
    
- Crawl limits shall be positive and within system-defined maximums.
    
- Crawl depth may be zero.
    
- Crawler service availability shall be checked before accepting applicable operations.
    
- Active crawl sessions shall not be deleted without first resolving the operation.
    
- Canceled or failed operations shall not be marked as successfully completed.
    
- Available partial results may be retained.
    
- Discovered resources shall be validated before persistence.
    
- Duplicate endpoint records shall be avoided.
    
- Sitemap resources shall remain associated with the correct project.
    

---

## M06 — AI Security Agent

### AI Conversation Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/ai/conversations|Retrieve AI conversations|200|
|POST|/projects/{project_id}/ai/conversations|Create an AI conversation|201|
|GET|/projects/{project_id}/ai/conversations/{conversation_id}|Retrieve a conversation|200|
|PATCH|/projects/{project_id}/ai/conversations/{conversation_id}|Update conversation information|200|
|DELETE|/projects/{project_id}/ai/conversations/{conversation_id}|Delete a conversation|204|

### AI Message Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/projects/{project_id}/ai/conversations/{conversation_id}/messages|Retrieve conversation messages|200|
|POST|/projects/{project_id}/ai/conversations/{conversation_id}/messages|Submit an AI question or instruction|200|

### AI Context Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|POST|/projects/{project_id}/ai/context/preview|Preview selected project context|200|

### Controllers

- AIConversationController
    
- AIMessageController
    
- AIContextController
    

### Services

- AIConversationService
    
- AIMessageService
    
- AIContextService
    

### Repositories

- AIConversationRepository
    
- AIMessageRepository
    

### Clients

- AIAgentClient
    

### Request DTOs

|DTO|Attributes|
|---|---|
|CreateAIConversationRequest|title|
|UpdateAIConversationRequest|title|
|SubmitAIMessageRequest|content, approved_context, context_approval|
|AIContextPreviewRequest|selected_resources, selected_fields|
|ListAIMessagesQuery|limit, offset|

### Response DTOs

|DTO|Attributes|
|---|---|
|AIConversationResponse|id, project_id, title, timestamps|
|AIConversationListResponse|items, pagination|
|AIMessageResponse|id, conversation_id, sequence_number, role, content, context_metadata, created_at|
|AIMessageExchangeResponse|user_message, assistant_message|
|AIContextPreviewResponse|selected_context, sensitive_content_indicators, estimated_size, context_identifier|

### Supported AI Context Types

- HTTP request
    
- HTTP response
    
- HTTP transaction
    
- Discovered endpoint
    
- Selected application resource
    
- User-provided text
    

### Validation and Business Rules

- AI context shall belong to the active project.
    
- Only explicitly approved information shall be transferred externally.
    
- Context approval shall correspond to the exact information being submitted.
    
- Context shall be revalidated if underlying resource information changes.
    
- Sensitive credentials shall be excluded by default where practical.
    
- User messages shall not be empty.
    
- Context and message sizes shall be limited.
    
- External AI failures shall not interrupt manual security operations.
    
- AI-generated security observations shall not automatically become validated vulnerabilities.
    
- The MVP AI service shall not autonomously execute security operations.
    

AI analysis and remediation guidance will initially utilize the same message submission endpoint rather than separate endpoints for each type of question.

AI response streaming may be added after synchronous communication is validated.

# 7. Core Service System Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/health/live|Retrieve Core Service liveness|200|
|GET|/health/ready|Retrieve Core Service readiness|200|
|GET|/system/services|Retrieve backend service availability|200|
|GET|/system/version|Retrieve application and API version information|200|

Health endpoints shall not expose credentials or sensitive internal configuration.

# 8. Web Crawler Microservice API

**Base Path:** /internal/v1  
**Consumer:** Core Service

The Crawler Microservice API shall remain private to authorized backend components.

## 8.1 Crawl Job Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|POST|/jobs|Accept and initiate a crawl job|202|
|GET|/jobs/{job_id}|Retrieve job details|200|
|GET|/jobs/{job_id}/progress|Retrieve job progress|200|
|GET|/jobs/{job_id}/results|Retrieve available discovery results|200|
|POST|/jobs/{job_id}/cancel|Request job cancellation|202|
|DELETE|/jobs/{job_id}|Release completed job state|204|

## 8.2 Health Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/health/live|Retrieve service liveness|200|
|GET|/health/ready|Retrieve service readiness|200|

## 8.3 Internal Layers

|Layer|Components|
|---|---|
|Controller|CrawlJobController, HealthController|
|Service|CrawlJobService, CrawlEngineService, ScopeValidationService|
|DTO|Crawl job request, progress, result, and cancellation DTOs|
|Model|CrawlJob, CrawlProgress, DiscoveredResource|
|State Management|CrawlJobStore interface|
|Client|TargetHTTPClient|
|Parser|HTML parsing and link extraction|
|Configuration|Crawl limits and service configuration|

No PostgreSQL repository layer is required for the initial Crawler Microservice.

## 8.4 Request DTOs

|DTO|Attributes|
|---|---|
|CreateCrawlJobRequest|job_id, project_id, start_url, scope_rules, scope_version, crawl_limits|
|CrawlJobCancellationRequest|optional cancellation_reason|
|CrawlResultsQuery|limit, offset|

## 8.5 Response DTOs

|DTO|Attributes|
|---|---|
|CrawlJobResponse|job_id, status, created_at|
|CrawlJobStatusResponse|job_id, status, timestamps, optional error|
|CrawlJobProgressResponse|job_id, status, requests_completed, resources_discovered, elapsed_time_ms|
|CrawlJobResultsResponse|job_id, status, resources, pagination|
|DiscoveredResourceDTO|url, method, status_code, content_type, discovered_at|
|CrawlJobCancellationResponse|job_id, status|

## 8.6 Job Status Values

|Status|Description|
|---|---|
|PENDING|Job accepted but not started|
|RUNNING|Crawl operation in progress|
|COMPLETED|Crawl finished successfully|
|FAILED|Crawl encountered a terminal failure|
|CANCELING|Cancellation requested|
|CANCELED|Crawl operation canceled|

Persistent crawl session status shall support the applicable job lifecycle.

## 8.7 Operational Rules

- The Core Service shall supply a unique job identifier.
    
- Duplicate job submissions shall not create unintended duplicate executions.
    
- The crawler shall independently enforce the supplied authorized scope.
    
- All redirected destinations shall be validated.
    
- Crawl jobs shall enforce configured execution limits.
    
- The crawler shall not directly access PostgreSQL.
    
- The Core Service shall retrieve and persist available results.
    
- Temporary job state shall not be deleted before applicable results are retrieved.
    
- Service restarts and lost temporary state shall be communicated as interrupted or failed jobs.
    
- The crawler shall avoid intentionally modifying target application state.
    

# 9. AI Agent Microservice API

**Base Path:** /internal/v1  
**Consumer:** Core Service

The AI Agent Microservice shall encapsulate AI provider communication and contextual security analysis.

## 9.1 AI Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|POST|/analysis|Process an authorized AI request|200|
|GET|/capabilities|Retrieve supported AI capabilities|200|

## 9.2 Health Endpoints

|Method|Endpoint|Description|Success|
|---|---|---|---|
|GET|/health/live|Retrieve service liveness|200|
|GET|/health/ready|Retrieve service readiness|200|

## 9.3 Internal Layers

|Layer|Components|
|---|---|
|Controller|AnalysisController, CapabilityController, HealthController|
|Service|AIAnalysisService, ContextProcessingService, PromptService|
|DTO|Analysis request and response DTOs|
|Model|AIRequest, AIContext, AIResponse|
|Client|AIProviderClient|
|Configuration|Provider configuration and execution limits|

No PostgreSQL repository layer is required for the initial AI Agent Microservice.

## 9.4 Request DTOs

|DTO|Attributes|
|---|---|
|AIAnalysisRequest|request_id, instruction, approved_context, approved_conversation_history|
|AIContextItemDTO|resource_type, resource_id, approved_content|
|ConversationMessageDTO|role, content|

## 9.5 Response DTOs

|DTO|Attributes|
|---|---|
|AIAnalysisResponse|request_id, content, provider, model, optional usage, observations_unvalidated|
|AICapabilitiesResponse|supported_operations, supported_context_types, configured_limits|
|AIUsageDTO|input_tokens, output_tokens, total_tokens|

## 9.6 Operational Rules

- Only authorized Core Service requests shall be accepted.
    
- Context shall be limited to information supplied and approved through the Core Service.
    
- The microservice shall not independently retrieve project data.
    
- Target application content shall be treated as untrusted input.
    
- AI provider credentials shall remain restricted to the AI service.
    
- External provider requests shall enforce appropriate timeouts and size limits.
    
- AI-generated observations shall require human validation.
    
- Autonomous tool execution shall remain outside the initial release.
    
- The service shall not directly access PostgreSQL.
    

Asynchronous AI jobs, explicit cancellation endpoints, and streaming endpoints may be introduced in subsequent iterations.

# 10. Electron IPC Design

Electron IPC will handle functionality requiring privileged interaction with the integrated Chromium browser.

The following interface names are preliminary logical operations.

## 10.1 Browser Commands

|IPC Channel|Purpose|
|---|---|
|browser:open|Open the integrated browser|
|browser:close|Close the integrated browser|
|browser:navigate|Navigate to a URL|
|browser:back|Navigate backward|
|browser:forward|Navigate forward|
|browser:reload|Refresh the current page|
|browser:get-state|Retrieve browser navigation state|
|browser:clear-session|Clear applicable browser session data|
|browser:set-viewport|Update browser viewport dimensions|

## 10.2 Network Capture Commands

|IPC Channel|Purpose|
|---|---|
|network:start-capture|Enable browser traffic capture|
|network:stop-capture|Disable browser traffic capture|
|network:get-state|Retrieve network capture status|

## 10.3 Request Interception Commands

|IPC Channel|Purpose|
|---|---|
|intercept:enable|Enable request interception|
|intercept:disable|Disable request interception|
|intercept:get-pending|Retrieve pending intercepted requests|
|intercept:forward|Forward an intercepted request|
|intercept:modify-and-forward|Modify and forward an authorized request|
|intercept:discard|Discard an intercepted request|

## 10.4 Browser Events

|IPC Event|Purpose|
|---|---|
|browser:navigation-changed|Communicate browser URL changes|
|browser:loading-changed|Communicate browser loading status|
|browser:state-changed|Communicate browser state|
|browser:error|Communicate browser failures|
|network:request-captured|Communicate captured requests|
|network:response-captured|Communicate captured responses|
|network:capture-state-changed|Communicate traffic capture state|
|intercept:request-paused|Communicate intercepted requests|
|intercept:request-resolved|Communicate request resolution|
|intercept:state-changed|Communicate interception state|

## 10.5 IPC Security

- IPC operations shall be exposed through restricted preload interfaces.
    
- Generic unrestricted IPC access shall not be exposed to renderer code.
    
- IPC message senders shall be validated.
    
- IPC arguments shall be validated.
    
- Untrusted target websites shall not access Blackout's preload interfaces.
    
- Privileged browser operations shall execute outside untrusted renderer contexts.
    
- Modified browser requests shall be checked against current testing scope.
    
- Paused requests shall be safely resolved during failures and shutdown.
    
- Core Service authentication credentials shall remain outside untrusted browser contexts.
    

# 11. API Request and Response Examples

## 11.1 Create Project

**POST /api/v1/projects**

Request:

```
{
  "name": "Juice Shop Assessment",
  "description": "Local application security assessment"
}
```

Response: 201 Created

```
{
  "data": {
    "id": "b1306c7b-66cb-4f93-ae82-8064c8c769af",
    "name": "Juice Shop Assessment",
    "description": "Local application security assessment",
    "created_at": "2026-12-11T18:00:00Z",
    "updated_at": "2026-12-11T18:00:00Z"
  }
}
```

## 11.2 HTTP Request Execution

**POST /api/v1/projects/{project_id}/http/execute**

Request:

```
{
  "method": "GET",
  "url": "http://juice-shop:3000/",
  "headers": [
    {
      "name": "Accept",
      "value": "text/html"
    }
  ],
  "timeout_ms": 10000
}
```

The destination in this example represents an authorized local test application. Actual execution requires a matching project scope and configured container connectivity.

## 11.3 Initiate Crawl

**POST /api/v1/projects/{project_id}/crawls**

Request:

```
{
  "start_url": "http://juice-shop:3000/",
  "max_depth": 2,
  "max_requests": 100,
  "max_duration_seconds": 60
}
```

Response: 202 Accepted

```
{
  "data": {
    "id": "ba1a575c-98d4-4da5-9dbc-f955a736382f",
    "status": "PENDING"
  }
}
```

## 11.4 Standard Error Response

Response: 403 Forbidden

```
{
  "error": {
    "code": "OUT_OF_SCOPE",
    "message": "The requested destination is outside the authorized testing scope.",
    "request_id": "6bb00c1c-2fb8-4e77-bc32-4623a6fd7df0"
  }
}
```

## 11.5 Collection Response

```
{
  "data": [],
  "pagination": {
    "limit": 50,
    "offset": 0,
    "total": 0
  }
}
```

# 12. Standard Application Errors

|Error Code|HTTP Status|Description|
|---|---|---|
|INVALID_REQUEST|400|Malformed request|
|INVALID_IDENTIFIER|400|Invalid resource identifier|
|UNAUTHENTICATED|401|Missing or invalid authentication|
|FORBIDDEN|403|Operation is not permitted|
|OUT_OF_SCOPE|403|Destination is outside authorized boundaries|
|RESOURCE_NOT_FOUND|404|Requested resource does not exist|
|RESOURCE_CONFLICT|409|Resource or operation conflict|
|OPERATION_IN_PROGRESS|409|Conflicting operation is currently active|
|CONTEXT_CHANGED|409|AI context requires renewed approval|
|PAYLOAD_TOO_LARGE|413|Request exceeds size limits|
|VALIDATION_FAILED|422|Semantic validation failed|
|LIMIT_EXCEEDED|429|Applicable execution limit exceeded|
|INTERNAL_ERROR|500|Unexpected application failure|
|UPSTREAM_ERROR|502|Required upstream operation failed|
|SERVICE_UNAVAILABLE|503|Required service is unavailable|
|DATABASE_UNAVAILABLE|503|Database operation is unavailable|
|OPERATION_TIMEOUT|504|Upstream operation exceeded its timeout|

Internal errors shall be logged appropriately without exposing implementation details or sensitive assessment information.

# 13. Proposed Backend Package Organization

The following package organization represents an initial design rather than a finalized repository structure.

## 13.1 Core Service

```
core/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── dto/
│   ├── model/
│   ├── mapper/
│   ├── client/
│   ├── middleware/
│   ├── router/
│   ├── database/
│   ├── config/
│   ├── validation/
│   └── apperror/
├── tests/
├── Dockerfile
├── go.mod
└── go.sum
```

## 13.2 Crawler Microservice

```
crawler/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── controller/
│   ├── service/
│   ├── dto/
│   ├── model/
│   ├── client/
│   ├── crawler/
│   ├── parser/
│   ├── scope/
│   ├── jobstore/
│   ├── middleware/
│   ├── router/
│   ├── config/
│   ├── validation/
│   └── apperror/
├── tests/
├── Dockerfile
├── go.mod
└── go.sum
```

## 13.3 AI Agent Microservice

```
ai-agent/
├── cmd/
│   └── server/
│       └── main.go
├── internal/
│   ├── controller/
│   ├── service/
│   ├── dto/
│   ├── model/
│   ├── client/
│   ├── provider/
│   ├── prompt/
│   ├── context/
│   ├── middleware/
│   ├── router/
│   ├── config/
│   ├── validation/
│   └── apperror/
├── tests/
├── Dockerfile
├── go.mod
└── go.sum
```

Packages shall be introduced incrementally as required.

Empty abstraction layers and unnecessary packages shall be avoided.

# 14. API Security Design

## 14.1 Input Validation

- Validate request DTOs.
    
- Validate resource identifiers.
    
- Validate supported URL schemes.
    
- Validate request content sizes.
    
- Validate pagination parameters.
    
- Validate HTTP header representations.
    
- Validate service communication payloads.
    

## 14.2 Authorization

- Authenticate trusted application components.
    
- Validate project resource ownership.
    
- Enforce testing scope before active operations.
    
- Revalidate redirected destinations.
    
- Reject unauthorized testing operations.
    
- Prevent cross-project context disclosure.
    

## 14.3 Network Security

- Restrict Core Service exposure to the required local interface.
    
- Maintain private Crawler and AI service interfaces.
    
- Restrict PostgreSQL access.
    
- Protect against unauthorized server-side requests.
    
- Validate actual network destinations where applicable.
    
- Account for DNS resolution changes and redirects.
    
- Permit authorized private or local test targets only according to explicit scope policy.
    
- Protect Blackout infrastructure and service endpoints from unintended testing operations.
    

## 14.4 Sensitive Data Protection

- Do not expose credentials through API responses unnecessarily.
    
- Do not log authentication tokens.
    
- Restrict AI context transfers.
    
- Protect database connection credentials.
    
- Limit HTTP body persistence and retrieval.
    
- Protect privileged service authentication information.
    

## 14.5 Resource Protection

- Apply request body limits.
    
- Apply response body limits.
    
- Apply operation timeouts.
    
- Apply crawler execution limits.
    
- Apply AI context limits.
    
- Apply concurrency limits.
    
- Prevent unbounded temporary job state.
    

# 15. API Testing Strategy

|Test Category|Purpose|
|---|---|
|Controller Tests|Validate request handling and HTTP responses|
|Service Tests|Validate business logic|
|Repository Tests|Validate database operations|
|DTO Validation Tests|Validate request structures|
|Client Tests|Validate external service communication|
|API Contract Tests|Validate request and response compatibility|
|Authentication Tests|Validate trusted component access|
|Scope Enforcement Tests|Validate authorized testing boundaries|
|Integration Tests|Validate service coordination|
|Failure Tests|Validate timeouts, cancellations, and unavailable services|
|End-to-End Tests|Validate complete user workflows|

Repository integration tests may utilize a dedicated test PostgreSQL instance.

External AI provider communication may utilize mock provider implementations during automated testing.

Authorized local web applications shall be used for HTTP and crawler integration testing.

# 16. API Documentation

The REST APIs will eventually utilize OpenAPI specifications.

Proposed contract documents:

- core.openapi.yaml
    
- crawler.openapi.yaml
    
- ai-agent.openapi.yaml
    
- electron-ipc.md
    

The API Design Specification will provide the initial human-readable design.

OpenAPI documents will define detailed machine-readable endpoint contracts, parameter schemas, authentication requirements, request bodies, and response schemas.

Electron IPC interfaces will be documented separately.

# 17. API Implementation Sequence

|Phase|API Capability|
|---|---|
|Phase 1|Core health endpoints and application foundation|
|Phase 2|Project and target endpoints|
|Phase 3|Scope rule management and validation|
|Phase 4|Electron browser IPC|
|Phase 5|HTTP history and execution endpoints|
|Phase 6|Browser interception IPC|
|Phase 7|Crawler Microservice API|
|Phase 8|Core crawler coordination and sitemap endpoints|
|Phase 9|AI Agent Microservice API|
|Phase 10|Core AI conversation and context endpoints|
|Phase 11|API integration, security testing, and documentation|

# 18. Design Decisions

|Decision ID|Decision|Status|
|---|---|---|
|API-DD-001|Utilize REST APIs for backend communication|Selected for MS-01|
|API-DD-002|Utilize URI-based API versioning|Selected for MS-01|
|API-DD-003|Utilize controller, service, and repository layers|Selected|
|API-DD-004|Maintain separate DTOs and internal models|Selected|
|API-DD-005|Utilize constructor-based dependency injection|Proposed|
|API-DD-006|Utilize repository interfaces|Selected for MS-01|
|API-DD-007|Centralize PostgreSQL repositories within Core Service|Selected|
|API-DD-008|Utilize private microservice interfaces|Selected|
|API-DD-009|Utilize restricted Electron IPC|Selected for MS-01; verification required|
|API-DD-010|Utilize standardized API errors|Selected for MS-01|
|API-DD-011|Utilize asynchronous crawler jobs|Proposed|
|API-DD-012|Utilize synchronous AI requests initially|Proposed|
|API-DD-013|Document REST APIs using OpenAPI|Proposed|
|API-DD-014|Utilize project-scoped resource endpoints|Selected for MS-01|

# 19. Pending Design Decisions

- Detailed request and response schemas
    
- Exact endpoint-specific error responses
    
- Internal microservice authentication mechanism
    
- Database driver and query generation tools
    
- Domain and persistence model separation
    
- HTTP transaction capture deduplication
    
- HTTP body encoding and storage limits
    
- Request execution cancellation
    
- Crawl job recovery behavior
    
- AI response streaming
    
- AI request cancellation
    
- API request limits
    
- Service communication timeout values
    
- Internal service contract versioning
    
- Final Go package organization
    
- OpenAPI specification tooling
    

# 20. Review Notes

- Endpoints to add:
    
- Endpoints to remove:
    
- Endpoints to modify:
    
- DTO modifications:
    
- Layer architecture modifications:
    
- Additional service responsibilities:
    
- Security concerns:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
