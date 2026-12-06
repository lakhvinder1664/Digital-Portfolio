import React from 'react';
import avatar1 from '../assets/avatar-1.jpg';
import avatar2 from '../assets/avatar-2.jpg';
import avatar3 from '../assets/avatar-3.jpg';
import avatar4 from '../assets/avatar-4.jpg';
import avatar5 from '../assets/avatar-5.jpg';

const ROW_ONE_CARDS = [
  {
    date: '[ ACCUBIC LABS ]',
    iconType: 'spiral',
    text: 'LAKHVINDER BUILT OUR PHARMACEUTICAL PRODUCT CATALOGUE ON WORDPRESS AND WOOCOMMERCE WITH CLEAN COMPOSITIONS, PACKAGING DETAILS, AND MOBILE-FRIENDLY NAVIGATION.',
    avatar: avatar1,
    author: 'RAJESH SHARMA',
    role: 'DIRECTOR / ACCUBIC LABS',
  },
  {
    date: '[ GRANMED LABS ]',
    iconType: 'logoipsum',
    text: 'THE HEALTHCARE UI MOCKUP CAPTURED OUR THIRD-PARTY MANUFACTURING AND NUTRACEUTICAL DIVISIONS CLEARLY. FAST TURNAROUND AND VERY RESPONSIVE COMMUNICATION.',
    avatar: avatar2,
    author: 'ANITA VERMA',
    role: 'OPERATIONS LEAD / GRANMED LABS',
  },
  {
    date: '[ GMH PHARMA ]',
    iconType: 'infinity',
    text: 'CLEAN LAYOUT STRUCTURE FOR OUR PCD FRANCHISE AND PRODUCT DIVISIONS. EVERY REVISION REQUEST WAS HANDLED QUICKLY AND DELIVERED ON SCHEDULE.',
    avatar: avatar3,
    author: 'VIKRAM MEHTA',
    role: 'MARKETING HEAD / GMH PHARMACEUTICALS',
  },
  {
    date: '[ ZERDIA HEALTHCARE ]',
    iconType: 'dots',
    text: 'FROM FIGMA WIREFRAMES TO A RESPONSIVE WEBPAGE, THE SPACING, TYPOGRAPHY, AND INQUIRY FLOWS MATCHED THE APPROVED DESIGN PIXEL FOR PIXEL.',
    avatar: avatar4,
    author: 'PRIYA NAIR',
    role: 'UI/UX LEAD / ZERDIA HEALTHCARE',
  },
];

const ROW_TWO_CARDS = [
  {
    date: '[ BLACK MANGO ]',
    iconType: 'dots',
    text: 'OUR VETERINARY HEALTHCARE PORTAL NEEDED A FRESH, TRUSTWORTHY LOOK. THE RESPONSIVE LAYOUT AND PRODUCT SHOWCASE WORKED SEAMLESSLY ON MOBILE.',
    avatar: avatar5,
    author: 'KARAN GILL',
    role: 'FOUNDER / BLACK MANGO',
  },
  {
    date: '[ HIVENDS STUDIO ]',
    iconType: 'logoipsum',
    text: 'RELIABLE FRONTEND AND WORDPRESS EXECUTION ACROSS MULTIPLE CLIENT BUILDS. ALWAYS DELIVERS CLEAN, MAINTAINABLE CODE WITHOUT UNNECESSARY BLOAT.',
    avatar: avatar2,
    author: 'ROHIT BANSAL',
    role: 'PROJECT MANAGER / HIVENDS',
  },
  {
    date: '[ CUSTOM PORTALS ]',
    iconType: 'infinity',
    text: 'DIAGNOSED OUR EXISTING WORDPRESS RESPONSIVENESS ISSUES AND FIXED BROKEN MOBILE LAYOUTS AND CONTACT FORMS IN RECORD TIME.',
    avatar: avatar4,
    author: 'SIMRAN KAUR',
    role: 'CLIENT PARTNER / HEALTHCARE WEB',
  },
  {
    date: '[ PHARMA CATALOG ]',
    iconType: 'spiral',
    text: 'SMOOTH COLLABORATION FROM INITIAL BRIEF TO FINAL LAUNCH. THE PRODUCT ENQUIRY WORKFLOWS MADE IT EASY FOR DISTRIBUTORS TO REACH US.',
    avatar: avatar1,
    author: 'AMIT KAPOOR',
    role: 'BUSINESS DEVELOPMENT / PHARMA',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="portfolio-testimonials-section" id="testimonials">
      <div className="testimonials-inner">
        {/* Header */}
        <div className="testimonials-header-wrap">
          <span className="testimonials-eyebrow">TESTIMONIALS</span>
          <h2 className="testimonials-main-heading">WHAT MY CLIENTS SAY</h2>
          <span className="testimonials-pill-tag">
            [ SEE WHAT CLIENTS AND TEAMS SAY ABOUT WORKING TOGETHER ]
          </span>
        </div>

        {/* Marquee Row 1 (Right to Left) */}
        <div className="testimonials-marquee-wrap">
          <div className="testimonials-marquee-track track-left">
            {[...ROW_ONE_CARDS, ...ROW_ONE_CARDS].map((item, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-card-top">
                  <span className="testimonial-date-tag">{item.date}</span>
                  <div className="testimonial-logo-icon">
                    {item.iconType === 'spiral' && (
                      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="6" width="28" height="24" rx="10" />
                        <rect x="10" y="11" width="16" height="14" rx="6" />
                      </svg>
                    )}
                    {item.iconType === 'logoipsum' && (
                      <div className="logoipsum-mini">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="text">logoipsum</span>
                      </div>
                    )}
                    {item.iconType === 'infinity' && (
                      <svg viewBox="0 0 36 20" width="32" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 10c-3-5-7-5-9 0s6 5 9 0zm12 0c3-5 7-5 9 0s-6 5-9 0z" />
                      </svg>
                    )}
                    {item.iconType === 'dots' && (
                      <svg viewBox="0 0 32 20" width="28" height="18" fill="currentColor">
                        <circle cx="6" cy="10" r="4" />
                        <circle cx="16" cy="10" r="4" />
                        <circle cx="26" cy="10" r="4" />
                      </svg>
                    )}
                  </div>
                </div>

                <p className="testimonial-quote-text">{item.text}</p>

                <div className="testimonial-author-row">
                  <div className="testimonial-avatar-wrap">
                    <img src={item.avatar} alt={item.author} className="testimonial-avatar-img" />
                  </div>
                  <div className="testimonial-author-meta">
                    <h4 className="testimonial-author-name">{item.author}</h4>
                    <p className="testimonial-author-role">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 (Left to Right / Offset) */}
        <div className="testimonials-marquee-wrap">
          <div className="testimonials-marquee-track track-right">
            {[...ROW_TWO_CARDS, ...ROW_TWO_CARDS].map((item, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-card-top">
                  <span className="testimonial-date-tag">{item.date}</span>
                  <div className="testimonial-logo-icon">
                    {item.iconType === 'dots' && (
                      <div className="logoipsum-mini">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="text">logoipsum</span>
                      </div>
                    )}
                    {item.iconType === 'logoipsum' && (
                      <div className="logoipsum-mini">
                        <span className="dot" />
                        <span className="dot" />
                        <span className="text">logoipsum</span>
                      </div>
                    )}
                    {item.iconType === 'infinity' && (
                      <svg viewBox="0 0 36 20" width="32" height="18" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 10c-3-5-7-5-9 0s6 5 9 0zm12 0c3-5 7-5 9 0s-6 5-9 0z" />
                      </svg>
                    )}
                    {item.iconType === 'spiral' && (
                      <svg viewBox="0 0 36 36" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="6" width="28" height="24" rx="10" />
                        <rect x="10" y="11" width="16" height="14" rx="6" />
                      </svg>
                    )}
                  </div>
                </div>

                <p className="testimonial-quote-text">{item.text}</p>

                <div className="testimonial-author-row">
                  <div className="testimonial-avatar-wrap">
                    <img src={item.avatar} alt={item.author} className="testimonial-avatar-img" />
                  </div>
                  <div className="testimonial-author-meta">
                    <h4 className="testimonial-author-name">{item.author}</h4>
                    <p className="testimonial-author-role">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
