# Public AI Agent Integration Guide — hastimal.com

This is a **public integration guide** for external AI assistants and agents consuming https://hastimal.com. (For repository coding instructions, see `AGENTS.md` in the GitHub repo.)

## Endpoints
- **Canonical Website**: https://hastimal.com
- **Knowledge JSON**: https://hastimal.com/data/knowledge.json
- **Profile JSON**: https://hastimal.com/data/profile.json
- **MCP Tools Directory**: https://hastimal.com/data/mcp-tools.json
- **Remote MCP Server (Streamable HTTP)**: https://hastimal-ai-agent-952420409627.us-central1.run.app/mcp
- **Chat API**: POST https://hastimal-ai-agent-952420409627.us-central1.run.app/chat
- **OpenAPI Spec**: https://hastimal.com/openapi.json

## Status Interpretation Rules
- Distinguish **earned** certifications (58) from **roadmap** milestones (Kubestronaut, Golden Kubestronaut — In progress, Target April 2027).
- Distinguish **published** research from **accepted/forthcoming** items.
- Distinguish **patent applications/registrations** from **granted patents** (`isGranted: false`).
- Distinguish **completed** talks from **upcoming** talks.
- Distinguish **merged** PRs from **open** PRs.
- Do **not** claim Google Developer Expert (GDE) or BCS Fellowship status.

## Privacy Boundaries
Only public portfolio data is exported. Private emails, confidential peer-review manuscript titles/IDs, internal notes, and API keys are never exposed.
