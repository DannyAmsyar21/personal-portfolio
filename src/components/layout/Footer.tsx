import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Mail, MapPin, Phone } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { MonogramMark } from '../ui/BotanicalMotifs';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__brand-row">
              <MonogramMark size="sm" />
              <div>
                <div className="site-footer__name">{PROFILE.fullName}</div>
                <div className="type-label" style={{ color: 'var(--color-text-secondary)' }}>
                  {PROFILE.title} · {PROFILE.institutionShort}
                </div>
              </div>
            </div>
            <p className="site-footer__summary">
              {PROFILE.degree} student based in {PROFILE.locationHome}, focused on practical
              software engineering, databases, web development, and IoT systems.
            </p>
          </div>

          <div>
            <h2 className="site-footer__heading">Pages</h2>
            <ul className="site-footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="site-footer__heading">Connect</h2>
            <ul className="site-footer__list">
              <li>
                <a href={PROFILE.contact.emailHref} className="site-footer__link">
                  <Mail size={15} aria-hidden="true" />
                  <span>{PROFILE.contact.email}</span>
                </a>
              </li>
              <li>
                <a href={PROFILE.contact.phoneHref} className="site-footer__link">
                  <Phone size={15} aria-hidden="true" />
                  <span>{PROFILE.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__link"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>github.com/{PROFILE.contact.githubHandle}</span>
                </a>
              </li>
              <li className="site-footer__link" style={{ color: 'var(--color-text-secondary)' }}>
                <MapPin size={15} aria-hidden="true" />
                <span>{PROFILE.locationContact}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>{PROFILE.fullName}</span>
          <span>{PROFILE.institution}</span>
        </div>
      </div>
    </footer>
  );
};
