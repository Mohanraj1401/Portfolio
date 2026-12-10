export const profile = {
  name: 'Movigo',
  headline: 'Cybersecurity Engineer | Security Researcher | Cloud Enthusiast',
  tagline: 'Securing Digital Assets. Building Intelligent Solutions.',
  intro: 'Final-year Computer Science student focused on cybersecurity, network defense, and cloud security. I build practical projects to explore how systems can be monitored and secured.',
  degree: 'B.E. Computer Science and Engineering',
  specialization: 'Cybersecurity',
  institution: 'Sri Shakthi Institute of Engineering and Technology, Coimbatore',
  period: '2023–2027',
  status: 'Final-year student',
  email: '',
  linkedin: '',
  github: '',
  resume: '',
};

export const internship = {
  employer: 'ShadowFox',
  role: 'Cybersecurity Intern',
  period: 'March 2026',
  responsibilities: [] as string[],
};

export const certifications: {title: string; issuer: string; date: string; image?: string; id?: string; url?: string}[] = [];

export type Project = {
  slug: string; title: string; category: string; visual: 'network' | 'cloud' | 'awareness';
  summary: string; stack: string[]; detailLabels: string[];
  details?: Record<string, string>; screenshots?: {src: string; alt: string}[];
  repository?: string; demo?: string;
};

export const projects: Project[] = [
  {
    slug: 'network-guardian-pro',
    title: 'Network Guardian PRO',
    category: 'Network Security',
    visual: 'network',
    summary: 'A network security project built around Python and SQLite.',
    stack: ['Python', 'SQLite', 'Network Security'],
    detailLabels: ['Problem statement', 'Solution', 'Architecture', 'Technical implementation', 'Key features'],
  },
  {
    slug: 'secure-auto-scaling-web-application',
    title: 'Secure Auto-Scaling Web Application',
    category: 'Cloud Security',
    visual: 'cloud',
    summary: 'An AWS project focused on secure, auto-scaling web infrastructure.',
    stack: ['AWS VPC', 'EC2', 'Application Load Balancer', 'IAM', 'Security Groups', 'Auto Scaling'],
    detailLabels: ['Infrastructure architecture', 'Cloud security configuration', 'Deployment workflow', 'Security considerations', 'Technical explanation'],
  },
  {
    slug: 'cybersecurity-awareness-app',
    title: 'Cybersecurity Awareness App',
    category: 'Security Education',
    visual: 'awareness',
    summary: 'An application project centered on cybersecurity awareness.',
    stack: [],
    detailLabels: ['Key features'],
  },
];

export const categories = {
  Cybersecurity: {
    'Security Monitoring': 'Review a sequence of alerts for activity that merits investigation.',
    'SIEM Concepts': 'Correlate authentication and endpoint events in a shared timeline.',
    'Incident Triage': 'Prioritize alerts by scope, severity, and potential impact.',
    'Threat Analysis': 'Compare observed behavior with known threat patterns.',
    'IDS / IPS': 'Review events from systems that detect or block suspicious traffic.',
    'OWASP Top 10': 'Use common web risk categories to guide application security reviews.',
    'MITRE ATT&CK': 'Map observed behavior to a documented tactic and technique.',
  },
  Networking: {
    'TCP/IP': 'Trace how packets move between a client and server.',
    'OSI Model': 'Locate the network layer most likely involved in a connectivity issue.',
    Wireshark: 'Inspect packet captures while troubleshooting a connection.',
    Nmap: 'Inventory exposed services on authorized systems.',
    Snort: 'Review intrusion detection alerts on monitored networks.',
    'Network Traffic Analysis': 'Compare traffic patterns with a known baseline.',
  },
  Cloud: {
    AWS: 'Identify the cloud services involved in a web workload.',
    EC2: 'Run a web workload on a virtual instance.',
    VPC: 'Organize cloud resources into isolated network segments.',
    IAM: 'Define narrowly scoped access to resources.',
    'Application Load Balancer': 'Route requests across healthy application instances.',
    'Auto Scaling': 'Adjust instance capacity as demand changes.',
  },
  Programming: {
    Python: 'Parse structured logs and automate recurring tasks.',
    Java: 'Model application behavior with typed classes.',
    C: 'Work with low-level data structures and memory.',
    Bash: 'Automate repeatable command-line operations.',
  },
  'Operating Systems': {
    Linux: 'Inspect services, permissions, and logs on a server.',
    Windows: 'Review Windows events and system configuration.',
  },
};

export const navigation = [
  ['Home', '/'], ['About', '/about'], ['Skills', '/skills'], ['Projects', '/projects'],
  ['Experience', '/experience'], ['Certifications', '/certifications'], ['Contact', '/contact'],
] as const;

