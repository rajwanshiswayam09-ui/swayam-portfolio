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
  coverImage: string;
  imageTheme?: string;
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
    github: 'https://github.com/rajwanshiswayam09-ui',
    linkedin: 'https://www.linkedin.com/in/swayam-rajwanshi-b835b5348/',
    twitter: 'https://x.com/rajwanshiswayam'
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
    id: 'all-success-path',
    title: 'All Success Path',
    category: 'UI/UX',
    tagline: 'Calm Academic Workspace & 80+ Tools',
    description: 'One calm workspace for planning, calculating, creating and understanding — built for every learner and educator with 80+ focused academic tools.',
    coverImage: '/images/projects/allsuccesspath.webp',
    imageTheme: 'portal',
    liveUrl: 'https://www.allsuccesspath.com',
    tags: ['Academic UI', 'Study Workspace', 'UI/UX'],
    metrics: '80+ Academic Tools'
  },
  {
    id: 'rgb-webtech',
    title: 'RGB Web Tech',
    category: 'Web Design',
    tagline: 'Design, Development & Marketing Solutions',
    description: 'Full-service digital transformation platform with expert website design, responsive development services, and tailored online marketing solutions.',
    coverImage: '/images/projects/rgbwebtech.webp',
    imageTheme: 'agency',
    liveUrl: 'https://www.rgbwebtech.com',
    tags: ['UI/UX Design', 'Front-End', 'SEO'],
    metrics: 'Full-Stack Services'
  },
  {
    id: 'a1-true-jobs',
    title: 'A1 True Jobs',
    category: 'Front-End',
    tagline: 'AI Tools for Jobseekers & Employers',
    description: 'Smarter AI platform empowering jobseekers and employers with 106 focused hiring tools, instant AI resume builder, and streamlined career applications.',
    coverImage: '/images/projects/a1truejobs.webp',
    imageTheme: 'job',
    liveUrl: 'https://www.a1truejobs.com',
    tags: ['AI Career Tools', 'Resume Builder', 'Responsive'],
    metrics: '106 AI Hiring Tools'
  },
  {
    id: 'fitness-goal-4u',
    title: 'Fitness Goal 4U',
    category: 'Front-End',
    tagline: 'Fitness Calculators & Wellness Tools',
    description: 'Comprehensive fitness toolkit with 40 interactive calculators for body measurements, calorie estimation, nutrition tracking, cardio, and workout plans.',
    coverImage: '/images/projects/fitnessgoal4u.webp',
    imageTheme: 'mobile',
    liveUrl: 'https://www.fitnessgoal4u.com',
    tags: ['Fitness Toolkit', 'Calculators', 'Mobile-First'],
    metrics: '40 Free Tools'
  },
  {
    id: 'web-jeevan',
    title: 'Web Jeevan',
    category: 'Branding',
    tagline: 'SaaS & Software Tools for Business',
    description: 'Customer support, engagement, and marketing automation software suite designed to enhance communication, build customer loyalty, and scale business operations.',
    coverImage: '/images/projects/webjeevan.webp',
    imageTheme: 'saas',
    liveUrl: 'https://www.webjeevan.com',
    tags: ['SaaS Suite', 'Business Automation', 'Marketing'],
    metrics: 'Business Growth Hub'
  },
  {
    id: 'vedaayan',
    title: 'Vedaayan',
    category: 'Web Design',
    tagline: 'Astrology, Horoscope & Planet Remedies',
    description: 'Modern Vedic astrology and horoscope portal offering deep celestial insights, tarot interpretations, palmistry guides, and customized planetary remedies.',
    coverImage: '/images/projects/vedaayan.webp',
    imageTheme: 'editorial',
    liveUrl: 'https://www.vedaayan.com',
    tags: ['Daily Celestial Insights', 'Editorial', 'Astrology Portal'],
    metrics: 'Daily Insights'
  },
  {
    id: 'app-jeevan',
    title: 'App Jeevan',
    category: 'Front-End',
    tagline: 'Mobile App Showcase & Digital Hub',
    description: 'Modern application discovery platform with dynamic showcase cards, mobile prototype interactions, and fast asset delivery.',
    coverImage: '/images/projects/appjeevan.webp',
    imageTheme: 'mobile',
    liveUrl: 'https://www.appjeevan.com',
    tags: ['App Showcase', 'Front-End', 'Responsive'],
    metrics: 'Cross-Device Ready'
  },
  {
    id: 'arni-sun',
    title: 'Arni Sun',
    category: 'Web Design',
    tagline: 'Corporate & Clean Energy Showcase',
    description: 'Sustainable energy enterprise platform featuring structured service portfolios, quote inquiry funnels, and high-impact brand visual language.',
    coverImage: '/images/projects/arnisun.webp',
    imageTheme: 'agency',
    liveUrl: 'https://www.arnisun.com',
    tags: ['Corporate UI', 'Web Design', 'SEO'],
    metrics: 'Enterprise Ready'
  },
  {
    id: 'web-x-sky',
    title: 'Web X Sky',
    category: 'UI/UX',
    tagline: 'Creative Digital Agency Platform',
    description: 'Modern digital agency platform engineered with dynamic project showcases, client quote estimators, and high-contrast dark aesthetics.',
    coverImage: '/images/projects/webxsky.webp',
    imageTheme: 'portal',
    liveUrl: 'https://www.webxsky.com',
    tags: ['UI/UX Design', 'Front-End', 'Performance'],
    metrics: 'Modern Dark UI'
  },
  {
    id: 'app-sky-star',
    title: 'App Sky Star',
    category: 'UI/UX',
    tagline: 'Mobile App Discovery & Studio',
    description: 'Digital product studio showcase highlighting cross-platform application design, mobile prototype previews, and case studies.',
    coverImage: '/images/projects/appskystar.webp',
    imageTheme: 'mobile',
    liveUrl: 'https://www.appskystar.com',
    tags: ['App UI/UX', 'Figma', 'Prototyping'],
    metrics: 'Interactive Demos'
  },
  {
    id: 'digital-sky-star',
    title: 'Digital Sky Star',
    category: 'Branding',
    tagline: 'Growth Marketing & Branding Portal',
    description: 'Digital marketing & brand consultancy hub featuring campaign analytics matrices, modular service tiers, and conversion-optimized pages.',
    coverImage: '/images/projects/digitalskystar.webp',
    imageTheme: 'saas',
    liveUrl: 'https://www.digitalskystar.com',
    tags: ['Growth UX', 'Branding', 'Conversion Rate'],
    metrics: 'High ROI Funnel'
  },
  {
    id: 'tech-sky-star',
    title: 'Tech Sky Star',
    category: 'Front-End',
    tagline: 'Enterprise Tech & IT Solutions Portal',
    description: 'Enterprise IT solutions platform showcasing cloud infrastructure capabilities, tech stack catalogs, and consultation workflows.',
    coverImage: '/images/projects/techskystar.webp',
    imageTheme: 'saas',
    liveUrl: 'https://www.techskystar.com',
    tags: ['Enterprise UI', 'Front-End', 'Web Architecture'],
    metrics: 'Enterprise Scalability'
  },
  {
    id: 'web-sky-star',
    title: 'Web Sky Star',
    category: 'Web Design',
    tagline: 'Web Studio & Creative Design Hub',
    description: 'Creative web studio platform delivering bespoke design frameworks, responsive client showcases, and modern search engine optimization.',
    coverImage: '/images/projects/webskystar.webp',
    imageTheme: 'agency',
    liveUrl: 'https://www.webskystar.com',
    tags: ['Web Design', 'Responsive Layout', 'Technical SEO'],
    metrics: 'SEO Optimized'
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
