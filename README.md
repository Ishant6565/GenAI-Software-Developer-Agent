<div align="center">

# 🤖 DevAgent AI
### Autonomous Multi-Agent Software Development & Self-Healing Platform

[![LangGraph](https://img.shields.io/badge/LangGraph-StateGraph-3b82f6?style=for-the-badge&logo=python&logoColor=white)]()
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Docker](https://img.shields.io/badge/Docker-Sandboxed_Harness-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Security](https://img.shields.io/badge/Security-Policy_Enforced-10B981?style=for-the-badge&logo=shield&logoColor=white)](SECURITY.md)
[![License](https://img.shields.io/badge/License-MIT-18181b?style=for-the-badge)](LICENSE)

<br />

<p align="center">
  <strong>A production-oriented autonomous software engineering platform that transforms natural language requirements into fully functional, tested, and self-corrected full-stack codebases.</strong><br />
  Multi-Agent Task DAG • Docker Code Sandboxing • Automated Jest/Pytest Suites • Self-Healing Bug Fix Feedback Loops • Obsidian Cyber-Glass Command Center
</p>

<p align="center">
  <a href="#-quick-start-guide">Quickstart</a> •
  <a href="#-system-architecture">Architecture</a> •
  <a href="#-security-architecture--sandbox-boundaries">Security & Sandboxing</a> •
  <a href="SECURITY.md">Security Policy</a> •
  <a href="security/threat-model.md">Threat Model</a> •
  <a href="#-senior-engineer-interview-cheat-sheet">Interview Q&A</a>
</p>

</div>

---

## 🌟 Overview & Capabilities

**DevAgent AI** moves beyond simple one-shot LLM code generation. It functions as a **stateful multi-agent software engineering team** that collaborates to plan, build, execute, test, self-correct, and review complete projects.

### 🧠 5 Specialized Autonomous Agents

```text
                    USER SPEC
                        │
                        ▼
              ┌───────────────────┐
              │ 👑 Manager Agent  │ ──► Decomposes spec into Architecture & Task DAG
              └─────────┬─────────┘
                        │
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
 💻 Developer      🧪 Tester      🛡️ Reviewer
    Agent            Agent           Agent
  (Code Gen)     (Docker Run)    (AST & Security)
        │               │               │
        └───────┬───────┴───────────────┘
                │
                ▼ (If Test Fails: Backtrack Self-Healing Loop)
        📝 Documentation Agent ──► Production README, Architecture & OpenAPI
                │
                ▼
      📦 Export ZIP / Push GitHub
```

---

## 🚀 Key Architectural Features

1. **👑 Manager Agent & Task DAG Decomposition**:
   - Converts natural language requirements into structured software specifications and an ordered Directed Acyclic Graph (DAG) of atomic engineering tasks.

2. **💻 Developer Agent & Virtual Filesystem**:
   - Generates full directory trees in-memory, writes modular codebases, and performs targeted AST code patches.

3. **🧪 Isolated Docker Sandbox Execution**:
   - Executes untrusted AI-generated code in isolated ephemeral containers with strict CPU/memory limits, non-root privileges, and timeout watchdogs.

4. **🔄 Self-Healing Feedback Loop**:
   - If tests fail, the **Tester Agent** parses terminal stack traces and assertion errors, routing targeted bug context back to the **Developer Agent** for iterative correction until 100% of tests pass.

5. **🛡️ Static Security & Quality Scorecard**:
   - Analyzes AST complexity, OWASP Top 10 vulnerabilities, and computes an automated codebase quality score (0–100).

6. **🖥️ Obsidian Cyber-Glass Command Center**:
   - Real-time Next.js 15 dashboard featuring live Server-Sent Events (SSE), an animated Agent DAG visualizer, a hierarchical file explorer, side-by-side Git diffs, and a live sandboxed app preview.

---

## 🛡️ Security Architecture & Sandbox Boundaries

| Layer | Implementation & Enforcement | Security Documentation |
| :--- | :--- | :--- |
| **Sandbox Policy** | Dropped capabilities (`--cap-drop=ALL`), non-root (`UID 1000`), no network egress (`--network none`), 512MB RAM cap. | [`security/sandbox-policy.md`](security/sandbox-policy.md) |
| **Threat Model** | STRIDE & OWASP Top 10 for LLM Applications mitigation matrix against Prompt Injections and ACE. | [`security/threat-model.md`](security/threat-model.md) |
| **Disclosure Policy** | Responsible vulnerability reporting channels and security scope. | [`SECURITY.md`](SECURITY.md) |

---

## 🏗️ LangGraph State Machine Architecture

```mermaid
flowchart TD
    Prompt([User Prompt]) --> Manager[Manager Agent: Plan DAG & Spec]
    Manager --> Developer[Developer Agent: Write Codebase]
    Developer --> Sandbox[Docker / Ephemeral Sandbox]
    Sandbox --> Tester[Tester Agent: Execute Tests]
    Tester --> TestRouter{All Tests Passed?}
    
    TestRouter -- "No (Retry < Max)" --> SelfHeal[Feedback Router: Inject Stack Trace]
    SelfHeal --> Developer
    
    TestRouter -- "Yes" --> Reviewer[Reviewer Agent: Security & AST Audit]
    Reviewer --> DocAgent[Documentation Agent: README & OpenAPI]
    DocAgent --> Artifacts([Working Project ZIP & GitHub Push])
```

---

## 🛠️ Quick Start Guide

### Prerequisites
- Python 3.10+
- Node.js 18+
- (Optional) Docker

### 1. Run the Backend API Server
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .\.venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --port 8000 --reload
```

### 2. Run the Next.js Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 💬 Senior Engineer Interview Cheat-Sheet

| Interviewer Question | Model Senior Answer |
| :--- | :--- |
| **"What makes your project truly agentic?"** | *"Unlike standard one-shot prompt generators, DevAgent AI implements a stateful multi-agent loop using LangGraph. The Manager plans a task DAG, the Developer generates code, and the Tester executes it inside a sandboxed environment. If an assertion fails, the execution trace is parsed and fed back to the Developer to self-heal the code autonomously."* |
| **"How do you prevent infinite hallucination loops?"** | *"We enforce strict state boundary limits (`max_iterations=3`) and inject structured assertion diffs (expected vs actual + failing line number) rather than raw noisy logs, preventing repetitive failure cycles."* |
| **"How do you handle security for generated code?"** | *"Code execution is isolated inside ephemeral containers with CPU quotas, 512MB RAM caps, disabled network egress, dropped Linux capabilities, and execution timeout watchdogs to prevent arbitrary code execution."* |
