import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiArrowDown, FiCode } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import '../styles/Hero.css';

// Stored as component references, NOT pre-rendered JSX
const SOCIAL_LINKS = [
  { href: 'https://github.com/aju390boy', Icon: FiGithub, label: 'GitHub' },
  { href: 'https://linkedin.com/in/ajith-a-2b3779316', Icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'https://leetcode.com/u/ajithvsleo/', Icon: SiLeetcode, label: 'LeetCode' },
];

const TECH_BADGES = ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'TypeScript', 'DSA'];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.2 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.alpha = Math.random() * 0.35 + 0.05;
        this.brightness = Math.floor(60 + Math.random() * 40); // 60–100% white
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = `hsl(0, 0%, ${this.brightness}%)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId); };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="hero">
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero__greeting">
            <span className="hero__wave">👋</span>
            <span>Hi there, I'm</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero__name">
            Ajith A<span className="hero__dot">.</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="hero__roles">
            <span className="hero__role-prefix">&gt;&nbsp;</span>
            <TypeAnimation
              sequence={[
                'MERN Stack Developer', 2000,
                'React Specialist', 2000,
                'Full-Stack Engineer', 2000,
                'DSA Enthusiast', 2000,
                'Open to Opportunities', 2000,
              ]}
              wrapper="span"
              speed={45}
              repeat={Infinity}
              className="hero__typewriter"
            />
            <span className="hero__cursor-blink">_</span>
          </motion.div>

          <motion.p variants={itemVariants} className="hero__motto">
            <span className="mono">"</span>Build slow. Build right.<span className="mono">"</span>
            <span className="hero__location"> 📍 Kerala, India</span>
          </motion.p>

          <motion.div variants={itemVariants} className="hero__cta">
            <button onClick={() => scrollTo('projects')} className="btn btn-primary hero__btn">
              <FiCode size={18} /> View Projects
            </button>
            <a
              href="https://github.com/aju390boy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary hero__btn"
            >
              <FiGithub size={18} /> GitHub Profile
            </a>
            <a
              href="/Ajith_A_Resume.pdf"
              download
              className="btn btn-ghost hero__btn"
            >
              <FiArrowDown size={18} /> Resume
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero__socials">
            {SOCIAL_LINKS.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
            <span className="hero__social-line" />
          </motion.div>
        </motion.div>

        {/* Code Card */}
        <motion.div
          className="hero__code-card"
          initial={{ opacity: 0, x: 60, rotateY: -20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__code-header">
            <span className="hero__code-dot hero__code-dot--red" />
            <span className="hero__code-dot hero__code-dot--yellow" />
            <span className="hero__code-dot hero__code-dot--green" />
            <span className="hero__code-filename">ajith.js</span>
          </div>
          <pre className="hero__code-body">
            <code>{`const ajith = {
  name: "Ajith A",
  role: "MERN Developer",
  location: "Kerala, India",
  
  stack: {
    frontend: ["React.js", "CSS3"],
    backend: ["Node.js", "Express"],
    database: ["MongoDB"],
    tools: ["Git", "Postman"],
  },
  
  learning: [
    "TypeScript",
    "Docker",
    "System Design",
  ],
  
  openTo: [
    "Full-Time",
    "Internship",
    "Freelance",
  ],
  
  motto: () =>
    "Build slow. Build right. 🚀",
};`}</code>
          </pre>
        </motion.div>
      </div>

      {/* Tech Badges Marquee */}
      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...TECH_BADGES, ...TECH_BADGES].map((t, i) => (
            <span key={i} className="hero__badge">{t}</span>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero__scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <button onClick={() => scrollTo('about')} className="hero__scroll-btn" aria-label="Scroll down">
          <div className="hero__scroll-mouse">
            <div className="hero__scroll-wheel" />
          </div>
        </button>
        <span>Scroll down</span>
      </motion.div>

      {/* Floating badges */}
      <div className="hero__float-badges">
        {['⚛️ React', '🍃 MongoDB', '🟢 Node'].map((b, i) => (
          <motion.span
            key={b}
            className="hero__float-badge"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.7 }}
          >
            {b}
          </motion.span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
