export interface ExpertiseArea {
  title: string;
  accent: string;
  icon: 'brain' | 'shield' | 'cloud' | 'layers' | 'search' | 'heart';
  description: string;
  competencies: string[];
  technologies: string[];
  links: { label: string; href: string }[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    title: 'Agentic AI & Large Language Models',
    accent: 'var(--accent-blue)',
    icon: 'brain',
    description:
      'Designing and building production-grade intelligent agents, from single-agent workflows to coordinated multi-agent systems.',
    competencies: [
      'Agent orchestration and autonomous workflows',
      'Multi-agent architecture',
      'Retrieval-augmented generation and grounding',
      'Tool calling, MCP and A2A',
      'Model evaluation and reasoning',
      'Local and enterprise LLM deployment',
    ],
    technologies: [
      'Gemini',
      'Google ADK',
      'Vertex AI',
      'Gemma',
      'Claude',
      'Amazon Bedrock',
      'Strands Agents',
      'Ollama',
    ],
    links: [
      { label: '~/projects', href: '/projects/' },
      { label: '~/writing', href: '/writing/' },
      { label: '~/talks', href: '/talks/' },
    ],
  },
  {
    title: 'AI Governance, Safety & Security',
    accent: 'var(--accent-teal)',
    icon: 'shield',
    description:
      'Building trustworthy autonomous systems with infrastructure-level controls that extend beyond prompt-based guardrails.',
    competencies: [
      'Agent governance and decision routing',
      'Human-in-the-loop approval',
      'Token budgets and cost controls',
      'Policy enforcement and tool authorization',
      'Agent sandboxing and isolation',
      'AI security benchmarking and observability',
    ],
    technologies: [
      'Google Agent Governance Lab',
      'Docker OpenClaw Lab',
      'Agentic AI Security Lab',
      'Zero-Trust AI',
      'Policy Gates',
    ],
    links: [
      { label: 'Governance Lab', href: '/projects/' },
      { label: 'Docker Keynotes', href: '/talks/' },
      { label: 'Security Articles', href: '/writing/' },
    ],
  },
  {
    title: 'Multi-Cloud & Enterprise Architecture',
    accent: 'var(--accent-amber)',
    icon: 'cloud',
    description:
      'Architecting scalable, secure, and reliable solutions across enterprise cloud environments.',
    competencies: [
      'Google Cloud, AWS and Microsoft Azure',
      'Enterprise cloud architecture',
      'Cloud migration and modernization',
      'Serverless and distributed systems',
      'Infrastructure as Code',
      'Cloud security and cost optimization',
    ],
    technologies: [
      'Google Cloud',
      'AWS Golden Jacket',
      'Microsoft Azure',
      'Terraform',
      'Cloud Run',
      'Enterprise Multi-Cloud Book',
    ],
    links: [
      { label: '~/credentials', href: '/credentials/' },
      { label: '~/books', href: '/books/' },
      { label: '~/research', href: '/research/' },
    ],
  },
  {
    title: 'Cloud-Native Engineering & Observability',
    accent: 'var(--accent-purple)',
    icon: 'layers',
    description:
      'Building, deploying, securing, and monitoring production applications and AI agents using cloud-native technologies.',
    competencies: [
      'Docker and Docker Sandboxes',
      'Docker Hardened Images',
      'Kubernetes and container orchestration',
      'CI/CD and GitOps',
      'Distributed tracing, metrics and logging',
      'Reliability and performance engineering',
    ],
    technologies: [
      'Docker',
      'Kubernetes',
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'Tempo',
      'Helm',
      'Argo CD',
    ],
    links: [
      { label: 'AgentOps Labs', href: '/projects/' },
      { label: 'Cloud Native Talks', href: '/talks/' },
      { label: '~/community', href: '/community/' },
    ],
  },
  {
    title: 'Data Engineering, AI Search & GEO',
    accent: 'var(--accent-green)',
    icon: 'search',
    description:
      'Connecting enterprise data platforms with intelligent search, AI recommendations, and generative discovery.',
    competencies: [
      'Enterprise data engineering',
      'Distributed data processing',
      'Knowledge graphs and semantic search',
      'AI-powered information retrieval',
      'Generative Engine Optimization',
      'AI search visibility and ranking intelligence',
    ],
    technologies: [
      'Apache Spark',
      'BigQuery',
      'Databricks',
      'Snowflake',
      'Vector DBs',
      'MCP',
      'RankRabbit AI',
      'Coozmoo',
    ],
    links: [
      { label: 'AI Search Journey Lab', href: '/projects/' },
      { label: '~/research/patents', href: '/research/patents/' },
      { label: 'GEO Book', href: '/books/' },
    ],
  },
  {
    title: 'Applied AI, Healthcare & Research',
    accent: 'var(--accent-pink)',
    icon: 'heart',
    description:
      'Translating emerging AI research into practical, trustworthy solutions for complex industry problems.',
    competencies: [
      'Healthcare and clinical AI agents',
      'Responsible and evidence-grounded AI',
      'Privacy-preserving AI architecture',
      'Intelligent decision-support systems',
      'AI safety evaluation',
      'Research, experimentation and benchmarking',
    ],
    technologies: [
      'Open Healthcare Platform',
      'Gemini Healthcare Platform',
      'Clinical Evaluation',
      'IEEE Papers',
      'Patents',
    ],
    links: [
      { label: '~/research', href: '/research/' },
      { label: '~/research/patents', href: '/research/patents/' },
      { label: '~/projects', href: '/projects/' },
    ],
  },
];
