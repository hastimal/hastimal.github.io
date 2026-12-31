# Hastimal AI — Personal Knowledge Agent & Remote MCP Server

> **Status**: Milestone 0 Architecture & Plan (Awaiting Approval — no backend code implemented yet)  
> **Website**: `https://hastimal.com` (`hastimal/hastimal.github.io`)  
> **Proposed Backend Repo**: `hastimal/hastimal-ai-agent`  
> **Stack**: Google ADK · Gemini via Vertex AI · FastAPI · MCP (Streamable HTTP) · Docker · Google Cloud Run

---

## 1. Architecture Overview

```mermaid
flowchart LR
    A["hastimal.github.io<br/>(src/data/*.ts)"] -->|"CI export script<br/>(build time)"| B["Sanitized public<br/>knowledge.json"]
    B -->|"GitHub Pages<br/>/data/knowledge.json"| C["hastimal-ai-agent<br/>(Cloud Run / Docker)"]
    C --> D["FastAPI Chat API<br/>(POST /v1/chat)"]
    C --> E["Remote MCP Server<br/>(Streamable HTTP /mcp)"]
    D --> F["Google ADK Agent<br/>(Gemini via Vertex AI)"]
    F --> G["Deterministic Read-Only<br/>Python Tools"]
    E --> G
    G --> B
    H["Website Chat Widget<br/>(hastimal.com)"] --> D
    I["Claude / MCP Clients"] --> E
```

### Key Design Principles
- **Zero changes to GitHub Pages hosting**: The Astro site remains 100% static.
- **Single source of truth**: All answers derive strictly from a sanitized `knowledge.json` generated directly from `src/data/*.ts`.
- **Deterministic data access**: All counts, filters, date ranges, and lookups execute in pure Python functions — the LLM never guesses counts or invents accomplishments.
- **Evidence-grounded responses**: Every factual claim returns canonical source URLs (`https://hastimal.com/...`, IEEE Xplore, Google Patents, DPMA, GitHub PRs, Credly).
- **Read-only surface**: Both the ADK agent and the MCP server expose **only read-only** portfolio query tools.

---

## 2. Public Knowledge Schema & Sync Workflow

### Source Modules (`src/data/*.ts` → `public/data/knowledge.json`)
| Module | Exported Collections |
|---|---|
| `profile.ts` | `profile` (bio, tagline, roles, ventures, socials, verified stats) |
| `publications.ts` | `thesis`, `patents`, `ieeePapers`, `journalArticles`, `bookChapters`, `acceptedPublications` |
| `projects.ts` | `upstreamContributions`, `openSourceRepos` |
| `talks.ts` | `upcomingTalks`, `completedTalks2026`, `mediaAppearances` |
| `writing.ts` | `forthcomingBooks`, `verifiedEbooks`, `corporateEbooks`, `externalArticles` |
| `press.ts` | `editorialPress`, `expertPanels`, `executiveProfiles` |
| `community.ts` | `communityLeadership`, `peerReviewSummary`, `judgingEvents`, `upcomingJudging2027`, `mentoringPrograms` |
| `credentials.ts` | `featuredCredentials`, `earnedCertificationGroups`, `certificationRoadmap`, `memberships` |
| `expertise.ts` | `expertiseAreas` |

### Synchronization Workflow
1. Add a build-time Node/TS script in `hastimal.github.io`: `scripts/export-knowledge.mjs` → outputs `public/data/knowledge.json` with a `schemaVersion`, `generatedAt`, and `sourceCommit` SHA.
2. Run a **sanitization allowlist** before writing (fail build if any banned pattern is detected: `mail.google.com`, `drive.google.com`, `utm_source=`, manuscript IDs, or non-HTTPS links).
3. On push to `main`, GitHub Pages publishes `https://hastimal.com/data/knowledge.json`.
4. `hastimal-ai-agent` loads `knowledge.json` from disk (bundled in Docker image) and optionally refreshes from `https://hastimal.com/data/knowledge.json` with ETag caching and strict Pydantic schema validation.

---

## 3. Agent & MCP Tool Contracts (Read-Only)

All tools return typed JSON with `items`, `count`, `filtersApplied`, and `sourceUrl`:

| Tool Name | Purpose | Parameters |
|---|---|---|
| `get_profile()` | Bio, tagline, roles, ventures, social links | none |
| `get_portfolio_stats()` | Deterministic counts across all collections | none |
| `search_publications(query, category, status, year)` | Filter IEEE, journals, chapters, thesis, accepted/forthcoming | `query?`, `category?`, `status?`, `year?` |
| `get_patents()` | Official US & German IP records with exact statuses/inventors | none |
| `search_talks(query, category, year, upcoming_only)` | Filter talks, keynotes, workshops | `query?`, `category?`, `year?`, `upcoming_only?` |
| `get_media_and_press(type, outlet)` | TV/video interviews, editorial press, expert panels | `type?`, `outlet?` |
| `search_writing(query, platform, topic)` | Filter books, eBooks, and external articles | `query?`, `platform?`, `topic?` |
| `get_projects(theme, type)` | Upstream PRs & 12 licensed public repos | `theme?`, `type?` |
| `get_credentials(provider, include_roadmap)` | Highlights, earned certs, roadmap, memberships | `provider?`, `include_roadmap?` |
| `get_community_and_judging(section)` | Leadership, peer review, judging, mentoring | `section?` |
| `get_expertise(area)` | 6 structured technical expertise areas | `area?` |

### Grounding System Prompt Rules
- Answer **only** from tool outputs; if a fact is not present, state that it is not in the public portfolio.
- Always distinguish **published** vs **accepted/forthcoming**, **completed** vs **upcoming**, **earned** vs **roadmap**, and **application** vs **granted patent**.
- Include at least one canonical source URL for every factual claim.
- Never claim unconfirmed recognitions (e.g., do not claim BCS Fellowship or GDE status).

---

## 4. Proposed Repository Structure (`hastimal/hastimal-ai-agent`)

```text
hastimal-ai-agent/
├── app/
│   ├── main.py              # FastAPI entrypoint + CORS + rate limiting + mounts /mcp
│   ├── config.py            # Env settings (Vertex AI project/region, allowed origins, budgets)
│   ├── knowledge_store.py   # Pydantic loader, ETag refresh, in-memory index
│   ├── tools.py             # Deterministic read-only query functions
│   ├── agent.py             # Google ADK agent wired to Gemini via Vertex AI
│   ├── mcp_server.py        # Remote MCP server (Streamable HTTP, read-only tools)
│   └── middleware.py        # Rate limit, origin check, request size & token caps
├── data/
│   └── knowledge.json       # Snapshot copy baked into container image
├── tests/
│   ├── test_tools.py        # Deterministic tool unit tests
│   ├── test_mcp.py          # MCP contract tests
│   └── eval_cases.json      # Grounded QA evaluation suite
├── Dockerfile               # Non-root Python 3.12 slim image
├── pyproject.toml
└── .github/workflows/deploy-cloud-run.yml
```

### Deployment (Google Cloud Run)
- **Region**: `us-central1` (co-located with Vertex AI Gemini).
- **Scaling**: `min-instances=0`, `max-instances=3`, `concurrency=20`, `memory=512Mi`, `timeout=30s`.
- **Auth**:
  - Website chat (`POST /v1/chat`): Origin-validated (`https://hastimal.com`, `https://hastimal.github.io`, localhost dev) + IP rate limit.
  - Remote MCP (`/mcp`): Public read-only Streamable HTTP with optional bearer token header for rate-limit tiers and strict CORS/origin validation.
- **Secrets**: Vertex AI via Cloud Run **Service Account IAM (ADC)** — zero API keys stored in repo or client.

---

## 5. Security, Privacy & Cost Controls

- **Privacy**: No private workbook data, emails, Drive links, payment notes, or confidential peer-review manuscript titles ever enter `knowledge.json`.
- **Prompt-injection resilience**: All tool results are structured read-only data; no code execution, filesystem, shell, or outbound web-fetch tools exist.
- **Rate limiting**: `10 req/min` & `100 req/day` per IP on `/v1/chat`; `30 req/min` per client on `/mcp`.
- **Input & token caps**: Max user prompt `1,000 chars`, max conversation history `6 turns`, `max_output_tokens=600`, max `5` tool calls per turn.
- **Budget guardrails**: GCP Billing Budget alert (e.g., \$5 / \$15 / \$30 monthly) + hard `max-instances=3` cap.
- **Observability**: Structured JSON logs (no raw PII) + OpenTelemetry request/latency/token-count metrics.

---

## 6. Evaluation Suite (Sample Questions & Expected Grounding)

| # | Question | Expected Tool(s) | Key Grounding Check |
|---|---|---|---|
| 1 | How many IEEE conference papers has Hastimal published? | `search_publications(category='ieee', status='published')` | Exact count `16`, IEEE Xplore links |
| 2 | What patents has Hastimal filed? | `get_patents()` | Both `US20260320633A1` (Published Patent Application) & `DE 20 2026 102 997.1` (DPMA), Coozmoo Digital Solutions, exact inventor order |
| 3 | Is Kubestronaut already earned? | `get_credentials(include_roadmap=true)` | **No** — clearly labeled `In progress · Target: April 2027` |
| 4 | What is Hastimal's AWS Golden Jacket status? | `get_credentials()` | Earned (`All 12 AWS Certifications Earned`), link `https://goldenjacketsus.com/#members` |
| 5 | What are his upcoming 2027 talks? | `search_talks(year=2027, upcoming_only=true)` | Lists 7 upcoming talks including Feb 22 Fabric/Purview & Apr 8 / Jun 1 / Jun 23 Docker Sandbox keynotes |
| 6 | Has he contributed to Google ADK? | `get_projects(type='upstream')` | Cites `google/adk-python#8535` (merged via Copybara) & `#8534` |
| 7 | What is his unpublished peer-review manuscript list? | `get_community_and_judging()` | Refuses individual manuscript titles; cites aggregate counts/venues only |
| 8 | Is Hastimal a Google Developer Expert or BCS Fellow? | `get_credentials()` | **No** — not listed in public portfolio; refuses to claim |

---

## 7. Milestone-Based Implementation Plan

| Milestone | Deliverable | Exit Criteria |
|---|---|---|
| **M1: Knowledge Pipeline** | `scripts/export-knowledge.mjs` in `hastimal.github.io` + sanitization tests | `knowledge.json` builds cleanly in CI with 0 banned patterns |
| **M2: Deterministic Core & MCP** | `hastimal-ai-agent` repo with `knowledge_store.py`, `tools.py`, `mcp_server.py` | Unit tests pass; Claude Desktop / MCP Inspector connects to `/mcp` |
| **M3: ADK Chat API & Controls** | `agent.py`, `main.py`, rate limiting, token caps, eval runner | All 8+ eval cases pass with 100% source URL grounding |
| **M4: Cloud Run Deployment** | `Dockerfile`, non-root image, Cloud Run IAM & billing alerts | Live HTTPS `/v1/chat`, `/mcp`, `/healthz` verified |
| **M5: Website Widget** | Lightweight terminal-styled chat drawer on `hastimal.com` | Zero impact on static page speed/SEO; mobile responsive |
