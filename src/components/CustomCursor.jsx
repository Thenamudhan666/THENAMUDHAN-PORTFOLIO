import React, { useEffect, useRef } from 'react';
import { animate } from 'animejs';

const CustomCursor = () => {
  const mainRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;

      // Update main cursor immediately
      if (mainRef.current) {
        animate(mainRef.current, {
          translateX: clientX,
          translateY: clientY,
          duration: 0
        });
      }

      // Staggered trail effect
      if (trailRef.current) {
        animate(trailRef.current, {
          translateX: clientX,
          translateY: clientY,
          duration: 500,
          easing: 'easeOutExpo'
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={mainRef} />
      <div className="custom-cursor--trail" ref={trailRef} />
    </>
  );
};

export default CustomCursor;
