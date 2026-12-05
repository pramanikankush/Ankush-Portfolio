import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { Transition } from './components/Transition';
import { Contact } from './components/Contact';

// Lazy load heavy components
const SkillsExperience = lazy(() => import('./components/SkillsExperience').then(m => ({ default: m.SkillsExperience })));
const Projects = lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const AiAgent = lazy(() => import('./components/AiAgent').then(m => ({ default: m.AiAgent })));

// Loading fallback component
const LoadingFallback: React.FC = () => (
  <div className="w-full min-h-[400px] flex items-center justify-center bg-brand-dark">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div>
      <span className="text-neutral-500 font-mono text-sm">Loading...</span>
    </div>
  </div>
);

const App: React.FC = () => {
  const cursorDotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dots = cursorDotsRef.current;
    if (!dots) return;

    const hideDots = () => { dots.style.opacity = '0'; };

    const moveDots = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        hideDots();
        return;
      }

      dots.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      dots.style.opacity = '0.55';
    };

    const leavePage = (event: PointerEvent) => {
      if (event.relatedTarget === null) hideDots();
    };

    window.addEventListener('pointermove', moveDots, { passive: true });
    window.addEventListener('pointerout', leavePage);
    window.addEventListener('blur', hideDots);
    return () => {
      window.removeEventListener('pointermove', moveDots);
      window.removeEventListener('pointerout', leavePage);
      window.removeEventListener('blur', hideDots);
    };
  }, []);

  return (
    <>
      <a className="portfolio-skip" href="#main-content">Skip to content</a>
      <Navbar />
      <div ref={cursorDotsRef} className="portfolio-cursor-dots" aria-hidden="true" />
      <main id="main-content" tabIndex={-1}>
        <div id="hero" tabIndex={-1}><Hero /></div>
        <div id="about" tabIndex={-1}><About /></div>
        <div id="experience" tabIndex={-1}><Experience /></div>
        <Transition />

        <div id="projects" tabIndex={-1}>
          <Suspense fallback={<LoadingFallback />}><Projects /></Suspense>
        </div>
        <div id="skills" tabIndex={-1}>
          <Suspense fallback={<LoadingFallback />}><SkillsExperience /></Suspense>
        </div>
        <div id="agent" tabIndex={-1}>
          <Suspense fallback={<LoadingFallback />}><AiAgent /></Suspense>
        </div>
        <Contact />
      </main>
    </>
  );
};

export default App;
