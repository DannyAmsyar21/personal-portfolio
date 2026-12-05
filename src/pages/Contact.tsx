import React, { useState } from 'react';
import { Check, Copy, Info, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { Button } from '../components/ui/Button';
import { ContactInfoCard } from '../components/ui/ContactInfoCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import './Contact.css';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject for your message.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setPreparedMailto(null);
      return;
    }

    const bodyLines = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(bodyLines)}`;

    setPreparedMailto(mailtoUrl);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div className="section-stack">
      <SectionHeading
        as="h1"
        eyebrow="Get In Touch"
        title="Contact & Internship Inquiries"
        subtitle="Open to conversations with recruiters, internship coordinators, and fellow developers regarding Software, Full-Stack, and Web Developer Intern opportunities."
      />

      <section className="contact-grid" aria-label="Contact details and message composer">
        <ContactInfoCard />

        <div className="surface-card contact-form-card">
          <div>
            <span className="eyebrow">Message Composer</span>
            <h2 className="type-card" style={{ marginTop: '0.45rem' }}>
              Send a Message
            </h2>
            <p style={{ margin: '0.35rem 0 0', fontSize: '0.9375rem', color: 'var(--color-text-secondary)' }}>
              This static portfolio does not use a backend mail server. Submitting the form validates
              your message and prepares a pre-filled email draft via your mail app.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__row">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="form-input"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                />
                {errors.name && (
                  <p id="contact-name-error" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="form-input"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                />
                {errors.email && (
                  <p id="contact-email-error" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                className="form-input"
                value={values.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Internship inquiry or project collaboration"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="form-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="form-textarea"
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Share details about the role, timeline, or collaboration idea..."
              />
              {errors.message && (
                <p id="contact-message-error" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Button type="submit" variant="primary">
                <Send size={16} aria-hidden="true" />
                <span>Prepare Email Draft</span>
              </Button>
              <Button type="button" variant="secondary" onClick={handleCopyEmail}>
                {copiedEmail ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </Button>
            </div>
          </form>

          {preparedMailto && (
            <div className="contact-notice" role="status" aria-live="polite">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                <Info size={18} color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                <span>
                  Your message passed validation. Because no backend email service is connected on
                  this static site, nothing was transmitted automatically—use the button below to
                  open your email client with the draft pre-filled.
                </span>
              </div>
              <div>
                <Button href={preparedMailto} variant="primary">
                  <Mail size={16} aria-hidden="true" />
                  <span>Open Email Client to Send</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="surface-card contact-closing" aria-label="Invitation to connect">
        <p className="type-body-lg" style={{ margin: 0, maxWidth: '64ch' }}>
          Thank you for visiting my portfolio. If you are a recruiter, internship coordinator, or
          developer interested in collaborating on practical software or IoT projects, I welcome
          connecting with you.
        </p>
        <Button href={PROFILE.contact.emailHref} variant="secondary">
          <Mail size={16} aria-hidden="true" />
          <span>Email Danny Directly</span>
        </Button>
      </section>
    </div>
  );
};
