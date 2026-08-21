import { useState, useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiStar } from 'react-icons/fi';
import voltticketImg  from '../assets/voltticket_project.png';
import rmaImg         from '../assets/rma_dashboard_project.png';
import sortingImg     from '../assets/sorting_project.png';
import vxorImg        from '../assets/vxor_project.png';
import '../styles/Projects.css';

// ─── Pure framer-motion 3-D tilt ──────────────────────────────────────────────
const TiltCard = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(ySpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {children}
    </motion.div>
  );
};

// ─── Projects (ordered: VoltTicket → RMA → Sorting → VXOR) ───────────────────
const PROJECTS = [
  {
    id: 1,
    title: 'VoltTicket',
    emoji: '🎟️',
    tag: 'MERN',
    category: 'mern',
    featured: true,
    description: 'A full-stack event ticketing platform built with MERN stack. Features event creation, QR code tickets, booking management, and a real-time admin dashboard.',
    longDesc: 'VoltTicket is a complete event ticketing system built on the MERN stack. It includes user authentication with JWT, event CRUD operations, QR-code-based ticket generation, booking status tracking, and an admin panel for managing events and revenue analytics.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT', 'QR Code', 'REST API'],
    github: 'https://github.com/aju390boy/voltticket',
    live: null,
    image: voltticketImg,
    color: '#E5E5E5',
  },
  {
    id: 2,
    title: 'RMA Dashboard',
    emoji: '📊',
    tag: 'MERN',
    category: 'mern',
    featured: true,
    description: 'Return Merchandise Authorization dashboard with data tables, status tracking (Approved/Rejected/Pending), filters, and return trend charts. Built with MERN stack.',
    longDesc: 'The RMA Dashboard is an enterprise-grade admin panel for managing return merchandise authorizations. It features paginated data tables, multi-filter search, real-time status updates, return trend analytics with charts, and role-based access control — all built with the MERN stack.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Chart.js', 'REST API'],
    github: 'https://github.com/aju390boy/rma-dashboard',
    live: null,
    image: rmaImg,
    color: '#A0A0A0',
  },
  {
    id: 3,
    title: 'Sorting Visualizer',
    emoji: '⚡',
    tag: 'Frontend',
    category: 'frontend',
    featured: false,
    description: 'Interactive sorting algorithm visualizer with animated bar charts. Supports Bubble, Merge, Quick Sort with speed control. Deployed on Vercel.',
    longDesc: 'An interactive sorting algorithm visualizer that brings DSA concepts to life. Users can select algorithms, control animation speed, and watch the sorting process in real time with color-coded bar transitions.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Algorithm Design', 'Canvas API'],
    github: 'https://github.com/aju390boy/sorting-algorithm-',
    live: 'https://sorting-algorithm-red.vercel.app/',
    image: sortingImg,
    color: '#707070',
  },
  {
    id: 4,
    title: 'VXOR-',
    emoji: '🔮',
    tag: 'MERN',
    category: 'mern',
    featured: false,
    description: 'A full-stack MERN web application with authentication, real-time features, RESTful APIs, and a responsive glassmorphism UI. Built with clean architecture.',
    longDesc: 'VXOR- is a full-stack application built with the complete MERN stack (MongoDB, Express, React, Node.js). Features include user authentication with JWT, protected routes, RESTful API design, and a responsive glassmorphism UI.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'EJS', 'JWT', 'REST API'],
    github: 'https://github.com/aju390boy/VXOR-',
    live: null,
    image: vxorImg,
    color: '#505050',
  },
];

const FILTERS = ['All', 'MERN', 'Frontend'];

// ─── Modal ─────────────────────────────────────────────────────────────────────
const ProjectModal = ({ project, onClose }) => (
  <motion.div
    className="project-modal-overlay"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className="project-modal"
      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 40 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      onClick={e => e.stopPropagation()}
    >
      <button className="project-modal__close btn btn-icon" onClick={onClose}><FiX size={18} /></button>
      <div className="project-modal__img-wrap">
        <img src={project.image} alt={project.title} className="project-modal__img" />
        <div className="project-modal__img-overlay" style={{ background: `${project.color}18` }} />
      </div>
      <div className="project-modal__body">
        <div className="project-modal__header">
          <span className="project-modal__emoji">{project.emoji}</span>
          <div>
            <h3 className="project-modal__title">{project.title}</h3>
            <span className="tag tag-primary">{project.tag}</span>
          </div>
        </div>
        <p className="project-modal__desc">{project.longDesc}</p>
        <div className="project-modal__tech">
          {project.tech.map(t => <span key={t} className="tag tag-secondary">{t}</span>)}
        </div>
        <div className="project-modal__links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <FiGithub size={16} /> View Code
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <FiExternalLink size={16} /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  </motion.div>
);

// ─── Main component ────────────────────────────────────────────────────────────
const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tag === filter || p.category === filter.toLowerCase());

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-badge"><FiGithub size={12} /> Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Things I've built to sharpen my skills and solve real problems.</p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          className="projects__filters"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {FILTERS.map(f => (
            <button
              key={f}
              className={`projects__filter${filter === f ? ' projects__filter--active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project grid */}
        <motion.div className="projects__grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <TiltCard>
                  <div
                    className={`project-card${project.featured ? ' project-card--featured' : ''}`}
                    style={{ '--project-color': project.color }}
                    onClick={() => setSelected(project)}
                  >
                    {project.featured && (
                      <div className="project-card__featured-badge">
                        <FiStar size={10} /> Featured
                      </div>
                    )}
                    <div className="project-card__img-wrap">
                      <img src={project.image} alt={project.title} className="project-card__img" />
                      <div className="project-card__img-overlay" />
                    </div>
                    <div className="project-card__body">
                      <div className="project-card__header">
                        <span className="project-card__emoji">{project.emoji}</span>
                        <span className="tag tag-primary">{project.tag}</span>
                      </div>
                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__desc">{project.description}</p>
                      <div className="project-card__tech">
                        {project.tech.slice(0, 3).map(t => (
                          <span key={t} className="project-card__tech-tag">{t}</span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="project-card__tech-tag">+{project.tech.length - 3}</span>
                        )}
                      </div>
                      <div className="project-card__links" onClick={e => e.stopPropagation()}>
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-card__link">
                          <FiGithub size={16} /> Code
                        </a>
                        {project.live && (
                          <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--live">
                            <FiExternalLink size={16} /> Live
                          </a>
                        )}
                        <button className="project-card__link project-card__link--details">Details →</button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          className="projects__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <p>Want to see more?</p>
          <a href="https://github.com/aju390boy" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <FiGithub size={16} /> View All on GitHub
          </a>
        </motion.div>
      </div>

      {/* Detail modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
