<div align="center">

# 🤖 MyAppMyWeb
### Autonomous Multi-Agent Software Development & Self-Healing Platform

[![LangGraph](https://img.shields.io/badge/LangGraph-StateGraph-000000?style=for-the-badge&logo=python&logoColor=white)](https://langchain-ai.github.io/langgraph/)
[![FastAPI](https://img.shields.io/badge/FastAPI-000000?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Sandboxed_Harness-000000?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Security](https://img.shields.io/badge/Security-Policy_Enforced-000000?style=for-the-badge&logo=shield&logoColor=white)](SECURITY.md)
[![License](https://img.shields.io/badge/License-MIT-000000?style=for-the-badge)](LICENSE)

<br />

<p align="center">
  <strong>A state-of-the-art autonomous software engineering platform that transforms natural language prompts into fully functional, tested, and self-corrected full-stack codebases.</strong><br />
  Multi-Agent Task DAG • Docker Code Sandboxing • Automated Jest/Pytest Suites • Self-Healing Feedback Loops • Monochrome Command Center
</p>

<p align="center">
  <a href="#-quick-start-guide">Quickstart</a> •
  <a href="#-ui-command-center-showcase">UI Showcase</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-security-architecture--sandbox-boundaries">Security & Sandboxing</a> •
  <a href="SECURITY.md">Security Policy</a> •
  <a href="security/threat-model.md">Threat Model</a>
</p>

</div>

---

## 🖥️ UI Command Center Showcase

MyAppMyWeb features an obsidian-monochrome command center dashboard built with **Next.js 15**, **Tailwind CSS**, and real-time **Server-Sent Events (SSE)**.

```text
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│  🤖 MYAPPMYWEB    v1.0   │  ⏱️ TIME: 00:05s   │  🪙 TOKENS: 22,070 ($0.051)  │  📁 FILES: 15  │ [📥 ZIP] [🐙 GitHub]│
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ⚡ Autonomous SWE Prompt Engine                                                                        │
│  [ "Build me a Todo application with React frontend, Node.js backend, MongoDB and Auth" ] [▶ Build]   │
├────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  ● MULTI-AGENT STATE MACHINE (LANGGRAPH DAG)                                                           │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │ 👑 Manager   │ ─► │ 💻 Developer │ ─► │ 🧪 Tester    │ ─► │ 🛡️ Reviewer  │ ─► │ 📝 Doc Agent │      │
│  │  Spec & DAG  │    │  Code Gen    │    │  Docker Test │    │  Security    │    │  OpenAPI     │      │
│  └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘    └──────────────┘      │
├──────────────────────────┬─────────────────────────────────────────────────────────────────────────────┤
│ 📋 TASK EXECUTION DAG    │ 💻 WORKSPACE: [📁 Files & Code (15)] [🔄 Self-Healing Diff] [🖥️ Live App]     │
│ 9/9 (100% Completed)     ├─────────────────────────────────────────────────────────────────────────────┤
│                          │ 📁 EXPLORER (15 Files)   │ ~/workspace/backend/src/server.js                │
│ ✓ TASK-01 Init Repo      │   ├── package.json       │ 1  const express = require('express');           │
│ ✓ TASK-02 DB Schemas     │   ├── backend/server.js  │ 2  const cors = require('cors');                 │
│ ✓ TASK-03 Auth Security  │   ├── frontend/App.jsx   │ 3  app.use(cors({ origin: '*' }));               │
│ ✓ TASK-04 REST APIs      │   └── tests/api.test.js  │ 4  app.use('/api/v1/todos', todoRoutes);         │
│ ✓ TASK-05 API Client     ├──────────────────────────┴──────────────────────────────────────────────────┤
│ ✓ TASK-06 React UI       │ 📟 SANDBOX DOCKER STREAM                                                    │
│ ✓ TASK-07 Test Harness   │   ✓ PASS: Server & Route Initialization (14ms)                              │
│ ✓ TASK-08 Security Audit │   ✗ FAIL: Empty Todo Title Validation (Expected 400 Bad Request)            │
│ ✓ TASK-09 Documentation  │   ⚡ [SANDBOX ALERT] Triggering Developer Agent Self-Healing loop...           │
│                          │   ✓ PASS: Re-test on patched code — All 8 assertions PASSED (100%)          │
└──────────────────────────┴─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🌟 Key Capabilities & Workflow

### 1. 🧠 Multi-Agent Orchestration (LangGraph DAG)
Unlike one-shot LLM generators, MyAppMyWeb orchestrates **5 specialized autonomous agents** connected in a stateful execution graph:

| Agent | Responsibility | Core Deliverable |
| :--- | :--- | :--- |
| **👑 Manager Agent** | Natural Language Spec Decomposition | Technical Architecture, Tech Stack & 9-Task DAG |
| **💻 Developer Agent** | Full-stack Implementation & Code Patching | 15+ Source Files across Backend & Frontend |
| **🧪 Tester Agent** | Automated Test Generation & Sandboxing | Unit & Integration Test Suites (Jest/Supertest) |
| **🔄 Self-Healing Router** | Failure Trace Inspection & Auto-Correction | Real-time Before/After Git Diff Patches |
| **🛡️ Reviewer Agent** | Static Code Analysis & Security Audit | Grade A+ (96/100) Quality Scorecard & OWASP Review |
| **📝 Documentation Agent** | Production Documentation | Markdown Architecture & OpenAPI 3.0 Specs |

---

### 2. 🔄 Self-Healing Bug Correction Loop
When an assertion fails inside the Docker sandbox, the platform autonomously executes a closed-loop repair cycle:

```mermaid
flowchart TD
    Tester[🧪 Tester Agent: Executes Test Suite] --> AssertCheck{Assertions Pass?}
    AssertCheck -- Yes --> Reviewer[🛡️ Reviewer Agent: Security Audit]
    AssertCheck -- No --> TraceExtractor[Extract Failing File, Line & AssertionError]
    TraceExtractor --> DevPatch[💻 Developer Agent: Synthesizes Corrected Code]
    DevPatch --> DiffRecord[Record Unified Git Diff: Old vs Self-Healed]
    DiffRecord --> SandboxRetest[🐳 Docker Sandbox: Re-run Test Harness]
    SandboxRetest --> AssertCheck
```

---

### 3. 🖥️ Interactive Live App Preview Sandbox
The command center includes a simulated web environment allowing instant interaction with the generated application:
- **Responsive Viewport Switcher**: Toggle seamlessly between `🖥️ Desktop (100%)`, `💻 Tablet (720px)`, and `📱 Mobile (375px)`.
- **Live State Management**: Create, toggle, filter, and delete tasks in real-time.
- **Theme Support**: Integrated dark/light mode toggle.

---

### 4. 📦 1-Click Export & GitHub Integration
- **Download ZIP**: Instantly bundle the entire generated workspace into a standard zip archive.
- **Push to GitHub**: Direct OAuth/Personal Access Token integration to publish the generated codebase into a new remote repository with atomic commit history.

---

## 🛡️ Security Architecture & Sandbox Boundaries

MyAppMyWeb executes generated code inside hardened ephemeral environments to prevent Arbitrary Code Execution (ACE) and sandbox escapes.

| Control | Specification | Security Objective |
| :--- | :--- | :--- |
| **Network Isolation** | `--network none` | Prevents unauthorized telemetry, data exfiltration, or reverse shells. |
| **User Privileges** | `UID 1000:1000` (Non-Root) | Disables root escalation inside the container. |
| **Root Filesystem** | `read-only` | Protects base system libraries and container binaries from mutation. |
| **Linux Capabilities** | `--cap-drop=ALL` | Drops all raw kernel, socket, and mounting capabilities. |
| **Resource Limits** | `512MB RAM`, `1.0 CPU`, `64 PIDs` | Prevents fork bombs and Host Out-of-Memory (OOM) starvation. |
| **Execution Watchdog** | `30 Seconds Timeout` | Terminates blocking infinite loops automatically. |

> Detailed documentation: [**`SECURITY.md`**](SECURITY.md) • [**`security/threat-model.md`**](security/threat-model.md) • [**`security/sandbox-policy.md`**](security/sandbox-policy.md)

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    subgraph UI["Frontend: Next.js 15 Command Center"]
        PromptBox["Prompt Engine Launcher"]
        AgentDAG["Multi-Agent State Graph Visualizer"]
        TaskBoard["Task DAG Checklist (9 Stages)"]
        FileTree["Hierarchical Explorer & Syntax Viewer"]
        DiffView["Self-Healing Before/After Diff Viewer"]
        LivePreview["Interactive App Preview Sandbox"]
        Terminal["Live Docker ANSI Log Stream (SSE)"]
    end

    subgraph API["Backend: FastAPI (Python 3.11)"]
        SSEStream["POST /api/v1/agent/run/stream"]
        ExportAPI["GET /api/v1/agent/export-zip"]
        GitHubAPI["POST /api/v1/agent/push-github"]
        HealthAPI["GET /health"]
    end

    subgraph Orchestration["Agent Execution Engine (LangGraph)"]
        Manager["👑 Manager Agent"]
        Developer["💻 Developer Agent"]
        Tester["🧪 Tester Agent"]
        Reviewer["🛡️ Reviewer Agent"]
        DocAgent["📝 Documentation Agent"]
    end

    subgraph Sandboxing["Execution Safety"]
        DockerRunner["Docker Ephemeral Sandbox / Subprocess"]
        VirtualFS["In-Memory Virtual AST Filesystem"]
    end

    PromptBox --> SSEStream --> Manager --> Developer --> VirtualFS --> DockerRunner --> Tester
    Tester -. Failing Trace .-> Developer
    Tester -- 100% Passed --> Reviewer --> DocAgent
    VirtualFS --> ExportAPI & GitHubAPI
    DockerRunner -. ANSI Stream .-> Terminal
```

---

## 🛠️ Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+
- (Optional) Docker

### 1. Start Backend Server
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .\.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --port 8001 --reload
```

### 2. Start Frontend Command Center
```bash
cd frontend
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 📂 Project Structure

```text
MyAppMyWeb/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                # CI Test & Verification Pipeline
│   │   └── security-scan.yml     # CodeQL & Security Scanner
│   └── dependabot.yml            # Automated Dependency Management
├── backend/
│   ├── app/
│   │   ├── agents/               # Multi-Agent Definitions
│   │   │   ├── manager.py        # Spec & Task Decomposition
│   │   │   ├── developer.py      # Code Generation & Self-Healing
│   │   │   ├── tester.py         # Test Harness Runner
│   │   │   ├── reviewer.py       # Static Code & AST Security Audit
│   │   │   └── documentation.py  # Markdown & OpenAPI Generator
│   │   ├── api/
│   │   │   └── routes_agent.py   # SSE Stream & Export Endpoints
│   │   ├── graph/
│   │   │   ├── state.py          # StateGraph Pydantic Schemas
│   │   │   └── workflow.py       # LangGraph Orchestrator
│   │   ├── sandbox/
│   │   │   ├── docker_runner.py  # Container Sandboxing Engine
│   │   │   └── virtual_fs.py     # In-Memory Virtual Filesystem
│   │   ├── core/config.py
│   │   └── main.py               # FastAPI Entrypoint
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css       # Obsidian-Monochrome Styles
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx          # Master Command Center
│   │   └── components/
│   │       ├── Header.tsx        # Command Bar & Telemetry
│   │       ├── AgentDAGVisualizer.tsx
│   │       ├── TaskBoard.tsx     # 9-Stage Task Execution Checklist
│   │       ├── CodeEditorView.tsx# Explorer & Syntax Viewer
│   │       ├── DiffViewer.tsx    # Self-Healing Git Diff Comparison
│   │       ├── LiveAppPreview.tsx# Interactive App Simulator
│   │       ├── ScorecardReview.tsx # Security & Quality Scorecard
│   │       ├── TerminalLogStream.tsx
│   │       └── GitHubModal.tsx   # Direct Push Dialog
│   ├── Dockerfile
│   └── package.json
├── security/
│   ├── threat-model.md           # STRIDE & OWASP Mitigation Matrix
│   └── sandbox-policy.md         # Hardening & Security Standards
├── vibe-design-fixer/
│   └── SKILL.md                  # Vibe Design Audit Skill
├── docker-compose.yml
├── SECURITY.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
