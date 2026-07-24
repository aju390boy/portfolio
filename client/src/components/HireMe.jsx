import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiMail, FiDownload, FiArrowRight } from 'react-icons/fi';
import '../styles/HireMe.css';

const ROLES = ['Full-Time', 'Internship', 'Freelance', 'Remote'];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const HireMe = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="hireme" className="hireme" ref={ref}>
      <div className="hireme__bg" />
      <div className="hireme__glow hireme__glow--1" />
      <div className="hireme__glow hireme__glow--2" />

      {/* Scrolling roles marquee */}
      <div className="hireme__marquee-top" aria-hidden="true">
        <div className="hireme__marquee-track">
          {[...ROLES, ...ROLES, ...ROLES].map((r, i) => (
            <span key={i} className="hireme__marquee-item">
              <span className="hireme__marquee-dot" /> {r}
            </span>
          ))}
        </div>
      </div>

      <div className="container hireme__inner">
        <motion.div
          className="hireme__content"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hireme__status-badge">
            <span className="status-dot" />
            <span>Available for Opportunities</span>
          </div>

          <h2 className="hireme__heading">
            Let's Build Something
            <span className="hireme__heading-accent"> Legendary.</span>
          </h2>

          <p className="hireme__desc">
            I'm actively seeking <strong>Full-Time, Internship</strong>, and <strong>Freelance</strong> opportunities.
            If you're looking for a passionate MERN developer who takes code quality seriously —
            <span className="gradient-text"> let's connect.</span>
          </p>

          <div className="hireme__offers">
            {[
              { icon: '💼', title: 'Full-Time Role', desc: 'React / MERN developer position' },
              { icon: '🎓', title: 'Internship', desc: 'Frontend or full-stack internship' },
              { icon: '🚀', title: 'Freelance', desc: 'Web apps, portfolios, landing pages' },
            ].map(o => (
              <div key={o.title} className="hireme__offer-card">
                <span className="hireme__offer-icon">{o.icon}</span>
                <div>
                  <strong className="hireme__offer-title">{o.title}</strong>
                  <p className="hireme__offer-desc">{o.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="hireme__cta">
            <button onClick={() => scrollTo('contact')} className="btn btn-primary hireme__btn">
              <FiMail size={18} /> Get In Touch
              <FiArrowRight size={16} className="hireme__btn-arrow" />
            </button>
            <a href="/Ajith_A_Resume.pdf" download className="btn btn-secondary hireme__btn">
              <FiDownload size={18} /> Download Resume
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom marquee */}
      <div className="hireme__marquee-bottom" aria-hidden="true">
        <div className="hireme__marquee-track hireme__marquee-track--reverse">
          {['React.js', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'DSA', 'REST API', 'Git',
            'React.js', 'Node.js', 'MongoDB', 'Express', 'TypeScript', 'DSA', 'REST API', 'Git'].map((t, i) => (
            <span key={i} className="hireme__marquee-item hireme__marquee-item--tech">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HireMe;
