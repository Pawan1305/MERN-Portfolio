export const personalInfo = {
  name: 'Pawan',
  title: 'Software Developer (Full Stack)',
  email: 'pawan.punnu.k@gmail.com',
  phone: '+91-7206384197',
  location: 'Noida, Uttar Pradesh, India',
  linkedin: 'https://linkedin.com/in/pawan1305',
  github: 'https://github.com/Pawan1305',
  portfolio: 'https://pawan1305.github.io/My-Portfolio/',
  about1:
    'Passionate Full Stack Developer with 2+ years of experience building high-performance, scalable web applications. Specializing in the MERN stack, RESTful API design, and AI/ML integration.',
  about2:
    'Currently at EC-Council, I architect backend systems serving 100K+ concurrent users with sub-200ms latency. I thrive on tackling complex engineering challenges — from phishing simulation platforms to AI-powered threat intelligence systems.',
};

export const stats = [
  { number: '2+', label: 'Years Experience' },
  { number: '100K+', label: 'Users Served' },
  { number: '200+', label: 'Students Mentored' },
  { number: '99.9%', label: 'Uptime Delivered' },
];

export const skills = [
  {
    category: 'Languages',
    icon: '⌨️',
    items: ['JavaScript (ES6+)', 'TypeScript', 'C/C++', 'SQL'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    items: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Bootstrap', 'Responsive Design'],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'Microservices', 'Sequelize', 'GenAI', 'Agentic AI'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    items: ['MongoDB', 'MSSQL', 'Redis', 'Elasticsearch', 'BigQuery'],
  },
  {
    category: 'Cloud / DevOps',
    icon: '☁️',
    items: ['AWS', 'Docker', 'CI/CD', 'GitHub Actions'],
  },
];

export const experiences = [
  {
    id: 1,
    company: 'EC-Council',
    role: 'Software Developer (Backend)',
    duration: 'July 2024 – Present',
    location: 'Noida, Uttar Pradesh',
    type: 'Full-time',
    initials: 'EC',
    color: '#06b6d4',
    points: [
      'Architected RESTful APIs supporting <strong>100K+ concurrent users</strong> with sub-200ms latency, improving throughput by <strong>40%</strong>',
      'Engineered phishing simulation platform for <strong>1L+ users</strong>, integrating USB baiting and ransomware awareness modules',
      'Led on-premise deployments for multiple clients with <strong>99.9% uptime</strong>',
    ],
  },
//   {
//     id: 2,
//     company: 'BrandSek IT Solutions',
//     role: 'Software Engineer (Backend)',
//     duration: 'Aug 2023 – Jun 2024',
//     location: 'Remote',
//     type: 'Full-time',
//     initials: 'BS',
//     color: '#8b5cf6',
//     points: [
//       'Built AI-powered attack surface monitoring platform processing threat intelligence from Surface and Dark Web',
//       'Integrated ML models for real-time vulnerability detection with <strong>95% accuracy</strong>, reducing false positives by <strong>35%</strong>',
//       'Elasticsearch log aggregation, improving incident response time by <strong>70%</strong>',
//     ],
//   },
  {
    id: 3,
    company: 'Coding Ninjas',
    role: 'Teaching Assistant (MERN Stack)',
    duration: 'Aug 2024 – Nov 2024',
    location: 'Remote',
    type: 'Part-time',
    initials: 'CN',
    color: '#f59e0b',
    points: [
      'Mentored <strong>200+ students</strong> in full-stack development, conducting code reviews and debugging sessions for MERN projects',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Phishing Simulation & Cyber Awareness Platform',
    description:
      'Enterprise-grade platform simulating real-world phishing attacks for security awareness training. Serves 1L+ users across 10+ enterprise deployments with USB baiting & ransomware modules.',
    tech: ['Node.js', 'Express.js', 'MSSQL', 'MongoDB', 'React.js'],
    link: 'https://ciso.eccouncil.org/phishing-solutions/',
    year: '2024',
    highlights: ['1L+ concurrent users', '10+ enterprise clients', '60% query optimization'],
    category: 'Enterprise',
    icon: '🛡️',
  },
  {
    id: 2,
    title: 'AI-Powered Attack Surface Monitoring',
    description:
      'Scalable threat intelligence platform processing 100K+ daily threat assessments. Integrated predictive AI modules for automated vulnerability prioritization and dark web monitoring.',
    tech: ['MERN Stack', 'Elasticsearch', 'Redis', 'Docker', 'Python ML'],
    link: 'https://brandsek.com/',
    year: '2023–24',
    highlights: ['100K+ daily assessments', '95% detection accuracy', '80% workload reduction'],
    category: 'AI / Security',
    icon: '🤖',
  },
  {
    id: 3,
    title: 'Corporate Website – MJP Consultancy',
    description:
      'High-performance responsive corporate website with modern React architecture, code splitting, and lazy loading achieving a 95+ Google Lighthouse score.',
    tech: ['React.js', 'CSS3', 'Responsive Design', 'Performance Optimization'],
    link: 'https://mjp.alliancetechconsultancy.com/',
    year: '2024',
    highlights: ['95+ Lighthouse score', 'Fully responsive', 'SEO optimized'],
    category: 'Web',
    icon: '🌐',
  },
  {
    id: 4,
    title: 'BusyBuy E-Commerce Platform',
    description:
      'Full-stack shopping application with JWT authentication, Redux state management, product filtering, cart management, and a seamless checkout experience.',
    tech: ['React.js', 'Redux', 'Node.js', 'MongoDB', 'JWT'],
    link: 'https://tangerine-gingersnap-3c8b63.netlify.app/',
    year: '2023',
    highlights: ['JWT auth', 'Redux state management', 'Full CRUD'],
    category: 'Full Stack',
    icon: '🛒',
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications',
    university: 'Guru Jambheshwar University of Science and Technology',
    duration: '2024 – 2026',
    location: 'Hisar, Haryana',
    grade: 'A+',
    icon: '🎓',
  },
];

export const certifications = [
  { title: 'Full Stack Web Development (Frontend & Backend)', issuer: 'Coding Ninjas', icon: '💻' },
  { title: 'Advanced React Development', issuer: 'Coding Ninjas', icon: '⚛️' },
  { title: 'Generative AI', issuer: 'Simplilearn', icon: '🤖' },
  { title: 'MERN Stack Teaching Assistant', issuer: 'Coding Ninjas • 200+ students', icon: '👨‍🏫' },
  { title: 'INSPIRE Scholar', issuer: '2021', icon: '🏆' },
];
