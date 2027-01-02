export interface CertificationGroup {
  provider: string;
  items: { name: string; url?: string }[];
}

export const featuredCredentials = [
  {
    title: 'AWS Golden Jacket',
    subtitle: 'All 15 AWS Certifications Completed',
    provider: 'Amazon Web Services',
    url: 'https://goldenjacketsus.com/#members',
    linkLabel: 'Golden Jacket Members',
  },
  {
    title: 'IEEE Senior Member',
    subtitle: 'Member since 2025, elevated April 2026',
    provider: 'IEEE',
    url: 'https://ieeexplore.ieee.org/author/847083480198736',
    linkLabel: 'Profile',
  },
  {
    title: 'Forbes Technology Council Member',
    subtitle: 'Official Council Member · January 2026',
    provider: 'Forbes Technology Council',
    url: 'https://councils.forbes.com/profile/Hastimal-Jangid-Head-Cloud-Engineering-Automation-Coozmoo-Digital-Solutions-Inc/a2e359bd-867b-4c57-b530-ec1653847856',
    linkLabel: 'Forbes Profile',
  },
];

export const earnedCertificationGroups: CertificationGroup[] = [
  {
    provider: 'Google Cloud',
    items: [
      { name: 'Professional Cloud Architect', url: 'https://www.credly.com/users/hastimal-jangid/badges/credly' },
      { name: 'Professional Machine Learning Engineer' },
      { name: 'Google Cloud Certified - Professional Data Engineer', url: 'https://www.credly.com/users/hastimal-jangid/badges/credly' },
      { name: 'Google Cloud Certified - Associate Cloud Engineer' },
      { name: 'Google Cloud Certified - Cloud Digital Leader' },
      { name: 'Google Cloud Certified - Professional Agentic Architect' },
      { name: 'Google Cloud Certified - Professional Cloud Database Engineer' },
      { name: 'Google Cloud Certified - Professional Cloud Network Engineer' },
      { name: 'Google Cloud Certified - Professional Security Operations Engineer' },
      { name: 'Professional Cloud DevOps Engineer' },
      { name: 'Google Cloud Certified - Professional Cloud Security Engineer' },
      { name: 'Google Cloud Certified - Generative AI Leader', url: 'https://www.credly.com/users/hastimal-jangid/badges/credly' },
      { name: 'Google Cloud Certified - Professional Cloud Developer' },
    ],
  },
  {
    provider: 'AWS',
    items: [
      { name: 'AWS Certified AI Business Strategist (AIB)' },
      { name: 'AWS Certified Solutions Architect - Professional' },
      { name: 'AWS Certified Solutions Architect - Associate' },
      { name: 'AWS Certified Generative AI Developer - Professional' },
      { name: 'AWS Certified Machine Learning Engineer - Associate' },
      { name: 'AWS Certified DevOps Engineer - Professional' },
      { name: 'AWS Certified Advanced Networking - Specialty' },
      { name: 'AWS Certified CloudOps Engineer - Associate' },
      { name: 'AWS Certified Data Engineer - Associate' },
      { name: 'AWS Certified Developer - Associate' },
      { name: 'AWS Certified Security – Specialty' },
      { name: 'AWS Certified AI Practitioner' },
      { name: 'AWS Certified Cloud Practitioner' },
      { name: 'AWS Certified Big Data – Specialty (BDS) — Previously Earned / Expired (Nov 15, 2019)' },
    ],
  },
  {
    provider: 'Microsoft Azure',
    items: [
      { name: 'Exam AZ-305: Designing Microsoft Azure Infrastructure Solutions' },
      { name: 'Exam AZ-400: Designing and Implementing Microsoft DevOps Solutions' },
      { name: 'Exam AB-100: Agentic AI Business Solutions Architect' },
      { name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate' },
    ],
  },
  {
    provider: 'CNCF / Linux Foundation',
    items: [
      { name: 'KCNA — Kubernetes and Cloud Native Associate' },
      { name: 'KCSA — Kubernetes and Cloud Native Security Associate' },
      { name: 'CKAD — Certified Kubernetes Application Developer' },
      { name: 'CKA — Certified Kubernetes Administrator' },
      { name: 'CKS — Certified Kubernetes Security Specialist' },
      { name: 'MCP — Model Context Protocol' },
      { name: 'PCA – Prometheus Certified Associate' },
      { name: 'CGOA – Certified GitOps Associate' },
      { name: 'CAPA – Certified Argo Project Associate' },
      { name: 'OTCA – OpenTelemetry Certified Associate' },
      { name: 'CBA – Certified Backstage Associate' },
      { name: 'KCA – Kyverno Certified Associate' },
      { name: 'CNPA – Cloud Native Platform Engineering Associate' },
      { name: 'CCA – Cilium Certified Associate' },
      { name: 'ICA – Istio Certified Associate' },
      { name: 'LFCS — Linux Foundation Certified System Administrator' },
      { name: 'CNPE — Certified Cloud Native Platform Engineer' },
    ],
  },
  {
    provider: 'Anthropic',
    items: [
      { name: 'Claude Certified Architect – Professional' },
    ],
  },
  {
    provider: 'Other Providers',
    items: [
      { name: 'Databricks Certified Data Engineer Professional' },
      { name: 'Databricks Certified Machine Learning Professional' },
      { name: 'Databricks Certified Generative AI Engineer Associate' },
      { name: 'SnowPro® Advanced: Architect' },
      { name: 'SnowPro® Core: Architect' },
      { name: 'SnowPro® Advanced: Data Scientist' },
      { name: 'SnowPro® Specialty: Gen AI' },
      { name: 'HashiCorp Certified: Terraform Associate' },
      { name: 'GitHub Certified: Agentic AI Developer' },
      { name: 'OGEA-103: TOGAF® Enterprise Architecture Combined Part 1 and Part 2 Exam' },
      { name: 'CPDHTS' },
    ],
  },
];

export const credlyUrl = 'https://www.credly.com/users/hastimal-jangid/badges/credly';

export const skillBadgeGroups = [
  {
    provider: 'Google Cloud Learning Badges',
    count: 24,
    summary: '24 verified Credly skill & learning badges covering Google Cloud architecture, Gemini, Vertex AI, data engineering, and security.',
  },
  {
    provider: 'AWS Training Badges',
    count: 3,
    summary: '3 verified Credly AWS training badges plus 1 AWS Early Adopter recognition. (4 expired/renewed AWS records are excluded from active certification counts.)',
  },
  {
    provider: 'MongoDB Learning Badge',
    count: 1,
    summary: '1 verified Credly MongoDB learning badge.',
  },
];

export const totalSkillBadges = skillBadgeGroups.reduce((sum, g) => sum + g.count, 0);

export const technicalSkillDomains = [
  {
    domain: 'Agentic AI & Generative AI',
    skills: ['Gemini', 'Google ADK', 'Vertex AI', 'Gemma', 'Claude', 'Amazon Bedrock', 'Strands Agents', 'MCP', 'A2A', 'RAG', 'AI Evaluation'],
  },
  {
    domain: 'Multi-Cloud Architecture',
    skills: ['Google Cloud', 'AWS', 'Microsoft Azure', 'Serverless', 'Distributed Systems', 'TOGAF Enterprise Architecture', 'Cost Optimization'],
  },
  {
    domain: 'Cloud-Native & Kubernetes',
    skills: ['Kubernetes (CKA / CKAD / CKS)', 'Docker & Sandboxes', 'Cilium', 'Istio', 'Helm', 'Argo CD', 'Backstage', 'GitOps'],
  },
  {
    domain: 'Data Engineering & Databases',
    skills: ['Apache Spark', 'BigQuery', 'Databricks', 'Snowflake', 'MongoDB', 'Vector Databases', 'AI Search / GEO'],
  },
  {
    domain: 'Security, Governance & Policy',
    skills: ['Agent Governance', 'Kyverno', 'Cloud Security', 'Security Operations', 'Human-in-the-Loop Controls', 'AI Safety'],
  },
  {
    domain: 'DevOps, IaC & Observability',
    skills: ['Terraform', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Tempo', 'CI/CD', 'Linux (LFCS)'],
  },
];

export const certificationRoadmap = [
  { name: 'Kubestronaut', status: 'In progress', target: 'April 2027' },
  { name: 'Golden Kubestronaut', status: 'In progress', target: 'April 2027' },
];

export const memberships = [
  { org: 'IEEE', grade: 'Senior Member', date: 'Apr 2026', url: 'https://ieeexplore.ieee.org/author/847083480198736' },
  { org: 'Forbes Technology Council', grade: 'Council Member', date: 'Jan 2026', url: 'https://councils.forbes.com/profile/Hastimal-Jangid-Head-Cloud-Engineering-Automation-Coozmoo-Digital-Solutions-Inc/a2e359bd-867b-4c57-b530-ec1653847856' },
  { org: 'Association for Computing Machinery (ACM)', grade: 'Professional Member', date: 'Feb 2026' },
  { org: 'International Academy of Digital Arts and Sciences (IADAS)', grade: 'Associate Member', date: 'Feb 2026', url: 'https://www.iadas.net/membership/bio/hastimal-jangid/24345' },
  { org: 'IEEE Computer Society', grade: 'Member', date: 'Mar 2026' },
  { org: 'Telemedicine Society of India (TSI)', grade: 'Life Member (LM1357)', date: 'Aug 2026' },
  { org: 'AI 2030', grade: 'Community Member', date: 'Sep 2026' },
  { org: 'KSUG.AI', grade: 'Community Member', date: 'Dec 2026', url: 'https://ksug.ai' },
];
