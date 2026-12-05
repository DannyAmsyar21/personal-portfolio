import React from 'react';
import { PROJECTS } from '../data/projects';
import { ProjectCard } from '../components/projects/ProjectCard';
import { SectionHeading } from '../components/ui/SectionHeading';

export const Projects: React.FC = () => {
  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="Software & IoT Work"
        title="Projects Showcase"
        subtitle="Three core projects spanning database-backed management systems, IoT smart-shelf hardware integration, and gamified productivity concepts. Visuals shown are representative conceptual mockups."
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </div>
  );
};
