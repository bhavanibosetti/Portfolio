import { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [socialNotice, setSocialNotice] = useState('');

  const handleSocialPlaceholder = (platform) => {
    setSocialNotice(
      `${platform} profile link placeholder — add your ${platform} URL in src/data/portfolioData.js.`
    );
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle="Open to internships, entry-level software developer, and frontend developer opportunities."
          titleId="contact-heading"
        />

        <div ref={ref} className={`contact__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <aside className="glass-card contact__info-card" aria-label="Contact details">
            <div>
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-subtitle">
                Reach out directly via email or phone, or connect through my profiles.
              </p>
            </div>

            <div className="contact__items">
              <a href={personalInfo.emailHref} className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">{personalInfo.email}</span>
                </div>
              </a>

              <a href={personalInfo.phoneHref} className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Phone</span>
                  <span className="contact__item-value">{personalInfo.phone}</span>
                </div>
              </a>

              <div className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div>
              <span className="contact__item-label" style={{ marginBottom: '10px' }}>
                Profiles (Placeholders)
              </span>
              <div className="contact__socials">
                {personalInfo.socials.linkedin ? (
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSocialPlaceholder('LinkedIn')}
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </button>
                )}

                {personalInfo.socials.github ? (
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSocialPlaceholder('GitHub')}
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </button>
                )}
              </div>

              {socialNotice && (
                <p className="project-card__notice" role="status" style={{ marginTop: '12px' }}>
                  {socialNotice}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
