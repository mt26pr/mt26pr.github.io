/**
 * Single source of truth for all personal content on the site.
 * Edit this file to update text, links, projects, and skills.
 *
 * Lines marked with "TODO: replace" contain placeholder values.
 */
import type { ComponentType } from 'react';
import {
  Activity,
  Award,
  Box,
  Briefcase,
  Bug,
  Container,
  Cpu,
  Database,
  Film,
  Gamepad2,
  Globe,
  GraduationCap,
  HardDrive,
  KeyRound,
  MapPin,
  Network,
  Palette,
  Radar,
  Rocket,
  Router,
  Server,
  ShieldCheck,
  Table2,
  Dumbbell,
  Workflow,
  Wrench,
} from 'lucide-react';

export type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

/* ------------------------------------------------------------------ */
/* Profile                                                            */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Marko Taro',
  logo: { mark: 'MT', handle: 'markotaro' },
  location: 'Tallinn, Estonia',
  availability: 'Open to IT & Infrastructure Roles',
  subheadline: 'IT Systems Administration Student & Full-Stack Infrastructure Builder.',
  bio: 'Bridging Linux/Windows server administration, network engineering, cybersecurity, and hands-on software development. Building resilient homelabs, automated multi-node infrastructure, and pragmatic web applications.',
  links: {
    email: 'mailto:tarobusnz@gmail.com',
    emailLabel: 'tarobusnz@gmail.com',
    github: 'https://github.com/mt26pr',
    githubLabel: 'github.com/mt26pr',
    linkedin: 'https://www.linkedin.com/in/marko-taro/',
    linkedinLabel: 'linkedin.com/in/marko-taro',
  },
} as const;

/* ------------------------------------------------------------------ */
/* Navigation                                                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'homelab', label: 'Homelab' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navLinks)[number]['id'];

/* ------------------------------------------------------------------ */
/* About / quick facts                                                */
/* ------------------------------------------------------------------ */

export const aboutText = [
  'I am a TalTech IT Systems Administration student who learns by building. My work sits where infrastructure meets software: provisioning Linux and Windows servers, segmenting networks, wiring up monitoring and logging, and shipping web applications that run on top of it all.',
  'Two years of QA taught me to break things methodically and document them precisely. Hundreds of hours of hardware work taught me patience at the component level. Today I bring both mindsets into automation, security, and reliable system design.',
];

export const quickFacts: { value: string; label: string; icon: IconType }[] = [
  { value: '~300', label: 'NVIDIA GPUs serviced', icon: Cpu },
  { value: '2 yrs', label: 'QA release testing', icon: Bug },
  { value: '3-node', label: 'Automated HA cluster', icon: Server },
  { value: '7+', label: 'Shipped projects', icon: Rocket },
];

/* ------------------------------------------------------------------ */
/* Experience & Education                                             */
/* ------------------------------------------------------------------ */

export type TimelineType = 'work' | 'education';

export interface TimelineEntry {
  id: string;
  type: TimelineType;
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  icon: IconType;
  points: string[];
  tags?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: 'reet-aus',
    type: 'work',
    role: 'Web Systems & Security Intern',
    org: 'Reet Aus · Internship (reetaus.com)',
    orgUrl: 'https://reetaus.com',
    period: 'Oct 2026 – Dec 2026',
    icon: Briefcase,
    points: [
      'Managed web systems infrastructure and migrated the production Shopify e-commerce platform to a new version.',
      'Conducted a cybersecurity analysis and audit of the web infrastructure.',
      'Engineered a custom metadata translation module.',
    ],
    tags: ['Web Infrastructure', 'Shopify', 'Liquid', 'Security Audit', 'i18n'],
  },
  {
    id: 'taltech',
    type: 'education',
    role: 'BSc in IT Systems Administration',
    org: 'Tallinn University of Technology (TalTech)',
    orgUrl: 'https://taltech.ee',
    period: '2025 – 2028 (Expected)',
    icon: GraduationCap,
    points: [
      'Red Hat Linux System Administration (RH124, RH134).',
      'Infrastructure Automation: Ansible, uWSGI, Keepalived, Prometheus, Grafana.',
      'Docker containerization and service orchestration.',
      'Windows Server 2025: Active Directory, GPO, AppLocker, Hyper-V.',
      'Cisco CCNA networking.',
      'Relational databases: Oracle SQL / PL/SQL, MySQL query optimization and indexing.',
      'Web technologies: PHP and PHPUnit.',
    ],
    tags: ['RHEL', 'Ansible', 'Docker', 'Windows Server', 'CCNA', 'SQL'],
  },
  {
    id: 'ringtail',
    type: 'work',
    role: 'Quality Assurance (QA) Tester',
    org: 'Ringtail OÜ',
    period: '2 Years',
    icon: Bug,
    points: [
      'Executed daily system and version testing across software releases.',
      'Documented, reproduced, and tracked defects via Jira in direct collaboration with developers.',
    ],
    tags: ['Release Testing', 'Jira', 'Bug Triage'],
  },
  {
    id: 'gpu',
    type: 'work',
    role: 'Hardware & GPU Maintenance Specialist',
    org: 'Independent',
    period: 'Freelance',
    icon: Wrench,
    points: [
      'Performed hands-on hardware maintenance on ~300 NVIDIA GPUs, including thermal paste replacement, power/cabling diagnostics, and operational stability testing.',
    ],
    tags: ['Hardware', 'Diagnostics', 'Thermal', 'Stability Testing'],
  },
  {
    id: 'learning',
    type: 'education',
    role: 'Continuous Learning & Certifications',
    org: 'Self-directed',
    period: 'Ongoing',
    icon: Award,
    points: [
      'Microsoft Learn (Cloud & Security), Cisco CyberOps modules, Google Data Analytics Certificate (Coursera), Hack The Box, and TryHackMe.',
    ],
    tags: ['Microsoft Learn', 'Cisco CyberOps', 'Google Data Analytics', 'HTB', 'TryHackMe'],
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                           */
/* ------------------------------------------------------------------ */

export type ProjectCategory = 'web' | 'infra' | 'creative';

export const projectCategories: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web & Full-Stack' },
  { id: 'infra', label: 'Infrastructure & Security' },
  { id: 'creative', label: '3D & Creative' },
];

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  icon: IconType;
  featured?: boolean;
  /** Leave undefined to hide the link. */
  github?: string;
  demo?: string;
}

// TODO: replace the GitHub URLs below with the exact repository links.
const GH = 'https://github.com/mt26pr';

export const projects: Project[] = [
  {
    id: 'murg-academy',
    title: 'murg-academy.com — VIBE_SPRINT Hackathon',
    category: 'web',
    description:
      'Collaborative project at the TalTech / Lovable VIBE_SPRINT hackathon (Sept 2026). Joined the team to take their early mockup to a finished interactive learning and quiz platform — driving a major share of the final implementation, including custom light/dark themes, user profile analytics, and free-text test modes.',
    tech: ['VIBE_SPRINT Hackathon', 'Team Project', 'Lovable', 'Quiz Platform', 'Theming', 'Analytics'],
    icon: Globe,
    featured: true,
    github: GH,
    demo: 'https://murg-academy.com',
  },
  {
    id: 'ansible-cluster',
    title: 'Multi-Node Infrastructure Automation',
    category: 'infra',
    description:
      'Automated deployment of uWSGI, Agama, Keepalived high-availability failover, Prometheus metrics, and Grafana dashboards across a 3-node Linux cluster.',
    tech: ['Ansible', 'uWSGI', 'Keepalived', 'Prometheus', 'Grafana', 'Linux'],
    icon: Workflow,
    featured: true,
    github: GH,
  },
  {
    id: 'lazytour',
    title: 'LazyTour AI',
    category: 'web',
    description:
      'Collaborative city tour guide with a Python backend and React Native / Expo mobile prototype, featuring curated Estonian city itineraries (Tallinn, Parnu, Narva, Tartu) and GDPR privacy controls.',
    tech: ['Python', 'React Native', 'Expo', 'GDPR'],
    icon: MapPin,
    github: GH,
  },
  {
    id: 'smarttable',
    title: 'SmartTable',
    category: 'web',
    description:
      'Restaurant reservation web application built with Java Spring Boot, featuring interactive floor-plan filtering and table management.',
    tech: ['Java', 'Spring Boot', 'REST API'],
    icon: Table2,
    github: GH,
  },
  {
    id: 'workout-diary',
    title: 'Workout Diary',
    category: 'web',
    description:
      'Full-stack fitness tracking application built with Python Flask and SQLite, featuring user authentication, multi-theme UI, and workout analytics.',
    tech: ['Python', 'Flask', 'SQLite', 'Auth'],
    icon: Dumbbell,
    github: GH,
  },
  {
    id: 'scraper-ageguess',
    title: 'Educational Web Scraper & AgeGuess',
    category: 'web',
    description:
      'Python scraping toolkit (requests, BeautifulSoup) and a multilingual Flask web game (ageguess) with custom audio feedback.',
    tech: ['Python', 'requests', 'BeautifulSoup', 'Flask', 'i18n'],
    icon: Gamepad2,
    github: GH,
  },
  {
    id: '3d-assets',
    title: '3D Game-Ready Assets',
    category: 'creative',
    description:
      'Modeled, UV-baked, and textured game-ready 3D assets using Blender and Substance Painter, integrated into Unreal Engine 4/5.',
    tech: ['Blender', 'Substance Painter', 'Unreal Engine'],
    icon: Box,
    github: GH,
  },
];

/* ------------------------------------------------------------------ */
/* Homelab                                                            */
/* ------------------------------------------------------------------ */

export const homelab = {
  hypervisor: {
    title: 'Hypervisor',
    name: 'Proxmox VE',
    description: 'Type-1 virtualization platform running on repurposed hardware. Hosts VMs and LXC containers for every lab workload.',
    tags: ['Proxmox VE', 'KVM', 'LXC', 'ZFS'],
    icon: HardDrive,
    // Example guest inventory shown on the card. Edit to match your lab.
    guests: [
      { id: 'ct-101', name: 'docker-01', kind: 'LXC' },
      { id: 'vm-102', name: 'graylog', kind: 'VM' },
      { id: 'vm-103', name: 'kali-audit', kind: 'VM' },
      { id: 'vm-104', name: 'winsrv-2025', kind: 'VM' },
    ],
  },
  network: {
    title: 'Network & Edge',
    name: 'MikroTik hAP ax2 + Tailscale',
    description: 'RouterOS edge managed via WinBox with PPPoE uplink and segmented VLANs. Tailscale mesh VPN for secure remote access.',
    tags: ['RouterOS', 'WinBox', 'PPPoE', 'VLANs', 'Tailscale'],
    icon: Router,
    // Example segmentation shown on the card. Edit to match your lab.
    vlans: [
      { id: 'VLAN 10', name: 'mgmt' },
      { id: 'VLAN 20', name: 'iot' },
      { id: 'VLAN 30', name: 'lab' },
    ],
  },
  security: {
    title: 'Security & SIEM',
    name: 'Graylog + Offensive Tooling',
    description:
      'Graylog server collecting and analyzing live security logs from the MikroTik router. Regular network auditing with Nmap and Kali Linux.',
    tags: ['Graylog', 'Syslog', 'Nmap', 'Kali Linux'],
    icon: Radar,
  },
  services: {
    title: 'Self-Hosted Services',
    description: 'All containerized with Docker.',
    icon: Container,
    items: [
      { name: 'Pi-hole', role: 'Network-wide DNS ad-blocking', icon: ShieldCheck, port: '53/udp' },
      { name: 'Vaultwarden', role: 'Password manager', icon: KeyRound, port: '443/tcp' },
      { name: 'Jellyfin', role: 'Media server', icon: Film, port: '8096/tcp' },
      { name: 'Graylog', role: 'Log management / SIEM', icon: Activity, port: '9000/tcp' },
    ],
  },
} as const;

/** Synthetic log lines shown in the SIEM card animation. */
export const siemLogLines: { level: 'INFO' | 'WARN' | 'ALERT'; source: string; message: string }[] = [
  { level: 'INFO', source: 'mikrotik', message: 'pppoe-out1: connected, uplink established' },
  { level: 'WARN', source: 'firewall', message: 'input drop: tcp/22 from 185.x.x.x (geo: unknown)' },
  { level: 'INFO', source: 'dhcp', message: 'vlan20-iot assigned 10.0.20.41 to client' },
  { level: 'ALERT', source: 'firewall', message: 'port scan pattern detected, src added to blocklist' },
  { level: 'INFO', source: 'tailscale', message: 'peer proxmox-01 handshake ok (direct)' },
  { level: 'INFO', source: 'pihole', message: 'blocked 1,284 queries in the last hour' },
  { level: 'WARN', source: 'winbox', message: 'login failure for user admin from 10.0.10.77' },
  { level: 'INFO', source: 'graylog', message: 'stream "router-security" processed 3.2k msgs/min' },
];

/* ------------------------------------------------------------------ */
/* Technical stack                                                    */
/* ------------------------------------------------------------------ */

export interface StackCategory {
  id: string;
  title: string;
  description: string;
  icon: IconType;
  items: string[];
}

export const stack: StackCategory[] = [
  {
    id: 'systems',
    title: 'Systems & DevOps',
    description: 'Provisioning, virtualization, automation, and observability.',
    icon: Server,
    items: [
      'Linux (RHEL, Ubuntu, Kali, Mint)',
      'Windows Server 2025',
      'Docker',
      'Helm',
      'Ansible',
      'Proxmox VE',
      'VMware vSphere',
      'Hyper-V',
      'Prometheus',
      'Grafana',
      'Keepalived',
      'Graylog',
      'Git',
    ],
  },
  {
    id: 'network',
    title: 'Networking & Security',
    description: 'Routing, segmentation, identity, and offensive testing.',
    icon: Network,
    items: [
      'MikroTik RouterOS',
      'Cisco IOS',
      'Nmap',
      'OpenVPN',
      'Tailscale',
      'Active Directory',
      'GPO',
      'AppLocker',
      'Penetration Testing',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    description: 'APIs, server-side logic, and relational data.',
    icon: Database,
    items: ['Python', 'Flask', 'PHP', 'PHPUnit', 'Java', 'Spring Boot', 'Oracle SQL / PL/SQL', 'MySQL', 'SQLite'],
  },
  {
    id: 'frontend',
    title: 'Frontend & 3D',
    description: 'Interfaces, mobile prototypes, and real-time 3D.',
    icon: Palette,
    items: [
      'TypeScript',
      'JavaScript',
      'React',
      'React Native',
      'HTML5',
      'CSS3',
      'Shopify Liquid',
      'Three.js',
      'Blender',
      'Substance Painter',
      'Unreal Engine 4/5',
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Terminal widget                                                    */
/* ------------------------------------------------------------------ */

export type TerminalTone = 'default' | 'muted' | 'accent' | 'success' | 'warn' | 'key';

export interface TerminalSegment {
  text: string;
  tone?: TerminalTone;
}

export type TerminalLine = TerminalSegment[];

export interface TerminalTab {
  id: string;
  label: string;
  command: string;
  lines: TerminalLine[];
}

const kv = (key: string, value: string): TerminalLine => [
  { text: `${key.padEnd(10, ' ')}`, tone: 'key' },
  { text: value },
];

export const terminalTabs: TerminalTab[] = [
  {
    id: 'neofetch',
    label: 'neofetch',
    command: 'neofetch',
    lines: [
      [{ text: 'marko', tone: 'accent' }, { text: '@', tone: 'muted' }, { text: 'tallinn', tone: 'accent' }],
      [{ text: '-------------', tone: 'muted' }],
      kv('OS', 'RHEL / Ubuntu / Windows Server 2025'),
      kv('Location', 'Tallinn, EE'),
      kv('Focus', 'SysAdmin, DevOps, Security, Full-Stack'),
      kv('Edu', 'TalTech BSc IT Systems Admin'),
      kv('Shell', 'bash, pwsh'),
      [{ text: 'Status    ', tone: 'key' }, { text: 'Building', tone: 'success' }],
    ],
  },
  {
    id: 'whoami',
    label: 'whoami',
    command: 'whoami --verbose',
    lines: [
      [{ text: 'marko.taro', tone: 'accent' }],
      [{ text: '# infrastructure engineer in training', tone: 'muted' }],
      [{ text: '> ', tone: 'accent' }, { text: 'Linux & Windows Server administration' }],
      [{ text: '> ', tone: 'accent' }, { text: 'Network engineering & segmentation' }],
      [{ text: '> ', tone: 'accent' }, { text: 'Security monitoring & auditing' }],
      [{ text: '> ', tone: 'accent' }, { text: 'Full-stack web applications' }],
      [{ text: 'open_to: ', tone: 'key' }, { text: 'full-time & part-time IT roles', tone: 'success' }],
    ],
  },
  {
    id: 'homelab',
    label: 'homelab-status',
    command: 'homelab-status',
    lines: [
      [{ text: 'NODE         SERVICE        STATE', tone: 'muted' }],
      [{ text: 'pve-01       ' }, { text: 'proxmox-ve     ' }, { text: 'running', tone: 'success' }],
      [{ text: 'edge         ' }, { text: 'routeros       ' }, { text: 'running', tone: 'success' }],
      [{ text: 'docker-01    ' }, { text: 'pihole         ' }, { text: 'healthy', tone: 'success' }],
      [{ text: 'docker-01    ' }, { text: 'vaultwarden    ' }, { text: 'healthy', tone: 'success' }],
      [{ text: 'docker-01    ' }, { text: 'jellyfin       ' }, { text: 'healthy', tone: 'success' }],
      [{ text: 'siem-01      ' }, { text: 'graylog        ' }, { text: 'ingesting', tone: 'warn' }],
      [{ text: 'mesh         ' }, { text: 'tailscale      ' }, { text: '4 peers', tone: 'accent' }],
    ],
  },
];
