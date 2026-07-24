import { useEffect, useState } from 'react';
import '../styles/Loader.css';

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.random() * 18 + 4;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 400);
      }
      setProgress(Math.round(current));
    }, 90);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loader${done ? ' loader--done' : ''}`}>
      <div className="loader__bg" />
      <div className="loader__content">
        <div className="loader__logo">
          <span className="loader__bracket">&lt;</span>
          <span className="loader__name">AJ</span>
          <span className="loader__bracket">/&gt;</span>
        </div>
        <p className="loader__tagline">Build slow. Build right.</p>
        <div className="loader__bar-wrap">
          <div className="loader__bar" style={{ width: `${progress}%` }} />
        </div>
        <span className="loader__percent">{progress}%</span>
      </div>
    </div>
  );
};

export default Loader;
