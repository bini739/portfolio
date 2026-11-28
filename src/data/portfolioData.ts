export interface CapabilityItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  focusAreas: string[];
  relatedSection: string;
}

export type ProjectCategory = 'all' | 'web' | 'systems' | 'networking';

export interface ProjectItem {
  id: string;
  number: string;
  codeTitleTop: string;
  codeTitleBottom: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  role: string;
  stack: string;
  overview: string;
  highlights: string[];
  surfaceVariant: 'sand' | 'oat' | 'obsidian';
  actionHref: string;
  actionLabel: string;
}

export const PROFILE = {
  brand: 'Biniyam',
  fullName: 'Biniyam Birhanu',
  role: 'Designer & Developer',
  headlineLead: 'Computer Science Student',
  location: 'Ethiopia',
  githubHandle: '@bini739',
  githubUrl: 'https://github.com/bini739',
  email: 'umbini213@gmail.com',
  phoneDisplay: '+251 941 853 725',
  phoneHref: 'tel:+251941853725',
  portraitPath: '/assets/aistudio/bini_45040e62.png',
  githubQrPath: '/assets/aistudio/github-qr_dff287a2.png',
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'web-design',
    number: '01',
    title: 'Web Design',
    summary:
      'Crafting clear, responsive editorial layouts with deliberate typography, balanced contrast, and accessible interaction flows.',
    focusAreas: ['Responsive Grid Systems', 'Editorial Typography', 'HTML5 & Modern CSS', 'User Interface Craft'],
    relatedSection: '#projects',
  },
  {
    id: 'programming',
    number: '02',
    title: 'Programming',
    summary:
      'Solving algorithmic problems and building structured, maintainable logic across modern web and systems programming languages.',
    focusAreas: ['Data Structures & Algorithms', 'TypeScript & JavaScript', 'Object-Oriented Design', 'Clean Problem Solving'],
    relatedSection: '#projects',
  },
  {
    id: 'networking',
    number: '03',
    title: 'Networking',
    summary:
      'Exploring how packets, protocols, and topologies connect systems reliably—from IPv4 subnetting to routing architecture.',
    focusAreas: ['TCP/IP & OSI Models', 'Subnetting & Switching', 'Routing Protocols', 'Network Diagnostics'],
    relatedSection: '#projects',
  },
  {
    id: 'software-development',
    number: '04',
    title: 'Software Development',
    summary:
      'Turning practical real-world challenges into reliable digital tools with end-to-end testing, version control, and iteration.',
    focusAreas: ['Version Control with Git', 'Application Architecture', 'Verification Workflows', 'User-Centered Utility'],
    relatedSection: '#projects',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'etb-verify',
    number: '01',
    codeTitleTop: 'ETB',
    codeTitleBottom: 'VERIFY',
    title: 'ETB Verify',
    subtitle: 'Currency verification project',
    category: 'systems',
    categoryLabel: 'Systems & Utility',
    year: '2026',
    role: 'Creator & Developer',
    stack: 'Application Logic · Verification Flow · UI Design',
    overview:
      'A dedicated Ethiopian Birr (ETB) currency verification project designed to help people check banknote security features quickly and accurately through a clear, accessible interface.',
    highlights: [
      'Structured banknote inspection checklist tailored to Ethiopian Birr denominations.',
      'High-contrast visual cues designed for fast, unmistakable verification.',
      'Built around practical everyday utility and straightforward user guidance.',
    ],
    surfaceVariant: 'sand',
    actionHref: '#contact',
    actionLabel: 'Discuss ETB Verify',
  },
  {
    id: 'web-portfolio',
    number: '02',
    codeTitleTop: 'WEB',
    codeTitleBottom: 'PORTFOLIO',
    title: 'Personal Portfolio',
    subtitle: 'HTML / CSS / Web Design',
    category: 'web',
    categoryLabel: 'Web Design',
    year: '2026',
    role: 'Designer & Front-End Builder',
    stack: 'HTML · CSS · Responsive Layout · Editorial Typography',
    overview:
      'An editorial personal monograph pairing warm charcoal and parchment surfaces with bold display typography, responsive breakpoints, and a scannable GitHub QR identity block.',
    highlights: [
      'Alternating dark charcoal and warm parchment sections for disciplined visual pacing.',
      'Responsive typography and grid architecture scaling seamlessly from mobile to desktop.',
      'Direct integration of personal contact channels and GitHub profile discovery.',
    ],
    surfaceVariant: 'oat',
    actionHref: '#home',
    actionLabel: 'View Live Showcase',
  },
  {
    id: 'network-project',
    number: '03',
    codeTitleTop: 'NETWORK',
    codeTitleBottom: 'PROJECT',
    title: 'Networking',
    subtitle: 'Computer network studies',
    category: 'networking',
    categoryLabel: 'Networking',
    year: '2026',
    role: 'Computer Science Researcher',
    stack: 'IPv4 Addressing · Routing Topologies · Protocol Analysis',
    overview:
      'Hands-on computer networking studies covering structured LAN/WAN topologies, subnet allocation, switching configuration, and end-to-end connectivity troubleshooting.',
    highlights: [
      'Multi-subnet IPv4 addressing plans with clean CIDR allocation and gateway mapping.',
      'Packet-flow tracing across switches, routers, and DNS/DHCP services.',
      'Focus on resilient, low-latency architecture and fault isolation.',
    ],
    surfaceVariant: 'obsidian',
    actionHref: '#contact',
    actionLabel: 'Ask About Networking',
  },
];
