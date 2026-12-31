export interface PressItem {
  date: string;
  outlet: string;
  type: 'Editorial' | 'Expert Panel' | 'Quote' | 'Profile';
  title: string;
  url: string;
  featured?: boolean;
}

export const editorialPress: PressItem[] = [
  {
    date: 'Nov 19, 2026',
    outlet: 'CNBC-TV18',
    type: 'Editorial',
    title: 'Sarvam AI hosting DeepSeek Chinese models: Token Factory and sovereign AI',
    url: 'https://www.cnbctv18.com/technology/sarvam-ai-hosting-deepseek-chinese-models-token-factory-sovereign-ai-experts-20037964.htm',
    featured: true,
  },
  {
    date: 'Nov 3, 2026',
    outlet: 'Outlook Business',
    type: 'Quote',
    title: 'OpenAI Is Building Its Own AI Chips, So Why Is It Turning To Google?',
    url: 'https://www.outlookbusiness.com/corporate/openai-is-building-its-own-ai-chips-so-why-is-it-turning-to-google',
    featured: true,
  },
  {
    date: 'Aug 24, 2026',
    outlet: 'MIT News',
    type: 'Editorial',
    title: 'MIT News clip referencing Forbes Technology Council commentary',
    url: 'https://news.mit.edu/news-clip/forbes-849',
    featured: true,
  },
  {
    date: 'Jul 23, 2026',
    outlet: 'Adgully',
    type: 'Quote',
    title: "When AI Gets Your Brand Wrong: Why India's Next Reputation Crisis May Be Algorithmic",
    url: 'https://www.adgully.com/post/18368/when-ai-gets-your-brand-wrong-why-indias-next-reputation-crisis-may-be-algorithmic',
  },
];

export const expertPanels: PressItem[] = [
  {
    date: 'Dec 16, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: '20 Digital Risk Signals That Can Expose Hidden Business Threats',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/12/16/20-digital-risk-signals-that-can-expose-hidden-business-threats/',
    featured: true,
  },
  {
    date: 'Dec 10, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'AI Agents and Business Transformation in 2026',
    url: 'https://seniorexecutive.com/ai-agents-business-transformation-2026/',
    featured: true,
  },
  {
    date: 'Dec 8, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'How to Humanize the Customer Experience in the Age of AI',
    url: 'https://seniorexecutive.com/humanize-customer-experience-ai/',
  },
  {
    date: 'Nov 23, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'Make AI Investments Deliver Measurable Business Value',
    url: 'https://seniorexecutive.com/make-ai-investments-deliver-measurable-business-value/',
  },
  {
    date: 'Nov 20, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'When to End a Technology Pilot: 19 Warning Signs',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/11/20/when-to-end-a-technology-pilot-19-warning-signs/',
  },
  {
    date: 'Nov 12, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'AI Work Experience and Business Judgment',
    url: 'https://seniorexecutive.com/ai-work-experience-business-judgment/',
  },
  {
    date: 'Oct 19, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'Vibe Coding? Be Sure to Include These Critical Development Steps',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/10/19/vibe-coding-be-sure-to-include-these-critical-development-steps/',
    featured: true,
  },
  {
    date: 'Oct 1, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'Future-Proofing AI Data Infrastructure',
    url: 'https://seniorexecutive.com/future-proof-ai-data-infrastructure/',
  },
  {
    date: 'Sep 25, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'Signs That Show an AI Product Has Real Business Value',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/09/25/signs-that-show-an-ai-product-has-real-business-value/',
  },
  {
    date: 'Sep 11, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'AI Agent Security and Autonomy Limits',
    url: 'https://seniorexecutive.com/ai-agent-security-autonomy-limits/',
  },
  {
    date: 'Sep 8, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'Project Roadmap Warning Signs Every Project Manager Should Know',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/09/08/project-roadmap-warning-signs-every-project-manager-should-know/',
  },
  {
    date: 'Aug 6, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'AI Transparency, Governance, and Customer Trust',
    url: 'https://seniorexecutive.com/ai-transparency-governance-customer-trust/',
  },
  {
    date: 'Jul 30, 2026',
    outlet: 'Senior Executive',
    type: 'Expert Panel',
    title: 'Data Engineering Capabilities Drive AI Business Value',
    url: 'https://seniorexecutive.com/data-engineering-capabilities-drive-ai-business-value/',
  },
  {
    date: 'Apr 20, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'Cloud Complexity: How to Simplify Without Sacrificing Speed',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/04/20/cloud-complexity-how-to-simplify-without-sacrificing-speed/',
  },
  {
    date: 'Mar 2, 2026',
    outlet: 'Forbes',
    type: 'Expert Panel',
    title: 'How to Govern Workplace AI Browser Use Before Risks Escalate',
    url: 'https://www.forbes.com/councils/forbestechcouncil/2026/03/02/how-to-govern-workplace-ai-browser-use-before-risks-escalate/',
  },
];

export const executiveProfiles: PressItem[] = [
  {
    date: '2026',
    outlet: 'Senior Executive',
    type: 'Profile',
    title: 'Co-founder, RankRabbit AI',
    url: 'https://seniorexecutive.com/profile/Hastimal-Jangid-Co-founder-RankRabbit-AI/670b0743-5314-4890-a1be-15db87442d6d',
  },
  {
    date: '2026',
    outlet: 'Senior Executive',
    type: 'Profile',
    title: 'Co-founder, Coozmoo Digital Solutions',
    url: 'https://seniorexecutive.com/profile/Hastimal-Jangid-Co-founder-Coozmoo-Digital-Solutions/a8323891-5664-4290-94e8-8651ab424044',
  },
  {
    date: '2026',
    outlet: 'IADAS',
    type: 'Profile',
    title: 'Webby Awards Judge Profile — International Academy of Digital Arts and Sciences',
    url: 'https://www.iadas.net/membership/bio/hastimal-jangid/24345',
  },
  {
    date: '2026',
    outlet: 'Business Intelligence Group',
    type: 'Profile',
    title: 'Awards Judge Profile — Business Intelligence Group',
    url: 'https://judges.bintelligence.com/hastimal-jangid',
  },
];
