import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import './index.css';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="portfolio">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <CustomCursor />
          <div className="scanline" />
          <Header />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Certificates />
            <Contact />
          </main>
          <footer className="portfolio-footer">
            © 2026 · Thenamudhan · Engineered with React &amp; Anime.js
          </footer>
        </>
      )}
    </div>
  );
}

export default App;
