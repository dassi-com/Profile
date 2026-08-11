import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket } from 'lucide-react';
import ProjectCard from './projectCard';
import immopig from '../assets/immopig.png';
import mamaison237 from '../assets/mamaison237.png';
import kids237 from '../assets/237kids.png';
import agripig from '../assets/agripig.png';

const projects = [
  {
    id: 1,
    title: "CentralAfricaHomes",
    tagline: "Plateforme immobilière pour l'Afrique Centrale",
    description: "Plateforme immobilière innovante pour le Gabon, le Cameroun, le Congo et la Guinée équatoriale. Met en relation propriétaires et locataires/acheteurs : authentification avec rôles, publication d'annonces vérifiées, favoris, recherche avancée, dashboards personnalisés et paiement sécurisé (Flutterwave) pour la mise en avant.",
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma ORM", "Supabase", "Flutterwave"],
    imageColor: "#00b4d8",
    image: immopig,
    liveLink: "https://immo-eqap.onrender.com",
    githubLink: "https://github.com/dassi-com/CA-IMMO",
    status: "En production",
    features: ["Authentification (Admin/Owner/Tenant)", "Annonces vérifiées", "Favoris", "Recherche avancée", "Dashboards", "Paiement Flutterwave"],
    dbStatus: "PostgreSQL (Supabase) + Prisma ORM",
    projectType: "Plateforme Immobilière",
    type: "fullstack",
    featured: true
  },
  {
    id: 2,
    title: "MONABRIS",
    tagline: "Application mobile immobilière (React Native)",
    description: "Application mobile de mise en relation entre propriétaires et locataires. Développée pendant mon stage chez StarTech Consulting : authentification avec validation temps réel et indicatif automatique (+237), gestion des annonces avec upload de photos, favoris, messagerie, notifications et support FR/EN.",
    technologies: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "Prisma", "Supabase"],
    imageColor: "#9d00ff",
    liveLink: "https://github.com/StarTech-Consulting/immo-Mobile",
    githubLink: "https://github.com/StarTech-Consulting/immo-Mobile",
    status: "En production",
    features: ["Authentification temps réel", "Indicatif auto +237", "Gestion des annonces", "Favoris", "Messagerie", "Internationalisation FR/EN"],
    dbStatus: "Supabase PostgreSQL + API Node.js",
    projectType: "Application Mobile",
    type: "mobile"
  },
  {
    id: 3,
    title: "Mamaison 237",
    tagline: "Gestion des tâches ménagères pour les familles camerounaises",
    description: "Application de gestion intelligente des tâches ménagères pour les familles camerounaises. Synchronisation des tâches entre membres de la famille avec notifications et suivi en temps réel.",
    technologies: ["React JS", "Firebase", "Framer Motion", "Tailwind CSS", "JavaScript"],
    imageColor: "#ff00ff",
    image: mamaison237,
    liveLink: "https://mamaison-237.vercel.app/",
    githubLink: "https://github.com/dassi-com/Maison237/",
    status: "Prototype",
    features: ["Gestion de tâches", "Notifications", "Synchronisation famille", "Calendrier"],
    dbStatus: "Firebase",
    projectType: "Application Web",
    type: "web"
  },
  {
    id: 4,
    title: "237Kids",
    tagline: "Plateforme éducative pour enfants défavorisés",
    description: "Plateforme éducative dédiée aux enfants défavorisés du Cameroun. Interface adaptée aux enfants avec jeux éducatifs, cours interactifs et suivi de progression personnalisé.",
    technologies: ["React JS", "Framer Motion", "CSS Modules", "Chart.js", "JavaScript"],
    imageColor: "#9d00ff",
    image: kids237,
    liveLink: "https://espoir-237.vercel.app/",
    githubLink: "https://github.com/dassi-com/237Kids",
    status: "En développement",
    features: ["Jeux éducatifs", "Cours interactifs", "Suivi progression", "Interface enfants"],
    dbStatus: "Frontend",
    projectType: "Plateforme Éducative",
    type: "web"
  },
  {
    id: 5,
    title: "AgriDelish",
    tagline: "Marketplace agricole locale et bio",
    description: "Mon premier projet : plateforme innovante connectant directement agriculteurs locaux et restaurateurs pour une cuisine 100% locale, bio et traçable du champ à l'assiette.",
    technologies: ["JavaScript", "HTML5", "Tailwind CSS", "Node.js", "Express"],
    imageColor: "#27ca3f",
    image: agripig,
    liveLink: "https://agridelish.vercel.app",
    githubLink: "https://github.com/dassi-com/Agridelish/",
    status: "Complet",
    features: ["Marketplace local", "Circuit court", "Traçabilité produits", "Commande en ligne"],
    dbStatus: "MySQL + API REST",
    projectType: "Marketplace Agricole",
    type: "fullstack"
  }
];

const Projects = () => {
  const categories = useMemo(() => [
    { key: 'all', label: 'Tous' },
    { key: 'fullstack', label: 'Full-Stack' },
    { key: 'web', label: 'Applications Web' },
    { key: 'mobile', label: 'Mobile' }
  ], []);

  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  const count = (key) => (key === 'all' ? projects.length : projects.filter((p) => p.type === key).length);

  return (
    <section id="projects" className="projects-section section-pad">
      <div className="container-md">
        <motion.div
          className="projects-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="label-mono">Portfolio</span>
            <h2 className="section-title">
              Projets <span className="gradient-text">phares</span>
            </h2>
          </div>

          <div className="projects-filters">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`neo-pill ${filter === cat.key ? 'active' : ''}`}
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setFilter(cat.key);
                    setLoading(false);
                  }, 300);
                }}
              >
                {cat.label}
                <span className="neo-count">{count(cat.key)}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {loading
              ? [0, 1, 2].map((i) => (
                  <motion.div
                    key={`skeleton-${i}`}
                    className="projects-skeleton glass-panel"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={i === 0 ? { gridColumn: 'span 2', gridRow: 'span 2', minHeight: 520 } : { minHeight: 250 }}
                  />
                ))
              : visible.map((project, i) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className={i === 0 ? 'grid-featured' : ''}
                  >
                    <ProjectCard project={project} featured={i === 0} />
                  </motion.div>
                ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="https://github.com/dassi-com"
            target="_blank"
            rel="noopener noreferrer"
            className="projects-all-btn"
          >
            <span className="projects-all-icon"><Rocket size={18} /></span>
            Voir tous les projets sur GitHub
          </a>
        </motion.div>
      </div>

      <style>{`
        .projects-section {
          position: relative;
          overflow: hidden;
        }

        .projects-head {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 56px;
        }

        .projects-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 60px;
        }

        .grid-featured {
          grid-column: span 2;
          grid-row: span 2;
        }

        .projects-skeleton {
          animation: skeleton-pulse 1.5s ease-in-out infinite;
        }

        @keyframes skeleton-pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }

        .projects-footer {
          display: flex;
          justify-content: center;
          margin-top: 16px;
        }

        .projects-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 16px 32px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--white);
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .projects-all-btn:hover {
          border-color: rgba(224, 106, 224, 0.4);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(224, 106, 224, 0.15);
        }

        .projects-all-icon {
          display: flex;
          color: var(--fushia);
        }

        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .grid-featured {
            grid-column: span 1;
            grid-row: span 1;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
