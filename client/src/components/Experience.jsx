import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiCode, FiBookOpen, FiZap, FiTarget } from 'react-icons/fi';
import '../styles/Experience.css';

const JOURNEY = [
  {
    icon: '🌱',
    phase: 'Foundation',
    period: '2023',
    title: 'Where it all began',
    items: [
      'Started with HTML, CSS & vanilla JavaScript',
      'Built first mini-projects and personal portfolio',
      'Learned DOM manipulation and event handling',
      'Discovered a love for building things on the web',
    ],
    color: '#10B981',
  },
  {
    icon: '⚡',
    phase: 'Stack Growth',
    period: '2024',
    title: 'Going full-stack',
    items: [
      'Learned Node.js, Express.js & REST API design',
      'Mastered MongoDB & Mongoose for data modeling',
      'Built VXOR- — a complete MERN application with auth',
      'Joined LeetCode — started daily DSA practice',
    ],
    color: '#7C3AED',
  },
  {
    icon: '🔮',
    phase: 'React Focus',
    period: '2025',
    title: 'Mastering the frontend',
    items: [
      'Deep dive into React.js — hooks, context, optimization',
      'Sorting Algorithm Visualizer deployed on Vercel',
      'Built Starbucks clone — advanced CSS & animations',
      'Reached 100+ LeetCode problems solved',
    ],
    color: '#06B6D4',
  },
  {
    icon: '🚀',
    phase: 'Current',
    period: '2026 →',
    title: 'Leveling up',
    items: [
      'Learning TypeScript, Docker & System Design',
      'Building more complex MERN applications',
      'Open to Full-Time, Internship & Freelance roles',
      'Motto: "Build slow. Build right."',
    ],
    color: '#F59E0B',
    current: true,
  },
];

const CURRENTLY = [
  { icon: <FiCode />, label: 'Building', value: 'Full-Stack MERN Apps' },
  { icon: <FiBookOpen />, label: 'Learning', value: 'TypeScript · Docker · System Design' },
  { icon: <FiZap />, label: 'Practising', value: 'LeetCode DSA daily' },
  { icon: <FiTarget />, label: 'Open To', value: 'Full-Time · Internship · Freelance' },
];

const Experience = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-badge"><FiCode size={12} /> Journey</span>
          <h2 className="section-title">My Developer Journey</h2>
          <p className="section-subtitle">From zero to full-stack — the milestones that shaped my skills.</p>
        </motion.div>

        {/* Timeline Cards */}
        <div className="experience__timeline">
          {JOURNEY.map((item, i) => (
            <motion.div
              key={item.phase}
              className={`experience__card card${item.current ? ' experience__card--current' : ''}`}
              style={{ '--phase-color': item.color }}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="experience__card-left">
                <div className="experience__icon" style={{ background: `${item.color}20`, border: `2px solid ${item.color}50` }}>
                  {item.icon}
                </div>
                <div className="experience__phase-info">
                  <span className="experience__phase-label" style={{ color: item.color }}>{item.phase}</span>
                  <span className="experience__period">{item.period}</span>
                </div>
              </div>
              <div className="experience__card-right">
                <h3 className="experience__card-title">{item.title}</h3>
                <ul className="experience__items">
                  {item.items.map((itm, j) => (
                    <motion.li
                      key={j}
                      className="experience__item"
                      initial={{ opacity: 0, x: 10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: i * 0.12 + j * 0.06 }}
                    >
                      <span className="experience__item-dot" style={{ background: item.color }} />
                      {itm}
                    </motion.li>
                  ))}
                </ul>
              </div>
              {item.current && (
                <div className="experience__current-badge">
                  <span className="status-dot" /> Now
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Current Status Cards */}
        <motion.div
          className="experience__status"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h3 className="experience__status-title">Current Status</h3>
          <div className="experience__status-grid">
            {CURRENTLY.map(item => (
              <div key={item.label} className="experience__status-card card">
                <span className="experience__status-icon gradient-text">{item.icon}</span>
                <span className="experience__status-label">{item.label}</span>
                <span className="experience__status-value">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fun fact */}
        <motion.div
          className="experience__funfact"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          <span className="experience__funfact-icon">⚡</span>
          <p><strong>Fun fact:</strong> I think in terms of time complexity 😄</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
