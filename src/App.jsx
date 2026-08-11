import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Parcours from './components/Parcours';
import Skills from './components/skills';
import Projects from './components/projects';
import Contact from './components/Contact';
import BootLoader from './components/BootLoader';

const WHATSAPP_NUMBER = "237682190482";

function App() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="App">
      {!booted && <BootLoader onFinish={() => setBooted(true)} />}

      <AnimatePresence>
        {booted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Header />
            <main>
              <Hero />
              <div className="sw-divider" />
              <About />
              <div className="sw-divider" />
              <Parcours />
              <div className="sw-divider" />
              <Skills />
              <div className="sw-divider" />
              <Projects />
              <div className="sw-divider" />
              <Contact />
            </main>

            <footer className="site-footer">
              <div className="container-md">
                <div className="footer-inner">
                  <div className="footer-logo">
                    <MessageCircle size={16} className="footer-logo-icon" />
                    <span>Dorlane<span className="footer-logo-dot">.</span></span>
                  </div>
                  <span className="footer-copy">© {new Date().getFullYear()} TOUS DROITS RÉSERVÉS.</span>
                  <span className="footer-made">
                    Conçu avec <Heart size={14} className="footer-heart" /> en React JS
                  </span>
                </div>
              </div>
            </footer>

            {/* Bouton WhatsApp flottant */}
            <motion.a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="whatsapp-float"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ delay: 4.5, type: 'spring', stiffness: 260, damping: 20 }}
              aria-label="Me contacter sur WhatsApp"
            >
              <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
                <path d="M16.004 3C8.828 3 3 8.828 3 16.004c0 2.29.6 4.534 1.744 6.513L3 29l6.67-1.745A12.94 12.94 0 0 0 16.004 29C23.18 29 29 23.172 29 16.004S23.18 3 16.004 3zm0 23.64c-2.02 0-4.003-.544-5.727-1.575l-.41-.244-3.977 1.04 1.06-3.876-.267-.427a10.56 10.56 0 0 1-1.622-5.624c0-5.857 4.766-10.623 10.623-10.623 2.837 0 5.503 1.105 7.508 3.112a10.55 10.55 0 0 1 3.11 7.51c0 5.857-4.766 10.622-10.622 10.622zm5.828-7.93c-.32-.16-1.894-.935-2.188-1.042-.294-.107-.508-.16-.722.16-.214.32-.83 1.042-1.017 1.256-.187.214-.374.24-.694.08-.32-.16-1.352-.498-2.574-1.588-.952-.85-1.596-1.9-1.782-2.22-.187-.32-.02-.494.14-.653.144-.144.32-.374.48-.56.16-.187.214-.32.32-.534.107-.214.054-.4-.026-.56-.08-.16-.722-1.742-.99-2.384-.26-.626-.525-.542-.722-.553l-.614-.01c-.214 0-.56.08-.854.4-.294.32-1.12 1.096-1.12 2.673 0 1.576 1.148 3.1 1.31 3.315.16.214 2.26 3.45 5.474 4.838.765.33 1.362.528 1.827.675.77.245 1.47.21 2.024.128.617-.092 1.894-.775 2.162-1.522.268-.747.268-1.386.187-1.52-.08-.133-.294-.214-.614-.373z"/>
              </svg>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .site-footer {
          position: relative;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 40px 0 32px;
        }

        .site-footer::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 50%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(224, 106, 224, 0.4), transparent);
        }

        .footer-inner {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 16px;
          font-weight: 600;
          color: var(--white);
        }

        .footer-logo-icon {
          color: var(--fushia);
        }

        .footer-logo-dot {
          color: var(--fushia);
        }

        .footer-copy {
          font-family: var(--font-mono);
          font-size: 12px;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 1px;
        }

        .footer-made {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.4);
        }

        .footer-heart {
          color: var(--fushia);
          animation: heart-beat 1.5s ease-in-out infinite;
        }

        @keyframes heart-beat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          40% { transform: scale(1); }
          60% { transform: scale(1.15); }
        }

        .whatsapp-float {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 150;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: #25D366;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(37, 211, 102, 0.4);
          transition: box-shadow 0.3s ease;
        }

        .whatsapp-float:hover {
          box-shadow: 0 0 30px rgba(37, 211, 102, 0.6);
        }

        @media (max-width: 768px) {
          .whatsapp-float {
            width: 52px;
            height: 52px;
            bottom: 18px;
            right: 18px;
          }
        }
      `}</style>
    </div>
  );
}

export default App;
