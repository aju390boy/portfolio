import { useState, useEffect, useCallback } from 'react';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import HireMe from './components/HireMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

// Scroll progress bar
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop / (el.scrollHeight - el.clientHeight) * 100;
      setProgress(scrolled);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <div id="scroll-progress" style={{ width: `${progress}%` }} />;
};

// Floating section nav dots
const NavDots = () => {
  const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'hireme', 'contact'];
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="nav-dots" aria-label="Section navigation">
      {sections.map(s => (
        <button
          key={s}
          className={`nav-dot${active === s ? ' nav-dot--active' : ''}`}
          onClick={() => scrollTo(s)}
          aria-label={`Go to ${s}`}
          title={s.charAt(0).toUpperCase() + s.slice(1)}
        />
      ))}
      <style>{`
        .nav-dots {
          position: fixed;
          right: 24px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 900;
        }
        .nav-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--border);
          border: none;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          padding: 0;
        }
        .nav-dot:hover { background: var(--primary); transform: scale(1.4); }
        .nav-dot--active {
          background: var(--primary);
          height: 24px;
          border-radius: 4px;
          box-shadow: 0 0 8px var(--primary);
        }
        @media (max-width: 900px) { .nav-dots { display: none; } }
      `}</style>
    </div>
  );
};

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const onLoaded = useCallback(() => setLoaded(true), []);

  // Developer console easter egg
  useEffect(() => {
    if (loaded) {
      console.log('%c 🚀 Ajith A — Portfolio ', 'background: linear-gradient(90deg, #7C3AED, #06B6D4); color: white; font-size: 18px; font-weight: bold; padding: 10px 20px; border-radius: 8px;');
      console.log('%c Built with MERN Stack | React + Node.js + MongoDB + Express', 'color: #A78BFA; font-size: 12px;');
      console.log('%c "Build slow. Build right." — @aju390boy', 'color: #34D399; font-size: 12px; font-style: italic;');
      console.log('%c 📌 GitHub: https://github.com/aju390boy', 'color: #60A5FA; font-size: 12px;');
    }
  }, [loaded]);

  return (
    <ThemeProvider>
      {!loaded && <Loader onComplete={onLoaded} />}
      <div style={{ visibility: loaded ? 'visible' : 'hidden' }}>
        <ScrollProgress />
        <CustomCursor />
        <NavDots />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <HireMe />
          <Contact />
        </main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: 'var(--card-bg)',
              color: 'var(--text)',
              border: '1px solid var(--border)',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '0.88rem',
            },
            success: {
              iconTheme: { primary: '#10B981', secondary: 'white' },
            },
            error: {
              iconTheme: { primary: 'hsl(328, 100%, 65%)', secondary: 'white' },
            },
          }}
        />
      </div>
    </ThemeProvider>
  );
}
