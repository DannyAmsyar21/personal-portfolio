import React from 'react';
import './SectionHeading.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  action?: React.ReactNode;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  as = 'h2',
  action,
}) => {
  const HeadingTag = as;
  const titleClass = as === 'h1' ? 'type-hero' : 'type-section';

  return (
    <div className={action ? 'section-heading section-heading--row' : 'section-heading'}>
      <div className="section-heading__main">
        <span className="eyebrow">{eyebrow}</span>
        <HeadingTag className={titleClass}>{title}</HeadingTag>
        {subtitle && <p className="section-heading__subtitle type-body-lg">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};
