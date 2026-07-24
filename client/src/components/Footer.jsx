import { FiGithub, FiLinkedin, FiHeart, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import '../styles/Footer.css';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const NAV = ['about', 'skills', 'projects', 'experience', 'contact'];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <button className="footer__logo" onClick={() => scrollTo('hero')}>
            <span className="footer__logo-bracket">&lt;</span>
            AJ
            <span className="footer__logo-bracket">/&gt;</span>
          </button>
          <p className="footer__tagline mono">"Build slow. Build right."</p>
        </div>

        <div className="footer__nav">
          {NAV.map(s => (
            <button key={s} onClick={() => scrollTo(s)} className="footer__link">
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <div className="footer__socials">
          <a href="https://github.com/aju390boy" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="GitHub"><FiGithub /></a>
          <a href="https://linkedin.com/in/ajith-a-2b3779316" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="https://leetcode.com/u/aju390boy/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="LeetCode"><SiLeetcode /></a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} Ajith A. Built with <FiHeart className="footer__heart" /> using MERN Stack.
          </p>
          <button onClick={() => scrollTo('hero')} className="footer__back-top btn btn-ghost btn-icon" aria-label="Back to top">
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
