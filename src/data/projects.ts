export interface UpstreamContribution {
  org: string;
  title: string;
  type: 'Pull Request' | 'Issue / Discussion' | 'Code & Paper Review';
  status: string;
  date: string;
  summary: string;
  url: string;
  evidenceUrl?: string;
}

export interface OpenSourceRepo {
  name: string;
  theme: 'Governance & Security' | 'Healthcare AI' | 'AI Search & Data' | 'AgentOps & Docker' | 'Multi-Agent & AWS';
  summary: string;
  url: string;
  licenseUrl: string;
}

export const upstreamContributions: UpstreamContribution[] = [
  {
    org: 'Google · adk-python',
    title: 'PR #8535: Preserve user message when a session has a tool confirmation',
    type: 'Pull Request',
    status: 'Merged into main (Copybara)',
    date: 'Dec 5, 2026',
    summary:
      'Fixed a human-in-the-loop evaluation conversion bug with 112 additions across 2 files and regression tests.',
    url: 'https://github.com/google/adk-python/pull/8535',
    evidenceUrl: 'https://github.com/google/adk-python/commit/31bbccc819d58ffb43cdbd1cda1a3acb0cc60889',
  },
  {
    org: 'Docker · mcp-gateway',
    title: 'PR #644: Forward MCP server instructions to clients',
    type: 'Pull Request',
    status: 'Open · Design endorsed',
    date: 'Dec 12, 2026',
    summary:
      'Implemented instruction aggregation and forwarding, capability tracking, and middleware (215 additions, 5 files, regression tests).',
    url: 'https://github.com/docker/mcp-gateway/pull/644',
    evidenceUrl: 'https://github.com/docker/mcp-gateway/pull/644#issuecomment-7655636666',
  },
  {
    org: 'SciPy 2026 Proceedings',
    title: 'PR #1258: Paper & code review (deep-sea metagenomics unified memory)',
    type: 'Code & Paper Review',
    status: 'Approved & acknowledged',
    date: 'Aug–Sep 2026',
    summary: 'Open peer review of both scientific manuscript and reproducible benchmark code on GitHub.',
    url: 'https://github.com/scipy-conference/scipy_proceedings/pull/1258',
  },
  {
    org: 'Google · adk-python',
    title: 'Issue #8534: Eval case saved from a tool-confirmation session loses the user message',
    type: 'Issue / Discussion',
    status: 'Reproduced & linked to PR #8535',
    date: 'Dec 5, 2026',
    summary: 'Isolated root cause and provided offline reproduction for resumable and non-resumable apps.',
    url: 'https://github.com/google/adk-python/issues/8534',
  },
  {
    org: 'Docker · mcp-gateway',
    title: 'Issue #640: Gateway does not forward MCP server instructions to clients',
    type: 'Issue / Discussion',
    status: 'Design discussion',
    date: 'Dec 9, 2026',
    summary: 'Participated in design discussion leading to PR #644.',
    url: 'https://github.com/docker/mcp-gateway/issues/640',
  },
];

export const openSourceRepos: OpenSourceRepo[] = [
  {
    name: 'google-agent-governance-lab',
    theme: 'Governance & Security',
    summary: 'AI agent governance, decision routing, and token cost controls.',
    url: 'https://github.com/hastimal/google-agent-governance-lab',
    licenseUrl: 'https://github.com/hastimal/google-agent-governance-lab/blob/main/LICENSE',
  },
  {
    name: 'agentic-ai-security-lab',
    theme: 'Governance & Security',
    summary: 'Agentic AI security patterns and threat-mitigation experiments.',
    url: 'https://github.com/hastimal/agentic-ai-security-lab',
    licenseUrl: 'https://github.com/hastimal/agentic-ai-security-lab/blob/main/LICENSE',
  },
  {
    name: 'docker-openclaw-computer-access-lab',
    theme: 'Governance & Security',
    summary: 'Autonomous-agent computer access and container isolation security.',
    url: 'https://github.com/hastimal/docker-openclaw-computer-access-lab',
    licenseUrl: 'https://github.com/hastimal/docker-openclaw-computer-access-lab/blob/main/LICENSE',
  },
  {
    name: 'gemini-healthcare-agentic-platform',
    theme: 'Healthcare AI',
    summary: 'Evidence-grounded healthcare AI search using Gemini and Google ADK.',
    url: 'https://github.com/hastimal/gemini-healthcare-agentic-platform',
    licenseUrl: 'https://github.com/hastimal/gemini-healthcare-agentic-platform/blob/main/LICENSE',
  },
  {
    name: 'open-healthcare-agentic-platform',
    theme: 'Healthcare AI',
    summary: 'Privacy-preserving healthcare AI infrastructure and observability.',
    url: 'https://github.com/hastimal/open-healthcare-agentic-platform',
    licenseUrl: 'https://github.com/hastimal/open-healthcare-agentic-platform/blob/main/LICENSE',
  },
  {
    name: 'ai-search-journey-lab',
    theme: 'AI Search & Data',
    summary: 'AI search journeys, grounding, brand visibility, BigQuery, and MCP.',
    url: 'https://github.com/hastimal/ai-search-journey-lab',
    licenseUrl: 'https://github.com/hastimal/ai-search-journey-lab/blob/main/LICENSE',
  },
  {
    name: 'gemini-agriculture-research-assistant',
    theme: 'AI Search & Data',
    summary: 'Gemini-based evidence-grounded agricultural research assistant.',
    url: 'https://github.com/hastimal/gemini-agriculture-research-assistant',
    licenseUrl: 'https://github.com/hastimal/gemini-agriculture-research-assistant/blob/main/LICENSE',
  },
  {
    name: 'docker-sandbox-agent-lab',
    theme: 'AgentOps & Docker',
    summary: 'Docker Sandbox and agent observability with Grafana, Tempo, and Prometheus.',
    url: 'https://github.com/hastimal/docker-sandbox-agent-lab',
    licenseUrl: 'https://github.com/hastimal/docker-sandbox-agent-lab/blob/main/LICENSE',
  },
  {
    name: 'docker-sandbox-santa-agent',
    theme: 'AgentOps & Docker',
    summary: 'Agent sandboxing, chaos testing, and end-to-end observability.',
    url: 'https://github.com/hastimal/docker-sandbox-santa-agent',
    licenseUrl: 'https://github.com/hastimal/docker-sandbox-santa-agent/blob/main/LICENSE',
  },
  {
    name: 'gemini-adk-study-coach-lab',
    theme: 'Multi-Agent & AWS',
    summary: 'Multi-agent education, study planning, evaluation, and observability.',
    url: 'https://github.com/hastimal/gemini-adk-study-coach-lab',
    licenseUrl: 'https://github.com/hastimal/gemini-adk-study-coach-lab/blob/main/LICENSE',
  },
  {
    name: 'agentic-career-lab',
    theme: 'Multi-Agent & AWS',
    summary: 'Multi-agent career assistant, private resume agent, and local inference.',
    url: 'https://github.com/hastimal/agentic-career-lab',
    licenseUrl: 'https://github.com/hastimal/agentic-career-lab/blob/main/LICENSE',
  },
  {
    name: 'bedrock-community-scout',
    theme: 'Multi-Agent & AWS',
    summary: 'AWS Bedrock AgentCore, Strands Agents, and community opportunity discovery.',
    url: 'https://github.com/hastimal/bedrock-community-scout',
    licenseUrl: 'https://github.com/hastimal/bedrock-community-scout/blob/main/LICENSE',
  },
];
