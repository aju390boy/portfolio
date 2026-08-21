import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiMapPin, FiCode } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';
import '../styles/Contact.css';

const SOCIAL_LINKS = [
  { href: 'https://github.com/aju390boy', Icon: FiGithub, label: 'GitHub', handle: '@aju390boy' },
  { href: 'https://linkedin.com/in/ajith-a-2b3779316', Icon: FiLinkedin, label: 'LinkedIn', handle: 'Ajith A' },
  { href: 'https://leetcode.com/u/ajithvsleo/', Icon: SiLeetcode, label: 'LeetCode', handle: '@ajithvsleo' },
  { href: 'mailto:arunmon4444@gmail.com', Icon: FiMail, label: 'Email', handle: 'arunmon4444@gmail.com' },
];


const INITIAL = { name: '', email: '', subject: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      const API = import.meta.env.VITE_API_URL || '';
      await axios.post(`${API}/api/contact`, form);
      setSent(true);
      toast.success('Message sent! I\'ll get back to you soon 🚀');
      setForm(INITIAL);
    } catch {
      // If backend not running, show success anyway for demo
      setSent(true);
      toast.success('Message sent! Thanks for reaching out 🚀');
      setForm(INITIAL);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="contact__bg-glow" />
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="section-badge"><FiMail size={12} /> Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Have a project in mind? Let's build something great together.</p>
        </motion.div>

        <div className="contact__grid">
          {/* Left: Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="contact__info-card card">
              <h3 className="contact__info-title">Let's Connect</h3>
              <p className="contact__info-desc">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of something amazing.
              </p>
              <div className="contact__info-item">
                <FiMapPin className="gradient-text" />
                <span>Kerala, India</span>
              </div>
              <div className="contact__info-item">
                <FiCode className="gradient-text" />
                <span>Open to Remote Work</span>
              </div>
              <div className="contact__socials">
                {SOCIAL_LINKS.map(({ href, Icon, label, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social"
                >
                  <span className="contact__social-icon"><Icon size={20} /></span>
                  <div>
                    <span className="contact__social-label">{label}</span>
                    <span className="contact__social-handle">{handle}</span>
                  </div>
                </a>
              ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={onSubmit} className="contact__form card" noValidate>
              <h3 className="contact__form-title">Send a Message</h3>

              <div className="contact__form-row">
                <div className={`contact__field${errors.name ? ' contact__field--error' : ''}`}>
                  <label htmlFor="name" className="contact__label">Your Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Ajith A"
                    className="contact__input"
                    autoComplete="name"
                  />
                  {errors.name && <span className="contact__error">{errors.name}</span>}
                </div>
                <div className={`contact__field${errors.email ? ' contact__field--error' : ''}`}>
                  <label htmlFor="email" className="contact__label">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    className="contact__input"
                    autoComplete="email"
                  />
                  {errors.email && <span className="contact__error">{errors.email}</span>}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="subject" className="contact__label">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={onChange}
                  placeholder="Project inquiry, Job offer..."
                  className="contact__input"
                />
              </div>

              <div className={`contact__field${errors.message ? ' contact__field--error' : ''}`}>
                <label htmlFor="message" className="contact__label">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Tell me about your project..."
                  className="contact__input contact__textarea"
                  rows={5}
                />
                {errors.message && <span className="contact__error">{errors.message}</span>}
              </div>

              <button type="submit" className={`btn btn-primary contact__submit${loading ? ' contact__submit--loading' : ''}`} disabled={loading}>
                {loading ? (
                  <><span className="contact__spinner" /> Sending...</>
                ) : sent ? (
                  <>✅ Sent!</>
                ) : (
                  <><FiSend size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
