import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowRight, Terminal } from 'lucide-react';

const LINES = [
  "passionate about clean, efficient code.",
  "architecting solutions for the future.",
  "obsessed with deep learning & computer vision.",
  "bridging the gap between design and development."
];

const Hero = () => {
  const typingRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    // Initial Reveal Animation
    animate('.reveal-item', {
      translateY: [20, 0],
      opacity: [0, 1],
      easing: 'easeOutExpo',
      duration: 1200,
      delay: stagger(200, { start: 500 })
    });

    // Typing animation
    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeoutId = null;

    function tick() {
      const el = typingRef.current;
      if (!el) return;

      const currentLine = LINES[lineIdx];

      if (!deleting) {
        charIdx++;
        el.textContent = currentLine.slice(0, charIdx);
        if (charIdx >= currentLine.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 2000);
          return;
        }
        timeoutId = setTimeout(tick, 60);
      } else {
        charIdx--;
        el.textContent = currentLine.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % LINES.length;
          timeoutId = setTimeout(tick, 400);
          return;
        }
        timeoutId = setTimeout(tick, 35);
      }
    }

    timeoutId = setTimeout(tick, 1200);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section className="section hero-section" id="hero" ref={heroRef}>
      <div className="reveal-item hero-greeting">
        {'// hello world'}
      </div>

      <h1 className="reveal-item hero-name">
        Thenamudhan <span className="hero-dot">.</span>
      </h1>

      <p className="reveal-item hero-subtitle">
        Developer & Engineer · Building the Next Gen
      </p>

      <div className="reveal-item hero-terminal">
        <Terminal size={18} color="var(--green)" />
        <div className="hero-terminal-text">
          <span ref={typingRef}></span>
          <span className="hero-cursor" />
        </div>
      </div>

      <div className="reveal-item hero-cta">
        <a href="#projects" className="btn btn-primary">
          view projects <ArrowRight size={16} />
        </a>
        <a href="#contact" className="btn btn-secondary">
          get in touch
        </a>
      </div>
    </section>
  );
};

export default Hero;
