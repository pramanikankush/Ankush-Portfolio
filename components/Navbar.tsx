import React, { useRef, useState } from 'react';
import { profile, resumeUrl } from '../profile';

const sections = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['agent', 'Digital Twin'],
  ['contact', 'Contact'],
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="portfolio-header">
      <nav className="portfolio-nav portfolio-shell" aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && isOpen) {
            setIsOpen(false);
            menuButton.current?.focus();
          }
        }}>
        <a href="#hero" className="portfolio-logo" aria-label={`${profile.name}, home`} onClick={() => setIsOpen(false)}>
          AP<span>.</span>
        </a>
        <button ref={menuButton} type="button" className="portfolio-menu-toggle" aria-expanded={isOpen}
          aria-controls="portfolio-links" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <div id="portfolio-links" className="portfolio-nav-links" data-open={isOpen}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => {
              if (!isOpen) return;
              setIsOpen(false);
              document.getElementById(id)?.focus({ preventScroll: true });
            }}>{label}</a>
          ))}
          <a href={resumeUrl} download={profile.resumeFile} className="portfolio-nav-resume" onClick={() => {
            if (!isOpen) return;
            setIsOpen(false);
            menuButton.current?.focus();
          }}>Résumé</a>
        </div>
      </nav>
    </header>
  );
};
