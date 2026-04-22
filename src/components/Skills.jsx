import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const skills = [
  { name: "Python", category: "Backend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "SQL", category: "Database" },
  { name: "Git & GitHub", category: "DevOps" },
  { name: "Linux", category: "System" },
  { name: "REST APIs", category: "Backend" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "C / C++", category: "Systems" }
];

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate('.skill-reveal', {
            scale: [0.9, 1],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 800,
            delay: stagger(100)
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
    <section id="skills" className="section skills-section" ref={sectionRef}>
      <span className="heading-pre skill-reveal">02 / skills</span>
      <h2 className="heading-main skill-reveal">Tech Stack</h2>

      <div className="skills-grid">
        {skills.map((skill, idx) => (
          <div key={idx} className="skill-reveal glass-card skill-card">
            <div className="skill-dot" />
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-category">{skill.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
