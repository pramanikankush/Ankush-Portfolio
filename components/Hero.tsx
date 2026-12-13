import React, { useRef } from 'react';
import { profile, resumeUrl } from '../profile';
import { ribbonBend } from './ribbonBend';

// Sweep a family of Bézier curves out of the hairline between PORT and FOLIO.
// The handles cross midway through the sweep, folding the threads over each other.
const threads = Array.from({ length: 120 }, (_, i) => {
  const t = i / 119;
  const fold = Math.sin(Math.PI * t);
  const x = 310 + 105 * t - 90 * fold;
  const y = 130 - 220 * t + 75 * fold;
  const path = `M0 0 C135 0 ${x - 110} ${y + 45 - 160 * fold} ${x} ${y}
    S${505 - 55 * fold} ${-340 + 530 * t} 680 ${-140 + 275 * t}`;
  return <path key={i} d={path} opacity={0.12 + 0.51 * fold} />;
});

// A dispersed dotted edge picks up the grid behind the type.
const flecks = Array.from({ length: 52 }, (_, i) => {
  const spread = (i / 51) ** 2;
  const y = 138 + 105 * spread;
  const path = `M20 0 C150 0 190 ${y + 24} 316 ${y} S515 ${-292 + 485 * spread} 680 -140`;
  return <path key={i} d={path} strokeDasharray={`0 ${5 + (i * 13) % 17}`}
    strokeWidth={0.7 + (i % 3) * 0.65} opacity={0.68 - 0.65 * spread} />;
});

const ribbon = {
  className: 'hero-ribbon',
  viewBox: '0 -250 600 500',
  preserveAspectRatio: 'none',
};

export const Hero: React.FC = () => {
  const left = useRef<SVGSVGElement>(null);
  const right = useRef<SVGSVGElement>(null);

  const bend = (x: number, y: number) => {
    left.current?.style.setProperty('--bend', `${-ribbonBend(x, y)}deg`);
    right.current?.style.setProperty('--bend', `${ribbonBend(1 - x, y)}deg`);
  };

  return (
    <section className="portfolio-hero" aria-label={`${profile.name} portfolio`}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        bend((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
      }}
      onPointerLeave={() => bend(0.5, 0.5)}>
      <div className="hero-dots" aria-hidden="true" />
      <div className="portfolio-shell hero-content">
        <p className="hero-identity">{profile.name}<span>{profile.role}</span></p>
        <div className="hero-wordmark">
          <h1 aria-label="Portfolio"><span>PORT</span><span>FOLIO</span></h1>
          <div className="hero-art" aria-hidden="true">
            <svg ref={left} {...ribbon}>
              <g id="hero-threads" fill="none" stroke="currentColor" strokeWidth=".6">
                {threads}
                <g strokeLinecap="round">{flecks}</g>
              </g>
            </svg>
            <div className="hero-scan" />
            <svg ref={right} {...ribbon}>
              <use href="#hero-threads" />
            </svg>
          </div>
        </div>
        <p className="hero-summary">I build AI agents, retrieval systems, and the backends that power them.</p>
        <div className="portfolio-actions">
          <a className="portfolio-button portfolio-button-primary" href="#projects">View selected work
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M2 8h12M8 2l6 6-6 6" />
            </svg>
          </a>
          <a className="portfolio-button" href={resumeUrl} download={profile.resumeFile}>Download résumé
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 1v10m-4-4 4 4 4-4M2 14h12" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
