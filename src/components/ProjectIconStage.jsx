import React from 'react';
import {
  Pill,
  HeartPulse,
  Building2,
  Layers,
  ShieldCheck,
  Code2,
  Globe,
  PenTool,
  ArrowUpRight,
} from 'lucide-react';

/**
 * Renders a crisp domain-appropriate icon element based on project title or category.
 */
function renderProjectIcon(title = '', category = '') {
  const text = `${title} ${category}`.toLowerCase();
  const props = { className: 'project-icon-svg', strokeWidth: 1.35 };

  if (text.includes('accubic')) return <Pill {...props} />;
  if (text.includes('granmed')) return <HeartPulse {...props} />;
  if (text.includes('gmh')) return <Building2 {...props} />;
  if (text.includes('zerdia')) return <Layers {...props} />;
  if (text.includes('black mango') || text.includes('veterinary')) return <ShieldCheck {...props} />;
  if (text.includes('portal') || text.includes('frontend')) return <Code2 {...props} />;
  if (text.includes('wordpress') || text.includes('live')) return <Globe {...props} />;
  if (text.includes('ui') || text.includes('mockup') || text.includes('figma')) return <PenTool {...props} />;

  return <Code2 {...props} />;
}

export default function ProjectIconStage({ title, category, badge, index }) {
  const label = (badge || category || 'PROJECT').replace(/[()]/g, '').trim();

  return (
    <div className="project-icon-stage" aria-hidden="true">
      <div className="project-icon-grid-bg" />

      <div className="project-icon-top-bar">
        <span className="project-icon-index">[{index || '01'}]</span>
        <span className="project-icon-label">{label}</span>
      </div>

      <div className="project-icon-center">
        <div className="project-icon-frame">
          {renderProjectIcon(title, category)}
        </div>
      </div>

      <div className="project-icon-bottom-bar">
        <span className="project-icon-status">
          <span className="project-icon-dot" />
          VERIFIED BUILD
        </span>
        <span className="project-icon-arrow">
          <ArrowUpRight size={15} strokeWidth={2} />
        </span>
      </div>
    </div>
  );
}
