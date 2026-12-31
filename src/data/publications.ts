export interface Publication {
  title: string;
  venue: string;
  publisher?: string;
  location?: string;
  date: string;
  url: string;
  doi?: string;
  authors: string;
  category: 'ieee' | 'journal' | 'chapter' | 'thesis';
}

export interface PendingPublication {
  title: string;
  type: 'Paper' | 'Book Chapter';
  venue: string;
  publisher: string;
  location: string;
  date: string;
  url: string;
  status: 'Accepted / Forthcoming';
}

export interface Patent {
  jurisdiction: string;
  title: string;
  number: string;
  application: string;
  filingDate: string;
  status: string;
  url: string;
  inventors: string;
  company: string;
}

export const thesis: Publication = {
  title: 'Parallel SPARQL Query Execution Using Apache Spark',
  venue: 'University of Missouri–Kansas City (ProQuest Dissertations & Theses, 10193191)',
  date: 'Apr 28, 2016',
  url: 'https://www.proquest.com/openview/6960f3e2a6fc50b0e4d00a73d43d6741/1?pq-origsite=gscholar&cbl=18750',
  authors: 'Hastimal Jangid',
  category: 'thesis',
};

export const patents: Patent[] = [
  {
    jurisdiction: 'United States',
    title:
      'System and method for digital marketing automation and omnichannel search ranking using agentic artificial intelligence and generative artificial intelligence',
    number: 'US20260320633A1',
    application: 'US19/689,837',
    filingDate: 'May 27, 2026',
    status: 'Published Patent Application',
    url: 'https://patents.google.com/patent/US20260320633A1/en',
    inventors: 'Hastimal Jangid, Harsh Jangid, Arvind Kumar, Jayantilal Prajapat',
    company: 'Coozmoo Digital Solutions',
  },
  {
    jurisdiction: 'Germany',
    title:
      'System zur Automatisierung des digitalen Marketings unter Verwendung von agentenbasierter KI und generativer KI',
    number: 'DE 20 2026 102 997.1',
    application: 'Aktenzeichen DE: 20 2026 102 997.1',
    filingDate: 'May 22, 2026',
    status: 'Registered / Filed (DPMA)',
    url: 'https://register.dpma.de/DPMAregister/pat/register?AKZ=2020261029971',
    inventors:
      'Jangid, Harsh, Pearland, TX, US; Jangid, Hastimal, Pearland, TX, US; Kumar, Arvind, Jodhpur, Rajasthan, IN; Prajapat, Jayantilal, Jodhpur, Rajasthan, IN',
    company: 'Coozmoo Digital Solutions',
  },
];

export const ieeePapers: Publication[] = [
  {
    title:
      'LLM-Assisted Edge-Aware Wearable Biosensing Architecture for Real-Time Personalized Healthcare Intelligence',
    venue: '2026 3rd International Conference on Electronic Circuits and Signaling Technologies (ICECST)',
    location: 'Petaling Jaya, Malaysia',
    date: 'Sep 30, 2026',
    url: 'https://ieeexplore.ieee.org/document/11781490',
    authors: 'Sudheer Reddy K., Hastimal Jangid, Harsh Jangid, Usha Desai',
    category: 'ieee',
  },
  {
    title:
      'Shadow Model Fingerprinting: Detecting Unauthorized AI Model Replication in Cloud Environments Using Behavioral Signatures',
    venue: '2026 International Conference on Nexus of Digitalization, Intelligence and Applications (ICNDIA)',
    location: 'Pune, India',
    date: 'Sep 19, 2026',
    url: 'https://ieeexplore.ieee.org/document/11794254/',
    authors: 'Davinder Singh Gill, Harsh Jangid, Ishatpreet Kaur, Hastimal Jangid, Deepak Singh, Tiyas Sarkar',
    category: 'ieee',
  },
  {
    title:
      'Cross-Channel Agentic Generative AI Architecture for Unified Digital Marketing Intelligence and Automation',
    venue: '2026 IEEE World Skills Conference on Universal Data Analytics and Sciences (WorldSUAS)',
    location: 'Indore, India',
    date: 'Sep 5, 2026',
    url: 'https://ieeexplore.ieee.org/document/11767239',
    authors: 'Hastimal Jangid, Harsh Jangid, Arvind Kumar',
    category: 'ieee',
  },
  {
    title: 'Using GPT-4 to Track Brand Mentions in Digital Channels',
    venue:
      '2026 1st International Conference on Sustainable Solutions in Engineering Technologies and Earth Science (ICSSETES)',
    location: 'Greater Noida, India',
    date: 'Aug 26, 2026',
    url: 'https://ieeexplore.ieee.org/document/11764370',
    authors: 'Hastimal Jangid, Harsh Jangid, Arvind Kumar, Rakesh Garg',
    category: 'ieee',
  },
  {
    title: 'Using Ensemble Methods to Identify Cybersecurity Risks in Brand Websites',
    venue:
      '2026 1st International Conference on Sustainable Solutions in Engineering Technologies and Earth Science (ICSSETES)',
    location: 'Greater Noida, India',
    date: 'Aug 26, 2026',
    url: 'https://ieeexplore.ieee.org/document/11764183',
    authors: 'Harsh Jangid, Arvind Kumar, Hastimal Jangid, A. Ambikapathy',
    category: 'ieee',
  },
  {
    title: 'AI-Based Personalized Movie Scene Reimagining System for Text-Guided Video Synthesis',
    venue: '2026 9th International Conference on Circuit, Power & Computing Technologies (ICCPCT)',
    location: 'Kollam, India',
    date: 'Aug 7, 2026',
    url: 'https://ieeexplore.ieee.org/document/11654995',
    authors: 'Thupakula Venkata Sumanth, Kriti Gupta, Charanjit Singh, Hastimal Jangid',
    category: 'ieee',
  },
  {
    title: 'HyQNet: A Hybrid Quantum–Classical Framework for Quantum Machine Learning Optimization',
    venue: '2026 International Conference on Intelligent and Sustainable AI Systems (ICOSAAS)',
    location: 'Bali, Indonesia',
    date: 'Jul 22, 2026',
    url: 'https://ieeexplore.ieee.org/document/11649095',
    authors: 'Sudheer Reddy K., Hastimal Jangid, Usha Desai',
    category: 'ieee',
  },
  {
    title: 'AI-Driven Big Data Security Frameworks for Intelligent Threat Mitigation',
    venue: '2026 International Conference on Natural Language Processing and Computer Vision (ICNPCV)',
    location: 'Bangalore, India',
    date: 'Jul 18, 2026',
    url: 'https://ieeexplore.ieee.org/document/11708900',
    authors: 'Avinash Reddy Pothu, Harsh Jangid, Hastimal Jangid',
    category: 'ieee',
  },
  {
    title: 'AI Powered Data Governance Models for Secure Data Ecosystems',
    venue: '2026 International Conference on Natural Language Processing and Computer Vision (ICNPCV)',
    location: 'Bangalore, India',
    date: 'Jul 17, 2026',
    url: 'https://ieeexplore.ieee.org/document/11708760',
    authors: 'Harsh Ranjan, Parikshit Premchand Sahagal, Harsh Jangid, Hastimal Jangid, Rohit Nagpal, Swetha Talluri',
    category: 'ieee',
  },
  {
    title:
      'MD-MAGAI: A Market-Driven Multi-Agent Generative AI Architecture for Autonomous Digital Marketing Optimization',
    venue: '2026 Third International Conference on Innovations in Cybersecurity and Data Science (ICICDS)',
    location: 'Pathum Thani, Thailand',
    date: 'Jun 27, 2026',
    url: 'https://ieeexplore.ieee.org/document/11604607',
    authors: 'Hastimal Jangid, Arvind Kumar, Harsh Jangid',
    category: 'ieee',
  },
  {
    title:
      'Semantic Layers for Trusted Data: Enabling Unified Analytics and AI Consistency in Modern Data Ecosystems',
    venue: '2026 Third International Conference on Innovations in Cybersecurity and Data Science (ICICDS)',
    location: 'Pathum Thani, Thailand',
    date: 'Jun 27, 2026',
    url: 'https://ieeexplore.ieee.org/document/11604948',
    authors: 'Hastimal Jangid, Harsh Jangid',
    category: 'ieee',
  },
  {
    title: 'Prompt Engineering Techniques for Enhanced LLM Reasoning Capabilities',
    venue: '2026 6th International Conference on Intelligent Technologies (CONIT)',
    location: 'Belgavi, India',
    date: 'Jun 22, 2026',
    url: 'https://ieeexplore.ieee.org/document/11621384',
    authors: 'Jai Amrish Shah, Harsh Jangid, Hastimal Jangid, Mayur Patel, Ravi Kiran Gadiraju, Foysal Mahmud',
    category: 'ieee',
  },
  {
    title: 'Cognitive AI Models for Context-Aware Intelligent Decision Systems',
    venue: '2026 6th International Conference on Intelligent Technologies (CONIT)',
    location: 'Belgavi, India',
    date: 'Jun 20, 2026',
    url: 'https://ieeexplore.ieee.org/document/11620663',
    authors: 'Harshit Kohli, Hastimal Jangid, Harsh Jangid, Neeraj Bhargav, Janardhana Naidu Kola, Azhar Ushmani',
    category: 'ieee',
  },
  {
    title:
      'HARSA: A Hybrid Autonomous Reasoning and Safety-Aware Agent Architecture to Support Scalable and Reliable Intelligent Decision-Making',
    venue: '2026 4th International Conference on Inventive Computing and Informatics (ICICI)',
    location: 'Bangalore, India',
    date: 'Jun 12, 2026',
    url: 'https://ieeexplore.ieee.org/document/11581280',
    authors: 'Hastimal Jangid, Harsh Jangid',
    category: 'ieee',
  },
  {
    title: 'Multi-Agent Learning Systems for Distributed Intelligence Applications',
    venue:
      '2026 International Conference on Data Science for Cyber-Physical Systems Resilience using Advanced Applications (ICDCA)',
    location: 'Bangalore, India',
    date: 'Jun 6, 2026',
    url: 'https://ieeexplore.ieee.org/document/11619951',
    authors:
      'Hastimal Jangid, Vishal Paul, Parikshit Premchand Sahagal, Harsh Jangid, Raju Dandigam, Sreenivas Reddy Sagili',
    category: 'ieee',
  },
  {
    title: 'Operationalizing Enterprise Data Workflows across AWS, Azure and On-Premises Systems',
    venue: '2026 IEEE International Conference on AI Engineering and Innovations (AIEI)',
    location: 'NIT Jamshedpur, India',
    date: 'Mar 28, 2026',
    url: 'https://ieeexplore.ieee.org/document/11497268',
    authors: 'Parikshit Premchand Sahagal, Hastimal Jangid, Sandeep Kumar Khandelwal',
    category: 'ieee',
  },
];

export const journalArticles: Publication[] = [
  {
    title:
      'A Risk-Based Cybersecurity Auditing Framework for Smart Grid Infrastructure Using Explainable Artificial Intelligence (XAI)',
    venue: 'Journal of Cyber Security and Risk Auditing (JCSRA)',
    doi: '10.63180/jcsra.thestap.2026.2.6',
    date: 'Jun 30, 2026',
    url: 'https://jcsra.thestap.com/archives/volume-2026-2/6a3fd335b3cbc16c1cf22ce6',
    authors: 'Udit Mamodiya, Indra Kishor, Hastimal Jangid, Rommel AlAli, Ashraf M. Zaher, Shoeb Saleh',
    category: 'journal',
  },
  {
    title: 'Agentic Data Engineering Framework for Autonomous, Real-Time, and Trustworthy AI Systems',
    venue: 'Journal of Data Science and Intelligent Systems (JDSIS)',
    doi: '10.47852/bonviewJDSIS620210014',
    date: 'Apr 15, 2026',
    url: 'https://ojs.bonviewpress.com/index.php/jdsis/article/view/10014',
    authors: 'Parikshit Sahagal, Swetha Talluri, Pradeep Kumar Sambamurthy, Hastimal Jangid, Abrar Ahmed Syed',
    category: 'journal',
  },
  {
    title:
      'An AI-Driven Cybersecurity Framework for Smart Solar Energy Systems: Intrusion Detection and Adaptive Threat Mitigation',
    venue: 'International Journal of Data and Network Science',
    doi: '10.5267/j.ijdns.2026.5.004',
    date: 'Mar 28, 2026',
    url: 'https://www.growingscience.com/ijds/Vol10/ijdns_2026_64.pdf',
    authors: 'Udit Mamodiya, Indra Kishor, Hastimal Jangid, Amer Alqutaesh, Hussein N. E. Edrees, Ghada Alradwan',
    category: 'journal',
  },
];

export const bookChapters: Publication[] = [
  {
    title: 'Next-Generation AI-Driven Threat Detection in Smart and Connected Public Safety Networks',
    venue: 'Advances in Smart Heterogeneous Networks for Policing and Crime Prevention (IGI Global)',
    doi: '10.4018/979-8-2600-1533-9.ch016',
    date: 'Online Published · Hard Copy 2027',
    url: 'https://www.igi-global.com/chapter/next-generation-ai-driven-threat-detection-in-smart-and-connected-public-safety-networks/423105',
    authors:
      'Hastimal Jangid, Vandana Ahuja, M. Vijayasanthi, N. Vijaya, Swarna Kuchibhotla, Parul Goyal',
    category: 'chapter',
  },
  {
    title:
      'Edge-Aware Smart Sensor Architectures Integrating IoT and Machine Learning for Intelligent Public Safety Networks',
    venue: 'Advances in Smart Heterogeneous Networks for Policing and Crime Prevention (IGI Global)',
    doi: '10.4018/979-8-2600-1533-9.ch008',
    date: 'Online Published · Hard Copy 2027',
    url: 'https://www.igi-global.com/chapter/edge-aware-smart-sensor-architectures-integrating-iot-and-machine-learning-for-intelligent-public-safety-networks/423097',
    authors:
      'Mohit Tiwari, Sunil Kr Pandey, Hastimal Jangid, C. S. Preetham Reddy, Ayesha Siddiqa, Vishwesh Nagamalla',
    category: 'chapter',
  },
  {
    title: 'Blockchain-Enabled Secure Communication for Intelligent Digital Evidence Management Systems',
    venue: 'Advances in Smart Heterogeneous Networks for Policing and Crime Prevention (IGI Global)',
    doi: '10.4018/979-8-2600-1533-9.ch006',
    date: 'Online Published · Hard Copy 2027',
    url: 'https://www.igi-global.com/chapter/blockchain-enabled-secure-communication-for-intelligent-digital-evidence-management-systems/423095',
    authors:
      'Divyanshu Sinha, Hastimal Jangid, G. Radha Krishna Murthy, Valasapalli Mounika, Subarno Bhattacharyya, Vishwesh Nagamalla',
    category: 'chapter',
  },
];

export const acceptedPublications: PendingPublication[] = [
  {
    title: 'ARCH-Agent: A Reference Architecture for Enterprise Agentic AI in Healthcare',
    type: 'Paper',
    venue: '4th International Conference on Evolutionary Artificial Intelligence (ICEAI 2026)',
    publisher: 'Springer',
    location: "Taylor's University, Malaysia",
    date: 'Dec 18, 2026',
    url: 'https://icoeai.com/2026/Schedule.html',
    status: 'Accepted / Forthcoming',
  },
  {
    title: 'MedAgentBench-Safe: A Temporal-Aware Safety Benchmark for Clinical AI Agents',
    type: 'Paper',
    venue: '4th International Conference on Evolutionary Artificial Intelligence (ICEAI 2026)',
    publisher: 'Springer',
    location: "Taylor's University, Malaysia",
    date: 'Dec 18, 2026',
    url: 'https://icoeai.com/2026/Schedule.html',
    status: 'Accepted / Forthcoming',
  },
  {
    title:
      'LTM-SJO: A Large Thinking Model for Intelligent Search Journey Optimization Across AI Search Ecosystems',
    type: 'Paper',
    venue: '5th International Conference on Intelligent Computing, Information and Control Systems',
    publisher: 'IEEE',
    location: 'Lalitpur, Nepal',
    date: 'Oct 22, 2026',
    url: 'https://iciics.com/2026/',
    status: 'Accepted / Forthcoming',
  },
  {
    title: 'Next Generation Intelligent Systems Combining AI, Big Data and Security',
    type: 'Paper',
    venue: '2026 Kalinga Conference on Communication & Computing (KALINGACONF)',
    publisher: 'IEEE',
    location: 'Chhattisgarh, India',
    date: 'Jul 24, 2026',
    url: 'https://kalingauniversity.ac.in/news-and-events/kalingaconf-2026',
    status: 'Accepted / Forthcoming',
  },
  {
    title: 'Scalable Intelligence Systems Integrating AI and Big Data Analytics',
    type: 'Paper',
    venue: '2026 Kalinga Conference on Communication & Computing (KALINGACONF)',
    publisher: 'IEEE',
    location: 'Chhattisgarh, India',
    date: 'Jul 24, 2026',
    url: 'https://kalingauniversity.ac.in/news-and-events/kalingaconf-2026',
    status: 'Accepted / Forthcoming',
  },
  {
    title:
      'Self-Evolving Agentic AI Architectures for Autonomous Digital Marketing Systems Using Generative Feedback Loops',
    type: 'Paper',
    venue: '6th International Conference on Data Science and Big Data Analytics (IDBA 2026)',
    publisher: 'Springer',
    location: 'Indore, India',
    date: 'Jul 4, 2026',
    url: 'https://indore.hosting.acm.org/IDBA2026/conferenceshedule.pdf',
    status: 'Accepted / Forthcoming',
  },
  {
    title:
      'AI-Driven Cloud Computing Systems Using Large Language Models for Workload Prediction and Resource Scheduling',
    type: 'Paper',
    venue: 'ICSCCT 2026 Special Issue (Internet Technology Letters)',
    publisher: 'Springer & Wiley',
    location: 'University of Malta, Malta',
    date: 'Jun 21, 2026',
    url: 'https://icscct.com/',
    status: 'Accepted / Forthcoming',
  },
  {
    title: 'Case Studies: Global Implementations of AI/ML',
    type: 'Book Chapter',
    venue: 'AI-Driven Pharmaceutical Manufacturing: Regulatory Innovation for Industry 5.0',
    publisher: 'Elsevier',
    location: 'Elsevier (1st Edition)',
    date: 'May 1, 2027',
    url: 'https://shop.elsevier.com/books/ai-driven-pharmaceutical-manufacturing/chavda/978-0-443-44954-3',
    status: 'Accepted / Forthcoming',
  },
  {
    title: 'AI and Industry 5.0 in Western Pharmaceutical Manufacturing and COBOTS',
    type: 'Book Chapter',
    venue: 'AI-Driven Pharmaceutical Manufacturing: Regulatory Innovation for Industry 5.0',
    publisher: 'Elsevier',
    location: 'Elsevier (1st Edition)',
    date: 'May 1, 2027',
    url: 'https://shop.elsevier.com/books/ai-driven-pharmaceutical-manufacturing/chavda/978-0-443-44954-3',
    status: 'Accepted / Forthcoming',
  },
];
