import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const publicDir = resolve(rootDir, 'public');
const kbPath = resolve(publicDir, 'data/knowledge.json');
const kb = JSON.parse(readFileSync(kbPath, 'utf8'));

const MCP_URL = 'https://hastimal-ai-agent-952420409627.us-central1.run.app/mcp';
const CHAT_URL = 'https://hastimal-ai-agent-952420409627.us-central1.run.app/chat';

function writeOut(relPath, content) {
  const full = resolve(publicDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content.trimEnd() + '\n', 'utf8');
}

const mcpTools = [
  { name: 'get_profile', description: 'Public bio, tagline, roles, ventures, and social links.', readOnly: true },
  { name: 'get_portfolio_stats', description: 'Deterministic counts across all portfolio collections.', readOnly: true },
  { name: 'search_publications', description: 'Filter IEEE papers, journals, book chapters, thesis, and accepted research.', readOnly: true },
  { name: 'get_patents', description: 'Official US and German IP filings with exact statuses and inventors.', readOnly: true },
  { name: 'get_books', description: 'Forthcoming BPB books, verified eBooks, and corporate publications.', readOnly: true },
  { name: 'search_talks', description: 'Upcoming and past speaking engagements and keynotes.', readOnly: true },
  { name: 'get_media_and_press', description: 'TV/video interviews, editorial press, expert panels, and profiles.', readOnly: true },
  { name: 'search_writing', description: 'Search external articles across Forbes, AWS, DEV, Medium, and HackerNoon.', readOnly: true },
  { name: 'get_projects', description: '12 licensed public open-source repositories by theme.', readOnly: true },
  { name: 'get_open_source_contributions', description: 'Upstream PRs, issues, and reviews (merged vs open flagged).', readOnly: true },
  { name: 'get_credentials', description: 'Earned certifications by provider, highlights, memberships, and roadmap.', readOnly: true },
  { name: 'get_community_and_judging', description: 'Community leadership, aggregate peer review, judging, and mentoring.', readOnly: true },
  { name: 'get_expertise', description: '6 structured technical expertise areas, competencies, and technologies.', readOnly: true },
  { name: 'search_portfolio', description: 'Cross-section keyword search across public portfolio records.', readOnly: true },
  { name: 'search_entities', description: 'Look up co-inventors, co-authors, ventures, organizers, and organizations.', readOnly: true },
];

// 1. /data/profile.json
writeOut(
  'data/profile.json',
  JSON.stringify(
    {
      schemaVersion: kb.schemaVersion,
      sourceCommit: kb.sourceCommit,
      generatedAt: kb.generatedAt,
      site: kb.site,
      ...kb.profile,
    },
    null,
    2
  )
);

// 2. /data/mcp-tools.json
writeOut(
  'data/mcp-tools.json',
  JSON.stringify(
    {
      schemaVersion: kb.schemaVersion,
      sourceCommit: kb.sourceCommit,
      endpoint: MCP_URL,
      transport: 'streamable-http',
      readOnly: true,
      toolCount: mcpTools.length,
      tools: mcpTools,
    },
    null,
    2
  )
);

// 3. /openapi.json
writeOut(
  'openapi.json',
  JSON.stringify(
    {
      openapi: '3.1.0',
      info: {
        title: 'Hastimal AI Chat API',
        version: '1.0.0',
        description: 'Evidence-grounded personal knowledge agent for https://hastimal.com.',
      },
      servers: [{ url: 'https://hastimal-ai-agent-952420409627.us-central1.run.app' }],
      paths: {
        '/health': { get: { summary: 'Liveness check', responses: { 200: { description: 'OK' } } } },
        '/ready': { get: { summary: 'Knowledge readiness & freshness', responses: { 200: { description: 'Ready' } } } },
        '/chat': {
          post: {
            summary: 'Ask Hastimal AI about public portfolio knowledge',
            requestBody: {
              required: true,
              content: {
                'application/json': {
                  schema: {
                    type: 'object',
                    required: ['question'],
                    properties: {
                      question: { type: 'string', maxLength: 1000 },
                      sessionId: { type: 'string', maxLength: 64 },
                      useAdk: { type: 'boolean', default: true },
                    },
                  },
                },
              },
            },
            responses: {
              200: {
                description: 'Grounded answer with citations and metrics',
                content: {
                  'application/json': {
                    schema: {
                      type: 'object',
                      properties: {
                        answer: { type: 'string' },
                        citations: { type: 'array', items: { type: 'string', format: 'uri' } },
                        metrics: { type: 'object' },
                        freshness: { type: 'object' },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    null,
    2
  )
);

// 4. /llms.txt (llmstxt.org format)
writeOut(
  'llms.txt',
  `# Hastimal Jangid

> ${kb.profile.tagline}. ${kb.profile.shortBio}

Canonical website: https://hastimal.com
Knowledge base (JSON): https://hastimal.com/data/knowledge.json
Remote MCP server (Streamable HTTP): ${MCP_URL}
Chat API: ${CHAT_URL}

## Core Pages
- [About](https://hastimal.com/about/): Biography, Six Pillars, Professional Journey, Community Leadership
- [Expertise](https://hastimal.com/expertise/): 6 technical expertise areas across Agentic AI, Security, Multi-Cloud, Cloud-Native, Data/GEO, Healthcare AI
- [Research](https://hastimal.com/research/): ${kb.stats.publishedIeeePapers} IEEE papers, ${kb.stats.publishedJournals} journals, ${kb.stats.publishedBookChapters} IGI book chapters, UMKC thesis, ${kb.stats.acceptedForthcoming} accepted/forthcoming
- [Patents](https://hastimal.com/research/patents/): ${kb.stats.patentsFiled} patent filings (US20260320633A1, DE 20 2026 102 997.1)
- [Books](https://hastimal.com/books/): ${kb.stats.forthcomingBooks} forthcoming BPB books, ${kb.stats.verifiedEbooks} verified eBook, ${kb.stats.corporatePublications} corporate publications
- [Writing](https://hastimal.com/writing/): ${kb.stats.externalArticles} external articles across Forbes, AWS, DEV, Medium, HackerNoon
- [Talks](https://hastimal.com/talks/): ${kb.stats.talksUpcoming2027} upcoming talks & keynotes, ${kb.stats.talksCompleted2026} past speaking engagements
- [Media](https://hastimal.com/media/): ${kb.stats.mediaAppearances} TV/video/news appearances, ${kb.stats.editorialPress} editorial press features
- [Projects](https://hastimal.com/projects/): ${kb.stats.upstreamContributions} upstream OSS contributions, ${kb.stats.publicRepositories} licensed public labs
- [Judging](https://hastimal.com/judging/): Academic peer review, awards & hackathon judging
- [Community](https://hastimal.com/community/): Leadership (Cloud Native Houston, AAIF Houston, AWS Houston) & mentoring
- [Credentials](https://hastimal.com/credentials/): AWS Golden Jacket, IEEE Senior Member, ${kb.stats.earnedCertifications} earned certifications, Kubestronaut roadmap, ${kb.stats.memberships} memberships
- [Agent & MCP](https://hastimal.com/agent/): Hastimal AI documentation & remote MCP setup

## Machine-Readable Exports
- [Full LLM Export](https://hastimal.com/llms-full.txt)
- [Public Agent Guide](https://hastimal.com/agents.md)
- [Knowledge JSON](https://hastimal.com/data/knowledge.json)
- [Profile JSON](https://hastimal.com/data/profile.json)
- [MCP Tools Directory](https://hastimal.com/data/mcp-tools.json)
- [Chat API OpenAPI](https://hastimal.com/openapi.json)`
);

// 5. /llms-full.txt
const fullLines = [
  `# ${kb.profile.name} — Full Public Portfolio Export`,
  '',
  `> ${kb.profile.tagline}`,
  '',
  kb.profile.longBio,
  '',
  `- Canonical site: https://hastimal.com`,
  `- Schema version: ${kb.schemaVersion}`,
  `- Source commit: ${kb.sourceCommit}`,
  `- Generated at: ${kb.generatedAt}`,
  `- Remote MCP: ${MCP_URL}`,
  '',
  '## Patents & Intellectual Property',
  ...kb.patents.map((p) => `- **${p.jurisdiction} ${p.number}** (${p.status}) — ${p.title} | Company: ${p.company} | Inventors: ${p.inventors} | ${p.url}`),
  '',
  '## Published IEEE Conference Papers',
  ...kb.publications.ieee.map((p) => `- ${p.date}: **${p.title}** — ${p.venue} | Authors: ${p.authors} | ${p.url}`),
  '',
  '## Published Journal Articles',
  ...kb.publications.journals.map((p) => `- ${p.date}: **${p.title}** — ${p.venue} (DOI: ${p.doi}) | Authors: ${p.authors} | ${p.url}`),
  '',
  '## Published Book Chapters',
  ...kb.publications.bookChapters.map((p) => `- ${p.date}: **${p.title}** — ${p.venue} (DOI: ${p.doi}) | Authors: ${p.authors} | ${p.url}`),
  '',
  '## Accepted / Forthcoming Research',
  ...kb.publications.acceptedForthcoming.map((p) => `- ${p.date} (${p.type}, ${p.publisher}): **${p.title}** — ${p.venue} | ${p.url}`),
  '',
  '## Upcoming Talks & Keynotes',
  ...kb.talks.upcoming.map((t) => `- ${t.date}: **${t.title}** — ${t.organizer} (${t.location}) [${t.role}, ${t.status}]`),
  '',
  '## Past Speaking Engagements',
  ...kb.talks.completed2026.map((t) => `- ${t.date}: **${t.title}** — ${t.organizer} (${t.location}) [${t.role}]`),
  '',
  '## Credentials & Memberships',
  `- Highlights: ${kb.credentials.highlights.map((h) => h.title).join(', ')}`,
  `- Earned certifications: ${kb.stats.earnedCertifications}`,
  `- Roadmap (In progress, Target April 2027): ${kb.credentials.roadmap.map((r) => r.name).join(', ')}`,
  ...kb.credentials.memberships.map((m) => `- ${m.org} — ${m.grade} (${m.date})`),
  '',
  '## Open-Source Upstream Contributions',
  ...kb.projects.upstreamContributions.map((c) => `- ${c.org}: **${c.title}** (${c.status}) — ${c.url}`),
  '',
  '## Licensed Public Repositories',
  ...kb.projects.repositories.map((r) => `- **hastimal/${r.name}** (${r.theme}): ${r.summary} — ${r.url}`),
];
writeOut('llms-full.txt', fullLines.join('\n'));

// 6. /agents.md (public AI integration guide)
writeOut(
  'agents.md',
  `# Public AI Agent Integration Guide — hastimal.com

This is a **public integration guide** for external AI assistants and agents consuming https://hastimal.com. (For repository coding instructions, see \`AGENTS.md\` in the GitHub repo.)

## Endpoints
- **Canonical Website**: https://hastimal.com
- **Knowledge JSON**: https://hastimal.com/data/knowledge.json
- **Profile JSON**: https://hastimal.com/data/profile.json
- **MCP Tools Directory**: https://hastimal.com/data/mcp-tools.json
- **Remote MCP Server (Streamable HTTP)**: ${MCP_URL}
- **Chat API**: POST ${CHAT_URL}
- **OpenAPI Spec**: https://hastimal.com/openapi.json

## Status Interpretation Rules
- Distinguish **earned** certifications (${kb.stats.earnedCertifications}) from **roadmap** milestones (${kb.credentials.roadmap.map((r) => r.name).join(', ')} — In progress, Target April 2027).
- Distinguish **published** research from **accepted/forthcoming** items.
- Distinguish **patent applications/registrations** from **granted patents** (\`isGranted: false\`).
- Distinguish **completed** talks from **upcoming** talks.
- Distinguish **merged** PRs from **open** PRs.
- Do **not** claim Google Developer Expert (GDE) or BCS Fellowship status.

## Privacy Boundaries
Only public portfolio data is exported. Private emails, confidential peer-review manuscript titles/IDs, internal notes, and API keys are never exposed.`
);

// 7. /robots.txt & /sitemap.xml
const routes = [
  '/', '/about/', '/expertise/', '/research/', '/research/patents/',
  '/books/', '/writing/', '/talks/', '/media/', '/projects/',
  '/contributions/', '/judging/', '/community/', '/credentials/',
  '/agent/', '/blog/',
];
writeOut('robots.txt', `User-agent: *\nAllow: /\nSitemap: https://hastimal.com/sitemap.xml`);
writeOut(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>https://hastimal.com${r}</loc></url>`)
    .join('\n')}\n</urlset>`
);

// 8. Clean Markdown versions of key pages
writeOut('about/index.md', `# About ${kb.profile.name}\n\n${kb.profile.longBio}\n\n## Ventures\n${kb.profile.ventures.map((v) => `- **${v.name}** (${v.role}): ${v.summary}`).join('\n')}`);
writeOut('research/index.md', `# Research & Publications\n\n- IEEE Papers: ${kb.stats.publishedIeeePapers}\n- Journal Articles: ${kb.stats.publishedJournals}\n- Book Chapters: ${kb.stats.publishedBookChapters}\n- Accepted / Forthcoming: ${kb.stats.acceptedForthcoming}\n\n${kb.publications.ieee.map((p) => `- **${p.title}** (${p.date}) — ${p.url}`).join('\n')}`);
writeOut('research/patents/index.md', `# Patents & Intellectual Property\n\n${kb.patents.map((p) => `- **${p.jurisdiction} ${p.number}** (${p.status})\n  - Company: ${p.company}\n  - Inventors: ${p.inventors}\n  - ${p.url}`).join('\n')}`);
writeOut('credentials/index.md', `# Credentials & Memberships\n\n- Earned Certifications: ${kb.stats.earnedCertifications}\n- Highlights: ${kb.credentials.highlights.map((h) => h.title).join(', ')}\n- Roadmap: ${kb.credentials.roadmap.map((r) => `${r.name} (${r.status}, Target ${r.target})`).join('; ')}\n- Memberships: ${kb.credentials.memberships.map((m) => `${m.org} (${m.grade})`).join(', ')}`);
writeOut('agent/index.md', `# Hastimal AI\n\n- Remote MCP: ${MCP_URL}\n- Chat API: POST ${CHAT_URL}\n- Tools (${mcpTools.length}): ${mcpTools.map((t) => t.name).join(', ')}`);

console.log('Generated AI-readiness assets: llms.txt, llms-full.txt, agents.md, data/profile.json, data/mcp-tools.json, openapi.json, robots.txt, sitemap.xml, and Markdown page exports.');
