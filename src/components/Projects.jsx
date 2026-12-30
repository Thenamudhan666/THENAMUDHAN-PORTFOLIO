import React, { useEffect, useState } from 'react';
import {
  Compass,
  Cpu,
  Layers,
  ExternalLink,
  Star,
  GitFork,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';
import sanitizeUrl from '../utils/sanitizeUrl';

const SERVICE_ICONS = {
  compass: Compass,
  cpu: Cpu,
  layers: Layers,
};

const LANG_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#8b949e',
  Jupyter: '#DA5B0B',
  default: '#38bdf8',
};

const Projects = () => {
  const { engineering, images } = PORTFOLIO_CONFIG;
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    const username = engineering.githubUsername;
    const cacheKey = `gh_repos_v2_${username}`;
    const cacheExpiryMs = 30 * 60 * 1000;

    const fetchRepos = async () => {
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          try {
            const { data, timestamp } = JSON.parse(cached);
            if (Date.now() - timestamp < cacheExpiryMs && Array.isArray(data)) {
              if (active) {
                setRepos(data);
                setLoading(false);
              }
              return;
            }
          } catch {
            // Invalid cache; continue to network fetch
          }
        }

        const res = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) throw new Error('GitHub request failed');
        const data = await res.json();

        const filtered = (Array.isArray(data) ? data : [])
          .filter((r) => !r.fork && !engineering.excludedRepos.includes(r.name))
          .sort((a, b) => {
            const aPin = engineering.pinnedRepos.indexOf(a.name);
            const bPin = engineering.pinnedRepos.indexOf(b.name);
            if (aPin !== -1 && bPin !== -1) return aPin - bPin;
            if (aPin !== -1) return -1;
            if (bPin !== -1) return 1;
            return new Date(b.updated_at) - new Date(a.updated_at);
          });

        if (active) {
          setRepos(filtered);
        }

        try {
          sessionStorage.setItem(
            cacheKey,
            JSON.stringify({ data: filtered, timestamp: Date.now() })
          );
        } catch {
          // Ignore storage errors
        }
      } catch {
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      active = false;
    };
  }, [engineering.githubUsername, engineering.excludedRepos, engineering.pinnedRepos]);

  const displayedRepos = showAll ? repos : repos.slice(0, 6);

  return (
    <section
      id="projects"
      className="showcase-block"
      aria-labelledby="engineering-heading"
    >
      {/* Dark #1C1C1C Header Band matching Website Design layout */}
      <div className="section-band">
        <div className="container section-band__inner">
          <h2 id="engineering-heading" className="section-band__title">
            {engineering.heading}
          </h2>
          <p className="section-band__subtitle">{engineering.subtitle}</p>
          <a href={engineering.ctaHref} className="cta-btn cta-btn--blue">
            <span>{engineering.ctaLabel}</span>
          </a>
        </div>
      </div>

      {/* Deep-space Horizon Parallax 2-Column Split */}
      <div
        className="parallax-section showcase-parallax showcase-parallax--horizon"
        style={{ backgroundImage: `url(${images.servicesBg})` }}
      >
        <div className="parallax-overlay parallax-overlay--deep" aria-hidden="true" />

        <div className="container engineering-split">
          {/* Left Column: 3 FDE Service Icon Boxes + Tech Stack */}
          <div className="engineering-split__left">
            <div className="service-list">
              {engineering.services.map((service) => {
                const IconComp = SERVICE_ICONS[service.icon] || Layers;
                return (
                  <div key={service.title} className="service-item">
                    <div className="service-item__icon">
                      <IconComp size={30} strokeWidth={1.7} />
                    </div>
                    <div className="service-item__text">
                      <h3 className="service-item__title">{service.title}</h3>
                      <p className="service-item__desc">{service.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="tech-stack-panel">
              <h3 className="tech-stack-panel__heading">Core Tech Stack</h3>
              <div className="tech-stack-grid">
                {engineering.skills.map((skill) => (
                  <div key={skill.name} className="tech-chip">
                    <span className="tech-chip__name">{skill.name}</span>
                    <span className="tech-chip__cat">{skill.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Stacked Live GitHub Repos */}
          <div className="engineering-split__right">
            <div className="repos-header">
              <div>
                <h3 className="repos-header__title">Live GitHub Repositories</h3>
                <p className="repos-header__sub">
                  Synced directly from @{engineering.githubUsername}
                </p>
              </div>
              {!loading && !error && (
                <span className="repos-count">{repos.length} repos</span>
              )}
            </div>

            {loading ? (
              <div className="status-panel status-panel--compact">
                <Loader2 className="spin-icon" size={28} />
                <p>Syncing GitHub repositories...</p>
              </div>
            ) : error ? (
              <div className="status-panel status-panel--compact">
                <AlertCircle size={28} />
                <p>Unable to reach GitHub right now. Visit my profile directly.</p>
              </div>
            ) : (
              <>
                <div className="repo-stack">
                  {displayedRepos.map((repo) => {
                    const isPinned = engineering.pinnedRepos.includes(repo.name);
                    const formattedName = repo.name.replace(/[-_]+/g, ' ');
                    const langDot =
                      LANG_COLORS[repo.language] || LANG_COLORS.default;

                    return (
                      <article key={repo.id} className="repo-card">
                        <div className="repo-card__top">
                          <div className="repo-card__title-wrap">
                            <h4 className="repo-card__title">{formattedName}</h4>
                            {isPinned && (
                              <span className="repo-card__badge">Featured</span>
                            )}
                          </div>

                          <div className="repo-card__links">
                            <a
                              href={sanitizeUrl(repo.html_url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${formattedName} on GitHub`}
                              title="View on GitHub"
                            >
                              <GithubIcon size={17} />
                            </a>
                            {repo.homepage && (
                              <a
                                href={sanitizeUrl(repo.homepage)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${formattedName} live demo`}
                                title="Live Demo"
                              >
                                <ExternalLink size={17} />
                              </a>
                            )}
                          </div>
                        </div>

                        <p className="repo-card__desc">
                          {repo.description ||
                            'Open-source repository on GitHub — click the icon above to explore the implementation.'}
                        </p>

                        <div className="repo-card__meta">
                          {repo.language && (
                            <span className="repo-card__lang">
                              <span
                                className="repo-card__dot"
                                style={{ backgroundColor: langDot }}
                              />
                              {repo.language}
                            </span>
                          )}
                          <div className="repo-card__stats">
                            <span>
                              <Star size={13} /> {repo.stargazers_count}
                            </span>
                            <span>
                              <GitFork size={13} /> {repo.forks_count}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {repos.length > 6 && (
                  <div className="repos-footer">
                    <button
                      type="button"
                      className="cta-btn cta-btn--outline"
                      onClick={() => setShowAll((prev) => !prev)}
                    >
                      {showAll ? 'Show Less' : `Show All ${repos.length} Repos`}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
