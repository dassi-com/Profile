import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';

const Parcours = () => {
  const formation = [
    {
      title: "Certification Software Engineering",
      place: "Power Learn Project Africa (PLP)",
      date: "2024",
      description: "Programme intensif de développement logiciel : Python, JavaScript, développement web, bases de données et Git. Tous les devoirs et projets réalisés sont disponibles sur mon GitHub.",
      link: "https://powerlearnprojectafrica.org/"
    },
    {
      title: "Formation en informatique",
      place: "Dream Real, Yaoundé",
      date: "2023",
      description: "Formation aux fondamentaux de l'informatique et du développement web, posant les bases de mes compétences techniques actuelles."
    }
  ];

  const experiences = [
    {
      title: "Stage professionnel — Développeuse",
      place: "StarTech Consulting, Yaoundé",
      date: "Mars 2026 - Septembre 2026",
      description: "Développement d'une application mobile immobilière (MONABRIS) : React Native/Expo, authentification temps réel, refonte ergonomique des formulaires, correction des flux d'authentification et stabilisation de l'API.",
      link: "https://github.com/StarTech-Consulting/immo-Mobile"
    },
    {
      title: "Stage académique",
      place: "Capsa",
      date: "Février 2025 - Juillet 2025",
      description: "Stage académique de 6 mois. Découverte du travail en entreprise et mise en pratique des compétences en développement web et full-stack."
    }
  ];

  const timelineItem = (item, icon, index, delay) => (
    <motion.div
      key={index}
      className="parcours-item"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="parcours-marker">{icon}</div>
      <div className="parcours-card glass-panel">
        <span className="parcours-date">{item.date}</span>
        <h4 className="parcours-title">{item.title}</h4>
        <p className="parcours-place">{item.place}</p>
        <p className="parcours-desc">{item.description}</p>
        {item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer" className="parcours-link">
            Voir l&apos;école →
          </a>
        )}
      </div>
    </motion.div>
  );

  return (
    <section id="parcours" className="parcours-section section-pad">
      <div className="container-md">
        <motion.div
          className="parcours-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-mono">Parcours</span>
          <h2 className="section-title">
            Mon <span className="gradient-text">parcours</span>
          </h2>
        </motion.div>

        <div className="parcours-grid">
          <div>
            <div className="parcours-col-head">
              <GraduationCap size={22} />
              <h3>Formation</h3>
            </div>
            <div className="parcours-timeline">
              {formation.map((item, index) => timelineItem(item, <GraduationCap size={16} />, index, index * 0.12))}
            </div>
          </div>

          <div>
            <div className="parcours-col-head">
              <Briefcase size={22} />
              <h3>Expériences</h3>
            </div>
            <div className="parcours-timeline">
              {experiences.map((item, index) => timelineItem(item, <Briefcase size={16} />, index, index * 0.12))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .parcours-section {
          position: relative;
        }

        .parcours-head {
          margin-bottom: 60px;
        }

        .parcours-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
        }

        .parcours-col-head {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 36px;
        }

        .parcours-col-head svg {
          color: var(--fushia);
        }

        .parcours-col-head h3 {
          font-size: 22px;
          font-weight: 700;
          color: var(--white);
        }

        .parcours-timeline {
          position: relative;
          padding-left: 28px;
        }

        .parcours-timeline::before {
          content: '';
          position: absolute;
          left: 16px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, var(--fushia), rgba(224, 106, 224, 0.08));
        }

        .parcours-item {
          position: relative;
          margin-bottom: 28px;
        }

        .parcours-marker {
          position: absolute;
          left: -28px;
          top: 18px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(224, 106, 224, 0.12);
          border: 2px solid var(--fushia);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--fushia);
          transform: translateX(-50%);
          z-index: 1;
        }

        .parcours-marker svg {
          width: 14px;
          height: 14px;
        }

        .parcours-card {
          padding: 22px;
          transition: all 0.3s ease;
          border-radius: 18px;
        }

        .parcours-card:hover {
          border-color: rgba(224, 106, 224, 0.3);
          transform: translateX(5px);
          box-shadow: 0 10px 30px rgba(224, 106, 224, 0.08);
        }

        .parcours-date {
          display: inline-block;
          padding: 4px 12px;
          background: rgba(224, 106, 224, 0.1);
          color: var(--fushia);
          border-radius: 999px;
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 12px;
        }

        .parcours-title {
          font-size: 18px;
          font-weight: 600;
          color: var(--white);
          margin-bottom: 4px;
        }

        .parcours-place {
          font-size: 13px;
          color: var(--fushia-light);
          margin-bottom: 10px;
          font-weight: 500;
        }

        .parcours-desc {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.5);
          line-height: 1.6;
        }

        .parcours-link {
          display: inline-block;
          margin-top: 12px;
          font-size: 13px;
          font-weight: 500;
          color: var(--fushia);
          text-decoration: none;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .parcours-link:hover {
          color: var(--fushia-light);
          transform: translateX(3px);
        }

        @media (max-width: 768px) {
          .parcours-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }
      `}</style>
    </section>
  );
};

export default Parcours;
