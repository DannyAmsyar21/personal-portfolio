import React from 'react';
import { Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import type { SkillCategory } from '../../data/skills';
import './SkillCategoryCard.css';

interface SkillCategoryCardProps {
  category: SkillCategory;
  wide?: boolean;
}

const ICONS = {
  code: Code2,
  globe: Globe,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
};

function getSkillMonogram(name: string): string {
  const custom: Record<string, string> = {
    'C++': 'C+',
    Java: 'Jv',
    Python: 'Py',
    Kotlin: 'Kt',
    JavaScript: 'JS',
    HTML: 'HT',
    CSS: 'CS',
    SQL: 'SQ',
    PostgreSQL: 'PG',
    SQLite: 'SL',
    Arduino: 'Ar',
    ESP32: 'E3',
    'Embedded C/C++': 'EC',
    'Visual Studio Code': 'VS',
    'Visual Studio': 'V+',
    GitHub: 'GH',
    'Arduino IDE': 'AI',
    Figma: 'Fg',
    'Android Studio': 'AS',
    PlatformIO: 'PI',
    Wokwi: 'Wk',
    Eclipse: 'Ec',
    RStudio: 'RS',
    Jira: 'Jr',
    'PostgreSQL tools': 'PG',
    'Notepad++': 'N+',
  };

  return custom[name] ?? name.slice(0, 2).toUpperCase();
}

export const SkillCategoryCard: React.FC<SkillCategoryCardProps> = ({
  category,
  wide = false,
}) => {
  const Icon = ICONS[category.iconName];

  return (
    <section
      className={`surface-card skill-cat-card${wide ? ' skill-cat-card--wide' : ''}`}
      aria-labelledby={`skill-cat-${category.id}`}
    >
      <div className="skill-cat-card__head">
        <div className="skill-cat-card__title-wrap">
          <div className="skill-cat-card__icon" aria-hidden="true">
            <Icon size={20} />
          </div>
          <h2 id={`skill-cat-${category.id}`} className="type-card">
            {category.title}
          </h2>
        </div>
        <span className="skill-cat-card__count">{category.items.length} items</span>
      </div>

      <p className="skill-cat-card__desc">{category.description}</p>

      <div className="skill-cat-card__grid">
        {category.items.map((item) => (
          <div key={item.name} className="skill-chip">
            <span className="skill-chip__monogram" aria-hidden="true">
              {getSkillMonogram(item.name)}
            </span>
            <span className="skill-chip__text">
              <span className="skill-chip__name">{item.name}</span>
              {item.context && <span className="skill-chip__context">{item.context}</span>}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
