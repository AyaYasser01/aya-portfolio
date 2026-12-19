/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, projects and experience.
 */

export interface SocialLinks {
  email: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  certifications: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  fullName: string;
  title: string;
  location: string;
  tagline: string;
  photo: string;
  cv: string;
  cvFileName: string;
  openToWork: boolean;
  about: string[];
  languages: { name: string; level: string }[];
  links: SocialLinks;
}

export interface Experience {
  company: string;
  companyFull?: string;
  role: string;
  type: string;
  start: string;
  end: string;
  current: boolean;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  live?: string;
  /** true = placeholder project waiting for real content */
  comingSoon?: boolean;
}

export interface SkillGroup {
  title: string;
  icon: 'frontend' | 'backend' | 'languages' | 'tools';
  skills: string[];
}

export interface Education {
  degree: string;
  school: string;
  start: string;
  end: string;
  location: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export const PROFILE: Profile = {
  firstName: 'Aya',
  lastName: 'Yasser',
  fullName: 'Aya Yasser Mahmoud',
  title: 'Frontend Developer',
  location: 'Cairo, Egypt',
  tagline:
    'I build fast, accessible and beautifully crafted web interfaces with Angular, React and modern CSS.',
  photo: 'assets/aya.jpg',
  cv: 'assets/Aya-Yasser-CV.pdf',
  cvFileName: 'Aya-Yasser-CV.pdf',
  openToWork: true,
  about: [
    "I'm a Frontend Developer and a fresh Computer & Information Systems graduate based in Cairo. I love turning ideas and designs into clean, responsive interfaces that feel fast and look great on every screen.",
    'I work mainly with Angular and React using TypeScript, and style with Tailwind CSS, SASS and Bootstrap. Through the NTI MEAN Stack program I also built full-stack apps with Node.js, Express and MongoDB, so I understand how the frontend talks to the API behind it.',
    "Right now I'm a Frontend Trainee at AfaaqWare, building real features in a team of five — authentication, user management and full CRUD flows — while collaborating through Git, code reviews and resolving merge conflicts. I'm looking for my first full-time role where I can keep learning and ship work people enjoy using.",
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Good' },
  ],
  links: {
    email: 'ayayasser920@gmail.com',
    phoneDisplay: '+20 115 047 8699',
    phoneTel: '+201150478699',
    whatsapp: 'https://wa.me/201150478699',
    linkedin: 'https://www.linkedin.com/in/ayayasser/',
    github: 'https://github.com/AyaYasser01',
    certifications: 'https://www.linkedin.com/in/ayayasser/details/certifications/',
  },
};

export const EXPERIENCE: Experience[] = [
  {
    company: 'AfaaqWare',
    role: 'Frontend Developer Trainee',
    type: 'Training',
    start: 'Dec 2026',
    end: 'Present',
    current: true,
    location: 'Cairo, Egypt',
    summary:
      'Building a production-style web application as part of a 5-developer team, owning frontend features end to end.',
    highlights: [
      'Implemented authentication (login) and a protected admin area.',
      'Built full user management with CRUD operations — add, edit, view and delete users.',
      'Collaborated in a team of 5 using Git & GitHub: feature branches, pull requests and resolving merge conflicts.',
      'Built responsive, reusable UI components with Angular and Bootstrap.',
    ],
    stack: ['Angular', 'TypeScript', 'Bootstrap', 'Git', 'GitHub'],
  },
  {
    company: 'NTI',
    companyFull: 'National Telecommunication Institute (NTI)',
    role: 'MEAN Stack Trainee',
    type: 'Training · 180 hours',
    start: 'Sep 2025',
    end: 'Nov 2025',
    current: false,
    location: 'Cairo, Egypt',
    summary:
      'Completed a 180-hour intensive MEAN Stack program with hands-on experience developing full-stack web applications and real-world projects.',
    highlights: [
      'Developed full-stack applications using JavaScript, TypeScript, Node.js, Express.js, Angular and MongoDB.',
      'Built RESTful APIs and implemented authentication, CRUD operations and file uploads.',
      'Applied form validation, performance optimization and SEO best practices.',
      'Built an e-commerce platform as the final project — browse, display and purchase products.',
    ],
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'headphone',
    title: 'Headphone',
    description:
      'A headphone-focused web application for showcasing various headphones and related accessories.',
    tech: ['React', 'Vite', 'JavaScript'],
    image: 'assets/projects/headphone.jpg',
    github: 'https://github.com/AyaYasser01/Headphone',
    live: 'https://headphone-lac.vercel.app/',
  },
  {
    id: 'gym',
    title: 'GYM',
    description:
      'A fitness-focused web application providing resources, guidance, and motivation for users pursuing their fitness and wellness goals.',
    tech: ['React', 'JavaScript', 'Create React App'],
    image: 'assets/projects/gym.jpg',
    github: 'https://github.com/AyaYasser01/GYM',
    live: 'https://ayayasser01.github.io/GYM/',
  },
  {
    id: 'shopping-online',
    title: 'Shopping Online',
    description:
      'An e-commerce web application offering a diverse range of products for a convenient and user-friendly online shopping experience.',
    tech: ['React', 'JavaScript'],
    image: 'assets/projects/shopping-online.jpg',
    github: 'https://github.com/AyaYasser01/shopping_online',
    live: 'https://ayayasser01.github.io/shopping_online/',
  },
  {
    id: 'jobarouter',
    title: 'JobaRouter',
    description:
      'A career-focused web application designed to help users discover job opportunities and take the next step toward their careers.',
    tech: ['React', 'JavaScript', 'Create React App'],
    image: 'assets/projects/jobarouter.jpg',
    github: 'https://github.com/AyaYasser01/JobaRouter',
    live: 'https://ayayasser01.github.io/JobaRouter/',
  },
  {
    id: 'project-5',
    title: 'Project 5',
    description:
      'A new project currently in progress. Details, source code and a live demo are coming soon.',
    tech: ['Angular', 'TypeScript', 'Bootstrap'],
    image: 'assets/projects/project-5.svg',
    comingSoon: true,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'frontend',
    skills: [
      'Angular',
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'SASS',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
      'jQuery',
    ],
  },
  {
    title: 'Backend',
    icon: 'backend',
    skills: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
  },
  {
    title: 'Languages',
    icon: 'languages',
    skills: ['JavaScript', 'TypeScript', 'C', 'C++'],
  },
  {
    title: 'Tools & Concepts',
    icon: 'tools',
    skills: ['Git', 'GitHub', 'OOP', 'Responsive Design', 'Vite'],
  },
];

export const EDUCATION: Education[] = [
  {
    degree: 'Bachelor of Computer and Information Systems',
    school: 'Higher Institute of Computer and Information Systems',
    start: 'Oct 2022',
    end: 'Jun 2026',
    location: 'Cairo, Egypt',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'MEAN Stack Development',
    issuer: 'National Telecommunication Institute (NTI)',
    date: '2025',
    url: 'https://www.linkedin.com/in/ayayasser/details/certifications/',
  },
  {
    title: 'Frontend Development Training',
    issuer: 'AfaaqWare',
    date: '2027',
    url: 'https://www.linkedin.com/in/ayayasser/details/certifications/',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;
