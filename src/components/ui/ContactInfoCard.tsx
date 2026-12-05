import React from 'react';
import { Briefcase, ExternalLink, Github, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import './ContactInfoCard.css';

export const ContactInfoCard: React.FC = () => {
  return (
    <aside className="surface-card contact-info-card" aria-label="Direct contact information">
      <div>
        <span className="eyebrow">Direct Channels</span>
        <h2 className="type-card" style={{ marginTop: '0.45rem' }}>
          Contact Information
        </h2>
      </div>

      <ul className="contact-info-list">
        <li className="contact-info-item">
          <div className="contact-info-item__icon" aria-hidden="true">
            <Mail size={18} />
          </div>
          <div>
            <div className="contact-info-item__label">Email</div>
            <a href={PROFILE.contact.emailHref} className="contact-info-item__link">
              {PROFILE.contact.email}
            </a>
          </div>
        </li>

        <li className="contact-info-item">
          <div className="contact-info-item__icon" aria-hidden="true">
            <Phone size={18} />
          </div>
          <div>
            <div className="contact-info-item__label">Phone</div>
            <a href={PROFILE.contact.phoneHref} className="contact-info-item__link">
              {PROFILE.contact.phone}
            </a>
          </div>
        </li>

        <li className="contact-info-item">
          <div className="contact-info-item__icon" aria-hidden="true">
            <Github size={18} />
          </div>
          <div>
            <div className="contact-info-item__label">GitHub</div>
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-info-item__link"
            >
              <span>github.com/{PROFILE.contact.githubHandle}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </li>

        <li className="contact-info-item">
          <div className="contact-info-item__icon" aria-hidden="true">
            <MapPin size={18} />
          </div>
          <div>
            <div className="contact-info-item__label">Location</div>
            <div className="contact-info-item__value">{PROFILE.locationContact}</div>
          </div>
        </li>
      </ul>

      <div className="contact-roles">
        <div
          className="type-label"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          <Briefcase size={15} aria-hidden="true" />
          <span>Roles of Interest</span>
        </div>
        <div className="contact-roles__list">
          {PROFILE.contact.rolesOfInterest.map((role) => (
            <span key={role} className="badge badge--primary">
              {role}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
};
