import React from 'react';
import { createRoot } from 'react-dom/client';
import Roadmap from './components/Roadmap';
import Icon from './components/Icon';
import { links } from './content';
import './styles.css';
import './rooms.css';

// The roadmap on a page of its own at /roadmap/, reached from the stairs icon in the portfolio's top bar.
function RoadmapPage() {
  return <>
    <a className="skip-link" href="#roadmap">Skip to the roadmap</a>
    <header className="site-header roadmap-page-header">
      <a className="wordmark" href="../" aria-label="Eric Yang, back to the portfolio"><img className="brand-logo" src="../images/optimized/logo.webp" alt="" width="40" height="40"/></a>
      <nav aria-label="Roadmap page" className="roadmap-page-nav">
        <a className="nav-link" href="../">Portfolio</a>
        <a className="nav-link" href="../atsuki/">Atsuki</a>
        <span className="nav-actions">
          <a className="nav-icon" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github"/></a>
          <a className="nav-icon" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin"/></a>
        </span>
      </nav>
    </header>
    <main className="roadmap-page">
      <div className="field-plum roadmap-field"><Roadmap/></div>
    </main>
  </>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><RoadmapPage/></React.StrictMode>);
