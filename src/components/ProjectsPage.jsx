import React, { useState, useEffect } from 'react';
import CtaSection from './CtaSection';
import { fetchLiveProjects, DEFAULT_PROJECTS } from '../services/portfolioService';

export default function ProjectsPage({ onStartProject }) {
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [activeFilter, setActiveFilter] = useState('ALL');

  useEffect(() => {
    let isMounted = true;
    fetchLiveProjects()
      .then((data) => {
        if (isMounted && data && data.length > 0) {
          setProjects(data);
        }
      })
      .catch((err) => console.log('Projects load notice:', err));

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = ['ALL', 'WordPress Website', 'UI/UX Mockup', 'Frontend & WordPress'];

  const matchesCategory = (proj, filter) => {
    if (filter === 'ALL') return true;
    const cat = (proj.category || '').toLowerCase();
    const target = filter.toLowerCase();
    if (cat === target) return true;

    const searchable = [
      proj.category,
      proj.badge,
      proj.title,
      proj.description,
      ...(Array.isArray(proj.tags) ? proj.tags : []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    if (target === 'wordpress website') {
      return searchable.includes('wordpress') || cat.includes('live website');
    }
    if (target === 'ui/ux mockup') {
      return (
        searchable.includes('mockup') ||
        searchable.includes('ui/ux') ||
        searchable.includes('figma')
      );
    }
    if (target === 'frontend & wordpress') {
      return (
        searchable.includes('frontend') ||
        searchable.includes('react') ||
        searchable.includes('bootstrap') ||
        searchable.includes('wordpress') ||
        searchable.includes('responsive')
      );
    }
    return false;
  };

  const filteredProjects = projects.filter((p) => matchesCategory(p, activeFilter));

  return (
    <div className="projects-page-wrapper">
      {/* 1. HERO SECTION */}
      <section className="projects-hero-section">
        <div className="projects-hero-inner">
          {/* Left: Giant Heading with Lime Accent Circle */}
          <div className="projects-hero-left">
            <h1 className="projects-hero-title">
              <span className="projects-hero-line">SELECTED</span>
              <span className="projects-hero-line-accent">
                WORKS
                <span className="projects-hero-lime-circle" aria-hidden="true" />
              </span>
            </h1>
          </div>

          {/* Right: Year Badge and Subtext */}
          <div className="projects-hero-right">
            <div className="projects-hero-badge">[ 2024 — PRESENT ]</div>
            <p className="projects-hero-desc">
              REAL CLIENT WEBSITES, PHARMACEUTICAL PORTALS &amp; RESPONSIVE UI MOCKUPS DELIVERED BY LAKHVINDER SINGH.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="projects-filter-bar-section">
        <div className="projects-filter-bar-inner">
          {categories.map((cat) => {
            const isActive = activeFilter === cat;
            const count = projects.filter((p) => matchesCategory(p, cat)).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`projects-filter-btn ${isActive ? 'active' : ''}`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. PROJECTS MASONRY / 2-COLUMN GRID */}
      <section className="projects-grid-section">
        <div className="projects-grid-container">
          <div className="projects-masonry-list">
            {filteredProjects.map((proj, idx) => (
              <article key={proj.id || idx} className="projects-card-item">
                <a
                  href={proj.link}
                  target={proj.link?.startsWith('http') ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="projects-card-full-link"
                  title={`View ${proj.title}`}
                >
                  <div className="projects-card-info">
                    {/* Meta Row: Badge & Title on Left, Category & Index on Right */}
                    <div className="projects-card-meta-row">
                      <div className="projects-card-meta-left">
                        <span className="projects-card-badge">
                          {proj.badge || proj.category}
                        </span>
                        <h3 className="projects-card-title">{proj.title} ↗</h3>
                      </div>

                      <div className="projects-card-meta-right">
                        <span className="projects-card-cat">{proj.category}</span>
                        <span className="projects-card-index">[{proj.id || String(idx + 1).padStart(2, '0')}]</span>
                      </div>
                    </div>

                    {/* Tags only — no description paragraph */}
                    {proj.tags && proj.tags.length > 0 && (
                      <div className="projects-card-tags">
                        {proj.tags.map((t, i) => (
                          <span key={i} className="projects-card-tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="project-mobile-view-row">
                      <span className="project-mobile-view-btn">VIEW PROJECT ↗</span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CTA SECTION */}
      <CtaSection onStartProject={onStartProject} />
    </div>
  );
}
