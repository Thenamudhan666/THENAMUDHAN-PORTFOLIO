import React from 'react';
import { ChevronUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import PORTFOLIO_CONFIG from '../data/portfolioConfig';
import sanitizeUrl from '../utils/sanitizeUrl';

const SOCIAL_ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  mail: Mail,
};

const Footer = () => {
  const { identity, socials } = PORTFOLIO_CONFIG;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <a href="#top" className="back-to-top">
          <ChevronUp size={18} />
          <span>Back to Top</span>
        </a>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            &copy; {identity.copyrightYear} {identity.name} · Chennai, India
          </p>

          <div className="site-footer__socials">
            {socials.map((social) => {
              const IconComp = SOCIAL_ICON_MAP[social.icon] || Mail;
              const isMail = social.href.startsWith('mailto:');
              const href = isMail ? social.href : sanitizeUrl(social.href);

              return (
                <a
                  key={social.name}
                  href={href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  className="footer-social-btn"
                  aria-label={social.name}
                  title={social.name}
                >
                  <IconComp size={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
