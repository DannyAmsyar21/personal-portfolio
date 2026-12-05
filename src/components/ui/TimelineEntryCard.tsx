import React from 'react';
import { Award, BookOpen, GraduationCap } from 'lucide-react';
import type { EducationEntry } from '../../data/education';
import './TimelineEntryCard.css';

interface TimelineEntryCardProps {
  entry: EducationEntry;
  isLast: boolean;
}

export const TimelineEntryCard: React.FC<TimelineEntryCardProps> = ({ entry, isLast }) => {
  return (
    <article className="timeline-entry">
      <div className="timeline-entry__rail" aria-hidden="true">
        <div
          className={`timeline-entry__marker${
            entry.isCurrent ? ' timeline-entry__marker--current' : ''
          }`}
        >
          {entry.isCurrent ? (
            <GraduationCap size={18} />
          ) : (
            <BookOpen size={16} />
          )}
        </div>
        {!isLast && <div className="timeline-entry__line" />}
      </div>

      <div
        className={`surface-card timeline-entry__card${
          entry.isCurrent ? ' timeline-entry__card--current' : ''
        }`}
      >
        <div className="timeline-entry__top">
          <span className="timeline-entry__period">{entry.period}</span>
          <span className={entry.isCurrent ? 'badge badge--accent' : 'badge'}>
            {entry.shortLabel}
          </span>
        </div>

        <div>
          <h2 className="type-card">{entry.institution}</h2>
          {entry.programme && (
            <p className="timeline-entry__programme" style={{ marginTop: '0.25rem' }}>
              {entry.programme}
            </p>
          )}
        </div>

        <p className="timeline-entry__desc type-body">{entry.description}</p>

        <div className="timeline-entry__footer">
          <div className="timeline-entry__highlights">
            {entry.highlights.map((item) => (
              <span key={item} className="badge">
                {item}
              </span>
            ))}
          </div>

          {entry.achievement && (
            <span className="badge badge--primary">
              <Award size={14} aria-hidden="true" />
              <span>{entry.achievement}</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
