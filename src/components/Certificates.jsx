import React, { useState, useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { ExternalLink, Award, Loader2, AlertCircle, FileText } from 'lucide-react';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwwXNk-UcqyHtr3sKFPndo4qP3WE468Ac00m0ThM6omR3sfsOdFbjZlCMrfcTxxYdUCOQ/exec';

const getFileId = (url) => {
  if (!url) return null;
  const match = url.match(/\/d\/([^/]+)/) || url.match(/id=([^&]+)/);
  return match ? match[1] : null;
};

const CertificateCard = ({ cert }) => {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const fileId = getFileId(cert.link);
  
  // Use lh3.googleusercontent.com — works for publicly shared Drive files
  const thumbUrl = fileId ? `https://lh3.googleusercontent.com/d/${fileId}` : '';

  return (
    <div className="cert-card glass-card cert-reveal">
      <div className="cert-card__img-container">
        {/* Placeholder shown during loading OR if image errors */}
        {(!imgLoaded || imgError) && (
          <div className={`cert-card__placeholder ${imgError ? 'error-state' : ''}`}>
            {imgError ? (
              <div className="pdf-fallback">
                <div className="pdf-fallback__icon-wrap">
                  <FileText size={40} className="pdf-icon" />
                </div>
                <span className="pdf-fallback__label">CERTIFICATE</span>
                <span className="pdf-fallback__title">{cert.title}</span>
              </div>
            ) : (
              <Award size={48} className="award-icon" />
            )}
          </div>
        )}
        
        {!imgError && thumbUrl && (
          <img 
            src={thumbUrl} 
            alt={cert.title} 
            className="cert-card__img"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            style={{ 
              opacity: imgLoaded ? 1 : 0,
              transform: `scale(${imgLoaded ? 1 : 1.1})`,
              transition: 'opacity 0.8s ease, transform 0.8s ease'
            }}
          />
        )}
      </div>
      
      <div className="cert-card__content">
        <div className="cert-card__info">
          <h3 className="cert-card__title">{cert.title}</h3>
          <span className="cert-card__issuer">{cert.issuer || 'Certification'}</span>
        </div>

        <div className="cert-card__footer">
          <span className="cert-card__date">{cert.date}</span>
          <div className="cert-card__actions">
            <a 
              href={cert.link} 
              target="_blank" 
              rel="noreferrer" 
              className="cert-card__link"
              title="View Original"
            >
              <ExternalLink size={18} />
            </a>
            {/* If it's likely a PDF, we can add a specific direct preview link too */}
            <a 
              href={`https://drive.google.com/file/d/${fileId}/preview`} 
              target="_blank" 
              rel="noreferrer" 
              className="cert-card__link preview"
              title="Quick Preview"
            >
              <FileText size={16} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Certificates = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const fetchCerts = async () => {
      try {
        const response = await fetch(SCRIPT_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setCerts(data);
      } catch (err) {
        console.error('Error fetching certificates:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCerts();
  }, []);

  useEffect(() => {
    if (!loading && certs.length > 0) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            animate('.cert-reveal', {
              translateY: [40, 0],
              opacity: [0, 1],
              easing: 'easeOutExpo',
              duration: 1200,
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
    }
  }, [loading, certs]);

  return (
    <section id="certificates" className="section certificates-section" ref={sectionRef}>
      <div className="section-header cert-reveal">
        <span className="heading-pre">04 / certifications</span>
        <h2 className="heading-main">Academic & Professional</h2>
      </div>

      {loading ? (
        <div className="cert-loading">
          <Loader2 className="animate-spin" size={32} />
          <p>Syncing with Google Drive...</p>
        </div>
      ) : error ? (
        <div className="cert-error glass-card">
          <AlertCircle size={32} />
          <p>Unable to load certificates. Check your Drive folder permissions.</p>
        </div>
      ) : (
        <div className="certificates-grid">
          {certs.map((cert, idx) => (
            <CertificateCard key={idx} cert={cert} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Certificates;
