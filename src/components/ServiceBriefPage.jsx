import React, { useState } from 'react';
import { submitContactInquiry, CONTACT_INFO } from '../services/portfolioService';

const INITIAL_BRIEF_STATE = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  serviceKind: 'Building a website from scratch',
  hasDesigns: 'No, I need custom design',
  platform: "I'm not sure",
  extraHelp: "I'm not sure",
  projectScope: 'One time need',
  timeline: 'Within the next two weeks',
  budget: '',
  message: '',
};

export default function ServiceBriefPage() {
  const [formData, setFormData] = useState(INITIAL_BRIEF_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const res = await submitContactInquiry({
        ...formData,
        companyType: `Service Brief (${formData.serviceKind})`,
      });
      setWhatsappUrl(res.whatsappUrl);
      setSubmitted(true);
      setFormData(INITIAL_BRIEF_STATE);
    } catch (err) {
      console.error('Service brief submission error:', err);
      setErrorMsg('Something went wrong. Please email directly to ' + CONTACT_INFO.email);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="contact-hero-section">
        <div className="contact-hero-inner">
          <div className="contact-hero-left">
            <h1 className="contact-hero-title">
              <span className="contact-hero-line">PROJECT</span>
              <span className="contact-hero-line-accent">
                BRIE<span className="contact-hero-r-wrap">
                  F
                  <span className="contact-hero-lime-circle" aria-hidden="true" />
                </span>
              </span>
            </h1>
          </div>

          <div className="contact-hero-right">
            <div className="contact-hero-badge">[ WEB DEVELOPMENT INTAKE ]</div>
            <p className="contact-hero-desc">
              SHARE YOUR WEBSITE SCOPE, DESIGN STATUS, PLATFORM &amp; TIMELINE SO I CAN SEND A TAILORED PROPOSAL WITHIN 24 HOURS.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PROJECT BRIEF FORM SECTION */}
      <section className="contact-form-section" id="service-brief-form">
        <div className="contact-form-container">
          {submitted ? (
            <div
              className="contact-success-card"
              style={{
                background: '#121212',
                border: '2px solid var(--color-lime, #34a0ff)',
                borderRadius: '16px',
                padding: 'clamp(28px, 4vw, 48px)',
                textAlign: 'center',
                boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                margin: '20px 0',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'var(--color-lime, #34a0ff)',
                  color: '#000',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '28px',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                }}
              >
                ✓
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(24px, 3.5vw, 36px)',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  marginBottom: '12px',
                }}
              >
                PROJECT BRIEF RECEIVED!
              </h2>
              <p
                style={{
                  color: 'rgba(255,255,255,0.75)',
                  fontSize: 'clamp(15px, 1.2vw, 17px)',
                  maxWidth: '560px',
                  margin: '0 auto 28px auto',
                  lineHeight: 1.6,
                }}
              >
                Thank you! Your project requirements have been saved to our console and sent directly to Lakhvinder Singh. Expect a response within 24 hours.
              </p>

              {whatsappUrl && (
                <div
                  style={{
                    padding: '20px',
                    background: 'rgba(255,255,255,0.04)',
                    borderRadius: '12px',
                    maxWidth: '520px',
                    margin: '0 auto 28px auto',
                    border: '1px dashed rgba(52, 160, 255, 0.35)',
                  }}
                >
                  <p style={{ color: '#fff', fontSize: '14px', marginBottom: '12px', fontWeight: '500' }}>
                    Want to discuss your project right away?
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      background: '#25D366',
                      color: '#000',
                      padding: '12px 24px',
                      borderRadius: '50px',
                      fontWeight: '700',
                      fontSize: '14px',
                      letterSpacing: '0.5px',
                      textDecoration: 'none',
                    }}
                  >
                    <span>Send Brief on WhatsApp ({CONTACT_INFO.phone})</span>
                    <span>↗</span>
                  </a>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="contact-submit-btn"
                style={{ maxWidth: '280px', margin: '0 auto' }}
              >
                SUBMIT ANOTHER BRIEF
              </button>
            </div>
          ) : (
            <form className="contact-main-form" onSubmit={handleSubmit}>
              {/* Client Contact Details */}
              <div className="contact-form-row-2">
                <div className="contact-input-group">
                  <label htmlFor="briefFirstName" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    FIRST NAME *
                  </label>
                  <input
                    type="text"
                    id="briefFirstName"
                    name="firstName"
                    placeholder="Your first name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="contact-text-input"
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="briefLastName" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    LAST NAME
                  </label>
                  <input
                    type="text"
                    id="briefLastName"
                    name="lastName"
                    placeholder="Your last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="contact-text-input"
                  />
                </div>
              </div>

              <div className="contact-form-row-2">
                <div className="contact-input-group">
                  <label htmlFor="briefEmail" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    id="briefEmail"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="contact-text-input"
                  />
                </div>

                <div className="contact-input-group">
                  <label htmlFor="briefPhone" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    PHONE / WHATSAPP NUMBER
                  </label>
                  <input
                    type="tel"
                    id="briefPhone"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="contact-text-input"
                  />
                </div>
              </div>

              {/* LinkedIn Services Questionnaire */}
              <div className="contact-form-row-2">
                <div className="contact-input-group">
                  <label htmlFor="serviceKind" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    WHAT KIND OF WEB DEVELOPMENT SERVICES?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="serviceKind"
                      name="serviceKind"
                      value={formData.serviceKind}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="Building a website from scratch">
                        Building a website from scratch
                      </option>
                      <option value="Redesigning an existing website">
                        Redesigning an existing website
                      </option>
                      <option value="WordPress / WooCommerce customization">
                        WordPress / WooCommerce customization
                      </option>
                      <option value="Figma to responsive webpage (UI/UX)">
                        Figma to responsive webpage (UI/UX)
                      </option>
                      <option value="Bug fixes & speed optimization">
                        Bug fixes &amp; speed optimization
                      </option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="hasDesigns" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    DO YOU ALREADY HAVE DESIGNS?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="hasDesigns"
                      name="hasDesigns"
                      value={formData.hasDesigns}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="No, I need custom design">
                        No, I need custom design
                      </option>
                      <option value="Yes, I have Figma / design files">
                        Yes, I have Figma / design files
                      </option>
                      <option value="Partially ready / Reference sites">
                        Partially ready / Reference sites
                      </option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-form-row-2">
                <div className="contact-input-group">
                  <label htmlFor="platform" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    WHAT PLATFORM ARE YOU USING?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="platform"
                      name="platform"
                      value={formData.platform}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="I'm not sure">I&apos;m not sure</option>
                      <option value="WordPress / WooCommerce">WordPress / WooCommerce</option>
                      <option value="React / Custom Frontend">React / Custom Frontend</option>
                      <option value="HTML / CSS / Bootstrap">HTML / CSS / Bootstrap</option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="extraHelp" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    IS THERE ANYTHING ELSE YOU NEED HELP WITH?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="extraHelp"
                      name="extraHelp"
                      value={formData.extraHelp}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="I'm not sure">I&apos;m not sure</option>
                      <option value="Domain, Hosting & Deployment">
                        Domain, Hosting &amp; Deployment
                      </option>
                      <option value="SEO & Performance Optimization">
                        SEO &amp; Performance Optimization
                      </option>
                      <option value="Contact / Inquiry Forms & WhatsApp">
                        Contact / Inquiry Forms &amp; WhatsApp
                      </option>
                      <option value="Ongoing Maintenance & Support">
                        Ongoing Maintenance &amp; Support
                      </option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-form-row-2">
                <div className="contact-input-group">
                  <label htmlFor="projectScope" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    WHAT IS THE SCOPE OF THIS PROJECT?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="projectScope"
                      name="projectScope"
                      value={formData.projectScope}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="One time need">One time need</option>
                      <option value="Ongoing / Monthly retainer">
                        Ongoing / Monthly retainer
                      </option>
                      <option value="Small fix / Feature update">
                        Small fix / Feature update
                      </option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>

                <div className="contact-input-group">
                  <label htmlFor="timeline" className="contact-label-with-circle">
                    <span className="contact-lime-dot" aria-hidden="true" />
                    WHEN DO YOU NEED THIS PROJECT COMPLETED BY?
                  </label>
                  <div className="contact-select-wrap">
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="contact-select-input"
                    >
                      <option value="Within the next two weeks">
                        Within the next two weeks
                      </option>
                      <option value="Within a month">Within a month</option>
                      <option value="Urgent (Within a week)">Urgent (Within a week)</option>
                      <option value="Flexible / No rush">Flexible / No rush</option>
                    </select>
                    <span className="contact-select-arrow" aria-hidden="true">
                      &#9662;
                    </span>
                  </div>
                </div>
              </div>

              <div className="contact-input-group">
                <label htmlFor="briefBudget" className="contact-label-with-circle">
                  <span className="contact-lime-dot" aria-hidden="true" />
                  ESTIMATED BUDGET (OPTIONAL)
                </label>
                <input
                  type="text"
                  id="briefBudget"
                  name="budget"
                  placeholder="e.g. ₹15,000 - ₹50,000 / $500 - $2000"
                  value={formData.budget}
                  onChange={handleChange}
                  className="contact-text-input"
                />
              </div>

              <div className="contact-input-group">
                <label htmlFor="briefMessage" className="contact-label-with-circle">
                  <span className="contact-lime-dot" aria-hidden="true" />
                  PROJECT DETAILS &amp; REFERENCE LINKS *
                </label>
                <textarea
                  id="briefMessage"
                  name="message"
                  placeholder="Share pages needed, features, reference websites, or any specific goals..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="contact-textarea-input"
                />
              </div>

              {errorMsg && (
                <div
                  style={{
                    color: '#ff4d4f',
                    background: 'rgba(255, 77, 79, 0.1)',
                    padding: '12px 18px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '600',
                  }}
                >
                  ⚠ {errorMsg}
                </div>
              )}

              <div className="contact-submit-row">
                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={isSubmitting}
                  style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'wait' : 'pointer' }}
                >
                  {isSubmitting ? 'SUBMITTING BRIEF...' : 'SUBMIT PROJECT BRIEF ↗'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
