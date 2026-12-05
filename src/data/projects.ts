export type ProjectVisualKind = 'rmcs' | 'shelfsense' | 'questism';

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  visualKind: ProjectVisualKind;
  description: string;
  extendedContext: string;
  technologies: string[] | null;
  technologyNote?: string;
  keyFocus: string[];
  mockupCaption: string;
  architectureHighlights: {
    label: string;
    detail: string;
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'rmcs',
    title: 'Recycling Material Coordination System (RMCS)',
    shortTitle: 'RMCS',
    category: 'Academic Project | C++ | MySQL',
    visualKind: 'rmcs',
    description:
      'Recycling Material Coordination System (RMCS) is a management system developed using C++ and MySQL. It features role-based access control to manage recycling material collections, contributors, exports, and operational reports.',
    extendedContext:
      'Built as an academic software engineering and database integration project, RMCS centralises operational records for recycling coordination—connecting C++ application logic directly to a structured MySQL relational schema.',
    technologies: ['C++', 'MySQL'],
    keyFocus: [
      'Management system development',
      'Database integration',
      'Role-based access control',
      'Operational record management',
    ],
    mockupCaption:
      'Representative conceptual interface illustrating relational tables, role-based permissions, and collection records.',
    architectureHighlights: [
      {
        label: 'Access Control',
        detail: 'Separates user permissions so operational actions match assigned roles.',
      },
      {
        label: 'Relational Storage',
        detail: 'Stores contributors, material collections, and export records in MySQL tables.',
      },
      {
        label: 'Reporting Output',
        detail: 'Organises operational logs into structured summaries for review and tracking.',
      },
    ],
  },
  {
    slug: 'shelfsense',
    title: 'ShelfSense – IoT Smart Shelf',
    shortTitle: 'ShelfSense',
    category: 'Final Year Project | Internet of Things',
    visualKind: 'shelfsense',
    description:
      'ShelfSense is an IoT-based smart shelf system designed to help retailers monitor inventory levels and manage product expiry dates. The system integrates weight sensors and camera-based barcode/QR code scanning to improve inventory visibility and support more efficient stock management.',
    extendedContext:
      'Developed as a Final Year Project exploring practical IoT hardware-software integration, ShelfSense pairs physical shelf sensing with automated item identification so retail stock and expiry status can be tracked continuously.',
    technologies: [
      'Arduino',
      'ESP32-CAM',
      'Embedded C/C++',
      'Weight sensors',
      'HX711',
      'Barcode/QR code scanning',
      'Web technologies',
    ],
    keyFocus: [
      'IoT hardware integration',
      'Sensor-based inventory monitoring',
      'Camera-based product identification',
      'Inventory management',
      'Expiry-date tracking',
    ],
    mockupCaption:
      'Representative conceptual diagram showing load-cell sensing, ESP32-CAM scan flow, and shelf stock telemetry.',
    architectureHighlights: [
      {
        label: 'Weight Sensing Pipeline',
        detail: 'Reads physical shelf load changes via weight sensors and HX711 amplifier modules.',
      },
      {
        label: 'Visual Identification',
        detail: 'Uses ESP32-CAM barcode/QR code scanning to associate items with expiry records.',
      },
      {
        label: 'Retail Monitoring View',
        detail: 'Surfaces stock levels and approaching expiry alerts through web technologies.',
      },
    ],
  },
  {
    slug: 'questism',
    title: 'Questism – Gamified Productivity Web App',
    shortTitle: 'Questism',
    category: 'Personal Software Project | Web Development',
    visualKind: 'questism',
    description:
      'Questism is a gamified personal productivity web application designed to turn personal goals into achievable quests. It helps users organise their tasks, track progress, and develop skills through an engaging progression system featuring experience points (XP), levels, and skill mastery tracking.\n\nBy combining productivity tools with RPG-inspired elements, Questism aims to make personal growth more structured, motivating, and rewarding.',
    extendedContext:
      'Conceived as a personal web software project focused on human motivation and task organisation, Questism frames everyday goals as structured quests tied to skill mastery and measurable progression.',
    technologies: null,
    technologyNote:
      'Implementation stack is intentionally omitted here because specific frameworks are not yet finalised.',
    keyFocus: [
      'Task management',
      'Gamification',
      'XP and progression systems',
      'Level tracking',
      'Skill mastery tracking',
      'User engagement',
    ],
    mockupCaption:
      'Representative conceptual preview illustrating quest cards, XP progression, and skill mastery indicators.',
    architectureHighlights: [
      {
        label: 'Quest Structuring',
        detail: 'Converts personal goals and daily tasks into clear, completable quest objectives.',
      },
      {
        label: 'XP & Level Loop',
        detail: 'Awards experience points upon task completion to visualise steady progress over time.',
      },
      {
        label: 'Skill Mastery Tree',
        detail: 'Connects completed quests to individual skill tracks to encourage balanced growth.',
      },
    ],
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
