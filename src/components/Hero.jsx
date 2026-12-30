import React from 'react';
import { ChevronDown } from 'lucide-react';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';

const Hero = () => {
  const { identity, images } = PORTFOLIO_CONFIG;

  return (
    <section
      id="top"
      className="parallax-section hero-banner"
      style={{ backgroundImage: `url(${images.heroBg})` }}
    >
      <div className="hero-banner__scrim" aria-hidden="true" />

      <div className="hero-banner__content">
        <h1 className="hero-banner__name">{identity.heroName}</h1>
        <div className="hero-banner__divider" aria-hidden="true" />
        <p className="hero-banner__tagline">{identity.tagline}</p>
      </div>

      <a
        href="#about"
        className="hero-banner__scroll"
        aria-label="Scroll to About Me"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
};

export default Hero;
