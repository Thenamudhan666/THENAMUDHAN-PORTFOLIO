import React from 'react';
import { ExternalLink, CheckCircle2, PlayCircle } from 'lucide-react';
import { GithubIcon } from './Icons';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';
import sanitizeUrl from '../utils/sanitizeUrl';

/**
 * Safely extracts a YouTube embed URL from standard youtube.com / youtu.be links.
 * Returns null if invalid or empty.
 */
const getYoutubeEmbedUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;

    let videoId = '';
    const host = parsed.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      videoId = parsed.searchParams.get('v') || '';
      if (!videoId && parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] || '';
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
};

const FeaturedBuilds = () => {
  const { featuredBuilds, images } = PORTFOLIO_CONFIG;

  return (
    <section id="demos" className="showcase-block" aria-labelledby="demos-heading">
      {/* Dark #1C1C1C Header Band matching reference */}
      <div className="section-band">
        <div className="container section-band__inner">
          <h2 id="demos-heading" className="section-band__title">
            {featuredBuilds.heading}
          </h2>
          <p className="section-band__subtitle">{featuredBuilds.subtitle}</p>
          <a
            href={sanitizeUrl(featuredBuilds.ctaHref)}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn--crimson"
          >
            <GithubIcon size={18} />
            <span>{featuredBuilds.ctaLabel}</span>
          </a>
        </div>
      </div>

      {/* Parallax Showcase Area (2-column grid matching Films layout) */}
      <div
        className="parallax-section showcase-parallax"
        style={{ backgroundImage: `url(${images.demosBg})` }}
      >
        <div className="parallax-overlay parallax-overlay--dark" aria-hidden="true" />

        <div className="container builds-grid">
          {featuredBuilds.items.map((item) => {
            const embedUrl = getYoutubeEmbedUrl(item.youtubeUrl);

            return (
              <article key={item.id} className="build-card">
                <div className="build-card__stage">
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      title={item.title}
                      className="build-card__iframe"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      className="build-card__visual"
                      style={{ '--card-accent': item.accent || '#38bdf8' }}
                    >
                      <div className="build-card__visual-top">
                        <span className="build-card__category">{item.category}</span>
                        <PlayCircle size={20} className="build-card__stage-icon" aria-hidden="true" />
                      </div>

                      <ul className="build-card__highlights">
                        {item.highlights.map((point) => (
                          <li key={point}>
                            <CheckCircle2 size={15} aria-hidden="true" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="build-card__stack">
                        {item.stack.map((tech) => (
                          <span key={tech} className="build-card__pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="build-card__body">
                  <h3 className="build-card__title">{item.title}</h3>
                  <p className="build-card__desc">{item.description}</p>

                  <div className="build-card__actions">
                    <a
                      href={sanitizeUrl(item.repoUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="build-card__link"
                    >
                      <GithubIcon size={16} />
                      <span>Source Code</span>
                    </a>
                    {item.liveUrl && (
                      <a
                        href={sanitizeUrl(item.liveUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="build-card__link build-card__link--accent"
                      >
                        <ExternalLink size={16} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedBuilds;
