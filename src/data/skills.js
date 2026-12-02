export const profile = {
  name: 'Roshan Kumar',
  role: 'Full Stack Developer (MERN & AI)',
  location: 'Pali / Udaipur, Rajasthan',
  phone: import.meta.env.VITE_CONTACT_PHONE || '',
  phoneFormatted: import.meta.env.VITE_CONTACT_PHONE_FORMATTED || '',
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  github: import.meta.env.VITE_GITHUB_URL || 'https://github.com',
  linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com',
  leetcode: import.meta.env.VITE_LEETCODE_URL || 'https://leetcode.com',
  resumeUrl: '/Roshan_Resume.pdf',
};

export const skillRows = [
  {
    id: 'languages',
    label: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'HTML5', 'CSS3'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    items: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'Redux Toolkit',
      'LangGraph',
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Caching',
    items: ['MongoDB', 'MySQL', 'Redis', 'Drizzle ORM'],
  },
  {
    id: 'tools',
    label: 'Tools & AI',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'Google Gemini API', 'Firebase Auth', 'Zod'],
  },
  {
    id: 'core',
    label: 'Core CS Fundamentals',
    items: ['Data Structures & Algorithms (DSA)', 'OOP', 'DBMS', 'REST APIs', 'Microservices'],
  },
];

export const aboutHighlights = [
  'B.Tech CSE (2023–2027)',
  'MERN Stack + Next.js',
  'LangGraph & Gemini AI',
  'Microservices & Redis',
  'DSA · OOP · DBMS',
];
