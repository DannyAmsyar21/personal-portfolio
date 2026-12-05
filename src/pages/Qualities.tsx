import React from 'react';
import { ArrowRight, Compass, Layers, Puzzle, Sprout, Users } from 'lucide-react';
import { PERSONAL_QUALITIES, QUALITIES_CLOSING_STATEMENT } from '../data/qualities';
import { BotanicalBranchSvg } from '../components/ui/BotanicalMotifs';
import { Button } from '../components/ui/Button';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Qualities.css';

const QUALITY_ICONS = {
  compass: Compass,
  puzzle: Puzzle,
  sprout: Sprout,
  layers: Layers,
  users: Users,
};

export const Qualities: React.FC = () => {
  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="Working Approach"
        title="Personal Qualities"
        subtitle="How I approach engineering problems, adapt across tools, and collaborate within software development teams."
      />

      <section className="qualities-bento" aria-label="Core personal qualities">
        {PERSONAL_QUALITIES.map((quality, index) => {
          const Icon = QUALITY_ICONS[quality.iconName];
          const isFeatured = index < 2;

          return (
            <article
              key={quality.id}
              className={`surface-card quality-card${isFeatured ? ' quality-card--featured' : ''}`}
            >
              <div className="quality-card__header">
                <div className="quality-card__icon" aria-hidden="true">
                  <Icon size={21} />
                </div>
                <span className="quality-card__index">0{index + 1}</span>
              </div>

              <h2 className="type-card">{quality.title}</h2>
              <p className="quality-card__quote">&ldquo;{quality.quote}&rdquo;</p>
              <p className="quality-card__body">{quality.application}</p>
            </article>
          );
        })}
      </section>

      <section className="surface-card qualities-closing" aria-label="Commitment to growth">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <span className="eyebrow">Continuous Growth</span>
          <p className="type-body-lg" style={{ margin: 0, maxWidth: '64ch' }}>
            {QUALITIES_CLOSING_STATEMENT}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <Button to="/projects" variant="primary">
              <span>See Qualities in Action</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
            <Button to="/contact" variant="secondary">
              <span>Connect With Me</span>
            </Button>
          </div>
        </div>
        <BotanicalBranchSvg className="qualities-closing__motif" />
      </section>
    </div>
  );
};
