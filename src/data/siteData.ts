export type ServiceStatus = 'published' | 'draft';
export type ProjectCategory =
  | 'Websites'
  | 'Applications'
  | 'AI Projects'
  | 'Business Solutions'
  | 'Academic Projects';
export type ProjectStatus = 'Completed' | 'Internal Product' | 'Prototype' | 'Ongoing';
export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Discussion'
  | 'Quotation Sent'
  | 'Approved'
  | 'In Progress'
  | 'Completed';

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  shortDesc: string;
  description: string;
  subServices: string[];
  features: string[];
  benefits: string[];
  technologies: string[];
  iconName: 'Globe' | 'Smartphone' | 'Code2' | 'Briefcase' | 'GraduationCap' | 'BrainCircuit';
  status: ServiceStatus;
  displayOrder: number;
  imageUrl?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  thumbnailUrl?: string;
  gallery: string[];
  liveUrl?: string;
  githubUrl?: string;
  projectStatus: ProjectStatus;
  completionDate?: string;
  highlights: string[];
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceRequired: string;
  budget: string;
  description: string;
  status: EnquiryStatus;
  adminNotes: string;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  organization: string;
  testimonial: string;
  imageUrl?: string;
  approvalStatus: 'approved' | 'pending' | 'rejected';
  createdAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  description: string;
  imageUrl?: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
    email?: string;
  };
  displayOrder: number;
}

export interface SiteSettings {
  heroHeadline: string;
  heroSubheading: string;
  aboutIntro: string;
  aboutStory: string;
  mission: string;
  vision: string;
  contactEmail: string;
  phone: string;
  whatsappNumber: string;
  officeAddress: string;
  seoTitle: string;
  seoDescription: string;
}

export const BRAND_INFO = {
  name: 'EXITO CREATORS',
  tagline: 'Create. Collaborate. Succeed.',
  philosophy: 'Transforming ideas into innovative digital solutions.',
  socials: [
    { name: 'LinkedIn', href: 'https://linkedin.com' },
    { name: 'GitHub', href: 'https://github.com' },
    { name: 'Instagram', href: 'https://instagram.com' },
    { name: 'X', href: 'https://x.com' },
  ],
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroHeadline: 'Ideas Into Digital Reality.',
  heroSubheading:
    'We design, develop and deliver innovative digital experiences that help businesses, startups and individuals turn their ideas into impactful technology solutions.',
  aboutIntro:
    'EXITO CREATORS is a technology-driven creative team focused on delivering innovative digital solutions through modern web development, application development and artificial intelligence.',
  aboutStory:
    'Born from a shared passion for technology and creative problem-solving, EXITO CREATORS brings together dedicated builders who turn ambitious concepts into structured, reliable software, web platforms, and AI-assisted tools.',
  mission:
    'To provide innovative, accessible and reliable digital solutions that help businesses and individuals achieve their goals through technology.',
  vision:
    'To become a trusted digital technology partner recognized for creativity, innovation and meaningful technological solutions.',
  contactEmail: 'exitocreator@gmail.com',
  phone: '+91 80568 34130',
  whatsappNumber: '918056834130',
  officeAddress: 'Coimbatore, Tamil Nadu, India',
  seoTitle: 'EXITO CREATORS | Create. Collaborate. Succeed.',
  seoDescription:
    'EXITO CREATORS provides website development, application development, freelancing, business software solutions, academic projects, and AI-powered technology solutions.',
};

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'svc-web',
    title: 'Website Development',
    slug: 'website-development',
    shortDesc: 'Business websites, portfolios, e-commerce stores, and custom web apps engineered for speed and clarity.',
    description:
      'We build responsive, SEO-ready websites tailored to establish your digital authority and convert visitors into clients.',
    subServices: [
      'Business websites',
      'Portfolio websites',
      'E-commerce websites',
      'Landing pages',
      'Custom web applications',
      'Website redesign',
      'Website maintenance',
    ],
    features: ['Mobile-First Responsive UI', 'SEO & Metadata Architecture', 'Fast Asset Loading', 'Clean Maintainable Code'],
    benefits: ['Stronger brand credibility', 'Higher search visibility', 'Seamless cross-device experience'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'Node.js'],
    iconName: 'Globe',
    status: 'published',
    displayOrder: 1,
  },
  {
    id: 'svc-app',
    title: 'Application Development',
    slug: 'application-development',
    shortDesc: 'Android, web, and custom management applications designed around real operational workflows.',
    description:
      'End-to-end engineering of reliable applications with intuitive UI/UX and scalable backend data layers.',
    subServices: [
      'Android applications',
      'Web applications',
      'Business applications',
      'Custom management systems',
      'Application UI/UX development',
    ],
    features: ['Role-Based Access Control', 'Real-Time Data Sync', 'Modular Component Architecture', 'Intuitive Navigation'],
    benefits: ['Streamlined daily operations', 'Centralized data access', 'Scalable foundation for growth'],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Firebase'],
    iconName: 'Smartphone',
    status: 'published',
    displayOrder: 2,
  },
  {
    id: 'svc-freelance',
    title: 'Freelancing Services',
    slug: 'freelancing-services',
    shortDesc: 'Dedicated frontend, backend, UI/UX, and database integration support for teams and founders.',
    description:
      'Flexible, reliable technical execution when you need specialized engineering or ongoing maintenance without full-time overhead.',
    subServices: [
      'Frontend development',
      'Backend development',
      'UI/UX design',
      'Database integration',
      'Website maintenance',
      'Technical support',
    ],
    features: ['Clear Milestone Delivery', 'Clean Git Workflows', 'API & Database Wiring', 'Responsive Support'],
    benefits: ['Faster product shipping', 'Cost-effective flexibility', 'Direct developer communication'],
    technologies: ['JavaScript', 'TypeScript', 'React', 'Express.js', 'MongoDB', 'GitHub'],
    iconName: 'Code2',
    status: 'published',
    displayOrder: 3,
  },
  {
    id: 'svc-business',
    title: 'Business Projects',
    slug: 'business-projects',
    shortDesc: 'Custom management systems, workflow automation, inventory tools, and executive dashboards.',
    description:
      'Purpose-built business software that eliminates manual bottlenecks and gives teams clear operational visibility.',
    subServices: [
      'Business management systems',
      'Workflow automation',
      'Custom software',
      'Inventory management',
      'Employee management',
      'Business dashboards',
    ],
    features: ['Automated Reporting', 'Inventory & Staff Tracking', 'Secure Authentication', 'Custom Analytics Views'],
    benefits: ['Reduced manual errors', 'Better resource tracking', 'Actionable operational insights'],
    technologies: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase'],
    iconName: 'Briefcase',
    status: 'published',
    displayOrder: 4,
  },
  {
    id: 'svc-academic',
    title: 'School & College Projects',
    slug: 'school-college-projects',
    shortDesc: 'Guided academic, final-year, AI/ML, and web application projects with clear documentation.',
    description:
      'Educational project development and technical guidance designed to support genuine student learning, understanding, and confident demonstrations.',
    subServices: [
      'Academic project development',
      'Final-year project assistance',
      'AI and ML projects',
      'Web application projects',
      'Technical documentation',
      'Project demonstrations',
      'Development guidance',
    ],
    features: ['Clean Commented Source Code', 'Architecture Explanations', 'Demo-Ready Builds', 'Documentation Support'],
    benefits: ['Deep conceptual understanding', 'Hands-on technical clarity', 'Confident viva & demo readiness'],
    technologies: ['Python', 'React', 'JavaScript', 'Firebase', 'MongoDB', 'AI & ML'],
    iconName: 'GraduationCap',
    status: 'published',
    displayOrder: 5,
  },
  {
    id: 'svc-ai',
    title: 'AI Technologies',
    slug: 'ai-technologies',
    shortDesc: 'AI-powered web apps, custom chatbots, machine learning integration, and intelligent automation.',
    description:
      'Practical artificial intelligence solutions that automate repetitive work, surface insights, and elevate user interactions.',
    subServices: [
      'AI-powered web applications',
      'AI chatbot development',
      'Machine learning integration',
      'Intelligent automation',
      'AI-based business solutions',
      'Data-driven applications',
    ],
    features: ['Conversational Assistants', 'Document & Data Intelligence', 'Automated Pipelines', 'Python & ML APIs'],
    benefits: ['24/7 smart assistance', 'Faster decision making', 'Modern competitive edge'],
    technologies: ['Python', 'AI & ML', 'TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    iconName: 'BrainCircuit',
    status: 'published',
    displayOrder: 6,
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-vault-iq',
    title: 'Vault IQ',
    slug: 'vault-iq',
    category: 'AI Projects',
    description:
      'An intelligent digital vault and smart information management platform designed for organized, secure access and streamlined workflows.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'AI Indexing'],
    gallery: [],
    projectStatus: 'Completed',
    completionDate: '2026-06-15',
    highlights: [
      'Structured categorization and intelligent retrieval interface',
      'Clean dark-mode UI built for distraction-free daily use',
      'Modular, scalable component architecture',
    ],
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-harish',
    name: 'HARISH KUMAR M',
    designation: 'Manager',
    description:
      'Leads project planning, client collaboration, and full-stack digital delivery at EXITO CREATORS.',
    socialLinks: {
      email: 'exitocreator@gmail.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
    displayOrder: 1,
  },
  {
    id: 'team-senthil',
    name: 'SENTHIL KUMARAN M',
    designation: 'Team Member',
    description:
      'Contributes to software engineering, web application architecture, and technical implementation.',
    socialLinks: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
    displayOrder: 2,
  },
  {
    id: 'team-sriram',
    name: 'SRIRAM R',
    designation: 'Team Member',
    description:
      'Focused on creative development, UI/UX execution, and building reliable digital experiences.',
    socialLinks: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
    displayOrder: 3,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Innovative Thinking',
    description: 'Fresh, creative approaches to solving real digital and operational challenges.',
  },
  {
    title: 'Modern Technologies',
    description: 'Built with proven, contemporary frameworks like React, TypeScript, Node.js, Python, and Supabase.',
  },
  {
    title: 'Customized Solutions',
    description: 'Every project is tailored to your exact requirements rather than forced into rigid templates.',
  },
  {
    title: 'User-Focused Development',
    description: 'Clean interfaces, intuitive navigation, and responsive layouts across mobile and desktop.',
  },
  {
    title: 'Reliable Communication',
    description: 'Transparent milestone updates and direct collaboration from initial discovery to launch.',
  },
  {
    title: 'Continuous Improvement',
    description: 'Ongoing refinement, clean code standards, and dependable post-launch support.',
  },
];

export const TECHNOLOGIES_LIST = [
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Language' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'Python', category: 'Backend & AI' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Supabase', category: 'BaaS & Auth' },
  { name: 'Firebase', category: 'Cloud' },
  { name: 'Git', category: 'Version Control' },
  { name: 'GitHub', category: 'Collaboration' },
  { name: 'AI & Machine Learning', category: 'Intelligence' },
];

export const WORKING_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand Requirements',
    description: 'We listen to your goals, scope, target users, and functional needs.',
  },
  {
    step: '02',
    title: 'Planning & Strategy',
    description: 'We define the architecture, database schema, milestones, and tech stack.',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description: 'We craft clean wireframes, visual hierarchy, and interactive user flows.',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Clean, modular frontend, backend, and AI integration engineered with care.',
  },
  {
    step: '05',
    title: 'Testing & Quality Assurance',
    description: 'Cross-device responsiveness, validation, security checks, and bug fixes.',
  },
  {
    step: '06',
    title: 'Deployment & Support',
    description: 'Production launch, documentation handover, and ongoing technical support.',
  },
];

export const CORE_VALUES = [
  'Innovation',
  'Creativity',
  'Integrity',
  'Collaboration',
  'Quality',
  'Customer Satisfaction',
  'Continuous Learning',
];

export const ENQUIRY_STATUS_FLOW: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Discussion',
  'Quotation Sent',
  'Approved',
  'In Progress',
  'Completed',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Websites',
  'Applications',
  'AI Projects',
  'Business Solutions',
  'Academic Projects',
];
