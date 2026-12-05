import React from 'react';
import { profile, resumeUrl } from '../profile';

export const Hero: React.FC = () => (
  <section className="portfolio-hero" aria-label={`${profile.name} portfolio`}>
    <div className="hero-dots" aria-hidden="true" />
    <div className="portfolio-shell hero-content">
      <p className="hero-identity">{profile.name}<span>{profile.role}</span></p>
      <div className="hero-wordmark">
        <h1 aria-label="Portfolio"><span>PORT</span><span>FOLIO</span></h1>
        <div className="hero-scan" aria-hidden="true" />
      </div>
      <p className="hero-summary">I build AI agents, retrieval systems, and the backends that power them.</p>
      <div className="portfolio-actions">
        <a className="portfolio-button portfolio-button-primary" href="#projects">View selected work</a>
        <a className="portfolio-button" href={resumeUrl} download={profile.resumeFile}>Download résumé</a>
      </div>
    </div>
  </section>
);
