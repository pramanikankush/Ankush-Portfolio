import React from 'react';
import { experience, profile, resumeUrl } from '../profile';

export const Experience: React.FC = () => (
  <section className="portfolio-experience" aria-labelledby="experience-heading">
    <div className="portfolio-shell experience-layout">
      <div className="experience-intro">
        <h2 id="experience-heading">Experience</h2>
        <a href={resumeUrl} download={profile.resumeFile}>Download résumé</a>
      </div>
      <ol className="experience-list">
        {experience.map(({ company, role, employment, period, location, highlights }) => (
          <li key={company} className="experience-entry">
            <div className="experience-role">
              <div>
                <h3>{company}</h3>
                <p>{role} <span>· {employment}</span></p>
              </div>
              <div className="experience-meta">
                <p>{period}</p>
                <p>{location}</p>
              </div>
            </div>
            <ul>
              {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
