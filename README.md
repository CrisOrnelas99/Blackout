# Blackout

**AI-Native Integrated Security Environment (ISE)**

*Discover. Analyze. Secure.*

![Status](https://img.shields.io/badge/status-planning-orange?style=flat-square)
![Go](https://img.shields.io/badge/Go-backend-00ADD8?style=flat-square&logo=go)
![TypeScript](https://img.shields.io/badge/TypeScript-frontend-3178C6?style=flat-square&logo=typescript)
![Software Engineering](https://img.shields.io/badge/Software-Engineering-475569?style=flat-square)
![Cybersecurity](https://img.shields.io/badge/Cybersecurity-AppSec-15803d?style=flat-square)
![Penetration Testing](https://img.shields.io/badge/Penetration-Testing-991b1b?style=flat-square)
![AI](https://img.shields.io/badge/AI-Agent-7c3aed?style=flat-square)
![DevSecOps](https://img.shields.io/badge/DevSecOps-Secure%20Development-334155?style=flat-square)

## About

Blackout is a software engineering project aimed at building a unified, customizable security IDE for penetration testers, application security engineers, and security researchers.

Inspired by Visual Studio Code, Blackout brings the workflows of web application exploration, HTTP traffic inspection, API testing, reconnaissance, and AI-assisted security analysis into one connected environment.

The project addresses the fragmentation of security workflows across tools such as Burp Suite, OWASP ZAP, and Postman. Its goal is not to replace every specialized tool, but to reduce unnecessary tool switching and maintain shared application context throughout an assessment.

> **Project status:** Planning and design. All features below are planned; no functional release is currently available.

## Table of Contents

- [Features](#features)
- [Workspace](#workspace)
- [AI Security Agent](#ai-security-agent)
- [Assessment Workflow](#assessment-workflow)
- [Technology Stack](#technology-stack)
- [Development Roadmap](#development-roadmap)
- [Future Development](#future-development)
- [Security and DevSecOps](#security-and-devsecops)
- [Getting Started](#getting-started)
- [License](#license)

## Features

The initial release will focus on manual and AI-assisted black box and gray box web application and API security testing.

| Module | Planned functionality |
| --- | --- |
| Project & Workspace Management | Assessment projects, customizable layouts, target resources, sessions, history, and project-specific AI context. |
| Integrated Security Browser | Embedded browser, multiple tabs, developer tools, cookie and storage inspection, traffic capture, and observable AI navigation. |
| HTTP Proxy & Traffic History | HTTP/HTTPS capture, interception, modification, forwarding, filtering, and request/response inspection. |
| Request Studio | HTTP and API request creation, editing, replay, authentication, environment variables, collections, and response comparison. |
| Target Scope Management | Authorized hosts and URLs, inclusion/exclusion rules, scope validation, notifications, and crawler and agent restrictions. |
| Web Crawler & Sitemap | Endpoint, link, resource, parameter, and form discovery; crawl limits, filtering, and application mapping. |
| AI Security Agent | Project-aware analysis, assessment planning, observable browser interaction, controlled requests, crawler interaction, and remediation guidance. |

## Workspace

Blackout will use an IDE-inspired interface designed around customization and workflow continuity.

| Component | Purpose |
| --- | --- |
| Activity Bar | Navigate security modules. |
| Application Explorer | Browse targets, endpoints, requests, collections, sessions, and sitemaps. |
| Editor Workspace | Open security tools in tabs and split views. |
| Bottom Panel | Inspect HTTP traffic, activity logs, and execution output. |
| AI Agent Sidebar | Collaborate with the agent and observe its activity. |
| Command Palette | Quickly access application operations. |
| Status Bar | View active sessions, connections, and testing scope. |
| Settings | Configure workspace and security preferences. |

## AI Security Agent

The AI agent is intended to work alongside the user, rather than function as an independent chatbot. It will use authorized project context, including browser sessions, HTTP traffic, API collections, discovered endpoints, sitemaps, and previous assessment activities.

Planned capabilities include:

- Security assessment planning and contextual questions.
- HTTP request, response, and endpoint analysis.
- Observable browser navigation.
- Controlled HTTP requests and crawler interaction.
- Potential vulnerability identification and remediation guidance.
- Action review, approval, cancellation, and activity logging.

Agent operations will be subject to explicit permissions and independently enforced testing scope. AI-generated observations must be validated before being treated as confirmed vulnerabilities.

## Assessment Workflow

1. Create or open a security assessment project.
2. Define authorized testing scope.
3. Explore the application through the integrated browser.
4. Capture and inspect HTTP traffic.
5. Discover endpoints and review the application sitemap.
6. Modify and replay requests in Request Studio.
7. Analyze application behavior manually or with AI assistance.
8. Review and validate security observations.

Information discovered in one module will be available to other modules through shared project context.

## Technology Stack

| Technology | Intended use |
| --- | --- |
| Go 1.27.5, Gin | Core Service API |
| Electron 45.8.2, React, TypeScript, Node.js 24.24.0 LTS | Desktop application and UI tooling |
| PostgreSQL, GORM, golang-migrate | Core Service persistence and versioned schema changes |
| Docker Compose | Local API and database services |
| Git / GitHub Actions | Version control and planned CI validation |

The initial stack is Go for the Core Service API and Electron with React and TypeScript for the desktop application. PostgreSQL and the API run locally through Docker Compose. Windows is the initial development OS; packaged release platform support remains undecided. See `docs/planning/SRS.md` and `docs/architecture/SDD.md` for the approved MS-01 technical baseline and boundaries.

## Development Roadmap

### v0.1 — Workspace Foundation

- [ ] Project creation and management
- [ ] IDE-inspired workspace and Application Explorer
- [ ] Target scope configuration
- [ ] Workspace settings

### v0.2 — Security Browser and Proxy

- [ ] Integrated browser and session management
- [ ] HTTP/HTTPS traffic capture and history
- [ ] Request and response inspection
- [ ] HTTP interception and modification

### v0.3 — Request Studio

- [ ] HTTP request editor and execution
- [ ] Request replay and response inspection
- [ ] Request collections
- [ ] Authentication and environment variables

### v0.4 — Application Discovery

- [ ] Web crawler and endpoint discovery
- [ ] Application sitemap
- [ ] Discovery result organization
- [ ] Crawler scope enforcement

### v0.5 — AI Agent Foundation

- [ ] Agent interface and sessions
- [ ] Project context integration
- [ ] HTTP traffic and application resource analysis
- [ ] Read-only security tool access

### v0.6 — AI-Assisted Security Testing

- [ ] Observable browser interaction
- [ ] Controlled HTTP request execution
- [ ] Authorized crawler interaction
- [ ] Agent permissions and user approvals
- [ ] Activity logging and execution controls

### v0.9 — Integration and Validation

- [ ] Cross-module integration
- [ ] Functional, security, and performance testing
- [ ] Usability and reliability improvements
- [ ] Product documentation

### v1.0 — Initial Release

- [ ] All seven core modules
- [ ] Manual and AI-assisted assessment workflows
- [ ] Shared application context
- [ ] Testing scope enforcement
- [ ] Product stabilization

The roadmap is subject to change as requirements and technical feasibility are evaluated.

## Future Development

The following capabilities are outside the initial release scope:

- Source code security, repository inspection, and dependency analysis
- Cloud and infrastructure security
- Security architecture and threat modeling
- Security utilities and external tool integrations
- Findings and evidence management
- Security documentation and reporting
- Advanced application intelligence
- Security automation
- Platform extensibility and collaborative workflows

## Security and DevSecOps

Blackout will prioritize secure software engineering throughout its development lifecycle. Planned practices include threat modeling, secure coding, secrets detection, static analysis, dependency scanning, security testing, and release verification.

Platform security requirements include authorized scope enforcement, browser isolation, credential protection, least privilege, sensitive data redaction, user-controlled data transfers, AI prompt injection defenses, execution limits, and audit logging.

DevSecOps describes how Blackout itself will be developed, secured, and maintained, not an initial customer-facing automation feature.

## Getting Started

Blackout remains in planning and implementation preparation. The repository now
contains minimal API and Electron startup scaffolding; project, target, and scope
features are not implemented.

Use Go 1.27.5 and Node.js 24.24.0 for the approved MS-01 development baseline.

### Git hooks

Lefthook runs a staged Go formatting and whitespace check before commits, then
runs API vet/tests and desktop tests/type-checking before pushes. Install the
hooks once from PowerShell at the repository root:

```powershell
go install github.com/evilmartians/lefthook/v2@v2.3.3
lefthook install
```

Install desktop dependencies with `npm ci` in `desktop/` before the first push
so the desktop hook checks can run. Git hooks are local checks; GitHub Actions
remains the required validation on pull requests.

Start the API from PowerShell:

```powershell
Set-Location api
go run .
```

The API currently exposes only `GET /health/live` and `GET /health/ready` on
`127.0.0.1:8080`.

To run the API and PostgreSQL in Docker Compose, open PowerShell at the repository
root. On a clean checkout, create the ignored local configuration from the tracked
example:

```powershell
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
}
```

Replace the `POSTGRES_PASSWORD` placeholder with a random local password before
starting the services. If the password contains `$`, wrap its value in single
quotes in `.env`; Docker Compose treats single-quoted values literally, while it
interpolates dollar signs in unquoted and double-quoted values. If `.env` already
exists, keep it and update it as needed; do not overwrite credentials for a
database volume you want to keep. Then run:

```powershell
docker compose up --build
```

The API is published on `127.0.0.1:8080` by default. Set `API_PORT` in `.env` to
choose a different host port; the API listens on port `8080` inside the Compose
network. PostgreSQL is available only to that network. `docker compose down`
stops the services and keeps the database volume. Use `docker compose down
--volumes` only when you intend to delete its local data. The API still exposes
health routes only and does not yet connect to PostgreSQL. No schema migrations
or migration command are implemented in this foundation. When migrations are
added, run their documented one-shot command before starting the API; API startup
will not apply them implicitly.

In a second PowerShell session opened at the repository root, install desktop
dependencies and start the Electron shell:

```powershell
Set-Location desktop
npm ci
npm run dev
```

See `docs/architecture/SDD.md` for the approved runtime and security boundaries.

## Responsible Use

Blackout is intended for authorized security assessments, defensive security engineering, research, and education. Users must obtain appropriate authorization before testing any application, network, or infrastructure.

## License

A project license has not yet been selected.

---

**Blackout** — Integrated Security Environment
