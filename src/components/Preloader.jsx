import React, { useState, useEffect } from 'react';
import { animate } from 'animejs';

const BOOT_SEQUENCES = [
  "INITIALIZING TN_OS v1.0.4...",
  "LOADING SYSTEM CORE...",
  "ESTABLISHING SECURE CONNECTION...",
  "DECRYPTION COMPLETE.",
  "FETCHING PROJECTS...",
  "OPTIMIZING ASSETS...",
  "WELCOME, USER."
];

const Preloader = ({ onComplete }) => {
  const [currentLine, setCurrentLine] = useState(0);

  useEffect(() => {
    if (currentLine < BOOT_SEQUENCES.length) {
      const timeout = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
      }, currentLine === BOOT_SEQUENCES.length - 1 ? 1000 : 300);
      return () => clearTimeout(timeout);
    } else {
      // Fade out the preloader
      animate('.preloader', {
        opacity: [1, 0],
        translateY: [0, -20],
        easing: 'easeInExpo',
        duration: 800,
        complete: () => onComplete()
      });
    }
  }, [currentLine, onComplete]);

  return (
    <div className="preloader">
      <div className="preloader__container">
        <div className="preloader__terminal">
          {BOOT_SEQUENCES.slice(0, currentLine + 1).map((line, idx) => (
            <div key={idx} className="preloader__line">
              <span className="preloader__prompt">{'>'}</span> {line}
            </div>
          ))}
          {currentLine < BOOT_SEQUENCES.length && (
            <div className="preloader__cursor" />
          )}
        </div>
        <div className="preloader__progress">
          <div 
            className="preloader__bar" 
            style={{ width: `${(currentLine / BOOT_SEQUENCES.length) * 100}%` }} 
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;
