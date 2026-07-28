import {
  FaReact,
  FaNodeJs,
  FaJs,
  FaJava,
  FaGithub,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
} from 'react-icons/fa'
import {
  SiExpress,
  SiMongodb,
  SiMysql,
  SiJsonwebtokens,
} from 'react-icons/si'
import { BsDiagram3 } from 'react-icons/bs'

export const profile = {
  name: 'Nandkishore Kushwah',
  role: 'Full Stack MERN Developer',
  tagline: 'I build fast, scalable products end to end.',
  summary:
    'Full Stack MERN Developer with hands-on experience building production web applications — from RESTful APIs and authentication systems to responsive React interfaces — across internships and live client projects.',
  location: 'India',
  email: 'nandkishorek717@gmail.com',
  phone: '+91 7566045667',
  resumeUrl: '/resume-nandkishore-kushwah.pdf',
  socials: {
    github: 'https://github.com/NKkushwah',
    linkedin: 'https://www.linkedin.com/in/nandkishore-khushwah-475a0629b',
    twitter: '',
    email: 'mailto:nandkishorek717@gmail.com',
  },
}

export const stats = [
  { label: 'Projects Built', value: 3, suffix: '+' },
  { label: 'Internships Completed', value: 2, suffix: '' },
  { label: 'Certifications', value: 2, suffix: '' },
  { label: 'Technologies', value: 12, suffix: '+' },
]

export const skills = [
  { name: 'JavaScript', level: 90, icon: FaJs },
  { name: 'Java', level: 75, icon: FaJava },
  { name: 'React.js', level: 88, icon: FaReact },
  { name: 'Node.js', level: 85, icon: FaNodeJs },
  { name: 'Express.js', level: 84, icon: SiExpress },
  { name: 'MongoDB', level: 82, icon: SiMongodb },
  { name: 'MySQL', level: 78, icon: SiMysql },
  { name: 'REST APIs', level: 85, icon: BsDiagram3 },
  { name: 'JWT Authentication', level: 82, icon: SiJsonwebtokens },
  { name: 'HTML5', level: 92, icon: FaHtml5 },
  { name: 'CSS3', level: 88, icon: FaCss3Alt },
  { name: 'Bootstrap', level: 85, icon: FaBootstrap },
  { name: 'Git & GitHub', level: 85, icon: FaGithub },
]

export const skillCategories = [
  {
    title: 'Frontend',
    items: ['JavaScript', 'React.js', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'MongoDB', 'MySQL'],
  },
  {
    title: 'Core CS & Tools',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'Java', 'Git & GitHub', 'VS Code'],
  },
]

export const certifications = [
  {
    title: 'Salesforce Developer — Basics of Marketing Cloud & CRM',
    year: '2025',
    issuer: 'Salesforce',
  },
  {
    title: 'AWS Cloud Practitioner (Introductory) — Hands-on with EC2, S3, IAM',
    year: '',
    issuer: 'Amazon Web Services',
  },
]

export const education = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science',
    school: 'ITM University, Gwalior',
    score: 'CGPA: 7.5',
    year: 'Expected 2026',
  },
  {
    degree: 'XII (MP Board)',
    school: 'Royal Kids Academy Higher Secondary School, Chinor',
    score: '77%',
    year: '2022',
  },
  {
    degree: 'X (MP Board)',
    school: 'Royal Kids Academy Higher Secondary School, Chinor',
    score: '90%',
    year: '2020',
  },
]

export const experience = [
  {
    year: 'May 2026 — Present',
    role: 'Full Stack Developer',
    company: 'VietWorldGate',
    link: 'https://vietworldgate.com',
    description:
      'Building full-stack web applications end to end using the MERN stack, from RESTful APIs to responsive, user-friendly interfaces.',
    points: [
      'Developed full-stack web applications using MongoDB, Express.js, React.js and Node.js',
      'Built responsive and user-friendly interfaces with React.js',
      'Designed and developed RESTful APIs using Node.js and Express.js',
      'Implemented authentication, authorization and CRUD functionality',
      'Worked on document upload and management features',
      'Collaborated with the team using Git and GitHub',
    ],
  },
  {
    year: 'Nov 2025 — Apr 2026',
    role: 'Full Stack Developer Intern (MERN Stack)',
    company: 'Velchi Technologies Pvt. Ltd. — Project: Fashion Battle',
    link: 'https://fashionbattle.in/seller',
    description:
      'Developed Fashion Battle, a full-stack fashion marketplace web application, using the MERN stack.',
    points: [
      'Designed and implemented responsive UI components using React.js',
      'Built RESTful APIs and handled backend logic using Node.js and Express.js',
      'Integrated MongoDB database for efficient data storage and retrieval',
      'Implemented user authentication and authorization features',
      'Collaborated on debugging, testing and performance optimization',
    ],
  },
  {
    year: 'Jun 2025 — Jul 2025',
    role: 'Full Stack Development Intern',
    company: 'ITM University, Gwalior',
    link: '',
    description:
      'Developed and deployed full-stack applications using the MERN stack as part of a university internship.',
    points: [
      'Developed and deployed full-stack applications using MongoDB, Express.js, React.js and Node.js',
      'Designed and optimized MongoDB queries and integrated backend logic with Express.js APIs',
      'Implemented JWT authentication and secure REST API endpoints',
      'Built responsive React.js frontends with Bootstrap for improved UI/UX',
    ],
  },
]

export const projects = [
  {
    id: 'vietworldgate',
    title: 'VietWorldGate',
    subtitle: 'Full Stack Web Platform (MERN)',
    description:
      'A full-stack web application built with the MERN stack, featuring RESTful APIs, secure authentication and document upload & management functionality.',
    image:
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Responsive React UI',
      'RESTful APIs',
      'Authentication & Authorization',
      'CRUD Functionality',
      'Document Upload & Management',
      'Team Collaboration via Git/GitHub',
    ],
    liveUrl: 'https://vietworldgate.com',
    githubUrl: 'https://github.com/NKkushwah',
    featured: true,
  },
  {
    id: 'fashionbattle',
    title: 'Fashion Battle',
    subtitle: 'Fashion Marketplace — Seller Panel (MERN)',
    description:
      'A full-stack fashion marketplace web application built during an internship at Velchi Technologies, with a dedicated seller panel and secure user authentication.',
    image:
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: [
      'Responsive UI Components',
      'RESTful APIs',
      'User Authentication & Authorization',
      'MongoDB Data Storage',
    ],
    liveUrl: 'https://fashionbattle.in/seller',
    githubUrl: 'https://github.com/NKkushwah',
    featured: true,
  },
]

export const services = [
  {
    title: 'Full Stack Web Development',
    description:
      'End-to-end MERN applications — from database schema and APIs to polished, responsive interfaces.',
    icon: 'code',
  },
  {
    title: 'API Design & Integration',
    description:
      'Secure, well-documented RESTful APIs built with Node.js and Express.js.',
    icon: 'server',
  },
  {
    title: 'Authentication & Security',
    description:
      'JWT-based authentication, authorization and secure session handling for web applications.',
    icon: 'shield',
  },
  {
    title: 'Database Design',
    description:
      'Efficient data modeling and query optimization with MongoDB and MySQL.',
    icon: 'database',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]
