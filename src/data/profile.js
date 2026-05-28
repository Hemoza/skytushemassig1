import {
  FiCode,
  FiDatabase,
  FiFigma,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiServer,
  FiSmartphone,
  FiTwitter,
  FiZap
} from 'react-icons/fi';

export const profile = {
  name: 'Hem Oza',
  role: 'Full Stack Developer',
  location: 'India',
  email: 'hello@hemoza.dev',
  intro:
    'I build polished, scalable web products with React, Node.js, clean architecture, and a sharp eye for user experience.',
  bio:
    'I am a developer focused on crafting performant digital products that feel calm, fast, and useful. My work blends front-end craft, backend reliability, product thinking, and accessible interface design.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: FiGithub },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: FiLinkedin },
    { label: 'Twitter', href: 'https://twitter.com/', icon: FiTwitter },
    { label: 'Email', href: 'mailto:hello@hemoza.dev', icon: FiMail }
  ],
  stats: [
    { value: '4+', label: 'Years building' },
    { value: '35+', label: 'Projects shipped' },
    { value: '12', label: 'Happy clients' },
    { value: '99%', label: 'Core Web Vitals focus' }
  ]
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];

export const skills = [
  {
    group: 'Frontend',
    icon: FiCode,
    items: [
      { name: 'React / Vite', level: 94 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'TypeScript', level: 86 },
      { name: 'Accessibility', level: 84 }
    ]
  },
  {
    group: 'Backend',
    icon: FiServer,
    items: [
      { name: 'Node.js', level: 88 },
      { name: 'REST APIs', level: 90 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'Auth & Security', level: 80 }
    ]
  },
  {
    group: 'Tools',
    icon: FiFigma,
    items: [
      { name: 'Git / GitHub', level: 92 },
      { name: 'Figma', level: 78 },
      { name: 'CI/CD', level: 76 },
      { name: 'Testing', level: 81 }
    ]
  }
];

export const projects = [
  {
    title: 'PulseOps Dashboard',
    category: 'Web App',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    description:
      'A real-time SaaS analytics dashboard with role-based access, charts, alerts, and export workflows.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind'],
    live: 'https://example.com',
    github: 'https://github.com/'
  },
  {
    title: 'Marketly Commerce',
    category: 'Ecommerce',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
    description:
      'Premium storefront with cart persistence, checkout states, product filters, and admin inventory tools.',
    stack: ['React', 'Express', 'Stripe', 'MongoDB'],
    live: 'https://example.com',
    github: 'https://github.com/'
  },
  {
    title: 'TaskPilot Mobile',
    category: 'Mobile',
    image:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
    description:
      'Cross-platform productivity app prototype with offline-first task boards and motion-rich interactions.',
    stack: ['React Native', 'Firebase', 'Expo'],
    live: 'https://example.com',
    github: 'https://github.com/'
  },
  {
    title: 'DevFlow API Kit',
    category: 'Backend',
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80',
    description:
      'Reusable API foundation with auth, logging, rate limiting, tests, and deployment-ready configuration.',
    stack: ['Node.js', 'JWT', 'Docker', 'Vitest'],
    live: 'https://example.com',
    github: 'https://github.com/'
  }
];

export const timeline = [
  {
    year: '2025 - Present',
    role: 'Senior Frontend Developer',
    company: 'Independent / Remote',
    detail: 'Leading React builds for SaaS founders with performance budgets, design systems, and fast launch cycles.'
  },
  {
    year: '2023 - 2025',
    role: 'Full Stack Developer',
    company: 'Product Studio',
    detail: 'Built dashboards, ecommerce experiences, API services, and internal tools across multiple client teams.'
  },
  {
    year: '2021 - 2023',
    role: 'Frontend Engineer',
    company: 'Digital Agency',
    detail: 'Delivered responsive websites and web apps with accessible components and polished motion systems.'
  }
];

export const services = [
  {
    title: 'Frontend Engineering',
    icon: FiSmartphone,
    description: 'High-quality React interfaces, component systems, and responsive product experiences.'
  },
  {
    title: 'Backend Systems',
    icon: FiDatabase,
    description: 'Clean APIs, database modeling, authentication flows, and deployment-ready services.'
  },
  {
    title: 'Performance Audits',
    icon: FiZap,
    description: 'Core Web Vitals tuning, bundle optimization, accessibility fixes, and UX polish.'
  },
  {
    title: 'Product Websites',
    icon: FiGlobe,
    description: 'Premium marketing pages, portfolio sites, and conversion-focused landing experiences.'
  }
];

export const testimonials = [
  {
    name: 'Neha Kapoor',
    role: 'Founder, OrbitDesk',
    quote:
      'Hem turned a rough product idea into a fast, elegant dashboard. Communication was crisp and the final build felt genuinely premium.'
  },
  {
    name: 'Rahul Mehta',
    role: 'CTO, ScaleMint',
    quote:
      'The codebase was clean, the UX details were thoughtful, and every delivery felt reliable. Exactly the kind of engineer you want on a serious launch.'
  },
  {
    name: 'Maya Iyer',
    role: 'Design Lead, Northstar Labs',
    quote:
      'He translated our design system into React components with care. The handoff was smooth and the interactions were beautifully restrained.'
  }
];

export const education = [
  'B.Tech in Computer Science',
  'Advanced React Architecture',
  'Cloud Deployment & DevOps Foundations'
];
