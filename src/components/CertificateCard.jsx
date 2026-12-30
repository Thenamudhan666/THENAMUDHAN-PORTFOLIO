import React, { useState } from 'react';
import { ZoomIn, Calendar, ExternalLink } from 'lucide-react';
import sanitizeUrl from '../utils/sanitizeUrl';
import {
  classifyCertificate,
  formatCertificateTitle,
  getDriveFileId,
} from '../utils/certificateUtils';

const MetallicSeal = () => (
  <svg
    className="cert-plaque__seal"
    viewBox="0 0 64 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M21 44 L15 72 L26 64 L31 73 L32 48 Z"
      fill="currentColor"
      fillOpacity="0.45"
    />
    <path
      d="M43 44 L49 72 L38 64 L33 73 L32 48 Z"
      fill="currentColor"
      fillOpacity="0.65"
    />
    <circle
      cx="32"
      cy="28"
      r="22"
      fill="rgba(16, 20, 28, 0.92)"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="32"
      cy="28"
      r="17.5"
      fill="currentColor"
      fillOpacity="0.16"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="3 2.5"
    />
    <path
      d="M24.5 28.5 L29.5 33.5 L40 22.5"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const CertificateCard = ({
  cert,
  ownerName,
  onOpen,
  onSelectCard,
  isActive = true,
  shouldLoadThumb = true,
}) => {
  const fileId = getDriveFileId(cert.link);
  const theme = classifyCertificate(cert);
  const [sourceIndex, setSourceIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  const candidateUrls = fileId
    ? [
        `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`,
        `https://lh3.googleusercontent.com/d/${fileId}=w800`,
      ]
    : [];

  const activeUrl = shouldLoadThumb ? candidateUrls[sourceIndex] || '' : '';
  const hasRealImage = Boolean(activeUrl) && imgLoaded;

  const handleImageError = () => {
    setImgLoaded(false);
    setSourceIndex((prev) => prev + 1);
  };

  const formattedTitle = formatCertificateTitle(cert.title);

  const handlePrimaryClick = () => {
    if (!isActive && onSelectCard) {
      onSelectCard();
      return;
    }
    if (onOpen) {
      onOpen();
    }
  };

  return (
    <article
      className={`cert-plaque${isActive ? ' cert-plaque--active' : ' cert-plaque--inactive'}`}
      style={{
        '--cert-accent': theme.accent,
        '--cert-accent-soft': theme.accentSoft,
        '--cert-accent-border': theme.accentBorder,
      }}
    >
      {/* Top Framed Artwork Stage (clean unobstructed image OR custom diploma plaque) */}
      <button
        type="button"
        className="cert-plaque__stage"
        onClick={handlePrimaryClick}
        aria-label={
          isActive
            ? `Preview certificate: ${formattedTitle}`
            : `Bring certificate into focus: ${formattedTitle}`
        }
      >
        <span className="cert-plaque__sheen" aria-hidden="true" />

        {activeUrl && (
          <div
            className={`cert-plaque__mat${
              hasRealImage ? ' cert-plaque__mat--visible' : ''
            }`}
          >
            <img
              src={activeUrl}
              alt={formattedTitle}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="cert-plaque__thumb"
              onLoad={() => setImgLoaded(true)}
              onError={handleImageError}
            />
            <span className="cert-plaque__hover-lens" aria-hidden="true">
              <ZoomIn size={20} />
              <span>{isActive ? 'Preview Certificate' : 'Focus Certificate'}</span>
            </span>
          </div>
        )}

        {/* Bespoke Diploma Plaque fallback when Drive doesn't expose an image thumbnail */}
        {!hasRealImage && (
          <div className="cert-plaque__diploma">
            <div className="cert-plaque__frame-border" aria-hidden="true">
              <span className="cert-corner cert-corner--tl" />
              <span className="cert-corner cert-corner--tr" />
              <span className="cert-corner cert-corner--bl" />
              <span className="cert-corner cert-corner--br" />
            </div>

            <div className="cert-plaque__diploma-seal">
              <MetallicSeal />
            </div>

            <div className="cert-plaque__center">
              <span className="cert-plaque__eyebrow">{theme.eyebrow}</span>
              <h3 className="cert-plaque__diploma-title">{formattedTitle}</h3>
              <div className="cert-plaque__flourish" aria-hidden="true">
                <span />
                <i />
                <span />
              </div>
              <p className="cert-plaque__recipient">
                Awarded to <strong>{ownerName}</strong>
              </p>
            </div>
          </div>
        )}
      </button>

      {/* Dedicated Plaque Footer below the frame — zero overlap over logos or signatures */}
      <div className="cert-plaque__footer">
        <div className="cert-plaque__meta-row">
          <span className="cert-plaque__cat">{theme.label}</span>
          {cert.date && (
            <span className="cert-plaque__date">
              <Calendar size={12} aria-hidden="true" />
              {cert.date}
            </span>
          )}
        </div>

        <h3 className="cert-plaque__title">{formattedTitle}</h3>

        <div className="cert-plaque__actions-row">
          <span className="cert-plaque__issuer">
            {cert.issuer || 'Verified Credential'}
          </span>

          <div className="cert-plaque__buttons">
            <button
              type="button"
              className="cert-plaque__inspect-btn"
              onClick={handlePrimaryClick}
            >
              <ZoomIn size={14} aria-hidden="true" />
              <span>{isActive ? 'Preview' : 'Focus'}</span>
            </button>

            {cert.link && (
              <a
                href={sanitizeUrl(cert.link)}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-plaque__ext-btn"
                title="Open original file"
                aria-label={`Open original file for ${formattedTitle}`}
              >
                <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default CertificateCard;
