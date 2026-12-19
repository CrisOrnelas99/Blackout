# BLACKOUT — Database Design Specification

**Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Database Management System:** PostgreSQL  
**Status:** Database Modeling and Design

**Related Documents:**

- Software Requirements Specification v0.3
    
- Software Design Document v0.2
    
- Use Case Specification v0.1
    

---

# 1. Database Overview

Blackout will utilize PostgreSQL as its primary relational database management system.

The database will maintain persistent assessment information associated with individual projects, including target applications, HTTP traffic, testing scope configurations, crawler results, and AI conversations.

The Blackout Core Service will maintain exclusive database access during the initial release.

The Web Crawler and AI Agent microservices will communicate with the Core Service through defined APIs rather than directly accessing database tables.

# 2. Database Design Objectives

- Maintain relational data integrity.
    
- Minimize unnecessary data redundancy.
    
- Maintain project-specific data separation.
    
- Support efficient assessment resource retrieval.
    
- Protect sensitive assessment information.
    
- Support structured and flexible HTTP data.
    
- Maintain clear data ownership.
    
- Support future database expansion.
    
- Utilize version-controlled database migrations.
    

# 3. Database Conventions

|Convention|Selection|
|---|---|
|Table naming|Singular snake_case|
|Column naming|snake_case|
|Primary key naming|id|
|Foreign key naming|referenced_entity_id|
|Primary key type|UUID|
|Timestamp type|TIMESTAMPTZ|
|Flexible structured data|JSONB|
|Binary data|BYTEA|
|Required attributes|NOT NULL|
|Database schema changes|Version-controlled migrations|

UUID primary keys will provide unique identifiers across application components and independently running services.

# 4. Entity Overview

|Entity ID|Table|Associated Module|
|---|---|---|
|E01|project|M01 — Project and Workspace|
|E02|target|M01 — Project and Workspace|
|E03|browser_session|M02 — Integrated Browser|
|E04|http_request|M03 — HTTP Studio|
|E05|http_response|M03 — HTTP Studio|
|E06|saved_request|M03 — HTTP Studio|
|E07|scope_rule|M04 — Target Scope|
|E08|crawl_session|M05 — Crawler and Sitemap|
|E09|endpoint|M05 — Crawler and Sitemap|
|E10|ai_conversation|M06 — AI Security Agent|
|E11|ai_message|M06 — AI Security Agent|

---

# 5. Logical Database Design

## E01 — project

**Purpose:** Stores security assessment projects.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|name|VARCHAR(150)|NOT NULL|
|description|TEXT|Nullable|
|created_at|TIMESTAMPTZ|NOT NULL|
|updated_at|TIMESTAMPTZ|NOT NULL|

### Design Notes

- The project is the central assessment entity.
    
- Assessment resources shall remain associated with their corresponding project.
    
- Project deletion shall remove associated database resources according to defined deletion rules.
    

---

## E02 — target

**Purpose:** Stores web applications associated with assessment projects.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|name|VARCHAR(150)|NOT NULL|
|base_url|TEXT|NOT NULL|
|description|TEXT|Nullable|
|created_at|TIMESTAMPTZ|NOT NULL|
|updated_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- project_id references project.id
    

### Design Notes

- A project may contain multiple target applications.
    
- A target represents an application under assessment.
    
- A target record does not independently authorize security testing.
    
- Authorization is determined through scope_rule records.
    

---

## E03 — browser_session

**Purpose:** Stores metadata associated with integrated browser sessions.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|name|VARCHAR(150)|Nullable|
|session_identifier|TEXT|NOT NULL, UNIQUE|
|created_at|TIMESTAMPTZ|NOT NULL|
|ended_at|TIMESTAMPTZ|Nullable|

### Foreign Keys

- project_id references project.id
    

### Design Notes

- Browser sessions are associated with individual projects.
    
- session_identifier identifies the browser integration session.
    
- Chromium will manage actual browser cookies, authentication state, cache, and local storage.
    
- Sensitive browser credentials shall not be duplicated unnecessarily within PostgreSQL.
    
- Browser session metadata persistence remains deferred until the browser implementation milestone is defined and its storage behavior is approved.
    

---

## E04 — http_request

**Purpose:** Stores captured or executed HTTP request information.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|browser_session_id|UUID|FK, Nullable|
|parent_request_id|UUID|FK, Nullable|
|method|VARCHAR(32)|NOT NULL|
|url|TEXT|NOT NULL|
|headers|JSONB|NOT NULL|
|body|BYTEA|Nullable|
|source|VARCHAR(20)|NOT NULL|
|status|VARCHAR(20)|NOT NULL|
|created_at|TIMESTAMPTZ|NOT NULL|
|completed_at|TIMESTAMPTZ|Nullable|

### Foreign Keys

- project_id references project.id
    
- browser_session_id references browser_session.id
    
- parent_request_id references http_request.id
    

### Source Values

- BROWSER
    
- MANUAL
    
- REPLAY
    

### Status Values

- PENDING
    
- COMPLETED
    
- FAILED
    
- DISCARDED
    

### Design Notes

- Browser-generated and manually executed requests will utilize the same table.
    
- parent_request_id preserves the relationship between an original request and a replayed or modified request.
    
- Browser session association is optional for manually executed requests.
    
- Request headers shall preserve repeated header values.
    
- Query parameters may initially be derived from the stored URL.
    
- Request bodies may contain textual or binary information.
    
- Original captured requests shall not be overwritten when users replay or modify them.
    

---

## E05 — http_response

**Purpose:** Stores responses associated with HTTP requests.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|request_id|UUID|FK, NOT NULL, UNIQUE|
|status_code|INTEGER|NOT NULL|
|headers|JSONB|NOT NULL|
|body|BYTEA|Nullable|
|response_time_ms|BIGINT|Nullable|
|body_truncated|BOOLEAN|NOT NULL|
|received_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- request_id references http_request.id
    

### Design Notes

- A request may have zero or one recorded final response in the initial implementation.
    
- Failed or discarded requests may not have an associated response.
    
- Response bodies may be unavailable or truncated.
    
- Response time shall be nonnegative when available.
    
- Response bodies may contain textual or binary information.
    
- Intermediate responses and protocol upgrade events are outside the initial database model.
    

---

## E06 — saved_request

**Purpose:** Stores reusable HTTP request templates.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|source_request_id|UUID|FK, Nullable|
|name|VARCHAR(150)|NOT NULL|
|description|TEXT|Nullable|
|method|VARCHAR(32)|NOT NULL|
|url|TEXT|NOT NULL|
|headers|JSONB|NOT NULL|
|body|BYTEA|Nullable|
|created_at|TIMESTAMPTZ|NOT NULL|
|updated_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- project_id references project.id
    
- source_request_id references http_request.id
    

### Design Notes

- Saved requests represent editable request templates.
    
- Saved requests may originate from captured traffic or manual creation.
    
- Saved request modifications shall not alter historical HTTP transactions.
    
- Executing a saved request shall create a new HTTP request record.
    
- Saved requests shall remain available when their original captured transaction is removed, where appropriate.
    
- Persistent saved requests are a proposed MVP enhancement.
    

---

## E07 — scope_rule

**Purpose:** Defines authorized security testing boundaries.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|rule_type|VARCHAR(20)|NOT NULL|
|scheme|VARCHAR(10)|Nullable|
|host|TEXT|NOT NULL|
|port|INTEGER|Nullable|
|path|TEXT|Nullable|
|include_subdomains|BOOLEAN|NOT NULL|
|enabled|BOOLEAN|NOT NULL|
|created_at|TIMESTAMPTZ|NOT NULL|
|updated_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- project_id references project.id
    

### Rule Type Values

- ALLOW
    
- DENY
    

### Design Notes

- Rules shall be associated with individual projects.
    
- Active security testing shall be denied by default unless authorized by an applicable rule.
    
- Matching deny rules shall take precedence over allow rules.
    
- Hostnames, ports, schemes, and paths shall be normalized before matching.
    
- Subdomain authorization shall require explicit configuration.
    
- Scope rules shall not rely on unrestricted substring matching.
    
- Authorization shall be enforced by executing application components.
    

---

## E08 — crawl_session

**Purpose:** Stores web crawling jobs and execution information.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|target_id|UUID|FK, Nullable|
|service_job_id|TEXT|Nullable|
|start_url|TEXT|NOT NULL|
|max_depth|INTEGER|NOT NULL|
|max_requests|INTEGER|NOT NULL|
|max_duration_seconds|INTEGER|NOT NULL|
|status|VARCHAR(20)|NOT NULL|
|error_message|TEXT|Nullable|
|created_at|TIMESTAMPTZ|NOT NULL|
|started_at|TIMESTAMPTZ|Nullable|
|completed_at|TIMESTAMPTZ|Nullable|

### Foreign Keys

- project_id references project.id
    
- target_id references target.id
    

### Status Values

- PENDING
    
- RUNNING
    
- COMPLETED
    
- FAILED
    
- CANCELED
    

### Design Notes

- Each crawl operation shall have a unique session identifier.
    
- service_job_id may associate the persistent record with temporary crawler service state.
    
- Crawl limits shall be validated before execution.
    
- Interrupted crawl jobs shall not be incorrectly marked as completed.
    
- Available partial results may be retained.
    

---

## E09 — endpoint

**Purpose:** Stores application resources discovered during security assessments.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|target_id|UUID|FK, Nullable|
|crawl_session_id|UUID|FK, Nullable|
|url|TEXT|NOT NULL|
|normalized_url|TEXT|NOT NULL|
|method|VARCHAR(32)|NOT NULL|
|status_code|INTEGER|Nullable|
|content_type|TEXT|Nullable|
|discovery_source|VARCHAR(20)|NOT NULL|
|discovered_at|TIMESTAMPTZ|NOT NULL|
|last_seen_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- project_id references project.id
    
- target_id references target.id
    
- crawl_session_id references crawl_session.id
    

### Discovery Source Values

- CRAWLER
    
- BROWSER
    
- MANUAL
    

### Design Notes

- Endpoints may be discovered through crawling, browser activity, or manual entry.
    
- URLs shall be normalized consistently to reduce duplicate records.
    
- A composite uniqueness constraint on project_id, normalized_url, and method shall prevent duplicate endpoint records.
    
- URL normalization shall avoid incorrectly merging semantically different application resources.
    
- An endpoint may be opened within HTTP Studio.
    
- The initial crawl_session_id relationship records one associated discovery session rather than complete historical discovery provenance.
    

---

## E10 — ai_conversation

**Purpose:** Stores project-specific AI conversation sessions.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|project_id|UUID|FK, NOT NULL|
|title|VARCHAR(150)|NOT NULL|
|created_at|TIMESTAMPTZ|NOT NULL|
|updated_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- project_id references project.id
    

### Design Notes

- A project may contain multiple AI conversations.
    
- Conversation data shall remain associated with its corresponding project.
    
- AI conversation information shall be retrieved through the Core Service.
    

---

## E11 — ai_message

**Purpose:** Stores individual messages associated with AI conversations.

|Column|Data Type|Constraints|
|---|---|---|
|id|UUID|PK|
|conversation_id|UUID|FK, NOT NULL|
|sequence_number|INTEGER|NOT NULL|
|role|VARCHAR(20)|NOT NULL|
|content|TEXT|NOT NULL|
|context_metadata|JSONB|Nullable|
|provider|VARCHAR(100)|Nullable|
|model|VARCHAR(100)|Nullable|
|created_at|TIMESTAMPTZ|NOT NULL|

### Foreign Keys

- conversation_id references ai_conversation.id
    

### Role Values

- USER
    
- ASSISTANT
    

### Design Notes

- Messages shall remain associated with their corresponding conversation.
    
- sequence_number shall maintain deterministic message ordering.
    
- A composite uniqueness constraint on conversation_id and sequence_number shall prevent duplicate sequence positions.
    
- context_metadata may contain references to approved project resources.
    
- Sensitive context shall not be duplicated unnecessarily.
    
- AI-generated messages shall not automatically represent validated vulnerabilities.
    
- AI provider credentials shall not be stored in this table.
    

---

# 6. Entity Relationships

|Parent Entity|Child Entity|Cardinality|
|---|---|---|
|project|target|1 to 0..N|
|project|browser_session|1 to 0..N|
|project|http_request|1 to 0..N|
|project|saved_request|1 to 0..N|
|project|scope_rule|1 to 0..N|
|project|crawl_session|1 to 0..N|
|project|endpoint|1 to 0..N|
|project|ai_conversation|1 to 0..N|
|browser_session|http_request|0..1 to 0..N|
|http_request|http_request|0..1 to 0..N|
|http_request|http_response|1 to 0..1|
|http_request|saved_request|0..1 to 0..N|
|target|crawl_session|0..1 to 0..N|
|target|endpoint|0..1 to 0..N|
|crawl_session|endpoint|0..1 to 0..N|
|ai_conversation|ai_message|1 to 0..N|

# 7. Database Constraints

## 7.1 Primary Keys

Each database table shall utilize a UUID primary key.

Primary keys shall uniquely identify individual records.

## 7.2 Foreign Keys

Foreign key constraints shall maintain referential integrity between related entities.

Relationships between project-owned entities shall prevent cross-project resource associations.

Composite foreign keys or equivalent database-enforced mechanisms shall be evaluated for project consistency.

## 7.3 Unique Constraints

|Table|Unique Attributes|
|---|---|
|browser_session|session_identifier|
|http_response|request_id|
|endpoint|project_id, normalized_url, method|
|ai_message|conversation_id, sequence_number|

## 7.4 Check Constraints

|Attribute|Constraint|
|---|---|
|status_code|Between 100 and 599|
|response_time_ms|Greater than or equal to zero|
|max_depth|Greater than or equal to zero|
|max_requests|Greater than zero|
|max_duration_seconds|Greater than zero|
|port|Between 1 and 65535|
|sequence_number|Greater than zero|
|source|Supported source values|
|status|Supported entity status values|
|role|Supported message role values|
|rule_type|Supported scope rule values|
|discovery_source|Supported discovery source values|

# 8. Data Deletion Rules

|Relationship|Proposed Behavior|
|---|---|
|Project to project-owned records|ON DELETE CASCADE|
|HTTP request to HTTP response|ON DELETE CASCADE|
|HTTP request to replayed request|ON DELETE SET NULL|
|HTTP request to saved request|ON DELETE SET NULL|
|Browser session to HTTP request|ON DELETE SET NULL|
|Target to crawl session|ON DELETE SET NULL|
|Target to endpoint|ON DELETE SET NULL|
|Crawl session to endpoint|ON DELETE SET NULL|
|AI conversation to AI message|ON DELETE CASCADE|

Deletion rules shall preserve independent assessment resources where appropriate.

Project deletion shall also coordinate the cancellation of active operations and removal of associated browser storage outside PostgreSQL.

Exact foreign key implementations shall account for project ownership and optional relationships.

# 9. Database Normalization

The initial relational database design will generally follow Third Normal Form where practical.

The design separates:

- Project information from assessment resources.
    
- HTTP requests from HTTP responses.
    
- Historical HTTP transactions from reusable request templates.
    
- Crawl execution information from discovered endpoints.
    
- AI conversations from individual AI messages.
    
- Target application information from authorization rules.
    

JSONB will be utilized where flexible structured data is appropriate, particularly HTTP headers and AI context metadata.

Any intentional redundancy shall be documented and justified.

# 10. Indexing Strategy

|Table|Proposed Index|
|---|---|
|target|project_id|
|browser_session|project_id|
|http_request|project_id, created_at|
|http_request|browser_session_id|
|http_request|parent_request_id|
|saved_request|project_id|
|saved_request|source_request_id|
|scope_rule|project_id|
|crawl_session|project_id, created_at|
|crawl_session|target_id|
|endpoint|target_id|
|endpoint|crawl_session_id|
|ai_conversation|project_id, updated_at|

Primary key and unique constraints will provide additional indexes.

Further indexes shall be introduced according to observed query patterns and performance requirements.

Unnecessary indexes shall be avoided to reduce storage and write overhead.

# 11. Data Storage Strategy

## 11.1 HTTP Headers

HTTP request and response headers will utilize JSONB.

The representation shall preserve repeated header names and values where available.

## 11.2 HTTP Bodies

HTTP request and response bodies will initially utilize BYTEA.

This provides support for both textual and binary content.

Configurable body size limits shall prevent excessive database growth.

Truncated or unavailable content shall be identified.

## 11.3 Browser Storage

Browser cookies, cache, local storage, and authentication state will remain under Chromium's browser session management.

PostgreSQL will store browser session metadata where required.

## 11.4 AI Context

AI context metadata may reference associated requests, responses, endpoints, and other approved project resources.

The initial design does not require a vector database.

# 12. Database Security

- Restrict PostgreSQL access to the Core Service.
    
- Utilize parameterized SQL queries.
    
- Protect database credentials.
    
- Restrict unnecessary database privileges.
    
- Maintain project-specific resource access.
    
- Protect sensitive HTTP headers and message bodies.
    
- Prevent credentials from appearing in diagnostic logs.
    
- Restrict external access to PostgreSQL network interfaces.
    
- Maintain controlled data retention and deletion.
    
- Protect database volumes and backups.
    

Encryption at rest and detailed secret management mechanisms remain pending design decisions.

# 13. Microservice Data Ownership

|Component|Database Access|Responsibility|
|---|---|---|
|Electron Desktop|None|User interface and browser integration|
|Core Service|Read and Write|Persistent assessment information|
|Crawler Microservice|None|Temporary crawling state and discovery results|
|AI Agent Microservice|None|Temporary AI processing state|
|PostgreSQL|Data Storage|Persistent application records|

The Crawler Microservice shall return discovered resources to the Core Service.

The AI Agent Microservice shall return generated responses to the Core Service.

The Core Service shall validate and persist applicable service results.

# 14. Database Development Tools

|Technology|Purpose|
|---|---|
|PostgreSQL|Relational database management|
|Docker|Database container|
|Docker Compose|Local development orchestration|
|GORM|Core Service persistence for MS-01|
|golang-migrate|Selected MS-01 schema migration management|

Query-generation and alternative database-driver choices remain deferred for later
milestones unless implementation requires a documented change.

# 15. Database Implementation Phases

|Phase|Tables|
|---|---|
|Phase 1 — Foundation|project, target, scope_rule|
|Phase 2 — Browser Integration|browser_session|
|Phase 3 — HTTP Studio|http_request, http_response, saved_request|
|Phase 4 — Application Discovery|crawl_session, endpoint|
|Phase 5 — AI Integration|ai_conversation, ai_message|

Database tables will be implemented incrementally according to functional development priorities.

# 16. Pending Design Decisions

- Browser session persistence requirements
    
- HTTP header JSON structure
    
- Maximum HTTP body storage sizes
    
- HTTP redirect transaction representation
    
- HTTP error metadata representation
    
- HTTP traffic retention policies
    
- Exact URL normalization rules
    
- Scope rule matching semantics
    
- Complete crawl discovery history
    
- Sitemap resource relationships
    
- AI context persistence
    
- Database backup strategy
    
- Database encryption strategy
    
- Final physical SQL schema
    

# 17. Review Notes

- Tables to add:
    
- Tables to remove:
    
- Columns to modify:
    
- Relationships to modify:
    
- Additional constraints:
    
- Security concerns:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
