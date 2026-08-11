import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown, Github, ArrowRight, Target, Coffee, User, Download } from 'lucide-react';
import kid from '../assets/me.png';

const ROLES = ["Développeuse Full-Stack", "Créatrice d'expériences web", "Architecte d'applications", "Créatrice africaine du web"];
const STATS = [
  { icon: Target, label: "Expérience", value: "3+ ans" },
  { icon: Coffee, label: "Projets livrés", value: "20+" },
  { icon: User, label: "Localisation", value: "Yaoundé" }
];
const TECH = ["React JS", "Next.js", "TypeScript", "Node.js", "Express", "React Native", "PostgreSQL", "Prisma", "Supabase", "Firebase", "MySQL", "Tailwind CSS"];

function useTypewriter(words) {
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const word = words[index];
    let timer;

    if (!deleting && display !== word) {
      timer = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), 60 + Math.random() * 40);
    } else if (!deleting && display === word) {
      timer = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && display.length > 0) {
      timer = setTimeout(() => setDisplay(word.slice(0, display.length - 1)), 30);
    } else {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timer);
  }, [display, deleting, index, words]);

  return display;
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 4.2 } }
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 22 } }
};

const itemSlow = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const Hero = () => {
  const typed = useTypewriter(ROLES);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="hero-section">
      {/* Fond aurora */}
      <div className="hero-bg">
        <div className="hero-aurora" />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />
        <div className="hero-grid" />
      </div>

      <div className="hero-inner">
        <motion.div className="hero-layout" variants={container} initial="hidden" animate="show">
          <motion.div
            className="hero-right"
            variants={{ hidden: { opacity: 0, scale: 0.92, x: -40 }, show: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 4.4 } } }}
          >
            <div className="hero-portrait-glow" />
            <div className="hero-portrait-glow-2" />

            <motion.div
              className="hero-portrait"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              <div className="hero-portrait-frame">
                <div className="hero-portrait-shine" />
                <img src={kid} alt="Dorlane Dassi — Développeuse Full-Stack" className="hero-img" />
              </div>

              <motion.div
                className="hero-float-badge hero-float-badge-1"
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
              >
                <div className="hero-float-icon"><Target size={16} /></div>
                <span className="hero-float-value">20+</span>
              </motion.div>

              <motion.div
                className="hero-float-badge hero-float-badge-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut', delay: 1 }}
              >
                <span className="hero-float-dot" />
                <span className="hero-float-text">Open to work</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <div className="hero-left">
            <motion.div variants={item} className="hero-badge">
              <span className="hero-status-dot">
                <span className="hero-status-ping" />
                <span className="hero-status-core" />
              </span>
              <span className="hero-status-text">Disponible</span>
            </motion.div>

            <motion.div variants={itemSlow} className="hero-code-line">
              <span className="hero-code-dollar">$</span>
              <span className="hero-code-whoami">whoami</span>
              <span className="hero-code-cursor">▍</span>
            </motion.div>

            <motion.h1 className="hero-name" variants={itemSlow}>
              <span className="hero-first">Dorlane</span>
              <span className="hero-last">Dassi</span>
            </motion.h1>

            <motion.div variants={item} className="hero-typewrap">
              <span className="hero-typed">{typed}</span>
              <span className="hero-typed-cursor">▍</span>
            </motion.div>

            <motion.p variants={item} className="hero-desc">
              Développeuse full-stack basée à Yaoundé, passionnée par la création d&apos;expériences
              numériques immersives et performantes. Je transforme vos idées en{" "}
              <strong>applications web complètes</strong> — du frontend React au backend Node.js.
            </motion.p>

            <motion.div variants={item} className="hero-ctas">
              <motion.button
                onClick={() => scrollTo('projects')}
                className="btn hero-cta-primary"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Sparkles size={18} />
                Voir mes projets
              </motion.button>

              <a
                href="https://github.com/dassi-com"
                target="_blank"
                rel="noreferrer"
                className="hero-cta-ghost"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>

              <motion.a
                href="/CV_Dorlane_Dassi.pdf"
                download
                className="hero-cta-ghost"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={16} />
                <span>CV</span>
              </motion.a>

              <button onClick={() => scrollTo('contact')} className="hero-cta-link">
                <span>Contact</span>
                <ArrowRight size={15} />
              </button>
            </motion.div>

            <motion.div variants={item} className="hero-stats">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  className="hero-stat"
                  whileHover={{ y: -4, scale: 1.02 }}
                >
                  <div className="hero-stat-icon">
                    <stat.icon size={16} />
                  </div>
                  <div>
                    <div className="hero-stat-value">{stat.value}</div>
                    <div className="hero-stat-label">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={item} className="hero-tech">
              {TECH.map((t) => (
                <motion.span key={t} whileHover={{ scale: 1.05, y: -2 }}>
                  {t}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6, duration: 1 }}
      >
        <span>Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}>
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: var(--deep-space);
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .hero-aurora {
          position: absolute;
          inset: 0;
          opacity: 0.4;
          animation: aurora 16s ease-in-out infinite;
          background:
            radial-gradient(ellipse 80% 55% at 0% 15%, rgba(224, 106, 224, 0.12), transparent 60%),
            radial-gradient(ellipse 55% 45% at 100% 85%, rgba(181, 74, 181, 0.18), transparent 60%),
            radial-gradient(ellipse 50% 50% at 50% 50%, rgba(120, 40, 140, 0.12), transparent 60%);
          background-size: 200% 200%;
        }

        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          mix-blend-mode: screen;
          animation: blob 18s ease-in-out infinite;
        }
        .hero-blob-1 { top: -15%; left: -8%; width: 45vw; height: 45vw; background: rgba(224, 106, 224, 0.18); }
        .hero-blob-2 { bottom: -12%; right: -8%; width: 38vw; height: 38vw; background: rgba(181, 74, 181, 0.12); animation-delay: 2.5s; }
        .hero-blob-3 { top: 35%; left: 55%; width: 25vw; height: 25vw; background: rgba(207, 143, 207, 0.08); animation-delay: 5s; }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(ellipse at 40% 50%, black 30%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at 40% 50%, black 30%, transparent 75%);
        }

        .hero-inner {
          position: relative;
          z-index: 10;
          width: 100%;
          padding: 140px 6vw 100px;
          max-width: 1400px;
          margin: 0 auto;
        }

        .hero-layout {
          display: grid;
          grid-template-columns: 440px 1fr;
          gap: 60px;
          align-items: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(224, 106, 224, 0.2);
          background: rgba(224, 106, 224, 0.04);
          backdrop-filter: blur(12px);
          margin-bottom: 24px;
        }

        .hero-status-dot {
          position: relative;
          width: 10px;
          height: 10px;
          display: flex;
        }
        .hero-status-ping {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: #22c55e;
          opacity: 0.75;
          animation: ping-anim 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        .hero-status-core {
          position: relative;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
        }
        @keyframes ping-anim {
          75%, 100% { transform: scale(2.2); opacity: 0; }
        }

        .hero-status-text {
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(224, 106, 224, 0.9);
        }

        .hero-code-line {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: var(--font-mono);
          font-size: 13px;
          color: rgba(255, 255, 255, 0.3);
          margin-bottom: 12px;
        }
        .hero-code-dollar { color: rgba(224, 106, 224, 0.6); }
        .hero-code-whoami { color: rgba(255, 255, 255, 0.4); }
        .hero-code-cursor {
          color: rgba(224, 106, 224, 0.6);
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        .hero-name {
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.03em;
          font-size: clamp(52px, 9vw, 96px);
          margin-bottom: 12px;
          display: flex;
          flex-direction: column;
        }
        .hero-first { color: var(--white); }
        .hero-last {
          background: linear-gradient(90deg, var(--fushia), var(--fushia-light));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-typewrap {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          font-size: clamp(18px, 3.5vw, 30px);
          color: rgba(255, 255, 255, 0.85);
          min-height: 44px;
          margin-bottom: 18px;
        }
        .hero-typed-cursor {
          width: 3px;
          height: 1.1em;
          background: rgba(224, 106, 224, 0.8);
          animation: blink 1s step-end infinite;
        }

        .hero-desc {
          font-size: 16px;
          line-height: 1.9;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 36px;
          max-width: 560px;
        }
        .hero-desc strong {
          color: var(--fushia-light);
          font-weight: 600;
        }

        .hero-ctas {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 40px;
        }

        .hero-cta-primary {
          position: relative;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(224, 106, 224, 0.25);
        }
        .hero-cta-primary:hover {
          box-shadow: 0 12px 48px rgba(224, 106, 224, 0.4);
        }

        .hero-cta-ghost {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 24px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          color: rgba(255, 255, 255, 0.6);
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 500;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .hero-cta-ghost:hover {
          color: var(--white);
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.05);
        }

        .hero-cta-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.4);
          transition: color 0.3s ease;
        }
        .hero-cta-link:hover {
          color: var(--fushia);
        }

        .hero-stats {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 28px;
        }

        .hero-stat {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 20px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
          cursor: default;
          transition: all 0.3s ease;
          flex: 1;
          min-width: 140px;
        }

        .hero-stat-icon {
          padding: 9px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(224, 106, 224, 0.15), rgba(181, 74, 181, 0.1));
          color: var(--fushia);
          display: flex;
        }

        .hero-stat-value {
          font-weight: 700;
          font-size: 20px;
          color: var(--white);
          line-height: 1.2;
        }

        .hero-stat-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: rgba(255, 255, 255, 0.35);
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .hero-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .hero-tech span {
          padding: 8px 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: rgba(255, 255, 255, 0.35);
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          border-radius: 8px;
          cursor: default;
          transition: all 0.3s ease;
        }
        .hero-tech span:hover {
          color: var(--fushia-light);
          border-color: rgba(224, 106, 224, 0.3);
          background: rgba(224, 106, 224, 0.06);
        }

        .hero-right {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-portrait-glow {
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(224, 106, 224, 0.12), rgba(181, 74, 181, 0.08), rgba(120, 40, 140, 0.15));
          filter: blur(120px);
          animation: blob 20s ease-in-out infinite;
        }
        .hero-portrait-glow-2 {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: rgba(224, 106, 224, 0.08);
          filter: blur(90px);
          animation: blob 20s ease-in-out infinite;
          animation-delay: 3.5s;
        }

        .hero-portrait {
          position: relative;
          z-index: 1;
        }

        .hero-portrait-frame {
          position: relative;
          width: 380px;
          height: 460px;
          border-radius: 32px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.06);
          box-shadow: 0 30px 100px rgba(0, 0, 0, 0.6);
        }

        .hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: scale(1.05);
          transition: transform 0.7s ease;
        }
        .hero-portrait-frame:hover .hero-img {
          transform: scale(1);
        }

        .hero-portrait-shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10, 10, 10, 0.8), transparent 60%);
          z-index: 2;
        }

        .hero-float-badge {
          position: absolute;
          padding: 14px 18px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          background: rgba(255, 255, 255, 0.04);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.3);
          display: flex;
          align-items: center;
          gap: 10px;
          z-index: 3;
        }

        .hero-float-badge-1 {
          top: -16px;
          right: -16px;
        }
        .hero-float-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: rgba(224, 106, 224, 0.15);
          color: var(--fushia);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-float-value {
          font-weight: 700;
          font-size: 18px;
          color: var(--white);
        }

        .hero-float-badge-2 {
          bottom: -14px;
          left: -20px;
        }
        .hero-float-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 8px rgba(34, 197, 94, 0.6);
        }
        .hero-float-text {
          font-family: var(--font-mono);
          font-size: 11px;
          color: rgba(255, 255, 255, 0.5);
          white-space: nowrap;
        }

        .hero-scroll {
          position: absolute;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .hero-scroll span {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.15);
        }
        .hero-scroll svg {
          color: rgba(255, 255, 255, 0.15);
        }

        @media (max-width: 1024px) {
          .hero-layout {
            grid-template-columns: 1fr;
            gap: 48px;
          }
          .hero-right {
            display: flex;
            padding-top: 10px;
          }
          .hero-portrait-frame {
            width: 340px;
            height: 400px;
          }
          .hero-portrait-glow {
            width: 420px;
            height: 420px;
          }
        }

        @media (max-width: 768px) {
          .hero-inner {
            padding: 120px 20px 80px;
          }
          .hero-stats {
            flex-direction: column;
          }
          .hero-ctas {
            flex-direction: column;
            align-items: stretch;
          }
          .hero-ctas .btn, .hero-cta-ghost, .hero-cta-link {
            width: 100%;
            justify-content: center;
          }
          .hero-portrait-frame {
            width: min(300px, 82vw);
            height: auto;
            aspect-ratio: 380 / 460;
          }
          .hero-portrait-glow {
            width: min(340px, 90vw);
            height: min(340px, 90vw);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
