export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Education', path: '/education' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Qualities', path: '/qualities' },
  { label: 'Contact', path: '/contact' },
];

export const PROFILE = {
  fullName: 'Muhammad Danny Amsyar bin Mohd Zaidi',
  shortName: 'Danny Amsyar',
  monogram: 'DA',
  title: 'Software Development Student',
  institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
  institutionShort: 'UTeM',
  degree: 'Bachelor of Computer Science (Software Development) with Honours',
  locationHome: 'Melaka, Malaysia',
  locationContact: 'Durian Tunggal, Melaka, Malaysia',
  availability: 'Seeking Software, Full-Stack & Web Developer Internships',
  heroIntro:
    "Hi, I'm Danny Amsyar, a Software Development student at Universiti Teknikal Malaysia Melaka. I'm passionate about building practical software solutions, exploring emerging technologies, and continuously improving my technical abilities through hands-on projects.",
  aboutParagraphs: [
    "Hi, I'm Danny Amsyar. I am a Bachelor of Computer Science (Software Development) with Honours student at Universiti Teknikal Malaysia Melaka (UTeM).",
    'My academic journey has exposed me to various areas of computing, including programming, software engineering, database management, web development, and Internet of Things technologies.',
    'I enjoy exploring how technology can solve practical problems. Through academic projects and independent experimentation, I continuously develop my technical abilities and expand my understanding of software development.',
  ],
  explorationAreas: [
    {
      title: 'Programming & Problem Solving',
      summary: 'Writing structured, maintainable code across C++, Java, Python, Kotlin, and JavaScript.',
    },
    {
      title: 'Software Engineering',
      summary: 'Designing modular systems with clear requirements, workflows, and role-based logic.',
    },
    {
      title: 'Database Management',
      summary: 'Structuring relational data and operational queries using SQL, MySQL, PostgreSQL, and SQLite.',
    },
    {
      title: 'Web Development',
      summary: 'Crafting accessible, responsive interfaces with semantic HTML, CSS, and JavaScript.',
    },
    {
      title: 'Internet of Things (IoT)',
      summary: 'Connecting embedded microcontrollers, sensors, and camera modules with software interfaces.',
    },
  ],
  contact: {
    email: 'dannyzaidi67@gmail.com',
    phone: '0195634800',
    phoneHref: 'tel:0195634800',
    emailHref: 'mailto:dannyzaidi67@gmail.com',
    githubUrl: 'https://github.com/DannyAmsyar21',
    githubHandle: 'DannyAmsyar21',
    rolesOfInterest: [
      'Software Developer Intern',
      'Full-Stack Developer Intern',
      'Web Developer Intern',
    ],
  },
} as const;
