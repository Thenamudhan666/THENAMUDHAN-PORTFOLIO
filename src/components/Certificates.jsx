import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ExternalLink,
  Award,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { LinkedinIcon } from './Icons';
import CertificateVerticalCarousel from './CertificateVerticalCarousel';
import {
  classifyCertificate,
  formatCertificateTitle,
  getDriveFileId,
} from '../utils/certificateUtils';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';
import sanitizeUrl from '../utils/sanitizeUrl';

const Certificates = () => {
  const { certificates, identity, images } = PORTFOLIO_CONFIG;
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchCerts = async () => {
      try {
        const response = await fetch(certificates.scriptUrl);
        if (!response.ok) throw new Error('Failed to load certificates');
        const data = await response.json();
        if (active && Array.isArray(data)) {
          setCerts(data);
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchCerts();
    return () => {
      active = false;
    };
  }, [certificates.scriptUrl]);

  // Build category filter tabs dynamically based on actual loaded certificates
  const categories = useMemo(() => {
    const counts = new Map();
    const labels = new Map();

    certs.forEach((cert) => {
      const theme = classifyCertificate(cert);
      counts.set(theme.key, (counts.get(theme.key) || 0) + 1);
      labels.set(theme.key, theme.label);
    });

    const list = [{ key: 'all', label: 'All Credentials', count: certs.length }];
    counts.forEach((count, key) => {
      list.push({ key, label: labels.get(key), count });
    });

    return list;
  }, [certs]);

  const filteredCerts = useMemo(() => {
    if (activeFilter === 'all') return certs;
    return certs.filter((cert) => classifyCertificate(cert).key === activeFilter);
  }, [certs, activeFilter]);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setLightboxIndex(null);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredCerts.length) % filteredCerts.length
    );
  }, [filteredCerts.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredCerts.length
    );
  }, [filteredCerts.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeCert = lightboxIndex !== null ? filteredCerts[lightboxIndex] : null;
  const activeFileId = activeCert ? getDriveFileId(activeCert.link) : null;

  return (
    <section
      id="certificates"
      className="showcase-block"
      aria-labelledby="certificates-heading"
    >
      {/* Dark #1C1C1C Header Band matching reference */}
      <div className="section-band">
        <div className="container section-band__inner">
          <h2 id="certificates-heading" className="section-band__title">
            {certificates.heading}
          </h2>
          <p className="section-band__subtitle">
            Drag vertically, use Prev / Next, or click any card in the GSAP stack — click the centered certificate for full preview.
          </p>
          <a
            href={sanitizeUrl(certificates.ctaHref)}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn--linkedin"
          >
            <LinkedinIcon size={17} />
            <span>{certificates.ctaLabel}</span>
          </a>
        </div>
      </div>

      {/* Parallax GSAP Vertical Carousel Showcase */}
      <div
        className="parallax-section showcase-parallax showcase-parallax--carousel"
        style={{ backgroundImage: `url(${images.certificatesBg})` }}
      >
        <div className="parallax-overlay parallax-overlay--deep" aria-hidden="true" />

        <div className="container">
          {loading ? (
            <div className="status-panel">
              <Loader2 className="spin-icon" size={32} />
              <p>Loading verified certificates...</p>
            </div>
          ) : error ? (
            <div className="status-panel">
              <AlertCircle size={32} />
              <p>Unable to load certificates right now. Please try again later.</p>
            </div>
          ) : (
            <>
              {/* Dynamic Domain Filter Bar */}
              {categories.length > 2 && (
                <div
                  className="cert-filters"
                  role="tablist"
                  aria-label="Filter certificates by category"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={activeFilter === cat.key}
                      className={`cert-filter-pill${
                        activeFilter === cat.key ? ' cert-filter-pill--active' : ''
                      }`}
                      onClick={() => handleFilterChange(cat.key)}
                    >
                      <span>{cat.label}</span>
                      <span className="cert-filter-pill__count">{cat.count}</span>
                    </button>
                  ))}
                </div>
              )}

              <CertificateVerticalCarousel
                key={activeFilter}
                certs={filteredCerts}
                ownerName={identity.name}
                onOpenLightbox={(originalIndex) => setLightboxIndex(originalIndex)}
              />
            </>
          )}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {activeCert && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={closeLightbox}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close preview"
          >
            <X size={26} />
          </button>

          {filteredCerts.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous certificate"
            >
              <ChevronLeft size={32} />
            </button>
          )}

          <div className="lightbox__stage" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox__viewport">
              {activeFileId ? (
                <iframe
                  src={sanitizeUrl(
                    `https://drive.google.com/file/d/${activeFileId}/preview`
                  )}
                  title={activeCert.title}
                  className="lightbox__iframe"
                  allow="autoplay"
                />
              ) : (
                <div className="status-panel">
                  <Award size={40} />
                  <p>{formatCertificateTitle(activeCert.title)}</p>
                </div>
              )}
            </div>

            <div className="lightbox__footer">
              <div className="lightbox__info">
                <h3 className="lightbox__title">
                  {formatCertificateTitle(activeCert.title)}
                </h3>
                <p className="lightbox__sub">
                  {activeCert.issuer || 'Verified Credential'}
                  {activeCert.date ? ` · ${activeCert.date}` : ''}
                  {` · ${lightboxIndex + 1} of ${filteredCerts.length}`}
                </p>
              </div>
              <a
                href={sanitizeUrl(activeCert.link)}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-btn cta-btn--blue cta-btn--sm"
              >
                <span>Open Original</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </div>

          {filteredCerts.length > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next certificate"
            >
              <ChevronRight size={32} />
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Certificates;
