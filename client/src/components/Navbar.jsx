import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import '../styles/Navbar.css';

const NAV_LINKS = [
  { to: 'about', label: 'About' },
  { to: 'skills', label: 'Skills' },
  { to: 'projects', label: 'Projects' },
  { to: 'experience', label: 'Journey' },
  { to: 'contact', label: 'Contact' },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = ['hero', ...NAV_LINKS.map(l => l.to), 'hireme'];
    const observers = [];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.4 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (to) => {
    scrollTo(to);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <button className="navbar__logo" onClick={() => scrollTo('hero')}>
            <span className="navbar__logo-bracket">&lt;</span>
            <span className="navbar__logo-text">AJ</span>
            <span className="navbar__logo-bracket">/&gt;</span>
          </button>

          {/* Desktop Links */}
          <ul className="navbar__links">
            {NAV_LINKS.map(link => (
              <li key={link.to}>
                <button
                  onClick={() => handleNav(link.to)}
                  className={`navbar__link${active === link.to ? ' navbar__link--active' : ''}`}
                >
                  {link.label}
                  <span className="navbar__link-underline" />
                </button>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="navbar__actions">
            <div className="navbar__status">
              <span className="status-dot" />
              <span>Available</span>
            </div>
            <button
              className="btn btn-icon navbar__theme-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              onClick={() => handleNav('hireme')}
              className="btn btn-primary navbar__hire-btn"
            >
              Hire Me
            </button>
            <button
              className="navbar__hamburger"
              onClick={() => setMenuOpen(p => !p)}
              aria-label="Menu"
            >
              {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="mobile-menu__links">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <button
                    onClick={() => handleNav(link.to)}
                    className="mobile-menu__link"
                  >
                    <span className="mobile-menu__num">0{i + 1}.</span> {link.label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.07 }}
              >
                <button
                  onClick={() => handleNav('hireme')}
                  className="btn btn-primary mobile-menu__hire"
                >
                  Hire Me
                </button>
              </motion.li>
            </ul>
            <div className="mobile-menu__theme">
              <button className="btn btn-ghost" onClick={toggleTheme}>
                {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
