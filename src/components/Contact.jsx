import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate('.contact-reveal', {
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
    <section id="contact" className="section contact-section" ref={sectionRef}>
      <span className="heading-pre contact-reveal">05 / contact</span>
      <h2 className="heading-main contact-reveal">Start a Conversation</h2>

      <div className="contact-reveal glass-card contact-card">
        <h3 className="contact-card__title">Open to Opportunities</h3>

        <p className="contact-card__text">
          Currently looking for roles that challenge my technical creative edges.
          Whether you have a project in mind or just want to talk tech, my inbox is always open.
        </p>

        <div className="contact-card__links">
          <a href="mailto:thenamudhan24@gmail.com" className="btn btn-primary">
            Send Email <ArrowUpRight size={16} />
          </a>
          <a href="https://github.com/Thenamudhan666" target="_blank" rel="noreferrer" className="btn btn-secondary">
            <GithubIcon size={16} /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/thenamudhan-s-a4b008326?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="btn btn-secondary">
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
