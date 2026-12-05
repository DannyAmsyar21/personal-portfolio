import React from 'react';
import { EDUCATION_HISTORY } from '../data/education';
import { SectionHeading } from '../components/ui/SectionHeading';
import { TimelineEntryCard } from '../components/ui/TimelineEntryCard';

export const Education: React.FC = () => {
  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="Academic Journey"
        title="Education Timeline"
        subtitle="A chronological record of my academic progression from secondary science studies to my current honours degree in Software Development at UTeM."
      />

      <section aria-label="Chronological education timeline">
        {EDUCATION_HISTORY.map((entry, index) => (
          <TimelineEntryCard
            key={entry.id}
            entry={entry}
            isLast={index === EDUCATION_HISTORY.length - 1}
          />
        ))}
      </section>
    </div>
  );
};
