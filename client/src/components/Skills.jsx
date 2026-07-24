import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import {
  SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiTypescript,
  SiPython, SiGit, SiPostman, SiVercel, SiBootstrap,
} from 'react-icons/si';
import { FiCode, FiDatabase, FiServer, FiTool, FiCpu, FiLayout, FiBox } from 'react-icons/fi';

import '../styles/Skills.css';

const CATEGORIES = [
  { id: 'frontend', label: 'Frontend', icon: <FiCode /> },
  { id: 'backend', label: 'Backend', icon: <FiServer /> },
  { id: 'database', label: 'Database', icon: <FiDatabase /> },
  { id: 'tools', label: 'Tools', icon: <FiTool /> },
  { id: 'dsa', label: 'DSA / CS', icon: <FiCpu /> },
];

const SKILLS = {
  frontend: [
    { name: 'React.js', icon: <SiReact />, level: 85, color: '#61DAFB' },
    { name: 'JavaScript', icon: <SiJavascript />, level: 80, color: '#F7DF1E' },
    { name: 'HTML5', icon: <FiLayout />, level: 90, color: '#E34F26' },
    { name: 'CSS3', icon: <FiBox />, level: 85, color: '#1572B6' },
    { name: 'Bootstrap', icon: <SiBootstrap />, level: 75, color: '#7952B3' },
    { name: 'TypeScript', icon: <SiTypescript />, level: 50, color: '#3178C6' },
  ],
  backend: [
    { name: 'Node.js', icon: <SiNodedotjs />, level: 78, color: '#339933' },
    { name: 'Express.js', icon: <SiExpress />, level: 75, color: '#FFFFFF' },
    { name: 'Python', icon: <SiPython />, level: 55, color: '#3776AB' },
    { name: 'JavaScript', icon: <SiJavascript />, level: 80, color: '#F7DF1E' },
  ],
  database: [
    { name: 'MongoDB', icon: <SiMongodb />, level: 75, color: '#47A248' },
    { name: 'Mongoose', icon: <SiMongodb />, level: 72, color: '#880000' },
  ],
  tools: [
    { name: 'Git', icon: <SiGit />, level: 78, color: '#F05032' },
    { name: 'Postman', icon: <SiPostman />, level: 80, color: '#FF6C37' },
    { name: 'Vercel', icon: <SiVercel />, level: 85, color: '#FFFFFF' },
  ],
  dsa: [
    { name: 'Arrays & Strings', icon: <FiCpu />, level: 80, color: '#A78BFA' },
    { name: 'Trees & Graphs', icon: <FiCpu />, level: 70, color: '#34D399' },
    { name: 'Dynamic Programming', icon: <FiCpu />, level: 60, color: '#F472B6' },
    { name: 'LeetCode 100+', icon: <FiCpu />, level: 75, color: '#FCD34D' },
  ],
};


const SkillCard = ({ skill, inView, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ '--skill-color': skill.color }}
    >
      <div className="skill-card__icon" style={{ color: skill.color }}>
        {skill.icon}
      </div>
      <span className="skill-card__name">{skill.name}</span>
      <div className="skill-card__bar-wrap">
        <motion.div
          className="skill-card__bar"
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
          style={{ background: skill.color }}
        />
      </div>
      <span className="skill-card__level">{skill.level}%</span>
      {hovered && (
        <motion.div
          className="skill-card__glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ boxShadow: `0 0 30px ${skill.color}40` }}
        />
      )}
    </motion.div>
  );
};

const Skills = () => {
  const [active, setActive] = useState('frontend');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="skills__bg-glow" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-badge"><FiCode size={12} /> Tech Arsenal</span>
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">The technologies I work with to build production-ready applications.</p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="skills__tabs"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`skills__tab${active === cat.id ? ' skills__tab--active' : ''}`}
              onClick={() => setActive(cat.id)}
            >
              {cat.icon} {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="skills__grid">
          {SKILLS[active].map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} inView={inView} index={i} />
          ))}
        </div>

        {/* Proficiency Legend */}
        <motion.div
          className="skills__legend"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span>Beginner</span>
          <div className="skills__legend-bar">
            <div className="skills__legend-fill" />
          </div>
          <span>Expert</span>
        </motion.div>

        {/* Currently Learning Banner */}
        <motion.div
          className="skills__learning"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <span className="skills__learning-label">Currently leveling up →</span>
          <div className="skills__learning-tags">
            {['TypeScript', 'Docker', 'System Design', 'Redis'].map(t => (
              <span key={t} className="tag tag-secondary">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
