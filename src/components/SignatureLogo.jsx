import React from 'react';

/**
 * Custom white handwritten-style SVG signature logo for Thenamudhan,
 * inspired by the transparent overlay signature header in the reference portfolio.
 */
const SignatureLogo = ({ className = '' }) => (
  <svg
    className={`signature-logo ${className}`}
    viewBox="0 0 260 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Thenamudhan signature logo"
  >
    {/* Expressive handwritten wordmark using loaded script font with crisp flourish stroke */}
    <text
      x="6"
      y="37"
      fill="#FFFFFF"
      fontFamily="'Allura', 'Great Vibes', 'Brush Script MT', 'Segoe Script', cursive"
      fontSize="38"
      fontWeight="400"
      letterSpacing="0.5"
    >
      Thenamudhan
    </text>
    {/* Signature underline flourish */}
    <path
      d="M12 46 C 68 42, 148 40, 224 44 C 234 44.5, 242 42.5, 248 39"
      stroke="#FFFFFF"
      strokeOpacity="0.82"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="252" cy="37" r="2.2" fill="#E06C38" />
  </svg>
);

export default SignatureLogo;
