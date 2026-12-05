import React from 'react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Button } from '../components/ui/Button';
import { ProfileAvatar } from '../components/ui/ProfileAvatar';
import { SectionHeading } from '../components/ui/SectionHeading';
import './About.css';

export const About: React.FC = () => {
  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="About Me"
        title="Software development grounded in practical problem-solving."
        subtitle="Academic background, software engineering interests, and areas of technical exploration at Universiti Teknikal Malaysia Melaka (UTeM)."
      />

      <section className="about-grid" aria-label="Personal introduction and profile overview">
        <div className="surface-card about-story">
          {PROFILE.aboutParagraphs.map((paragraph, index) => (
            <p key={index} className="about-story__paragraph type-body-lg">
              {paragraph}
            </p>
          ))}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.5rem' }}>
            <Button
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <Github size={17} aria-hidden="true" />
              <span>GitHub Profile</span>
              <ExternalLink size={14} aria-hidden="true" />
            </Button>
            <Button to="/education" variant="secondary">
              <span>View Academic Timeline</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </div>

        <aside className="surface-card about-aside" aria-label="Academic and identity snapshot">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <ProfileAvatar />
            <div>
              <h2 className="type-card" style={{ fontSize: '1.15rem' }}>
                {PROFILE.shortName}
              </h2>
              <p style={{ margin: '0.15rem 0 0', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                {PROFILE.title}
              </p>
            </div>
          </div>

          <ul className="about-aside__list">
            <li className="about-aside__item">
              <span className="type-label" style={{ color: 'var(--color-text-secondary)' }}>
                Full Name
              </span>
              <strong style={{ fontSize: '0.9375rem' }}>{PROFILE.fullName}</strong>
            </li>
            <li className="about-aside__item">
              <span className="type-label" style={{ color: 'var(--color-text-secondary)' }}>
                Current Programme
              </span>
              <strong style={{ fontSize: '0.9375rem' }}>{PROFILE.degree}</strong>
            </li>
            <li className="about-aside__item">
              <span className="type-label" style={{ color: 'var(--color-text-secondary)' }}>
                Institution
              </span>
              <strong style={{ fontSize: '0.9375rem' }}>{PROFILE.institution}</strong>
            </li>
            <li className="about-aside__item">
              <span className="type-label" style={{ color: 'var(--color-text-secondary)' }}>
                Location
              </span>
              <strong style={{ fontSize: '0.9375rem' }}>{PROFILE.locationHome}</strong>
            </li>
          </ul>
        </aside>
      </section>

      <section aria-labelledby="exploration-heading">
        <SectionHeading
          eyebrow="Technical Direction"
          title="Areas of Technical Exploration"
          subtitle="Domains I engage with through coursework, independent experimentation, and hands-on projects."
        />

        <div className="about-exploration-grid" style={{ marginTop: '1.5rem' }}>
          {PROFILE.explorationAreas.map((area, index) => (
            <article key={area.title} className="surface-card about-exploration-card">
              <span className="about-exploration-card__step">
                0{index + 1}
              </span>
              <h3 className="type-card" style={{ fontSize: '1.15rem' }}>
                {area.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9375rem', color: 'var(--color-text-secondary)' }}>
                {area.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
