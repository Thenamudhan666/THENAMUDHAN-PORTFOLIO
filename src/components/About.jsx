import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const STATS = [
  { label: 'PROJECTS BUILT', value: '15+' },
  { label: 'YEARS CODING', value: '4+' },
  { label: 'GITHUB REPOS', value: '20+' },
  { label: 'COFFEE CUPS', value: '∞' }
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate('.about-reveal', {
            translateY: [20, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 1000,
            delay: stagger(200)
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <span className="heading-pre about-reveal">01 / about</span>
      <h2 className="heading-main about-reveal">The Mind Behind the Code</h2>

      <div className="about-grid">
        <div className="about-reveal">
          <p className="about-text">
            I'm a developer who loves turning complex problems into elegant, efficient solutions.
            Passionate about clean code, system design, and building tools that actually make a difference.
            Currently exploring the intersections of software engineering and real-world impact.
          </p>
          <p className="about-text">
            My focus is on creating immersive digital experiences that combine high-end design with
            robust engineering principles. I believe the best code is built with intention and scales beautifully.
          </p>
        </div>

        <div className="about-stats">
          {STATS.map((stat, idx) => (
            <div key={idx} className="about-reveal glass-card about-stat-card">
              <div className="about-stat-value">{stat.value}</div>
              <div className="about-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
