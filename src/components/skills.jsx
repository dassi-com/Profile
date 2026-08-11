import { useRef } from 'react';
import PropTypes from 'prop-types';
import { motion, useScroll, useTransform } from 'framer-motion';

const techList = [
  { name: "React JS", color: "#61DAFB", cat: "Frontend" },
  { name: "Next.js", color: "#ffffff", cat: "Frontend" },
  { name: "TypeScript", color: "#3178C6", cat: "Frontend" },
  { name: "React Native", color: "#61DAFB", cat: "Mobile" },
  { name: "Expo", color: "#ffffff", cat: "Mobile" },
  { name: "JavaScript", color: "#F7DF1E", cat: "Frontend" },
  { name: "HTML5", color: "#E34F26", cat: "Frontend" },
  { name: "CSS3", color: "#1572B6", cat: "Frontend" },
  { name: "Tailwind CSS", color: "#38B2AC", cat: "Frontend" },
  { name: "Bootstrap", color: "#7952B3", cat: "Frontend" },
  { name: "Node.js", color: "#68A063", cat: "Backend" },
  { name: "Express", color: "#ffffff", cat: "Backend" },
  { name: "API REST", color: "#7ED321", cat: "Backend" },
  { name: "PostgreSQL", color: "#4169E1", cat: "Database" },
  { name: "Prisma", color: "#2D3748", cat: "Database" },
  { name: "Supabase", color: "#3ECF8E", cat: "Database" },
  { name: "Firebase", color: "#FFCB2B", cat: "Database" },
  { name: "MySQL", color: "#00758F", cat: "Database" },
  { name: "SQLite", color: "#8CA3B8", cat: "Database" },
  { name: "Flutterwave", color: "#F5A623", cat: "Paiement" },
  { name: "Git", color: "#F05032", cat: "Outils" },
  { name: "Framer Motion", color: "#E779C1", cat: "Outils" }
];

const TechLogo = ({ name, color }) => (
  <div className="marquee-item">
    <div className="marquee-icon" style={{ background: `${color}14`, border: `1px solid ${color}28` }}>
      <span style={{ color, fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500 }}>
        {name.slice(0, 2).toUpperCase()}
      </span>
    </div>
    <div className="marquee-info">
      <div className="marquee-name">{name}</div>
      <div className="marquee-cat" style={{ color }}>{name}</div>
    </div>
  </div>
);

TechLogo.propTypes = {
  name: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired
};

const MarqueeRow = ({ items, reverse = false }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-50%', '0%'] : ['0%', '-50%']);

  return (
    <motion.div ref={ref} className="marquee-row" style={{ x }}>
      {[...items, ...items].map((tech, i) => (
        <TechLogo key={`${tech.name}-${i}`} {...tech} />
      ))}
    </motion.div>
  );
};

MarqueeRow.propTypes = {
  items: PropTypes.array.isRequired,
  reverse: PropTypes.bool
};

const Skills = () => {
  return (
    <section id="skills" className="skills-section section-pad">
      <div className="container-md">
        <motion.div
          className="skills-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-mono">Compétences</span>
          <h2 className="section-title">
            <span className="gradient-text">Technologies</span> & Stack
          </h2>
        </motion.div>
      </div>

      <div className="marquee-viewport">
        <MarqueeRow items={techList} />
      </div>
      <div className="marquee-viewport">
        <MarqueeRow items={[...techList].reverse()} reverse />
      </div>

      <style>{`
        .skills-section {
          position: relative;
          overflow: hidden;
        }

        .skills-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80vw;
          height: 20vw;
          background: rgba(224, 106, 224, 0.04);
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
        }

        .skills-head {
          margin-bottom: 60px;
        }

        .marquee-viewport {
          width: 100%;
          overflow: hidden;
          display: flex;
          margin: 16px 0;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .marquee-row {
          display: flex;
          width: max-content;
          flex-shrink: 0;
          will-change: transform;
        }

        .marquee-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 24px;
          margin: 0 12px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.3s ease;
          flex-shrink: 0;
          cursor: default;
        }

        .marquee-item:hover {
          border-color: rgba(224, 106, 224, 0.3);
          background: rgba(255, 255, 255, 0.05);
        }

        .marquee-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }

        .marquee-item:hover .marquee-icon {
          transform: scale(1.1);
        }

        .marquee-name {
          font-weight: 700;
          font-size: 17px;
          color: rgba(255, 255, 255, 0.9);
        }

        .marquee-cat {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
      `}</style>
    </section>
  );
};

export default Skills;
