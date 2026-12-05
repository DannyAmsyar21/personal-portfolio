import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { PROJECTS, getProjectBySlug } from '../data/projects';
import { ProjectPreviewVisual } from '../components/projects/ProjectPreviewVisual';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import './ProjectDetails.css';

export const ProjectDetails: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="section-stack">
        <SectionHeading
          as="h1"
          eyebrow="Project Not Found"
          title="That project could not be located."
          subtitle="Return to the Projects page to explore RMCS, ShelfSense, and Questism."
        />
        <div>
          <Button to="/projects" variant="primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Projects</span>
          </Button>
        </div>
      </div>
    );
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="section-stack">
      <div className="project-detail-header">
        <div>
          <Button to="/projects" variant="ghost">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All Projects</span>
          </Button>
        </div>

        <SectionHeading
          as="h1"
          eyebrow={project.category}
          title={project.title}
          subtitle={project.extendedContext}
        />
      </div>

      <section className="project-detail-layout" aria-label="Project overview and conceptual preview">
        <div className="surface-card project-detail-panel">
          <div>
            <h2 className="type-card">Overview</h2>
            <p
              className="type-body-lg"
              style={{
                margin: '0.65rem 0 0',
                color: 'var(--color-text-secondary)',
                whiteSpace: 'pre-line',
              }}
            >
              {project.description}
            </p>
          </div>

          <div>
            <h2 className="type-card" style={{ fontSize: '1.15rem' }}>
              Key Technical Focus
            </h2>
            <ul
              style={{
                margin: '0.6rem 0 0',
                paddingLeft: '1.2rem',
                display: 'grid',
                gap: '0.4rem',
              }}
            >
              {project.keyFocus.map((focus) => (
                <li key={focus}>{focus}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-card" style={{ fontSize: '1.15rem' }}>
              Technologies
            </h2>
            {project.technologies ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.65rem' }}>
                {project.technologies.map((tech) => (
                  <span key={tech} className="badge badge--primary">
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <p
                style={{
                  margin: '0.65rem 0 0',
                  padding: '0.75rem 0.9rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px dashed var(--color-border-strong)',
                  backgroundColor: 'var(--color-bg-subtle)',
                  color: 'var(--color-text-secondary)',
                  fontSize: '0.9375rem',
                }}
              >
                {project.technologyNote}
              </p>
            )}
          </div>
        </div>

        <ProjectPreviewVisual kind={project.visualKind} caption={project.mockupCaption} />
      </section>

      <section aria-labelledby="architecture-highlights-heading">
        <h2 id="architecture-highlights-heading" className="type-section" style={{ fontSize: '1.65rem' }}>
          Core System Highlights
        </h2>
        <div className="project-detail-highlights" style={{ marginTop: '1rem' }}>
          {project.architectureHighlights.map((item) => (
            <article key={item.label} className="surface-card project-detail-highlight">
              <h3 className="type-card" style={{ fontSize: '1.1rem' }}>
                {item.label}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9375rem', color: 'var(--color-text-secondary)' }}>
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="project-detail-nav">
        <Button to="/projects" variant="secondary">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>All Projects</span>
        </Button>

        <Button to={`/projects/${nextProject.slug}`} variant="primary">
          <span>Next: {nextProject.shortTitle}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
};
