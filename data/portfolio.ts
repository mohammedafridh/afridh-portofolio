import heroVisual from '@/src/assets/images/my_profile.jpeg';
import projectErpImg from '@/src/assets/images/ERP_project.png';
import touringImg from '@/src/assets/images/touring_app.png';
import realestateImg from '@/src/assets/images/real-estate.png';
import lookytapImg from '@/src/assets/images/lookytap.jpeg';

import type {
  AboutHighlight,
  ExperienceEntry,
  NavItem,
  ProjectEntry,
  SkillCategory,
  SocialLink,
} from '@/types/portfolio';

export const PROFILE = {
  brand: 'AFRIDH',
  greeting: "HELLO, I'M",
  name: 'Mohamed Afridh',
  roleTitle: 'Full Stack Developer | Software Engineer',
  headline: 'Building Digital Experiences Through Code.',
  email: 'afridh7788@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mohamed-afridh-a4b5b0346/',
  githubUrl: '',
  whatsappUrl: 'https://wa.me/94763641541',
  heroImage: heroVisual,
  heroImageAlt: 'Abstract 3D developer architecture and code prism',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`,
    external: true,
  },
  {
    id: 'whatsapp',
    label: 'Whatsapp',
    href: PROFILE.whatsappUrl,
    external: true,
  },
  // {
  //   id: 'github',
  //   label: 'GitHub',
  //   href: PROFILE.githubUrl,
  //   external: true,
  // },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'experience-years',
    title: '3+ Years Experience',
    description: 'Building, scaling, and maintaining production web & enterprise systems.',
    iconName: 'award',
    accent: 'primary',
  },
  {
    id: 'full-stack',
    title: 'Full Stack Development',
    description: 'Modern React & Next.js interfaces backed by resilient Node.js & SQL architectures.',
    iconName: 'layers',
    accent: 'secondary',
  },
  {
    id: 'end-to-end',
    title: 'End-to-End Project Delivery',
    description: 'From database schema design and REST API development to containerized application deployment using Docker, Nginx, IIS, and Windows Services.',
    iconName: 'rocket',
    accent: 'primary',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    iconName: 'globe',
    accent: 'primary',
    skills: [
      'React.js',
      'Next.js',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    iconName: 'terminal',
    accent: 'primary',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    accent: 'primary',
    skills: ['PostgreSQL', 'Microsoft SQL Server', 'MongoDB', 'Supabase'],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Integration',
    iconName: 'network',
    accent: 'secondary',
    skills: ['SAP Business One Service Layer', 'SAP HANA SQL'],
  },
  {
    id: 'devops',
    title: 'DevOps & Deployment',
    iconName: 'cloud',
    accent: 'primary',
    skills: ['Docker', 'Nginx', 'IIS', 'Windows Services', 'Git'],
  },
  {
    id: 'authentication',
    title: 'Authentication',
    iconName: 'shield',
    accent: 'secondary',
    skills: ['JWT', 'HTTP-only Cookies', 'React Context API'],
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    id: 'ugreen',
    role: 'Full Stack Developer',
    company: 'UGREEN Sri Lanka by Tech Brands (Pvt) Ltd',
    period: 'February 2026 – December 2026',
    dotAccent: 'primary',
    highlights: [
      'Designed, built and deployed a custom ERP from the ground up, covering inventory, sales, purchasing, reporting and user administration.',
      'Used Node.js clustering to support many users at once, and threading to generate large reports.',
      'Built the React.js frontend, REST APIs and PostgreSQL database',
      'Tested each module with the client, then maintained the live system in production.',
    ],
  },
  {
    id: 'pbss-junior',
    role: 'Junior Associate Software Engineer',
    company: 'Perfect Business Solution Services (Pvt) Ltd',
    period: 'April 2024 – December 2025',
    dotAccent: 'secondary',
    highlights: [
      'Built vehicle loading and sales commission modules with Node.js and SQL Server, integrated with SAP Business One.',
      'Synchronized large volumes of SAP records using SAP HANA queries, and posted transactions through the Service Layer.',
      'Wrote T-SQL queries and stored procedures.',
      'Led a two-person team, and took over code from other developers.',
      'Deployed and supported live customer systems on Nginx, IIS and Windows Services.'
    ],
  },
  {
    id: 'pbss-intern',
    role: 'Software Engineer Intern',
    company: 'Perfect Business Solution Services (Pvt) Ltd',
    period: 'September 2023 – March 2024',
    dotAccent: 'outline',
    highlights: [
      'Helped build product features and debug frontend and backend code.',
      'Took part in code reviews with senior engineers.'
    ]
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'tech-brands-erp',
    title: 'Tech Brands ERP',
    demoUrl: '',
    type: 'Client',
    description:
      'A custom ERP solution developed for a wholesale and retail electronics business, covering inventory management, sales, purchasing, accounting, and user administration through iterative development and production deployment.',
    image: projectErpImg,
    imageAlt: 'Tech Brands ERP dashboard interface',
    technologies: [
      { label: 'React.js', accent: 'primary' },
      { label: 'Node.js', accent: 'primary' },
      { label: 'Express.js', accent: 'primary' },
      { label: 'PostgreSQL', accent: 'primary' },
      { label: 'Nginx', accent: 'primary' },
      { label: 'JWT', accent: 'primary' },
    ],
    githubUrl: PROFILE.githubUrl,
    status: 'done',
    architectureSummary:
      'Developed end-to-end using React.js, Node.js, Express.js, and PostgreSQL, with modular business functionality, REST APIs, JWT authentication, Nginx deployment, and database backup and restoration.',
  },
  {
    id: 'loading-module',
    title: 'Loading Module',
    demoUrl: '',
    type: 'Client',
    description:
      'A warehouse and vehicle loading management system integrated with SAP Business One, featuring manual and scheduled synchronization of item, warehouse, and employee master data, stock requests, vehicle allocation, dual loading, gate passes, stock tracking, and unloading with reconciliation and approval.',
    image: projectErpImg,
    imageAlt: 'Loading Module warehouse management interface',
    technologies: [
      { label: 'React.js', accent: 'primary' },
      { label: 'Node.js', accent: 'primary' },
      { label: 'Express.js', accent: 'primary' },
      { label: 'SAP Service Layer', accent: 'secondary' },
      { label: 'Microsoft SQL Server', accent: 'primary' },
    ],
    githubUrl: PROFILE.githubUrl,
    status: 'done',
    architectureSummary:
      'Integrates with SAP Business One through the Service Layer and synchronizes master data into Microsoft SQL Server to improve performance and reduce repeated SAP API calls. Supports order-based and manual stock requests, vehicle and crew allocation, multiple loading requests, sales representative-wise stock accountability, and controlled unloading workflows.',
  },
  {
    id: 'commission-calculation',
    title: 'Commission Calculation Module',
    demoUrl: '',
    type: 'Client',
    description:
      'An external commission calculation application integrated with SAP Business One, enabling multiple users to access SAP business data without individual SAP user licences. Retrieves invoices, credit notes, sales employee, customer, and item master data to automate commission calculations based on configurable rules and selected reporting periods.',
    image: projectErpImg,
    imageAlt: 'Commission Calculation Module interface',
    technologies: [
      { label: 'React.js', accent: 'primary' },
      { label: 'Node.js', accent: 'primary' },
      { label: 'Express.js', accent: 'primary' },
      { label: 'SAP Service Layer', accent: 'secondary' },
      { label: 'Microsoft SQL Server', accent: 'primary' },
    ],
    githubUrl: PROFILE.githubUrl,
    status: 'done',
    architectureSummary:
      'Integrates with SAP Business One through the Service Layer to retrieve relevant business data and process commission calculations using configurable rules and reporting periods, providing multi-user access without requiring individual SAP user licences.',
  },
  {
    id: 'aurelia-real-estate',
    title: 'Aurelia | UAE Real Estate Platform',
    demoUrl: 'https://aurelia-real-estate-platform.vercel.app/',
    type: 'Personnal',
    description:
      'A responsive UAE-focused real estate platform featuring property discovery, secure JWT-based authentication, and an AI-powered assistant using GROQ AI to answer queries related to the AURELIA Properties.',
    image: realestateImg,
    imageAlt: 'Aurelia UAE Real Estate Platform interface',
    technologies: [
      { label: 'Next.js', accent: 'primary' },
      { label: 'React.js', accent: 'primary' },
      { label: 'TypeScript', accent: 'primary' },
      { label: 'Tailwind CSS', accent: 'primary' },
      { label: 'Groq AI', accent: 'primary' }
    ],
    githubUrl: PROFILE.githubUrl,
    status: 'pending',
    architectureSummary:
      'Developed using Next.js, React.js, and TypeScript, with HTTP-only cookie-based authentication and GROQ AI-powered conversational assistance for Aurelia Real Estate Queries.',
  },
  {
    id: 'touring-app',
    title: 'Touring App',
    demoUrl: 'https://touring-app-chi.vercel.app/',
    type: 'Personnal',
    description:
      'A responsive Sri Lanka travel platform featuring destination and hotel discovery, reviews, interactive sliders, and secure authentication with global user state management.',
    image: touringImg,
    imageAlt: 'Touring App Sri Lanka travel platform interface',
    technologies: [
      { label: 'Next.js', accent: 'primary' },
      { label: 'React.js', accent: 'primary' },
      { label: 'TypeScript', accent: 'primary' },
      { label: 'Tailwind CSS', accent: 'primary' },
      { label: 'REST APIs', accent: 'primary' },
    ],
    githubUrl: PROFILE.githubUrl,
    featuredWide: false,
    status: 'pending',
    architectureSummary:
      'Developed using Next.js, React.js, and TypeScript, with JWT authentication, HTTP-only cookie-based session management, REST API integration, and React Context API for global authentication state, user verification, and logout functionality.',
  },
  {
    id: 'looky-tap',
    title: 'Looky Tap',
    demoUrl: 'https://lookytap.com/',
    type: 'Personnal',
    description:
      'A mobile-optimized smart digital business card application leveraging NFC technology and QR code scanning for contactless sharing of professional information, featuring instant contact saving, direct calling, social media integration, Google Maps directions, brand identity display, and an image gallery.', image: lookytapImg,
    imageAlt: 'lookytap platform interface',
    technologies: [
      { label: 'React.js', accent: 'primary' },
      { label: 'Node.js', accent: 'primary' },
      { label: 'Supabase', accent: 'primary' },
      { label: 'REST APIs', accent: 'primary' },
      { label: 'NFC', accent: 'secondary' },
    ],
    githubUrl: PROFILE.githubUrl,
    featuredWide: false,
    status: 'done',
    architectureSummary:
      'Designed with a mobile-first responsive interface, integrating NFC technology and QR code scanning with contact management, social media links, location directions, and business image galleries to provide a seamless paperless networking experience.',
  },
];
