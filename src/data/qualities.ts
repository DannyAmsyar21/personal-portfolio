export interface QualityItem {
  id: string;
  title: string;
  quote: string;
  application: string;
  iconName: 'compass' | 'puzzle' | 'sprout' | 'layers' | 'users';
}

export const PERSONAL_QUALITIES: QualityItem[] = [
  {
    id: 'analytical-thinking',
    title: 'Analytical Thinking',
    quote: 'Approaching problems logically and evaluating possible solutions.',
    application:
      'Whether designing a relational schema or debugging sensor readings, I examine requirements systematically before deciding on an implementation path.',
    iconName: 'compass',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    quote: 'Breaking technical challenges into manageable steps.',
    application:
      'Complex systems become approachable when decomposed into smaller testable units—from isolating hardware wiring issues to verifying individual software modules.',
    iconName: 'puzzle',
  },
  {
    id: 'continuous-learning',
    title: 'Continuous Learning',
    quote: 'Actively exploring new technologies and development techniques.',
    application:
      'Through university coursework and independent experimentation, I regularly pick up new languages, tools, and engineering practices to strengthen my craft.',
    iconName: 'sprout',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    quote: 'Willingness to work with different tools, technologies, and environments.',
    application:
      'Moving between C++ database applications, embedded ESP32 firmware, and web interfaces has taught me to adjust quickly to unfamiliar stacks and constraints.',
    iconName: 'layers',
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    quote: 'Contributing ideas and working towards shared project objectives.',
    application:
      'I value clear communication, organised task coordination, and constructive teamwork so everyone on a project can move forward reliably.',
    iconName: 'users',
  },
];

export const QUALITIES_CLOSING_STATEMENT =
  'I am committed to continuous technical and personal development—treating every project, coursework challenge, and collaborative opportunity as a step towards becoming a more thoughtful and dependable software developer.';
