import React from 'react';
import { MapPin, ArrowDownRight } from 'lucide-react';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';

const About = () => {
  const { about, images, identity } = PORTFOLIO_CONFIG;

  return (
    <section id="about" className="about-split" aria-labelledby="about-heading">
      <div className="about-split__media">
        <img
          src={images.aboutPortrait}
          alt={`Portrait of ${identity.name}`}
          className="about-split__portrait"
        />
      </div>

      <div
        className="about-split__content"
        style={{ backgroundImage: `url(${images.aboutTextBg})` }}
      >
        <div className="about-split__overlay" aria-hidden="true" />

        <div className="about-split__body">
          <h2 id="about-heading" className="about-split__heading">
            {about.heading}
          </h2>
          <div className="section-accent-rule" aria-hidden="true" />

          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className="about-split__paragraph">
              {paragraph}
            </p>
          ))}

          <div className="about-split__relocation">
            <MapPin size={16} aria-hidden="true" />
            <span>{about.relocationBadge}</span>
          </div>

          <a href={about.ctaHref} className="cta-btn cta-btn--orange">
            <span>{about.ctaLabel}</span>
            <ArrowDownRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
