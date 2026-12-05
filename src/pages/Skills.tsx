import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SkillCategoryCard } from '../components/ui/SkillCategoryCard';
import './Skills.css';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="Capabilities"
        title="Skills & Technologies"
        subtitle="An honest overview of the programming languages, web technologies, databases, hardware platforms, and development tools I have worked with across coursework and projects."
      />

      <div className="skills-filter-bar" role="group" aria-label="Filter skills by category">
        <button
          type="button"
          className={`skills-filter-btn${selectedCategory === 'all' ? ' skills-filter-btn--active' : ''}`}
          onClick={() => setSelectedCategory('all')}
          aria-pressed={selectedCategory === 'all'}
        >
          All Categories ({SKILL_CATEGORIES.length})
        </button>
        {SKILL_CATEGORIES.map((category) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              className={`skills-filter-btn${active ? ' skills-filter-btn--active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
              aria-pressed={active}
            >
              {category.title}
            </button>
          );
        })}
      </div>

      <div className="skills-dashboard-grid">
        {visibleCategories.map((category) => (
          <SkillCategoryCard
            key={category.id}
            category={category}
            wide={selectedCategory !== 'all' || category.id === 'tools'}
          />
        ))}
      </div>
    </div>
  );
};
