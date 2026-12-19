# BLACKOUT — Frontend Design Specification
![[download 4.svg|500]]
**![[download 5.svg]]
Document Version:** 0.1 — Draft  
**Product Release:** v1.0 MVP  
**Status:** Frontend Design and Technical Planning  
**Application Type:** Desktop Application  
**Frontend:** React and TypeScript  
**Desktop Framework:** Electron

**Related Documents:**

- Software Requirements Specification v0.3
    
- Software Design Document v0.2
    
- Use Case Specification v0.1
    
- Database Design Specification v0.1
    
- API Design Specification v0.1
    

---

# 1. Frontend Overview

Blackout will utilize an IDE-inspired desktop interface that provides a unified environment for application security assessments.

The interface will be influenced by development environments such as Visual Studio Code and security testing tools such as Burp Suite.

Users will be able to navigate target applications, inspect network traffic, execute HTTP requests, discover application resources, and receive AI-assisted security analysis without leaving the workspace.

The frontend will utilize React and TypeScript within an Electron desktop application.

# 2. Design Objectives

- Provide a professional security-focused interface.
    
- Maintain a consistent visual identity.
    
- Minimize unnecessary navigation between tools.
    
- Provide shared project context across modules.
    
- Support efficient security assessment workflows.
    
- Maintain responsiveness during background operations.
    
- Clearly communicate application and service status.
    
- Protect sensitive assessment information.
    
- Support reusable and maintainable components.
    
- Accommodate future security capabilities.
    
- Maintain manageable implementation complexity.
    

# 3. Frontend Technology Stack

## 3.1 Selected Technologies

|Technology|Responsibility|
|---|---|
|React|User interface development|
|TypeScript|Type-safe frontend development|
|Electron|Desktop application environment|
|Chromium|Integrated browser rendering|
|WebContentsView|Embedded target application viewport|
|Chrome DevTools Protocol|Browser network instrumentation|
|Electron IPC|Privileged desktop communication|
|Vite|MS-01 frontend development and build tooling|
|Vitest|MS-01 frontend unit testing|
|React Testing Library|MS-01 component behavior testing|
|HTML|Interface structure|
|CSS|Interface styling|
|REST / JSON|Backend communication|

## 3.2 Technologies Under Consideration

|Technology|Potential Responsibility|
|---|---|
|Electron Forge|Desktop application packaging|
|Zustand|Shared frontend state management|
|TanStack Query|Backend data fetching and caching|
|Lucide React|Interface icons|
|Monaco Editor|HTTP request and response editing|
|Playwright|End-to-end testing|

Additional frontend libraries shall be selected according to implementation requirements.

Unnecessary frontend dependencies shall be avoided.

# 4. Visual Identity

## 4.1 Design Direction

Blackout will utilize a dark, professional, technical interface.

The visual design will emphasize:

- Dark charcoal backgrounds
    
- Muted cyan and blue accents
    
- Compact workspace panels
    
- Minimal decorative elements
    
- Clear typography
    
- Consistent iconography
    
- Subtle borders and separators
    
- Readable technical information
    

The interface shall resemble an integrated engineering environment rather than a traditional business dashboard.

## 4.2 Proposed Color Palette

|Color Role|Hexadecimal|Usage|
|---|---|---|
|Primary Background|#11151B|Main application background|
|Secondary Background|#171D25|Activity bar and secondary panels|
|Panel Background|#1B222B|Explorer and AI sidebar|
|Elevated Background|#252C36|Tabs and elevated components|
|Input Background|#10151C|Input fields and editors|
|Primary Accent|#78B8D5|Active elements and primary actions|
|Secondary Accent|#245D7B|Buttons and selected elements|
|Border|#35414D|Panel separators and boundaries|
|Primary Text|#D5E0EA|Main interface text|
|Secondary Text|#AEB8C3|Supporting information|
|Muted Text|#87939F|Inactive information|
|Success|#72C7A6|Successful operations|
|Warning|#D7B36E|Warnings and pending concerns|
|Error|#E57373|Failed operations|
|Status Bar|#173B4E|Application status bar|

These colors represent initial design tokens and may be refined during implementation.

## 4.3 Typography

The interface will utilize two primary typography categories.

|Category|Usage|
|---|---|
|Sans-serif|Navigation, labels, buttons, descriptions|
|Monospace|URLs, HTTP requests, responses, endpoint paths, technical data|

Proposed fonts:

- Inter or system sans-serif
    
- JetBrains Mono or system monospace
    

Typography shall prioritize readability and information density.

## 4.4 Logo and Branding

The Blackout logo will represent the application's security investigation identity.

Branding may appear within:

- Application title bar
    
- Welcome screen
    
- Application icon
    
- Loading screen
    
- About dialog
    
- GitHub repository
    
- Documentation
    

# 5. Application Layout

## 5.1 Primary Workspace Structure

Blackout will utilize a multi-panel desktop workspace.

|Region|Responsibility|
|---|---|
|Title Bar|Branding and application menus|
|Activity Bar|Primary module navigation|
|Application Explorer|Project resource organization|
|Workspace Tab Bar|Navigation between open tools|
|Main Workspace|Active security tool|
|Bottom Panel|HTTP history, inspection, and interception|
|AI Sidebar|Contextual security assistance|
|Status Bar|Application and service status|

## 5.2 Title Bar

The title bar will display Blackout branding and application menus.

### Proposed Menus

|Menu|Available Operations|
|---|---|
|File|New project, open project, close project|
|Edit|Copy, paste, application preferences|
|View|Toggle available workspace panels|
|Tools|Open integrated security capabilities|
|Help|Documentation and application information|

Platform-specific window controls will be managed through Electron.

## 5.3 Activity Bar

The Activity Bar will provide navigation to major application capabilities.

|Item|Responsibility|
|---|---|
|Explorer|Project and resource navigation|
|Browser|Integrated Security Browser|
|HTTP Studio|HTTP traffic inspection and testing|
|Target Scope|Authorized testing configuration|
|Crawler|Application discovery and sitemap|
|AI Agent|AI-assisted security analysis|
|Settings|Application configuration|

Each item will utilize a consistent icon and active selection indicator.

## 5.4 Application Explorer

The Application Explorer will provide a hierarchical representation of project resources.

Proposed resource hierarchy:

```
Assessment Project
├── Targets
├── Discovered Endpoints
├── HTTP Requests
├── Saved Requests
├── Target Scope
├── Browser Sessions
├── Crawl Sessions
├── Sitemap
└── AI Conversations
```

### Expected Behavior

- Display resources belonging to the active project.
    
- Support expandable and collapsible resource groups.
    
- Open selected resources within the workspace.
    
- Update when new assessment resources become available.
    
- Clearly identify selected resources.
    
- Display empty states for unavailable resources.
    

Advanced tree customization and drag-and-drop organization are outside the initial MVP scope.

## 5.5 Main Workspace

The main workspace will display the currently selected security tool.

Initial workspace views include:

- Integrated Security Browser
    
- HTTP Studio
    
- Target Scope Manager
    
- Web Crawler
    
- Application Sitemap
    
- Project Overview
    

Users will navigate between views without closing the active assessment project.

## 5.6 Workspace Tabs

Workspace tabs will provide navigation between available tool views.

Initial tabs may include:

- Browser
    
- HTTP Studio
    
- Sitemap
    
- Target Scope
    

The initial implementation will utilize a limited set of tool tabs rather than a fully customizable IDE tab management system.

## 5.7 Bottom Panel

The bottom panel will provide access to browser-related network operations.

Initial panel tabs:

|Tab|Responsibility|
|---|---|
|HTTP History|Display captured HTTP transactions|
|Interceptor|Display paused outgoing requests|
|Inspector|Display selected request and response details|

The bottom panel may be collapsed when additional workspace space is required.

Terminal integration and advanced agent activity logs are outside the initial scope.

## 5.8 AI Sidebar

The AI Sidebar will provide contextual security assistance while the user interacts with other modules.

The sidebar will contain:

- AI conversation history
    
- User messages
    
- AI responses
    
- Selected project context
    
- Context selection controls
    
- Message input
    
- Submit button
    
- AI availability indicator
    
- Unverified observation indicators
    

The initial AI agent shall not autonomously control the browser or execute security tools.

## 5.9 Status Bar

The status bar will communicate application and backend status.

|Indicator|Purpose|
|---|---|
|Browser Status|Integrated browser availability|
|Capture Status|Network capture activity|
|Interception Status|Request interception activity|
|Active Scope|Current testing boundary information|
|Core Status|Core Service availability|
|Crawler Status|Crawler Microservice availability|
|AI Status|AI Agent Microservice availability|
|Application Version|Installed Blackout version|

Status indicators shall reflect actual application state rather than static visual information.

# 6. Functional Module Interface Design

## M01 — Project and Workspace Management

### 6.1 Welcome Screen

**Purpose:** Provide an entry point into Blackout.

### Components

- Blackout logo
    
- Create Project button
    
- Open Project button
    
- Existing project list
    
- Project search, if required
    
- Application settings access
    
- Application version
    

### Expected Behavior

- Users can create new assessment projects.
    
- Users can open existing projects.
    
- Available project information is retrieved from the Core Service.
    
- The application displays appropriate loading and error states.
    

### Empty State

When no projects exist, the interface will display a message encouraging the user to create their first assessment project.

### 6.2 Project Creation Dialog

|Field|Type|Required|
|---|---|---|
|Project Name|Text input|Yes|
|Description|Multiline text input|No|

### Actions

- Create
    
- Cancel
    

### Validation

- Project name shall not be empty.
    
- Invalid inputs shall display understandable validation messages.
    
- Duplicate submissions shall be prevented during processing.
    

### 6.3 Project Management

Users shall be able to:

- Open projects.
    
- Rename projects.
    
- Delete projects.
    
- Manage project targets.
    
- Navigate project resources.
    
- Switch between available projects.
    

Project deletion shall require confirmation.

Switching projects shall safely resolve active browser interception and other project-specific operations.

---

## M02 — Integrated Security Browser

### 6.4 Browser Workspace

**Purpose:** Allow users to navigate and interact with web applications inside Blackout.

### Components

|Component|Responsibility|
|---|---|
|URL Bar|Accept and display website URLs|
|Back Button|Navigate backward|
|Forward Button|Navigate forward|
|Refresh Button|Reload the active page|
|Browser Viewport|Display the target application|
|Loading Indicator|Communicate navigation progress|
|Browser Status|Display browser availability|
|Clear Session Control|Clear applicable browser storage|

### Expected Behavior

- Users enter a URL and initiate navigation.
    
- Chromium renders the target website.
    
- Navigation controls reflect browser history availability.
    
- The URL bar updates when navigation occurs.
    
- Browser loading and connection errors are displayed.
    
- Browser network activity becomes available to HTTP Studio.
    
- Browser sessions remain associated with the correct project.
    

### Technical Implementation

The target application will be displayed through Electron WebContentsView.

The browser viewport shall not utilize a standard HTML iframe as its primary rendering mechanism.

React will provide browser navigation controls and workspace layout.

Electron will manage the embedded browser and its positioning.

### Security Considerations

- Target content shall remain isolated from the trusted React interface.
    
- Target websites shall not access privileged preload interfaces.
    
- Node.js integration shall remain disabled for target content.
    
- Browser security protections shall remain enabled.
    
- Browser session data shall be isolated between projects where supported.
    

Advanced browser tab management and browser developer tools are outside the initial scope.

---

## M03 — HTTP Studio

### 6.5 HTTP Studio Overview

HTTP Studio will combine browser traffic monitoring, request inspection, interception, manual request execution, and request replay.

### Internal Views

|View|Responsibility|
|---|---|
|HTTP History|Captured and executed network transactions|
|HTTP Inspector|Request and response inspection|
|Request Interceptor|Live outgoing request interception|
|Request Editor|Manual request construction and execution|

### 6.6 HTTP History

**Purpose:** Display network transactions associated with the active assessment project.

### Components

- Capture toggle
    
- Interception toggle
    
- Clear history button
    
- Traffic search
    
- HTTP transaction table
    
- Selected transaction indicator
    

### Proposed Table Columns

|Column|Description|
|---|---|
|Method|HTTP request method|
|Host|Destination hostname|
|Path|Requested application resource|
|Status|HTTP response status or execution state|
|Time|Response duration when available|

### Expected Behavior

- Captured browser transactions appear in the history.
    
- Users can select individual transactions.
    
- Selecting a transaction opens its available details.
    
- Users can open captured requests in the Request Editor.
    
- Users can provide selected transaction information to the AI Agent.
    
- Users can clear captured traffic history.
    
- Failed and discarded requests remain distinguishable from successful transactions.
    

Search and filtering capabilities may initially remain basic.

### 6.7 HTTP Inspector

**Purpose:** Allow users to inspect available HTTP transaction details.

### Request Information

- HTTP method
    
- Destination URL
    
- Query parameters
    
- Request headers
    
- Cookies
    
- Request body
    

### Response Information

- HTTP status code
    
- Response headers
    
- Response cookies
    
- Response body
    
- Response duration
    
- Content availability and truncation status
    

### Proposed Inspector Layout

The inspector will provide separate Request and Response views.

Each view may contain:

- Headers
    
- Body
    
- Raw representation
    
- Parameters, where applicable
    

Syntax highlighting may be introduced for supported content types.

The interface shall not falsely represent reconstructed HTTP information as an exact raw network capture.

### 6.8 Request Interceptor

**Purpose:** Provide control over outgoing browser-generated HTTP requests.

### Components

- Interception enable/disable control
    
- Pending request list
    
- Request editor
    
- Forward button
    
- Discard button
    
- Scope authorization indicator
    
- Pending operation status
    

### Expected Behavior

- Enabling interception allows supported, in-scope requests to be paused.
    
- Paused requests are displayed to the user.
    
- Users can inspect and modify supported request attributes.
    
- Users can forward or discard requests.
    
- Modified requests shall be validated against the testing scope.
    
- Requests shall not remain indefinitely paused when interception is disabled or the browser fails.
    

### Interface States

|State|Description|
|---|---|
|Disabled|Interception is inactive|
|Waiting|Interception is active without paused requests|
|Paused|One or more requests await user action|
|Forwarded|Request was continued|
|Discarded|Request was canceled|
|Rejected|Requested operation was not authorized|
|Failed|An interception operation encountered an error|

### 6.9 Request Editor

**Purpose:** Allow users to construct, modify, and execute HTTP requests.

### Components

- HTTP method selector
    
- URL input
    
- Query parameter editor
    
- Header editor
    
- Request body editor
    
- Send button
    
- Response viewer
    
- Execution status
    
- Response time indicator
    

### Expected Behavior

- Users can manually construct HTTP requests.
    
- Users can open captured requests within the editor.
    
- Users can modify request attributes.
    
- Users can execute authorized requests.
    
- Responses are displayed after execution.
    
- Users can replay previously executed requests.
    
- Original captured transactions remain unchanged.
    

Saved request templates may be introduced as an additional MVP capability.

### Scope Limitations

The initial HTTP Studio will not include:

- External browser proxy configuration
    
- Automated payload testing
    
- Advanced request collections
    
- Intruder-style automation
    
- Advanced authentication configuration
    
- Comprehensive protocol manipulation
    

---

## M04 — Target Scope Management

### 6.10 Target Scope Manager

**Purpose:** Allow users to establish authorized testing boundaries.

### Components

- Project target information
    
- Scope rule table
    
- Add rule button
    
- Edit rule button
    
- Delete rule button
    
- Enable/disable rule control
    
- Scope validation feedback
    

### Proposed Scope Rule Columns

|Column|Description|
|---|---|
|Rule Type|ALLOW or DENY|
|Scheme|HTTP or HTTPS|
|Host|Authorized or excluded hostname|
|Port|Applicable destination port|
|Path|Applicable URL path|
|Subdomains|Subdomain authorization setting|
|Enabled|Rule activation status|

### Scope Rule Dialog

|Field|Required|
|---|---|
|Rule Type|Yes|
|Host|Yes|
|Scheme|Optional|
|Port|Optional|
|Path|Optional|
|Include Subdomains|Optional|
|Enabled|Yes|

### Expected Behavior

- Users can create and modify scope rules.
    
- Users can enable, disable, or remove scope rules.
    
- Current scope information is visible within the workspace.
    
- Out-of-scope testing operations display understandable warnings.
    
- Active operations affected by scope changes are safely revalidated or canceled.
    

### Security Considerations

The frontend shall not serve as the sole enforcement mechanism for testing scope.

Backend and privileged browser components shall independently enforce authorization.

---

## M05 — Web Crawler and Sitemap

### 6.11 Crawler Workspace

**Purpose:** Allow users to initiate and monitor application discovery operations.

### Components

- Target selector
    
- Starting URL input
    
- Maximum crawl depth input
    
- Maximum request count input
    
- Maximum execution duration input
    
- Start Crawl button
    
- Cancel Crawl button
    
- Crawl status indicator
    
- Progress information
    
- Discovery results
    

### Expected Behavior

- Users configure basic crawl limits.
    
- Users initiate authorized crawl jobs.
    
- The interface displays the current crawl status.
    
- Users can monitor available progress information.
    
- Users can cancel active crawl operations.
    
- Available discovered resources appear in the results.
    
- Service failures are communicated without interrupting unrelated functionality.
    

### Crawl Status Values

|Status|Meaning|
|---|---|
|Pending|Crawl accepted|
|Running|Discovery in progress|
|Completed|Crawl finished|
|Canceling|Cancellation requested|
|Canceled|Crawl stopped|
|Failed|Crawl encountered an error|

The interface shall avoid displaying fabricated completion percentages when actual completion progress cannot be determined.

### 6.12 Application Sitemap

**Purpose:** Display discovered application resources in an organized structure.

### Components

- Hierarchical URL tree
    
- Discovered endpoint table
    
- Selected resource details
    
- HTTP method indicator
    
- HTTP status indicator
    
- Discovery source information
    
- Open in HTTP Studio action
    
- Share with AI action
    

### Example Resource Structure

```
localhost:3000
├── /
├── /login
├── /products
└── /api
    ├── /products
    └── /users
```

### Expected Behavior

- Discovered resources are organized by application hostname and path.
    
- Users can expand and collapse available resource groups.
    
- Selecting a resource displays available details.
    
- Users can open discovered endpoints in HTTP Studio.
    
- Users can provide selected resources to the AI Agent.
    

The initial sitemap will use a hierarchical tree rather than an advanced interactive network graph.

---

## M06 — AI Security Agent

### 6.13 AI Conversation Interface

**Purpose:** Provide contextual security assistance within the assessment workspace.

### Components

- Conversation history
    
- User messages
    
- AI-generated messages
    
- Selected context panel
    
- Add Context button
    
- Remove Context controls
    
- Message input
    
- Submit button
    
- Loading indicator
    
- Service status indicator
    

### Expected Behavior

- Users submit security-related questions.
    
- Users provide selected assessment information as context.
    
- AI-generated responses appear within the conversation.
    
- Users can request explanations and remediation guidance.
    
- Conversation history remains associated with the appropriate project where persistence is enabled.
    
- AI failures do not prevent manual assessment operations.
    

### 6.14 Context Selection

Supported context sources include:

- HTTP requests
    
- HTTP responses
    
- HTTP transactions
    
- Discovered endpoints
    
- Selected application resources
    
- User-provided text
    

### Context Approval Workflow

1. The user selects assessment information.
    
2. The frontend requests a preview of the selected context.
    
3. The user reviews the information.
    
4. Sensitive information indicators are displayed where available.
    
5. The user approves the applicable context.
    
6. The approved context is submitted with the AI request.
    

Users shall be able to remove context before external submission.

### 6.15 AI Response Presentation

AI responses may contain:

- Security explanations
    
- Potential security concerns
    
- HTTP behavior analysis
    
- Remediation recommendations
    
- Code examples
    
- Suggested manual verification steps
    

The frontend shall distinguish AI-generated observations from independently validated vulnerabilities.

Rendered Markdown and code blocks shall be treated as untrusted content.

AI-generated content shall not automatically execute commands or privileged application operations.

### Scope Limitations

The initial AI interface will not require:

- Autonomous operating modes
    
- Live browser control
    
- Tool execution
    
- MCP orchestration
    
- Autonomous vulnerability scanning
    
- Multi-agent coordination
    

# 7. Settings Interface

The Settings interface will provide access to essential application configuration.

## Proposed Settings Categories

|Category|Configuration|
|---|---|
|General|Basic application preferences|
|Appearance|Interface preferences|
|Browser|Browser session and storage options|
|HTTP Studio|Capture limits and execution timeouts|
|Crawler|Default crawl limits|
|AI Agent|Provider configuration and context preferences|
|Services|Backend availability information|

Only settings required by implemented capabilities shall be introduced initially.

AI provider credentials shall be managed through an appropriately secured configuration mechanism rather than normal frontend state or browser storage.

# 8. Frontend Component Architecture

## 8.1 Component Design Principles

React components will be organized according to their responsibilities.

The frontend will distinguish between:

- Application layout components
    
- Feature-specific components
    
- Reusable interface components
    
- Backend communication utilities
    
- Electron IPC integration
    
- State management
    
- Type definitions
    
- Custom hooks
    
- Shared styling
    

## 8.2 Application Layout Components

|Component|Responsibility|
|---|---|
|App|Root application component|
|AppShell|Main workspace layout|
|TitleBar|Application menus and branding|
|ActivityBar|Module navigation|
|ApplicationExplorer|Project resource hierarchy|
|WorkspaceTabs|Tool navigation|
|WorkspacePanel|Active tool content|
|BottomPanel|HTTP-related secondary views|
|AISidebar|Integrated AI interface|
|StatusBar|Application state indicators|

## 8.3 Feature Components

|Feature|Example Components|
|---|---|
|Projects|ProjectList, ProjectDialog, ProjectOverview|
|Browser|BrowserToolbar, BrowserViewport, BrowserStatus|
|HTTP Studio|HTTPHistory, HTTPInspector, RequestEditor, Interceptor|
|Scope|ScopeRuleTable, ScopeRuleDialog|
|Crawler|CrawlConfiguration, CrawlProgress, CrawlResults|
|Sitemap|SitemapTree, EndpointDetails|
|AI Agent|ConversationView, MessageInput, ContextSelector|

## 8.4 Reusable UI Components

|Component|Responsibility|
|---|---|
|Button|User actions|
|IconButton|Compact icon-based actions|
|Input|Text input|
|TextArea|Multiline input|
|Select|Option selection|
|Checkbox|Boolean input|
|Toggle|Enable or disable functionality|
|Dialog|Modal interactions|
|Dropdown|Contextual actions|
|Tabs|View selection|
|Table|Structured data presentation|
|TreeView|Hierarchical resource presentation|
|Badge|Status information|
|Tooltip|Supporting control descriptions|
|Spinner|Loading feedback|
|EmptyState|Empty resource presentation|
|ErrorState|Failure presentation|
|CodeEditor|Technical text editing|
|SplitPanel|Workspace panel organization|

Reusable components shall maintain consistent styling and interaction behavior.

# 9. Frontend Logical Layers

|Layer|Responsibility|
|---|---|
|Presentation|React components and interface rendering|
|Feature|Module-specific interface logic|
|Hooks|Reusable state and interaction logic|
|State|Shared application and workspace state|
|API Client|REST communication with the Core Service|
|IPC Client|Communication with privileged Electron operations|
|DTOs|TypeScript API request and response definitions|
|Models|Internal frontend data representations|
|Utilities|Shared formatting and helper functionality|
|Styling|Themes, design tokens, and component styles|

Frontend components shall avoid embedding substantial backend communication logic directly into presentation code.

# 10. State Management

## 10.1 Local Component State

React component state may be utilized for:

- Form input values
    
- Dialog visibility
    
- Expanded tree items
    
- Selected table rows
    
- Temporary editor values
    
- Local loading indicators
    

## 10.2 Shared Application State

Shared state may include:

|State|Purpose|
|---|---|
|Active Project|Identifies current assessment project|
|Active Workspace|Identifies currently displayed tool|
|Selected Resource|Identifies selected project resource|
|Panel Visibility|Maintains workspace panel visibility|
|Browser State|Tracks browser navigation information|
|Capture State|Tracks network capture activity|
|Interception State|Tracks interception configuration|
|AI Context|Tracks selected assessment information|
|Service Status|Tracks backend service availability|

A lightweight state management library may be introduced when necessary.

## 10.3 Backend State

Persistent backend data includes:

- Projects
    
- Targets
    
- Scope rules
    
- HTTP transactions
    
- Crawl sessions
    
- Discovered endpoints
    
- AI conversations
    

PostgreSQL and the Core Service shall remain authoritative for persisted information.

The frontend may maintain temporary cached representations of backend resources.

## 10.4 Browser Runtime State

Electron shall remain authoritative for:

- Browser lifecycle
    
- Browser navigation
    
- Browser session state
    
- Network capture execution
    
- Paused intercepted requests
    

React will display browser runtime information received through approved IPC interfaces.

# 11. Frontend Communication

## 11.1 Core Service Communication

The frontend will utilize the Core Service API defined in the API Design Specification.

Primary operations include:

- Project management
    
- Target management
    
- Scope configuration
    
- HTTP history retrieval
    
- Manual HTTP execution
    
- Crawl initiation and monitoring
    
- Sitemap retrieval
    
- AI conversation management
    
- AI context approval
    
- AI-assisted analysis
    

The frontend shall not directly access PostgreSQL.

The frontend shall not directly communicate with private Crawler or AI microservice endpoints.

## 11.2 API Client Organization

|API Client|Responsibility|
|---|---|
|ProjectAPI|Project operations|
|TargetAPI|Target management|
|BrowserSessionAPI|Browser session metadata|
|HTTPStudioAPI|HTTP transactions and request execution|
|ScopeAPI|Scope rule management|
|CrawlerAPI|Crawl coordination through Core|
|SitemapAPI|Discovered resource retrieval|
|AIAPI|AI conversations and analysis|
|SystemAPI|Application and service status|

A shared HTTP client abstraction may manage:

- API base URL
    
- Request serialization
    
- Response parsing
    
- Standard error handling
    
- Timeouts
    
- Request cancellation
    

Privileged backend authentication credentials should remain within trusted application processes.

## 11.3 Electron IPC Communication

Electron IPC shall handle browser-specific functionality.

### Browser Operations

- Open browser
    
- Close browser
    
- Navigate
    
- Back
    
- Forward
    
- Reload
    
- Retrieve browser state
    
- Clear browser session
    
- Update browser viewport
    

### Capture Operations

- Start traffic capture
    
- Stop traffic capture
    
- Retrieve capture state
    

### Interception Operations

- Enable interception
    
- Disable interception
    
- Retrieve pending requests
    
- Forward request
    
- Modify and forward request
    
- Discard request
    

### Browser Events

- Navigation changed
    
- Loading state changed
    
- Browser error
    
- Request captured
    
- Response captured
    
- Request paused
    
- Request resolved
    
- Interception state changed
    

The frontend will consume these operations through a restricted, typed preload interface.

Generic IPC access shall not be exposed.

## 11.4 Real-Time Information

The following information may require asynchronous updates:

- Browser network activity
    
- Paused requests
    
- Crawl progress
    
- Service availability
    
- AI responses
    

Electron events will provide browser-related updates.

Polling may initially provide crawler progress and service status updates.

WebSockets or Server-Sent Events may be introduced when justified.

# 12. Frontend DTOs and Models

TypeScript interfaces and types will represent API communication contracts.

Potential types include:

|Type|Purpose|
|---|---|
|ProjectDTO|Project API representation|
|TargetDTO|Target API representation|
|BrowserState|Browser runtime information|
|HTTPRequestDTO|HTTP request representation|
|HTTPResponseDTO|HTTP response representation|
|HTTPTransactionDTO|Combined transaction representation|
|ScopeRuleDTO|Testing scope representation|
|CrawlSessionDTO|Crawl operation representation|
|CrawlProgressDTO|Crawl progress information|
|EndpointDTO|Discovered resource representation|
|AIConversationDTO|AI conversation representation|
|AIMessageDTO|AI message representation|
|AIContextDTO|Approved context representation|
|ServiceStatusDTO|Backend availability information|
|APIErrorDTO|Standard API error representation|

Frontend DTOs shall remain consistent with the Go backend API contracts.

Frontend view models may be introduced when UI-specific representations differ from API responses.

Automatic TypeScript type generation from OpenAPI contracts may be evaluated later.

# 13. Proposed Frontend Directory Structure

The following organization represents a preliminary feature-oriented frontend structure.

```
desktop/
├── src/
│   ├── main/
│   │   ├── browser/
│   │   ├── network/
│   │   ├── ipc/
│   │   ├── clients/
│   │   ├── security/
│   │   └── main.ts
│   │
│   ├── preload/
│   │   ├── browser.ts
│   │   ├── network.ts
│   │   └── index.ts
│   │
│   ├── renderer/
│   │   ├── app/
│   │   ├── layouts/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── projects/
│   │   │   ├── browser/
│   │   │   ├── http-studio/
│   │   │   ├── scope/
│   │   │   ├── crawler/
│   │   │   ├── sitemap/
│   │   │   ├── ai-agent/
│   │   │   └── settings/
│   │   ├── api/
│   │   ├── ipc/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── dto/
│   │   ├── models/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── styles/
│   │   └── assets/
│   │
│   └── shared/
│       ├── contracts/
│       └── types/
│
├── tests/
├── resources/
├── package.json
└── tsconfig.json
```

Directories shall be introduced incrementally.

The shared directory shall contain only appropriate cross-process contracts and utilities. Privileged functionality shall not be imported into untrusted renderer contexts.

# 14. Electron Process Architecture

## 14.1 Main Process

The Electron Main Process will manage privileged desktop functionality.

Responsibilities include:

- Application lifecycle
    
- Native windows
    
- WebContentsView management
    
- Browser session management
    
- CDP communication
    
- Network capture
    
- Request interception
    
- IPC request handling
    
- Trusted backend communication
    
- Application security configuration
    

## 14.2 Preload Process Boundary

The preload script will provide a restricted communication bridge between the trusted React renderer and the Electron Main Process.

Responsibilities include:

- Expose approved operations.
    
- Define typed IPC interfaces.
    
- Restrict access to privileged functionality.
    
- Provide controlled event subscriptions.
    

The target application viewport shall not receive Blackout's privileged preload bridge.

## 14.3 Renderer Process

The trusted renderer process will contain the React application.

Responsibilities include:

- Interface rendering
    
- User interaction
    
- Form handling
    
- Workspace navigation
    
- Displaying backend data
    
- Displaying browser state
    
- Managing frontend state
    

Privileged browser and operating system operations shall remain outside the React renderer.

## 14.4 Target Browser Content

Target applications will operate within isolated Chromium web contents.

Target content shall not have access to:

- Blackout's React application state
    
- Privileged Electron IPC interfaces
    
- Node.js APIs
    
- Database credentials
    
- Backend authentication credentials
    
- AI provider credentials
    
- Unrestricted local filesystem operations
    

# 15. Interface Feedback and Error Handling

## 15.1 Loading States

Loading indicators shall be displayed for applicable operations:

- Project retrieval
    
- Project creation
    
- HTTP request execution
    
- Browser navigation
    
- Crawl initiation
    
- AI response generation
    

Loading states shall not unnecessarily block unrelated interface functionality.

## 15.2 Empty States

|View|Example Message|
|---|---|
|Project List|No assessment projects available|
|HTTP History|No HTTP traffic captured|
|Interceptor|Waiting for outgoing requests|
|Sitemap|No application resources discovered|
|AI Conversation|Ask Blackout a security question|
|Scope Manager|No authorized testing scope configured|

## 15.3 Error States

The interface shall communicate:

- Backend connection failures
    
- Database unavailability
    
- Browser navigation failures
    
- Invalid input
    
- Out-of-scope operations
    
- HTTP request execution failures
    
- Crawler service failures
    
- AI provider failures
    

Technical error messages shall remain understandable without unnecessarily exposing sensitive implementation details.

## 15.4 Confirmation Dialogs

Confirmation may be required for:

- Project deletion
    
- HTTP history clearing
    
- Browser session clearing
    
- Destructive resource removal
    
- External AI context submission
    

Confirmation dialogs shall clearly identify the affected resources and intended operation.

# 16. Interface Performance

The frontend will prioritize responsiveness during security assessment operations.

Design considerations include:

- Avoid unnecessary component re-rendering.
    
- Limit retained in-memory HTTP transaction data.
    
- Paginate large resource collections.
    
- Retrieve large HTTP bodies when needed.
    
- Limit excessive network event updates.
    
- Utilize asynchronous backend operations.
    
- Clean up unused event subscriptions.
    
- Cancel unnecessary frontend requests.
    
- Consider virtualized tables for large HTTP histories.
    

Advanced performance optimizations shall be introduced according to measured application behavior.

# 17. Accessibility and Usability

The interface should support:

- Readable text contrast
    
- Consistent navigation
    
- Keyboard-accessible controls
    
- Visible keyboard focus indicators
    
- Descriptive button labels
    
- Tooltips for icon-only controls
    
- Clear validation messages
    
- Status indicators that do not rely exclusively on color
    
- Appropriate form labels
    
- Basic keyboard shortcuts
    

The primary target environment will be desktop computers.

Mobile and tablet layouts are outside the initial scope.

Minimum supported window dimensions remain subject to design validation.

# 18. Frontend Security

## 18.1 React Security

- Treat external content as untrusted.
    
- Avoid unsafe HTML rendering.
    
- Sanitize supported AI-generated Markdown.
    
- Display captured HTML as technical data rather than executing it.
    
- Avoid storing sensitive credentials in browser local storage.
    
- Validate user inputs before submission.
    
- Treat frontend validation as supplementary to backend validation.
    

## 18.2 Electron Security

- Enable context isolation.
    
- Enable renderer sandboxing.
    
- Disable Node.js integration for untrusted content.
    
- Validate IPC message senders.
    
- Restrict exposed preload operations.
    
- Restrict privileged navigation and window creation.
    
- Maintain appropriate Content Security Policies.
    
- Preserve normal browser security protections.
    
- Restrict direct access to CDP functionality.
    

## 18.3 Assessment Data Security

- Display only information belonging to the active project.
    
- Prevent unintended cross-project context sharing.
    
- Clearly identify sensitive information before external transfer.
    
- Prevent unnecessary credential exposure in logs.
    
- Clear temporary project-specific frontend state when switching projects.
    
- Prevent target application content from initiating privileged Blackout operations.
    

# 19. Frontend Testing Strategy

|Testing Category|Purpose|
|---|---|
|Component Testing|Verify reusable React components|
|Hook Testing|Verify reusable frontend behavior|
|State Testing|Verify workspace and application state|
|API Client Testing|Verify backend communication|
|IPC Testing|Verify privileged communication boundaries|
|Integration Testing|Verify interactions between frontend components|
|End-to-End Testing|Verify complete assessment workflows|
|Security Testing|Verify browser and application isolation|
|Usability Testing|Evaluate interface interaction|
|Accessibility Testing|Verify essential accessible behavior|

## Primary Frontend Test Scenarios

- Create and open an assessment project.
    
- Navigate an authorized test application.
    
- Capture and inspect HTTP traffic.
    
- Intercept and resolve an outgoing request.
    
- Execute a manually constructed HTTP request.
    
- Reject an out-of-scope operation.
    
- Initiate and cancel a crawl.
    
- Display discovered application resources.
    
- Approve context and submit an AI question.
    
- Handle unavailable backend services.
    
- Switch projects without leaking previous project state.
    
- Prevent target content from accessing privileged interfaces.
    

# 20. Frontend Implementation Sequence

|Phase|Objective|
|---|---|
|Phase 1|Electron application shell and secure process boundaries|
|Phase 2|React application foundation and design tokens|
|Phase 3|Main workspace layout|
|Phase 4|Welcome screen and project management|
|Phase 5|Integrated Security Browser|
|Phase 6|Target Scope Manager|
|Phase 7|HTTP History and Inspector|
|Phase 8|Request Editor and Interceptor|
|Phase 9|Web Crawler and Sitemap|
|Phase 10|AI Sidebar and context selection|
|Phase 11|Settings and service status|
|Phase 12|Integration, accessibility, and security testing|

Components will be developed incrementally according to backend availability and functional priorities.

# 21. MVP Interface Limitations

The initial frontend will not require:

- Fully customizable workspace layouts
    
- Unlimited browser tabs
    
- Drag-and-drop panel docking
    
- Multiple application themes
    
- Integrated terminal
    
- Plugin marketplace
    
- Advanced request collections
    
- Autonomous AI activity visualization
    
- Live AI browser control
    
- Multi-agent interfaces
    
- Advanced vulnerability reporting dashboards
    
- Cloud security visualization
    
- Source code editing
    
- Collaborative workspaces
    

These features may be considered in future releases.

# 22. Design Decisions

|Decision ID|Decision|Status|
|---|---|---|
|FE-DD-001|Utilize React|Selected|
|FE-DD-002|Utilize TypeScript|Selected|
|FE-DD-003|Utilize Electron|Selected — pending validation|
|FE-DD-004|Utilize Chromium WebContentsView|Selected — pending validation|
|FE-DD-005|Utilize an IDE-inspired workspace|Selected|
|FE-DD-006|Utilize dark charcoal and cyan branding|Selected|
|FE-DD-007|Utilize reusable React components|Selected|
|FE-DD-008|Utilize feature-oriented frontend organization|Proposed|
|FE-DD-009|Maintain separate API DTOs and frontend models|Selected|
|FE-DD-010|Utilize restricted Electron IPC interfaces|Selected|
|FE-DD-011|Utilize the Core Service as the primary backend entry point|Selected|
|FE-DD-012|Maintain a persistent AI sidebar|Proposed|
|FE-DD-013|Utilize a hierarchical application sitemap|Proposed|
|FE-DD-014|Utilize centralized design tokens|Proposed|
|FE-DD-015|Introduce frontend dependencies incrementally|Selected|
|FE-DD-016|Utilize Vite for the MS-01 frontend build|Selected for MS-01|

# 23. Pending Design Decisions

- Electron packaging tooling
    
- CSS styling approach
    
- UI component library
    
- Icon library
    
- State management library
    
- API client implementation
    
- Code editor library
    
- Frontend routing approach
    
- Minimum window dimensions
    
- Panel resizing behavior
    
- Keyboard shortcut mappings
    
- Browser viewport positioning behavior
    
- AI Markdown rendering
    
- Real-time backend communication
    
- Frontend testing libraries
    
- Supported operating systems
    
- Final interface wireframes
    

# 24. Design Review Notes

- Interface components to add:
    
- Interface components to remove:
    
- Visual design modifications:
    
- Navigation changes:
    
- Module-specific interface changes:
    
- Frontend architecture modifications:
    
- Additional technologies:
    
- Security concerns:
    
- Usability concerns:
    
- Open questions:
    

---

**BLACKOUT — Integrated Security Environment**

_Discover. Analyze. Secure._
