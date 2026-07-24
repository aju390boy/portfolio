import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiCode } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import '../styles/About.css';

// ─── Custom animated counter (no external deps) ──────────────────────────────
const useCountUp = (target, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [target, duration, start]);

  return count;
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const STATS = [
  { value: 13,  label: 'Repositories',      suffix: '+' },
  { value: 100, label: 'LeetCode Solved',   suffix: '+' },
  { value: 3,   label: 'Projects Deployed', suffix: ''  },
  { value: 1,   label: 'Year of Learning',  suffix: '+' },
];

const TIMELINE = [
  { year: '2023', title: 'The Beginning',    desc: 'Started learning HTML, CSS and JavaScript from scratch. Built first mini projects.',                                          icon: '🌱' },
  { year: '2024', title: 'Into the Stack',   desc: 'Learned Node.js, Express, MongoDB. Built VXOR- — a full MERN application. Joined LeetCode.',                                icon: '⚡' },
  { year: '2025', title: 'Deepening Skills', desc: 'Focus shifted to React.js, clean UI design, and daily DSA practice. Deployed projects on Vercel.',                           icon: '🔮' },
  { year: '2026', title: 'Learning & Building', desc: 'Exploring TypeScript, Docker and System Design. Open to Full-Time, Internship & Freelance roles.',                        icon: '🚀' },
];

const SOCIALS = [
  { href: 'https://github.com/aju390boy',            Icon: FiGithub,  label: 'GitHub'   },
  { href: 'https://linkedin.com/in/ajith-a-2b3779316', Icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'https://leetcode.com/u/aju390boy/',        Icon: SiLeetcode, label: 'LeetCode' },
];

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] } },
});

// ─── Stat item with its own counter ───────────────────────────────────────────
const StatItem = ({ stat, started }) => {
  const count = useCountUp(stat.value, 2000, started);
  return (
    <div className="about__stat">
      <span className="about__stat-value gradient-text">
        {count}{stat.suffix}
      </span>
      <span className="about__stat-label">{stat.label}</span>
    </div>
  );
};

// ─── Main component ────────────────────────────────────────────────────────────
const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">

        {/* Header */}
        <motion.div
          className="section-header"
          variants={fadeUp()}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <span className="section-badge">
            <FiCode size={12} /> About Me
          </span>
          <h2 className="section-title">Who Am I?</h2>
          <p className="section-subtitle">
            A passionate developer from Kerala, India — building the web, one component at a time.
          </p>
        </motion.div>

        <div className="about__grid">

          {/* ── Avatar column ─────────────────────────────────────────── */}
          <motion.div
            className="about__avatar-col"
            variants={fadeUp(0.1)}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="about__avatar-wrap">
              <div className="about__avatar-ring" />
              <div className="about__avatar-ring about__avatar-ring--2" />
              <div className="about__avatar-img">
                <span className="about__avatar-initials">AJ</span>
              </div>
              <div className="about__avatar-badge">
                <span className="status-dot" />
                <span>Available for work</span>
              </div>
            </div>

            <div className="about__social-row">
              {SOCIALS.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-icon"
                  aria-label={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Content column ────────────────────────────────────────── */}
          <div className="about__content">
            <motion.div
              variants={fadeUp(0.15)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <h3 className="about__heading">
                I'm <span className="gradient-text">Ajith A</span> — MERN Stack Developer
              </h3>
              <p className="about__bio">
                I'm a self-driven full-stack developer passionate about building real-world
                applications with the MERN stack. My journey started with a curiosity for how
                things actually work — and that curiosity hasn't stopped since.
              </p>
              <p className="about__bio">
                I believe in{' '}
                <strong className="gradient-text">"Build slow. Build right."</strong> — writing
                clean, maintainable code rather than rushing to ship. When I'm not coding, I'm
                solving DSA problems on LeetCode and exploring TypeScript, Docker, and System Design.
              </p>
              <div className="about__tags">
                {['Full-Time', 'Internship', 'Freelance'].map(t => (
                  <span key={t} className="tag tag-primary">Open to: {t}</span>
                ))}
              </div>
            </motion.div>

            {/* Animated stats — each manages its own counter */}
            <motion.div
              className="about__stats"
              variants={fadeUp(0.25)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              {STATS.map(stat => (
                <StatItem key={stat.label} stat={stat} started={inView} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── Timeline ───────────────────────────────────────────────── */}
        <motion.div
          className="about__timeline-section"
          variants={fadeUp(0.3)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <h3 className="about__timeline-title">My Journey</h3>
          <div className="about__timeline">
            {TIMELINE.map((item, i) => (
              <div
                key={item.year}
                className={`about__timeline-item${i % 2 !== 0 ? ' about__timeline-item--right' : ''}`}
              >
                <div className="about__timeline-content card">
                  <span className="about__timeline-icon">{item.icon}</span>
                  <span className="about__timeline-year">{item.year}</span>
                  <h4 className="about__timeline-heading">{item.title}</h4>
                  <p className="about__timeline-desc">{item.desc}</p>
                </div>
                <div className="about__timeline-dot" />
              </div>
            ))}
            <div className="about__timeline-line" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
