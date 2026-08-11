import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const LINES = [
  "initialisation du noyau...",
  "chargement des modules...",
  "connexion à la base de données...",
  "compilation des assets...",
  "établissement du secure tunnel...",
  "injection des dépendances...",
  "prêt."
];

const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

function scramble(text, progress) {
  return text.split("").map((c, i) =>
    i < Math.floor(progress * text.length) ? c : SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
  ).join("");
}

function ScrambleText({ text, delay, onDone }) {
  const [display, setDisplay] = useState("");
  const [start, setStart] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const t = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  useEffect(() => {
    if (!start) return;
    let i = 0;
    const steps = 14;
    const interval = setInterval(() => {
      i++;
      if (i >= steps) {
        clearInterval(interval);
        setDisplay(text);
        onDoneRef.current?.();
        return;
      }
      setDisplay(scramble(text, i / steps));
    }, 45);
    return () => clearInterval(interval);
  }, [start, text]);

  return <span>{display || text}</span>;
}

ScrambleText.propTypes = {
  text: PropTypes.string.isRequired,
  delay: PropTypes.number,
  onDone: PropTypes.func
};

const BootLoader = ({ onFinish }) => {
  const [phase, setPhase] = useState("enter");
  const [lineCount, setLineCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    const lineInterval = setInterval(() => {
      setLineCount((c) => (c < LINES.length ? c + 1 : c));
    }, 200);

    const progInterval = setInterval(() => {
      setProgress((p) => {
        const next = p + (Math.random() * 7 + 1.5);
        return next >= 100 ? 100 : next;
      });
    }, 160);

    const exitTimer = setTimeout(() => setPhase("exit"), 3200);
    const finishTimer = setTimeout(() => onFinishRef.current(), 4000);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progInterval);
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  const pct = Math.min(Math.round(progress), 100);
  const blocks = 22;
  const filled = Math.floor((pct / 100) * blocks);
  const bar = "█".repeat(filled) + "·".repeat(blocks - filled);

  return (
    <div
      className="bootloader"
      style={{
        opacity: phase === "exit" ? 0 : 1,
        transform: phase === "exit" ? "scale(1.03)" : "scale(1)",
        pointerEvents: phase === "exit" ? "none" : "auto"
      }}
    >
      <div className="boot-scanlines" />
      <div className="boot-glow" />

      <div className="boot-content">
        <div className="boot-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>

        <h1 className="boot-title">
          {"Code avec".split("").map((c, i) => (
            <span key={i} className="boot-char" style={{ animationDelay: `${0.1 + i * 0.04}s` }}>
              {c === " " ? "\u00A0" : c}
            </span>
          ))}{" "}
          <br className="boot-br" />
          {"Dorlane".split("").map((c, i) => (
            <span key={i} className="boot-char gradient-text" style={{ animationDelay: `${0.6 + i * 0.06}s` }}>
              {c}
            </span>
          ))}
        </h1>

        <div className="boot-terminal">
          {LINES.slice(0, lineCount).map((line, i) => (
            <p key={i} className="boot-line">
              <span className="boot-dollar">$</span>
              {i < lineCount - 1 ? (
                line
              ) : (
                <ScrambleText text={line} delay={0} />
              )}
            </p>
          ))}
          {lineCount < LINES.length && <span className="boot-cursor" />}
        </div>

        <div className="boot-progress">
          <div className="boot-progress-head">
            <span className="boot-progress-label">TRANSFERT</span>
            <span className="boot-progress-pct">{pct}%</span>
          </div>
          <div className="boot-progress-track">
            <div className="boot-progress-fill" style={{ width: `${pct}%` }} />
            <div className="boot-progress-brackets">
              <span className="boot-bar">[{bar}]</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bootloader {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--deep-space);
          overflow: hidden;
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .boot-scanlines {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 20;
          opacity: 0.04;
          background-image: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(224, 106, 224, 0.3) 2px,
            rgba(224, 106, 224, 0.3) 4px
          );
        }

        .boot-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60vmin;
          height: 60vmin;
          background: rgba(224, 106, 224, 0.12);
          border-radius: 50%;
          filter: blur(120px);
          pointer-events: none;
        }

        .boot-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 0 24px;
          width: 100%;
          max-width: 420px;
        }

        .boot-logo {
          margin: 0 auto 28px;
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: linear-gradient(135deg, var(--fushia), var(--fushia-dark));
          box-shadow: 0 0 30px rgba(224, 106, 224, 0.35);
        }

        .boot-title {
          font-family: var(--font-sans);
          font-weight: 800;
          font-size: clamp(28px, 6vw, 52px);
          letter-spacing: -0.02em;
          line-height: 1;
          margin-bottom: 40px;
        }

        .boot-char {
          display: inline-block;
          opacity: 0;
          animation: splash-char 0.5s ease both;
        }

        .boot-br {
          display: none;
        }

        .boot-terminal {
          text-align: left;
          font-family: var(--font-mono);
          font-size: 12px;
          line-height: 1.8;
          min-height: 120px;
          margin-bottom: 24px;
        }

        .boot-line {
          color: rgba(224, 106, 224, 0.85);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .boot-dollar {
          color: rgba(224, 106, 224, 0.5);
          margin-right: 8px;
        }

        .boot-cursor {
          display: inline-block;
          width: 8px;
          height: 16px;
          background: rgba(224, 106, 224, 0.7);
          vertical-align: middle;
          margin-left: 4px;
          animation: pulse-cursor 1s ease-in-out infinite;
        }

        @keyframes pulse-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .boot-progress-head {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-mono);
          font-size: 11px;
          color: rgba(224, 106, 224, 0.6);
          margin-bottom: 8px;
        }

        .boot-progress-label {
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .boot-progress-pct {
          color: var(--fushia);
          font-weight: 500;
        }

        .boot-progress-track {
          position: relative;
          height: 24px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(224, 106, 224, 0.2);
          border-radius: 4px;
          overflow: hidden;
        }

        .boot-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, rgba(181, 74, 181, 0.8), var(--fushia), rgba(207, 143, 207, 0.8));
          transition: width 0.15s ease-out;
          box-shadow: 0 0 15px rgba(224, 106, 224, 0.3);
        }

        .boot-progress-brackets {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .boot-bar {
          font-family: var(--font-mono);
          font-size: 11px;
          color: rgba(255, 255, 255, 0.3);
          letter-spacing: 3px;
        }

        @media (max-width: 576px) {
          .boot-br {
            display: block;
          }
        }
      `}</style>
    </div>
  );
};

BootLoader.propTypes = {
  onFinish: PropTypes.func.isRequired
};

export default BootLoader;
