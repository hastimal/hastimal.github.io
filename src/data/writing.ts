export interface Book {
  title: string;
  publisher: string;
  role: string;
  status: string;
  details: string;
  url?: string;
}

export interface Article {
  date: string;
  platform: 'Forbes' | 'AWS' | 'DEV' | 'Medium' | 'HackerNoon' | 'RankRabbit AI' | 'Coozmoo';
  topic: string;
  title: string;
  url: string;
  featured?: boolean;
}

export const forthcomingBooks: Book[] = [
  {
    title: 'Generative Engine Optimization (GEO): A Practical Guide to AI Search Visibility and Ranking',
    publisher: 'BPB Publications',
    role: 'Co-author',
    status: 'Contract signed · In production (Review PDF targeted Feb 2027)',
    details: 'Practical engineering and strategy guide to AI search visibility, grounding, and LLM recommendations.',
    url: 'https://bpbonline.com',
  },
  {
    title: 'Enterprise Multi-Cloud Architecture with Azure, AWS, and GCP',
    publisher: 'BPB Publications',
    role: 'Co-author',
    status: 'Contract signed · In production (Review PDF targeted Feb 2027)',
    details: 'Production-grade multi-cloud architecture patterns spanning AWS, Microsoft Azure, and Google Cloud.',
    url: 'https://bpbonline.com',
  },
];

export const verifiedEbooks: Book[] = [
  {
    title: 'Win in AI Search: A Practical Guide to Ranking on AI Search Engines & LLMs',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Author',
    status: 'Published · Free eBook',
    details: 'GEO, AEO, and LLM discoverability playbook.',
    url: 'https://resources.coozmoo.com/ebooks/win-in-ai-search',
  },
];

export const corporateEbooks: Book[] = [
  {
    title: 'Next-Gen Search: The Rise of GenAI',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Generative AI and GEO.',
    url: 'https://resources.coozmoo.com/ebooks/next-gen-search',
  },
  {
    title: 'Winning Local Search: Rank Higher, Attract More, and Grow Locally!',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Local SEO and AI discovery.',
    url: 'https://resources.coozmoo.com/ebooks/winning-local-search',
  },
  {
    title: 'SEO Mastery: Elevate Your Website to the Top of Search Results',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Search engine optimization fundamentals and strategy.',
    url: 'https://resources.coozmoo.com/ebooks/seo-mastery',
  },
  {
    title: 'The SEO Audit Checklist: Everything You Need to Rank!',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Technical SEO and website audits.',
    url: 'https://resources.coozmoo.com/ebooks/seo-audit-checklist',
  },
  {
    title: 'Convert & Conquer: The Art of Conversion Rate Optimization in Websites',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Conversion rate optimization.',
    url: 'https://resources.coozmoo.com/ebooks/convert-and-conquer',
  },
  {
    title: 'Click to Conquer: Mastering PPC Strategies for Online Success',
    publisher: 'Coozmoo Digital Solutions',
    role: 'Corporate publication',
    status: 'Published (individual author credit pending verification)',
    details: 'Paid advertising strategy.',
    url: 'https://resources.coozmoo.com/ebooks/mastering-ppc-strategies',
  },
];

export const externalArticles: Article[] = [
  {
    date: 'Dec 23, 2026',
    platform: 'DEV',
    topic: 'Agent Governance',
    title: 'My AI Agent Said the VP Approved It. I Made It Prove It.',
    url: 'https://dev.to/hjangid/my-ai-agent-said-the-vp-approved-it-i-made-it-prove-it-3h9p',
    featured: true,
  },
  {
    date: 'Dec 22, 2026',
    platform: 'DEV',
    topic: 'Agent Observability',
    title: 'My AI Agent Took an Action — With OpenTelemetry, Could I Prove Why?',
    url: 'https://dev.to/hjangid/my-ai-agent-took-an-action-with-opentelemetry-could-i-prove-why-1998',
  },
  {
    date: 'Dec 22, 2026',
    platform: 'DEV',
    topic: 'Agent Security',
    title: 'My AI Agent Wanted to Delete It. I Made the Infrastructure Say No.',
    url: 'https://dev.to/hjangid/my-ai-agent-wanted-to-delete-it-i-made-the-infrastructure-say-no-f6l',
  },
  {
    date: 'Dec 22, 2026',
    platform: 'HackerNoon',
    topic: 'Multi-Agent AI',
    title: 'Building an AI Career Assistant (Part 2): Multi-Agent Orchestration With Google ADK and Gemini',
    url: 'https://hackernoon.com/building-an-ai-career-assistant-part-2-multi-agent-orchestration-with-google-adk-and-gemini',
  },
  {
    date: 'Dec 21, 2026',
    platform: 'HackerNoon',
    topic: 'Local Inference',
    title: 'Building an AI Career Assistant (Part 1): Local Inference With Gemma 4, Ollama, and Docker',
    url: 'https://hackernoon.com/building-an-ai-career-assistant-part-1-local-inference-with-gemma-4-ollama-and-docker',
  },
  {
    date: 'Dec 20, 2026',
    platform: 'DEV',
    topic: 'AI Cost Governance',
    title: 'Your AI Agent Has a Credit Card: Preventing Runaway Token Spend with Google Agent Gateway',
    url: 'https://dev.to/hjangid/your-ai-agent-has-a-credit-card-preventing-runaway-token-spend-with-google-agent-gateway-5h2g',
  },
  {
    date: 'Dec 18, 2026',
    platform: 'DEV',
    topic: 'Gemini Benchmark',
    title: 'I Replaced LLM Calls Inside an AI Agent with Gemini Decision 2 — Here’s What Happened',
    url: 'https://dev.to/hjangid/i-replaced-llm-calls-inside-an-ai-agent-with-gemini-decision-2-heres-what-happened-4ol7',
  },
  {
    date: 'Dec 17, 2026',
    platform: 'Medium',
    topic: 'Docker Sandbox',
    title: 'I Put Santa Inside Docker Sandbox — AI Agents, Chaos & Observability',
    url: 'https://medium.com/ai-advances/i-put-santa-inside-docker-sandbox-ai-agents-chaos-observability-802395ee6b4b',
  },
  {
    date: 'Dec 15, 2026',
    platform: 'Medium',
    topic: 'Docker Sandbox',
    title: 'Beyond Containers: I Built an Observable AI Agent Inside Docker Sandbox',
    url: 'https://medium.com/codex/build-observable-ai-agents-with-docker-sandbox-gemini-adk-c5174f3b36a2',
  },
  {
    date: 'Dec 14, 2026',
    platform: 'HackerNoon',
    topic: 'Zero-Trust AI',
    title: 'Your AI Agent Is Not a Trusted User: Building a Zero-Trust Security Layer for AI Agents in 2026',
    url: 'https://hackernoon.com/your-ai-agent-is-not-a-trusted-user-building-a-zero-trust-security-layer-for-ai-agents-in-2026',
    featured: true,
  },
  {
    date: 'Dec 13, 2026',
    platform: 'DEV',
    topic: 'Production AgentOps',
    title: 'From Prototype to Production: Building Observable Gemini ADK Agents with Docker & Kubernetes',
    url: 'https://dev.to/hjangid/from-prototype-to-production-building-observable-gemini-adk-agents-with-docker-kubernetes--3hp7',
  },
  {
    date: 'Dec 13, 2026',
    platform: 'Medium',
    topic: 'Production AgentOps',
    title: 'Building Observable Gemini ADK Agents with Docker, Kubernetes & Grafana',
    url: 'https://medium.com/codeelevation/building-observable-gemini-adk-agents-with-docker-kubernetes-grafana-8ce6c6b387ae',
  },
  {
    date: 'Dec 8, 2026',
    platform: 'HackerNoon',
    topic: 'Evidence-Grounded RAG',
    title: 'Building Tamper-Evident Receipts for RAG Answers and Their Sources',
    url: 'https://hackernoon.com/building-tamper-evident-receipts-for-rag-answers-and-their-sources',
  },
  {
    date: 'Dec 6, 2026',
    platform: 'DEV',
    topic: 'Explainable AI',
    title: 'Your AI Agent Gave an Answer — Can It Show Its Work?',
    url: 'https://dev.to/hjangid/your-ai-agent-gave-an-answer-can-it-show-its-work-1jfa',
  },
  {
    date: 'Dec 3, 2026',
    platform: 'Forbes',
    topic: 'AI Ethics & Privacy',
    title: 'Ethical AI at Work Begins with Your Privacy Policy',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/12/03/ethical-ai-at-work-begins-with-your-privacy-policy/',
    featured: true,
  },
  {
    date: 'Nov 22, 2026',
    platform: 'DEV',
    topic: 'Healthcare AI',
    title: 'From Gemini Google ADK to AgentOps: Building a Docker-First Privacy-Safe Healthcare AI Platform',
    url: 'https://dev.to/hjangid/from-gemini-google-adk-to-agentops-building-a-docker-first-privacy-safe-healthcare-ai-platform-264',
  },
  {
    date: 'Nov 22, 2026',
    platform: 'Medium',
    topic: 'Healthcare AI',
    title: 'Beyond RAG: Building Evidence-Grounded Agentic AI for Healthcare Discovery',
    url: 'https://medium.com/@hastimal-jangid/beyond-rag-building-evidence-grounded-agentic-ai-for-healthcare-discovery-593c58b35ac5',
  },
  {
    date: 'Nov 22, 2026',
    platform: 'Medium',
    topic: 'AI in Education',
    title: 'Beyond Chatbots: Building an Observable Multi-Agent Study Coach with Gemini, Google ADK & Docker',
    url: 'https://medium.com/@hastimal-jangid/beyond-chatbots-building-an-observable-multi-agent-study-coach-with-gemini-google-adk-docker-ade54820cf4f',
  },
  {
    date: 'Nov 21, 2026',
    platform: 'Medium',
    topic: 'Privacy-Preserving AI',
    title: 'Building a Private AI Resume Agent with Gemma 4, Ollama, and Docker',
    url: 'https://medium.com/data-and-beyond/building-a-private-ai-resume-agent-with-gemma-4-ollama-and-docker-a-step-by-step-guide-e0ca8feb3526',
  },
  {
    date: 'Nov 2, 2026',
    platform: 'HackerNoon',
    topic: 'Local LLMs',
    title: 'Making Local LLMs Usable on 8GB GPUs',
    url: 'https://hackernoon.com/making-local-llms-usable-on-8gb-gpus',
  },
  {
    date: 'Oct 28, 2026',
    platform: 'Forbes',
    topic: 'Sustainable AI',
    title: "Productivity or the Planet: Why Business Owners Shouldn't Have to Choose on AI",
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/10/28/productivity-or-the-planet-why-business-owners-shouldnt-have-to-choose-on-ai/',
  },
  {
    date: 'Oct 22, 2026',
    platform: 'HackerNoon',
    topic: 'AI Search Journeys',
    title: 'Search Journey Optimization with Gemini: From Query Fan-Out to Grounded Decisions (Part 1 of 7)',
    url: 'https://hackernoon.com/search-journey-optimization-with-gemini-from-query-fan-out-to-grounded-decisions-part-1-of-7',
  },
  {
    date: 'Oct 10, 2026',
    platform: 'DEV',
    topic: 'AgentOps',
    title: 'Building AgentOps for Gemini Agents with Grafana Tempo and Prometheus',
    url: 'https://dev.to/hjangid/building-agentops-for-gemini-agents-with-grafana-tempo-and-prometheus-10o2',
  },
  {
    date: 'Oct 10, 2026',
    platform: 'DEV',
    topic: 'AI Search Visibility',
    title: 'Building an AI Visibility Agent with Gemini, Google ADK, MCP, and BigQuery',
    url: 'https://dev.to/hjangid/building-an-ai-visibility-agent-with-gemini-google-adk-mcp-and-bigquery-4jhp',
  },
  {
    date: 'Sep 16, 2026',
    platform: 'Forbes',
    topic: 'AI Search',
    title: "The Next Search War Isn't About Rankings — It's About AI Recommendations",
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/09/16/the-next-search-war-isnt-about-rankings-its-about-ai-recommendations/',
    featured: true,
  },
  {
    date: 'Sep 15, 2026',
    platform: 'AWS',
    topic: 'Bedrock AgentCore',
    title: 'From Prompt to Opportunity: Building an AI Community Scout with Amazon Bedrock AgentCore, Strands Agents, and Kiro',
    url: 'https://builder.aws.com/content/3JND7667d3Xq7bqwrqsXgKHTfh4',
  },
  {
    date: 'Aug 24, 2026',
    platform: 'Forbes',
    topic: 'Local AI Search',
    title: 'How AI Search Is Transforming Local Businesses',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/08/24/how-ai-search-is-transforming-local-businesses/',
  },
  {
    date: 'Jul 28, 2026',
    platform: 'RankRabbit AI',
    topic: 'AI Overview Study',
    title: '42% AI Overview Citations Come from Top 10: A 2.2 Million Study',
    url: 'https://rankrabbit.ai/blog/42-percent-ai-overview-citations-top-10-2-2-million-study',
  },
  {
    date: 'Jul 20, 2026',
    platform: 'Forbes',
    topic: 'Healthcare AI Search',
    title: 'When Patients Ask AI for Medical Advice, Who Gets Recommended?',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/07/20/when-patients-ask-ai-for-medical-advice-who-gets-recommended/',
    featured: true,
  },
  {
    date: 'Jul 16, 2026',
    platform: 'AWS',
    topic: 'AWS AI Systems',
    title: 'Building a Provider Readiness Engine: Checking Who AI Assistants Recommend Using Only AWS',
    url: 'https://builder.aws.com/content/3GbEhRp42Furj7lnOgMsi4LBwcf/building-a-provider-readiness-engine-checking-who-ai-assistants-recommend-using-only-aws',
  },
  {
    date: 'Jun 8, 2026',
    platform: 'Forbes',
    topic: 'AI Discoverability',
    title: 'Your Business Rankings Are Fine in Search. Your Discoverability Might Not Be.',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/06/08/your-business-rankings-are-fine-in-search-your-discoverability-might-not-be/',
  },
  {
    date: 'May 22, 2026',
    platform: 'AWS',
    topic: 'GEO / AEO Blueprint',
    title: 'Designing Agentic Marketing on AWS: A Bedrock AgentCore Blueprint for GEO and AEO',
    url: 'https://builder.aws.com/content/3E41Ruj8CgmTeAGfDlzBbWk3nJY',
  },
  {
    date: 'May 21, 2026',
    platform: 'Medium',
    topic: 'GEO / Google I/O',
    title: "GEO Is Officially Here, No More Buzzword: Google's I/O 2026",
    url: 'https://medium.com/@hastimal-jangid/geo-is-officially-here-no-more-buzzword-googles-i-o-2026-b3b178dfbd39',
  },
  {
    date: 'May 5, 2026',
    platform: 'Forbes',
    topic: 'Local Visibility',
    title: "Your Local Business Has a Visibility Problem, and Google Isn't the Whole Answer Anymore",
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/05/05/your-local-business-has-a-visibility-problem-and-google-isnt-the-whole-answer-anymore/',
  },
  {
    date: 'Jan 21, 2026',
    platform: 'AWS',
    topic: 'Agentic AI',
    title: 'How We Built an Agentic AI Assistant for Small and Local Businesses on AWS',
    url: 'https://builder.aws.com/content/38ZBGwoXobkJD799qZhJg0w0fbh/how-we-built-an-agentic-ai-assistant-for-small-and-local-businesses-on-aws',
  },
  {
    date: 'Jan 21, 2026',
    platform: 'Medium',
    topic: 'Agentic FinOps',
    title: 'The FinOps of Agentic AI: Cost-Aware Autonomous Systems on AWS Cloud',
    url: 'https://medium.com/@hastimal-jangid/the-finops-of-agentic-ai-cost-aware-autonomous-systems-on-aws-cloud-f828594d8522',
  },
  {
    date: 'Oct 4, 2024',
    platform: 'Medium',
    topic: 'Cloud Forensics',
    title: 'Forensic Photogrammetry with Agentic AI on AWS',
    url: 'https://medium.com/towards-aws/steps-to-utilize-photogrammetry-software-effectively-c794c259a57b',
  },
  {
    date: 'Sep 3, 2024',
    platform: 'Medium',
    topic: 'Cloud Architecture',
    title: 'The Future of Digital Evidence: Architecting a High-Performance Cloud Forensic Lab on AWS',
    url: 'https://medium.com/@hastimal-jangid/a-guide-to-cloud-forensics-best-practices-41c6ef77022b',
  },
  {
    date: 'Aug 13, 2025',
    platform: 'Coozmoo',
    topic: 'Search Journey Optimization',
    title: 'Search Journey Optimization: How to Win in Modern Search',
    url: 'https://resources.coozmoo.com/blogs/seo/search-journey-optimization',
  },
];
