export interface EducationEntry {
  id: string;
  institution: string;
  shortLabel: string;
  period: string;
  programme?: string;
  description: string;
  achievement?: string;
  isCurrent: boolean;
  highlights: string[];
}

export const EDUCATION_HISTORY: EducationEntry[] = [
  {
    id: 'smss',
    institution: 'Sekolah Menengah Sains Setiu',
    shortLabel: 'Secondary Education',
    period: '2018–2022',
    programme: 'Science Stream',
    description:
      'Completed secondary education in the Science Stream, developing a foundation in scientific principles, mathematics, and analytical thinking.',
    achievement: '4A+, 3A, 2A−',
    isCurrent: false,
    highlights: ['Science Stream', 'Mathematics & Sciences', 'Analytical Foundation'],
  },
  {
    id: 'kmkph',
    institution: 'Kolej Matrikulasi Kejuruteraan Pahang (KMKPh)',
    shortLabel: 'Matriculation',
    period: '2023–2024',
    programme: 'Basic Engineering Programme',
    description:
      'Completed the Basic Engineering programme, gaining exposure to Physics, Mathematics, Chemistry, and fundamental concepts across Civil, Mechanical, Electrical, and Electronics Engineering.',
    achievement: 'CGPA 3.33',
    isCurrent: false,
    highlights: [
      'Physics, Mathematics & Chemistry',
      'Civil & Mechanical Fundamentals',
      'Electrical & Electronics Concepts',
    ],
  },
  {
    id: 'utem',
    institution: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    shortLabel: 'Current Institution',
    period: '2024–Present',
    programme: 'Bachelor of Computer Science (Software Development) with Honours',
    description:
      "Currently pursuing a Bachelor's Degree in Computer Science (Software Development) with Honours, developing skills in software engineering, programming, database management, and application development.",
    isCurrent: true,
    highlights: [
      'Software Engineering',
      'Programming & Data Structures',
      'Database Management',
      'Application & Web Development',
    ],
  },
];
