import React from 'react';
import { Rocket, Award, Code2 } from 'lucide-react';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';

const ICON_MAP = {
  rocket: Rocket,
  award: Award,
  code: Code2,
};

const Specialties = () => {
  const { specialties, images } = PORTFOLIO_CONFIG;

  return (
    <section
      id="specialties"
      className="parallax-section specialties-strip"
      style={{ backgroundImage: `url(${images.specialtiesBg})` }}
      aria-label="Core portfolio highlights"
    >
      <div className="parallax-overlay parallax-overlay--medium" aria-hidden="true" />

      <div className="container specialties-strip__grid">
        {specialties.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Code2;
          return (
            <a key={item.id} href={item.href} className="specialty-box">
              <div className="specialty-box__icon">
                <IconComponent size={48} strokeWidth={1.6} />
              </div>
              <h3 className="specialty-box__title">{item.title}</h3>
              <p className="specialty-box__desc">{item.description}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default Specialties;
