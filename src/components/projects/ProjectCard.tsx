import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';
import { Button } from '../ui/Button';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';
import './ProjectCard.css';

interface ProjectCardProps {
  project: ProjectItem;
  reversed?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, reversed = false }) => {
  const [expanded, setExpanded] = useState(false);
  const drawerId = `project-quick-details-${project.slug}`;

  const contentBlock = (
    <div className="project-card__content">
      <div>
        <div className="project-card__category">{project.category}</div>
        <h2 className="type-card" style={{ marginTop: '0.3rem' }}>
          {project.title}
        </h2>
      </div>

      <p className="project-card__description type-body">{project.description}</p>

      <div>
        <h3 className="project-card__subheading">Key Focus</h3>
        <ul className="project-card__focus-list">
          {project.keyFocus.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      {project.technologies ? (
        <div>
          <h3 className="project-card__subheading">Technologies</h3>
          <div className="project-card__tags">
            {project.technologies.map((tech) => (
              <span key={tech} className="badge badge--primary">
                {tech}
              </span>
            ))}
          </div>
        </div>
      ) : (
        project.technologyNote && (
          <p className="project-card__tech-note">{project.technologyNote}</p>
        )
      )}

      <div className="project-card__actions">
        <Button to={`/projects/${project.slug}`} variant="primary">
          <span>View Details</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>

        <Button
          variant="secondary"
          aria-expanded={expanded}
          aria-controls={drawerId}
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'Hide Quick Summary' : 'Quick Summary'}</span>
          {expanded ? (
            <ChevronUp size={16} aria-hidden="true" />
          ) : (
            <ChevronDown size={16} aria-hidden="true" />
          )}
        </Button>
      </div>

      {expanded && (
        <div id={drawerId} className="project-card__drawer">
          <p style={{ margin: 0, fontSize: '0.9375rem', color: 'var(--color-text-main)' }}>
            {project.extendedContext}
          </p>
          <div className="project-card__highlights">
            {project.architectureHighlights.map((highlight) => (
              <div key={highlight.label} className="project-card__highlight-item">
                <strong>{highlight.label}:</strong> {highlight.detail}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const visualBlock = (
    <ProjectPreviewVisual kind={project.visualKind} caption={project.mockupCaption} />
  );

  return (
    <article className={`surface-card project-card${reversed ? ' project-card--reversed' : ''}`}>
      {reversed ? (
        <>
          {visualBlock}
          {contentBlock}
        </>
      ) : (
        <>
          {contentBlock}
          {visualBlock}
        </>
      )}
    </article>
  );
};
