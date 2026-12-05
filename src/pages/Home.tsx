import React from 'react';
import { ArrowRight, Code2, Github, GraduationCap, MapPin, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';
import { BotanicalBranchSvg } from '../components/ui/BotanicalMotifs';
import { Button } from '../components/ui/Button';
import { ProfileAvatar } from '../components/ui/ProfileAvatar';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Home.css';

export const Home: React.FC = () => {
  return (
    <div className="section-stack">
      <section className="hero" aria-labelledby="home-hero-heading">
        <div className="hero__lead">
          <div className="hero__status-row">
            <span className="badge badge--primary">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </span>
          </div>

          <div className="hero__name-block">
            <span className="hero__full-name">{PROFILE.fullName}</span>
            <h1 id="home-hero-heading" className="type-hero">
              Building thoughtful software from code to connected hardware.
            </h1>
          </div>

          <p className="hero__intro type-body-lg">{PROFILE.heroIntro}</p>

          <div className="hero__meta-strip">
            <span className="hero__meta-item">
              <Code2 size={16} color="var(--color-primary)" aria-hidden="true" />
              <span>{PROFILE.title}</span>
            </span>
            <span className="hero__meta-item">
              <GraduationCap size={16} color="var(--color-primary)" aria-hidden="true" />
              <span>{PROFILE.institution}</span>
            </span>
            <span className="hero__meta-item">
              <MapPin size={16} color="var(--color-primary)" aria-hidden="true" />
              <span>{PROFILE.locationHome}</span>
            </span>
          </div>

          <div className="hero__actions">
            <Button to="/projects" variant="primary">
              <span>Explore My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="secondary">
              <span>Get In Touch</span>
            </Button>
            <Button
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              aria-label="Visit Danny Amsyar on GitHub"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub</span>
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-label="Editorial identity and software engineering overview">
          <BotanicalBranchSvg className="hero__botanical" />

          <div className="hero__identity-card">
            <ProfileAvatar size="xl" />
            <div className="hero__identity-text">
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>
                {PROFILE.shortName}
              </strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                {PROFILE.degree}
              </span>
              <span className="type-label" style={{ color: 'var(--color-primary)' }}>
                {PROFILE.institutionShort} · {PROFILE.locationHome}
              </span>
            </div>
          </div>

          <div className="hero__code-panel">
            <div className="hero__code-head">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Terminal size={14} aria-hidden="true" />
                <span>developer-profile.ts</span>
              </span>
              <span>UTeM · 2024–Present</span>
            </div>
            <pre className="hero__code-body">
              <code>
                <span className="hero__code-key">const</span> profile = {'{\n'}
                {'  '}focus: [<span className="hero__code-key">'Software Engineering'</span>,{' '}
                <span className="hero__code-key">'Databases'</span>],{'\n'}
                {'  '}domains: [<span className="hero__code-key">'Web'</span>,{' '}
                <span className="hero__code-key">'IoT Hardware'</span>],{'\n'}
                {'  '}location: <span className="hero__code-key">'Melaka, Malaysia'</span>,{'\n'}
                {'  '}internshipInterest: <span className="hero__code-key">'Open'</span>{'\n'}
                {'}'};
              </code>
            </pre>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-projects-heading">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Academic systems, an IoT smart-shelf Final Year Project, and personal software concepts."
          action={
            <Button to="/projects" variant="secondary">
              <span>View All Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          }
        />

        <div className="featured-grid" style={{ marginTop: '1.5rem' }}>
          {PROJECTS.map((project) => (
            <article key={project.slug} className="surface-card surface-card--interactive featured-card">
              <div className="featured-card__top">
                <span className="type-label" style={{ color: 'var(--color-primary)' }}>
                  {project.category}
                </span>
                <h3 className="type-card">{project.shortTitle}</h3>
                <p className="featured-card__desc">
                  {project.description.split('\n')[0]}
                </p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div className="featured-card__tags">
                  {project.technologies
                    ? project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="badge">
                          {tech}
                        </span>
                      ))
                    : project.keyFocus.slice(0, 3).map((focus) => (
                        <span key={focus} className="badge">
                          {focus}
                        </span>
                      ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                    textDecoration: 'none',
                  }}
                >
                  <span>Explore {project.shortTitle}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-preview-heading">
        <SectionHeading
          eyebrow="Technical Exposure"
          title="Skills & Technologies Preview"
          subtitle="Languages, web fundamentals, databases, embedded IoT hardware, and development tools."
          action={
            <Button to="/skills" variant="secondary">
              <span>Explore Full Dashboard</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          }
        />

        <div className="skills-preview-grid" style={{ marginTop: '1.5rem' }}>
          {SKILL_CATEGORIES.map((cat) => (
            <article key={cat.id} className="surface-card skills-preview-item">
              <div className="skills-preview-item__head">
                <span>{cat.title}</span>
              </div>
              <div className="skills-preview-item__chips">
                {cat.items.slice(0, 5).map((item) => (
                  <span key={item.name} className="badge">
                    {item.name}
                  </span>
                ))}
                {cat.items.length > 5 && (
                  <span className="badge badge--primary">+{cat.items.length - 5} more</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
