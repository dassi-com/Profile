import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Github } from 'lucide-react';

const menuItems = [
  { id: 'hero', label: 'Accueil' },
  { id: 'about', label: 'À propos' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'skills', label: 'Compétences' },
  { id: 'projects', label: 'Projets' },
  { id: 'contact', label: 'Contact' }
];

const Header = () => {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const rafRef = useRef(null);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  useEffect(() => {
    const ids = menuItems.map((i) => i.id);
    let current = '';

    const update = () => {
      rafRef.current = null;
      const offset = window.scrollY + 140;
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && offset >= el.offsetTop && offset < el.offsetTop + el.offsetHeight) {
          if (id !== current) {
            current = id;
            setActive(id);
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <motion.header
        className="site-header"
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 4 }}
        style={{ top: scrolled ? 16 : 24 }}
      >
        <div className="pill-nav">
          <button className="pill-logo" onClick={() => scrollTo('hero')}>
            <div className="pill-logo-icon">
              <Code2 size={18} strokeWidth={2.5} />
            </div>
            <span className="pill-logo-text">
              Dorlane<span className="pill-logo-dot">.</span>
            </span>
          </button>

          <nav className="pill-menu">
            {menuItems.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="pill-item"
                style={{ color: active === id ? '#fff' : 'rgba(255,255,255,0.6)' }}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    className="pill-item-active"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="pill-item-label">{label}</span>
              </button>
            ))}
          </nav>

          <a
            href="https://github.com/dassi-com"
            target="_blank"
            rel="noreferrer"
            className="pill-github"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>

          <button className="pill-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </svg>
            )}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
          >
            <div className="mobile-overlay-inner" onClick={(e) => e.stopPropagation()}>
              {menuItems.map(({ id, label }, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`mobile-link ${active === id ? 'active' : ''}`}
                  onClick={() => scrollTo(id)}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .site-header {
          position: fixed;
          left: 50%;
          z-index: 200;
          transition: top 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .pill-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px 8px 8px;
          border-radius: 999px;
          background: rgba(26, 26, 26, 0.6);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
          gap: 12px;
          width: 92%;
          max-width: 920px;
        }

        .pill-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          background: none;
          border: none;
          cursor: pointer;
          transition: transform 0.3s ease;
          padding: 4px 8px;
        }

        .pill-logo:hover {
          transform: scale(1.05);
        }

        .pill-logo-icon {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--fushia-light), var(--fushia-dark));
          color: var(--deep-space);
          flex-shrink: 0;
        }

        .pill-logo-text {
          font-family: var(--font-sans);
          font-size: 18px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--white);
          white-space: nowrap;
        }

        .pill-logo-dot {
          color: var(--fushia);
        }

        .pill-menu {
          display: flex;
          gap: 2px;
          background: rgba(255, 255, 255, 0.04);
          padding: 4px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .pill-item {
          position: relative;
          padding: 8px 14px;
          border-radius: 999px;
          background: none;
          border: none;
          cursor: pointer;
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          transition: color 0.3s ease;
          outline: none;
        }

        .pill-item-active {
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: 999px;
          background: rgba(224, 106, 224, 0.18);
          box-shadow: inset 0 0 0 1px rgba(224, 106, 224, 0.3);
        }

        .pill-item-label {
          position: relative;
          z-index: 1;
        }

        .pill-github {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 16px;
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.03);
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .pill-github:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--white);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .pill-burger {
          display: none;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          transition: background 0.3s ease;
          flex-shrink: 0;
        }

        .pill-burger:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          z-index: 190;
          background: rgba(10, 10, 10, 0.92);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-overlay-inner {
          display: flex;
          flex-direction: column;
          gap: 8px;
          text-align: center;
        }

        .mobile-link {
          background: none;
          border: none;
          font-family: var(--font-sans);
          font-size: 32px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: rgba(255, 255, 255, 0.4);
          cursor: pointer;
          transition: color 0.3s ease, transform 0.3s ease;
          padding: 6px 0;
        }

        .mobile-link.active {
          color: var(--white);
          transform: scale(1.1);
        }

        .mobile-link.active {
          background: linear-gradient(90deg, var(--fushia), var(--fushia-light));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @media (max-width: 900px) {
          .pill-menu {
            display: none;
          }
          .pill-github {
            display: none;
          }
          .pill-burger {
            display: flex;
          }
        }

        @media (max-width: 576px) {
          .pill-logo-text {
            display: none;
          }
        }
      `}</style>
    </>
  );
};

export default Header;
