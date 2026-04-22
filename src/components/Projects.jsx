import React, { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ExternalLink, Star, GitFork, Code2, AlertCircle, Loader2 } from 'lucide-react';
import { GithubIcon } from './Icons';

const GITHUB_USERNAME = 'Thenamudhan666';

// Repos to pin / highlight at the top (by exact repo name)
const PINNED = [
  'Air-Drawing-with-Hand-Tracking-Snap-to-Clear',
  'Doctor-Strange-Magic-Circle-Real-Time-Hand-Tracking-FX',
  'EXPENSE-TRACKER',
  'MOVIE-LIST',
];

// Repos to hide (forks, irrelevant, etc.)
const EXCLUDED = [];

const langColor = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#555555',
  default: '#39ff8e',
};

const SkeletonCard = () => (
  <div className="proj-card glass-card proj-skeleton">
    <div className="skel skel-icon" />
    <div className="skel skel-title" />
    <div className="skel skel-line" />
    <div className="skel skel-line skel-line--short" />
    <div className="proj-card__tags" style={{ marginTop: '1rem' }}>
      <div className="skel skel-tag" />
      <div className="skel skel-tag" />
    </div>
  </div>
);

const Projects = () => {
  const sectionRef = useRef(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          { headers: { Accept: 'application/vnd.github+json' } }
        );
        if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
        const data = await res.json();

        const filtered = data
          .filter(r => !r.fork && !EXCLUDED.includes(r.name))
          .sort((a, b) => {
            const aPin = PINNED.indexOf(a.name);
            const bPin = PINNED.indexOf(b.name);
            if (aPin !== -1 && bPin !== -1) return aPin - bPin;
            if (aPin !== -1) return -1;
            if (bPin !== -1) return 1;
            return new Date(b.updated_at) - new Date(a.updated_at);
          });

        setRepos(filtered);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  // Animate cards whenever repos or showAll changes
  useEffect(() => {
    if (repos.length === 0) return;
    animate('.proj-card', {
      translateY: [30, 0],
      opacity: [0, 1],
      easing: 'easeOutExpo',
      duration: 900,
      delay: stagger(100),
    });
  }, [repos, showAll]);

  // Intersection observer for section entrance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate('.projects-section .heading-pre, .projects-section .heading-main', {
            translateY: [20, 0],
            opacity: [0, 1],
            easing: 'easeOutExpo',
            duration: 800,
            delay: stagger(100),
          });
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const displayed = showAll ? repos : repos.slice(0, 6);

  return (
    <section id="projects" className="section projects-section" ref={sectionRef}>
      <span className="heading-pre">03 / work</span>
      <h2 className="heading-main">
        GitHub Projects
        {!loading && !error && (
          <span className="repo-count-badge">{repos.length} repos</span>
        )}
      </h2>

      {/* Error State */}
      {error && (
        <div className="proj-error">
          <AlertCircle size={20} />
          <span>Failed to load repos: {error}</span>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="projects-grid">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Repos Grid */}
      {!loading && !error && (
        <>
          <div className="projects-grid">
            {displayed.map((repo, idx) => (
              <div key={repo.id} className="proj-card glass-card">
                <div>
                  <div className="proj-card__header">
                    <div className="proj-card__icon">
                      <Code2 size={20} />
                    </div>
                    <div className="proj-card__links">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${repo.name} on GitHub`}
                        title="View on GitHub"
                      >
                        <GithubIcon size={18} />
                      </a>
                      {repo.homepage && (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${repo.name} live demo`}
                          title="Live Demo"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="proj-card__title">
                    {repo.name.replace(/-/g, ' ').replace(/_/g, ' ')}
                    {PINNED.includes(repo.name) && (
                      <span className="pinned-badge">Featured</span>
                    )}
                  </h3>
                  <p className="proj-card__desc">
                    {repo.description || 'No description provided.'}
                  </p>
                </div>

                <div className="proj-card__footer">
                  {/* Language */}
                  {repo.language && (
                    <span className="proj-lang">
                      <span
                        className="proj-lang__dot"
                        style={{ background: langColor[repo.language] || langColor.default }}
                      />
                      {repo.language}
                    </span>
                  )}

                  {/* Stars & Forks */}
                  <div className="proj-stats">
                    <span className="proj-stat">
                      <Star size={13} /> {repo.stargazers_count}
                    </span>
                    <span className="proj-stat">
                      <GitFork size={13} /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {repos.length > 6 && (
            <div className="proj-show-more">
              <button
                className="btn-show-more"
                onClick={() => setShowAll(prev => !prev)}
              >
                {showAll ? 'Show Less' : `Show All ${repos.length} Repos`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Projects;
