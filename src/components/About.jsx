import { motion } from 'framer-motion';
import { Sparkles, Code, Database, Coffee, Heart } from 'lucide-react';

const About = () => {
  const passions = [
    {
      icon: <Code size={20} />,
      title: "Code Élégant",
      description: "J'écris du code propre, maintenable et performant qui respecte les meilleures pratiques."
    },
    {
      icon: <Sparkles size={20} />,
      title: "Design Moderne",
      description: "Je crée des interfaces qui allient beauté, simplicité et expérience utilisateur exceptionnelle."
    },
    {
      icon: <Database size={20} />,
      title: "Data Intelligence",
      description: "Je choisis la bonne base de données pour chaque projet : PostgreSQL, Supabase, Firebase ou MySQL."
    }
  ];

  const stats = [
    { value: "20+", label: "Projets réalisés" },
    { value: "3+", label: "Années d'expérience" },
    { value: "100%", label: "Satisfaction client" }
  ];

  const listVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 4.2 } }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };

  return (
    <section id="about" className="about-section section-pad">
      <div className="container-md">
        <motion.div
          className="about-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-mono">À propos</span>
          <h2 className="section-title">
            Qui <span className="gradient-text">suis-je</span> ?
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="about-subtitle">Bonjour, je suis Dorlane Dassi</h3>

            <p className="about-para">
              Développeuse <strong>Full-Stack</strong> avec une double expertise : <strong>React JS</strong> / <strong>Next.js</strong>
              pour des interfaces modernes et performantes, et <strong>Node.js</strong> pour des backends robustes.
              Je développe aussi des <strong>applications mobiles</strong> avec React Native et Expo.
            </p>

            <p className="about-para">
              Je conçois des applications <strong>complètes</strong> du frontend au backend, avec une solide maîtrise des
              bases de données (<strong>PostgreSQL, Supabase, Firebase, MySQL</strong>) et des ORM comme
              <strong> Prisma</strong>, pour offrir une expérience exceptionnelle.
            </p>

            <p className="about-para">
              Mon approche allie <strong>design élégant</strong> et <strong>performance technique</strong>,
              avec une attention particulière aux détails qui font la différence.
            </p>

            <motion.div
              className="about-stats"
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {stats.map((stat, index) => (
                <motion.div key={index} variants={item} className="about-stat">
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="about-passions"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="about-subtitle">Ce qui m&apos;anime</h3>

            <div className="about-passions-list">
              {passions.map((passion, index) => (
                <motion.div
                  key={index}
                  className="about-passion glass-panel"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="about-passion-icon">{passion.icon}</div>
                  <div>
                    <h4>{passion.title}</h4>
                    <p>{passion.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="about-cta"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Coffee size={32} className="about-cta-icon" />
              <p className="about-para">
                Vous avez un projet en tête ?<br />
                <strong>Discutons-en autour d&apos;un café virtuel !</strong>
              </p>
              <div className="about-cta-heart">
                <Heart size={16} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
        }

        .about-head {
          margin-bottom: 60px;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: start;
        }

        .about-subtitle {
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--white);
          margin-bottom: 26px;
          position: relative;
        }

        .about-subtitle::after {
          content: '';
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 48px;
          height: 3px;
          background: linear-gradient(90deg, var(--fushia), transparent);
          border-radius: 2px;
        }

        .about-para {
          font-size: 16px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.55);
          margin-bottom: 20px;
        }

        .about-para strong {
          color: var(--fushia-light);
          font-weight: 600;
        }

        .about-stats {
          display: flex;
          gap: 32px;
          margin-top: 36px;
          flex-wrap: wrap;
        }

        .about-stat {
          text-align: center;
          padding: 18px 22px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .about-stat-value {
          font-size: 28px;
          font-weight: 800;
          color: var(--fushia);
          line-height: 1.1;
          margin-bottom: 4px;
        }

        .about-stat-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .about-passions-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 28px;
        }

        .about-passion {
          display: flex;
          gap: 16px;
          align-items: flex-start;
          padding: 20px;
          border-radius: 16px;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .about-passion:hover {
          border-color: rgba(224, 106, 224, 0.3);
          background: rgba(255, 255, 255, 0.04);
        }

        .about-passion-icon {
          width: 46px;
          height: 46px;
          min-width: 46px;
          border-radius: 12px;
          background: rgba(224, 106, 224, 0.1);
          color: var(--fushia);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .about-passion h4 {
          font-size: 17px;
          font-weight: 600;
          color: var(--white);
          margin-bottom: 6px;
        }

        .about-passion p {
          font-size: 14px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.5);
        }

        .about-cta {
          text-align: center;
          padding: 32px 28px;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(224, 106, 224, 0.05), rgba(181, 74, 181, 0.02));
          border: 1px solid rgba(224, 106, 224, 0.12);
          position: relative;
          overflow: hidden;
        }

        .about-cta-icon {
          color: var(--fushia);
          margin-bottom: 18px;
        }

        .about-cta p {
          font-size: 16px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.6);
        }

        .about-cta strong {
          color: var(--white);
          font-weight: 600;
        }

        .about-cta-heart {
          position: absolute;
          top: 16px;
          right: 16px;
          color: var(--fushia);
          opacity: 0.3;
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
