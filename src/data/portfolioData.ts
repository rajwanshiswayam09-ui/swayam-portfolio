export interface SkillItem {
  name: string;
  percentage: number;
  iconType: 'figma' | 'html' | 'css' | 'js' | 'wordpress' | 'bootstrap' | 'photoshop' | 'react' | 'seo' | 'gemini';
  color: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  linkText?: string;
  category: string;
}

export interface WorkProject {
  id: string;
  title: string;
  category: 'UI/UX' | 'Web Design' | 'Front-End' | 'Branding';
  tagline: string;
  description: string;
  imageTheme: string;
  liveUrl: string;
  tags: string[];
  metrics?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location?: string;
  description: string;
  isCurrent?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  company: string;
  role: string;
  category: string;
  quote: string;
  avatarUrl: string;
  rating: number;
}

export interface BlogItem {
  id: string;
  title: string;
  date: string;
  commentsCount: number;
  category: string;
  readTime: string;
  summary: string;
  badgeType: 'TUTORIAL' | 'TIPS' | 'DESIGN' | 'CODE';
}

export const PERSONAL_INFO = {
  name: 'Swayam Rajwanshi',
  firstName: 'Swayam',
  rolePrefix: 'I am',
  title: 'UI/UX Designer + Web Developer',
  headline: 'UI/UX Designer + \nWeb Developer',
  email: 'rajwanshiswayam@gmail.com',
  altEmail: 'rajwanshiswayam09@gmail.com',
  phone: '+91 98161 88083',
  phoneRaw: '+919816188083',
  location: 'Solan, Himachal Pradesh, India',
  officeLocation: 'RGB Web Tech, Chandigarh, India',
  aboutBrief: 'I break down complex user experience problems to create integrity-focused solutions that connect millions of people through clean design and responsive code.',
  profileImage: '/assets/profile.jpg',
  socialLinks: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    dribbble: 'https://dribbble.com'
  }
};

export const HERO_STATS = [
  {
    value: '1+',
    label: 'Years of Experience'
  },
  {
    value: '6+',
    label: 'Projects Completed'
  },
  {
    value: '100%',
    label: 'Client Satisfaction'
  },
  {
    value: '10+',
    label: 'Design & Code Skills'
  }
];

export const QUALITY_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'UI/UX & Interface Design',
    description: 'I break down complex user experience problems to create integrity-focused solutions that connect users through intuitive wireframes, Figma prototypes, and design systems.',
    category: 'UI/UX'
  },
  {
    number: '02',
    title: 'Web Design',
    description: 'Crafting visually stunning, modern, and responsive website layouts optimized for desktop, tablet, and mobile with deliberate typography and clean spacing.',
    category: 'Web Design'
  },
  {
    number: '03',
    title: 'Front-End Development',
    description: 'Converting interfaces into pixel-perfect, accessible, and responsive code using semantic HTML5, modern CSS3, Flexbox/Grid, Bootstrap, and JavaScript.',
    category: 'Development'
  },
  {
    number: '04',
    title: 'Website & SEO Optimization',
    description: 'Tuning page load speeds, Core Web Vitals, and implementing structured JSON-LD schema with technical on-page SEO to drive organic visibility.',
    category: 'Optimization'
  }
];

export const RECENT_WORKS: WorkProject[] = [
  {
    id: 'rgb-webtech',
    title: 'RGB Web Tech',
    category: 'Web Design',
    tagline: 'Agency & Digital Marketing Platform',
    description: 'Full corporate redesign focusing on service discovery, clean hierarchy, interactive showcases, and high-performance front-end execution.',
    imageTheme: 'agency',
    liveUrl: 'https://www.rgbwebtech.com/?utm_source=chatgpt.com',
    tags: ['UI/UX Design', 'Front-End', 'SEO'],
    metrics: 'Core Web Vitals 95+'
  },
  {
    id: 'all-success-path',
    title: 'All Success Path',
    category: 'UI/UX',
    tagline: 'Top Colleges & Career Discovery Portal',
    description: 'Comprehensive educational portal engineered for frictionless exam lookup, high-readability catalog grids, and responsive search filters.',
    imageTheme: 'portal',
    liveUrl: 'https://www.allsuccesspath.com/?utm_source=chatgpt.com',
    tags: ['Information Architecture', 'Figma', 'UI/UX'],
    metrics: '10K+ Monthly Students'
  },
  {
    id: 'fitness-goal-4u',
    title: 'Fitness Goal 4U',
    category: 'Front-End',
    tagline: 'Health & Transformational Fitness Platform',
    description: 'Mobile-first wellness experience with responsive workout cards, trainer inquiry flows, and lightning-fast asset loading.',
    imageTheme: 'mobile',
    liveUrl: 'https://www.fitnessgoal4u.com/?utm_source=chatgpt.com',
    tags: ['Mobile-First', 'CSS Grid', 'Conversion UX'],
    metrics: '100% Touch Friendly'
  },
  {
    id: 'web-jeevan',
    title: 'Web Jeevan',
    category: 'Branding',
    tagline: 'SaaS Tools & Digital Business Hub',
    description: 'Modern software tools marketplace featuring intuitive comparison tables, modular component systems, and clear pricing tiers.',
    imageTheme: 'saas',
    liveUrl: 'https://www.webjeevan.com/?utm_source=chatgpt.com',
    tags: ['SaaS UI/UX', 'Component Tokens', 'Design System'],
    metrics: '40% Higher Conversion'
  },
  {
    id: 'vedaayan',
    title: 'Vedaayan',
    category: 'Web Design',
    tagline: 'Vedic Astrology & Editorial Insights Portal',
    description: 'Harmonious content-first editorial experience featuring high-comfort typography for long-form astrological readings and daily horoscopes.',
    imageTheme: 'editorial',
    liveUrl: 'https://www.vedaayan.com/?utm_source=chatgpt.com',
    tags: ['Editorial UI', 'Typography', 'WordPress'],
    metrics: '3.5x Reading Duration'
  },
  {
    id: 'a1-true-jobs',
    title: 'A1 True Jobs',
    category: 'Front-End',
    tagline: 'Recruitment & Job Search Portal',
    description: 'Clean employment portal connecting job seekers with hiring companies through structured listings, location filters, and swift application forms.',
    imageTheme: 'job',
    liveUrl: 'https://www.a1truejobs.com/?utm_source=chatgpt.com',
    tags: ['Portal UX', 'Form Validation', 'Responsive'],
    metrics: 'Fast 1-Click Apply'
  }
];

export const EXPERIENCES: TimelineItem[] = [
  {
    id: 'exp-1',
    period: '2026 - Present',
    role: 'JUNIOR UI/UX DESIGNER & FRONT-END DEVELOPER',
    company: 'RGB Web Tech, Chandigarh',
    description: 'Designing intuitive user interfaces in Figma and developing production web applications with HTML5, CSS3, Bootstrap, and JavaScript across live client platforms.',
    isCurrent: true
  },
  {
    id: 'exp-2',
    period: '2026 - 2026',
    role: 'UI/UX DESIGN INTERN',
    company: 'RGB Web Tech, Chandigarh',
    description: 'Crafted low & high fidelity interactive wireframes, conducted usability heuristic evaluations, and supported front-end engineering teams with responsive layouts.'
  },
  {
    id: 'exp-3',
    period: '2024 - 2025',
    role: 'FREELANCE UI DESIGNER',
    company: 'Self-Employed & Client Work',
    description: 'Delivered bespoke web interfaces, landing pages, and responsive WordPress customizations for startups and local business clients.'
  }
];

export const EDUCATION: TimelineItem[] = [
  {
    id: 'edu-1',
    period: '2023 - 2026',
    role: 'BACHELOR OF COMPUTER APPLICATIONS (BCA)',
    company: 'Shoolini Institute of Life Sciences and Business Management',
    description: 'Comprehensive degree in Computer Applications, Database Management, Web Engineering, and Object-Oriented Software Design.'
  },
  {
    id: 'edu-2',
    period: '2023 - 2024',
    role: 'ADVANCED UI/UX & FIGMA COURSE',
    company: 'Design & Interaction Systems Academy',
    description: 'In-depth specialization in Design Thinking, UX Research, Wireframing, Auto-Layout Design Systems, and Prototyping.'
  },
  {
    id: 'edu-3',
    period: '2022 - 2023',
    role: 'FRONT-END WEB DEVELOPMENT CERTIFICATION',
    company: 'Web Standards & Responsive Systems',
    description: 'Mastery of semantic HTML5, modern CSS3 Flexbox/Grid architectures, JavaScript DOM manipulation, and cross-browser performance.'
  }
];

export const SKILLS_LIST: SkillItem[] = [
  {
    name: 'Figma',
    percentage: 95,
    iconType: 'figma',
    color: '#F24E1E'
  },
  {
    name: 'HTML5 & CSS3',
    percentage: 92,
    iconType: 'html',
    color: '#E34F26'
  },
  {
    name: 'JavaScript',
    percentage: 80,
    iconType: 'js',
    color: '#F7DF1E'
  },
  {
    name: 'WordPress',
    percentage: 85,
    iconType: 'wordpress',
    color: '#21759B'
  },
  {
    name: 'Bootstrap',
    percentage: 88,
    iconType: 'bootstrap',
    color: '#7952B3'
  },
  {
    name: 'Photoshop',
    percentage: 85,
    iconType: 'photoshop',
    color: '#31A8FF'
  },
  {
    name: 'React',
    percentage: 75,
    iconType: 'react',
    color: '#61DAFB'
  },
  {
    name: 'SEO & Web Vitals',
    percentage: 90,
    iconType: 'seo',
    color: '#00C49F'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    clientName: 'Brandon Fraser',
    company: 'Cosmic Sport & Media',
    role: 'Senior Project Manager',
    category: 'REAL ESTATE & PORTAL',
    quote: 'Swayam is a professional designer who really helps our business by providing high-quality UX and clean, pixel-perfect frontend layouts.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't-2',
    clientName: 'Tim Bailey',
    company: 'Theme Junction',
    role: 'SEO & Technical Specialist',
    category: 'AGENCY PLATFORMS',
    quote: 'Working with Swayam was seamless. He converted our complex wireframes into responsive, fast-loading pages that look gorgeous on all mobile devices.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5
  },
  {
    id: 't-3',
    clientName: 'Aarav Sharma',
    company: 'Digital Nexus Labs',
    role: 'Lead Product Strategist',
    category: 'SAAS INTERFACES',
    quote: 'Outstanding eye for modern purple gradients, typography hierarchy, and clean micro-interactions. Delivered our project ahead of schedule.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5
  }
];

export const RECENT_BLOGS: BlogItem[] = [
  {
    id: 'blog-1',
    title: 'Top 10 UI/UX Principles for High-Converting Modern Websites',
    date: 'Oct 01, 2026',
    commentsCount: 3,
    category: 'UI/UX Design',
    readTime: '5 min read',
    summary: 'Discover how spatial rhythm, typographic scale, and purposeful contrast create unforgettable digital user journeys.',
    badgeType: 'TUTORIAL'
  },
  {
    id: 'blog-2',
    title: 'Mastering Responsive Layouts with CSS Grid and Modern Flexbox',
    date: 'Nov 01, 2026',
    commentsCount: 5,
    category: 'Front-End Code',
    readTime: '6 min read',
    summary: 'A deep dive into fluid clamp() calculations, responsive breakpoints, and eliminating layout shift in production.',
    badgeType: 'TIPS'
  },
  {
    id: 'blog-3',
    title: 'How to Build Accessible Design Systems in Figma and Code',
    date: 'Dec 01, 2026',
    commentsCount: 4,
    category: 'Design Systems',
    readTime: '4 min read',
    summary: 'Bridging the gap between Figma design tokens and semantic front-end CSS variables for consistent team handoffs.',
    badgeType: 'DESIGN'
  }
];
