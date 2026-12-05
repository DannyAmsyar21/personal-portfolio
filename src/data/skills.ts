export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: 'code' | 'globe' | 'database' | 'cpu' | 'wrench';
  items: {
    name: string;
    context?: string;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description:
      'Core languages used across academic coursework, problem-solving exercises, and system implementation.',
    iconName: 'code',
    items: [
      { name: 'C++', context: 'Systems & RMCS' },
      { name: 'Java', context: 'Object-oriented programming' },
      { name: 'Python', context: 'Scripting & prototyping' },
      { name: 'Kotlin', context: 'Mobile application coursework' },
      { name: 'JavaScript', context: 'Interactive web logic' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    description:
      'Foundational front-end technologies for structuring accessible content, styling interfaces, and handling client interactions.',
    iconName: 'globe',
    items: [
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Responsive layout & theming' },
      { name: 'JavaScript', context: 'DOM & interface behaviour' },
    ],
  },
  {
    id: 'databases',
    title: 'Database Technologies',
    description:
      'Relational database querying, schema modelling, and data persistence across desktop and application workflows.',
    iconName: 'database',
    items: [
      { name: 'SQL', context: 'Queries & schema design' },
      { name: 'PostgreSQL', context: 'Relational database systems' },
      { name: 'SQLite', context: 'Lightweight embedded storage' },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & IoT',
    description:
      'Microcontroller programming, sensor interfacing, and hardware simulation for connected smart-device solutions.',
    iconName: 'cpu',
    items: [
      { name: 'Arduino', context: 'Microcontroller prototyping' },
      { name: 'ESP32', context: 'Connected IoT & camera modules' },
      { name: 'Embedded C/C++', context: 'Firmware & sensor logic' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    description:
      'Editors, IDEs, version control, UI design, hardware simulators, and planning software used across coursework and projects.',
    iconName: 'wrench',
    items: [
      { name: 'Visual Studio Code' },
      { name: 'Visual Studio' },
      { name: 'GitHub' },
      { name: 'Arduino IDE' },
      { name: 'Figma' },
      { name: 'Android Studio' },
      { name: 'PlatformIO' },
      { name: 'Wokwi' },
      { name: 'Eclipse' },
      { name: 'RStudio' },
      { name: 'Jira' },
      { name: 'PostgreSQL tools' },
      { name: 'Notepad++' },
    ],
  },
];
