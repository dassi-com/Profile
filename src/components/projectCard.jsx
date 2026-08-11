import { motion } from 'framer-motion';
import { Github, Globe, FolderOpen, ExternalLink } from 'lucide-react';
import PropTypes from 'prop-types';

const ProjectCard = ({ project, featured = false }) => {
  return (
    <motion.a
      href={project.liveLink || project.githubLink}
      target={project.liveLink ? '_blank' : undefined}
      rel="noreferrer"
      className={`project-card group ${featured ? 'featured' : ''}`}
      whileHover={{ y: -6 }}
    >
      {/* Zone image dégradée ou capture d'écran */}
      <div
        className="project-card-image"
        style={{ background: `linear-gradient(135deg, ${project.imageColor}22, ${project.imageColor}0a)` }}
      >
        {project.image ? (
          <img src={project.image} alt={`Capture d'écran de ${project.title}`} className="project-card-img" loading="lazy" />
        ) : (
          <div className="project-card-icon" style={{ color: project.imageColor, background: `${project.imageColor}18` }}>
            <FolderOpen size={featured ? 34 : 26} />
          </div>
        )}

        <div className="project-card-shade" />

        <div className="project-card-badges">
          <span className="project-badge-cat">{project.projectType}</span>
          {project.featured && (
            <span className="project-badge-featured" style={{ color: project.imageColor, borderColor: `${project.imageColor}55` }}>
              Featured
            </span>
          )}
        </div>

        <div className="project-card-overlay">
          <ExternalLink size={18} />
          <span>Voir le projet</span>
        </div>
      </div>

      {/* Contenu */}
      <div className="project-card-content">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-tagline">{project.tagline}</p>
        {featured && (
          <p className="project-card-desc">{project.description}</p>
        )}
        <div className="project-card-tech">
          {project.technologies.slice(0, featured ? 6 : 4).map((tech, i) => (
            <span key={i}>{tech}</span>
          ))}
        </div>
        <div className="project-card-actions">
          {project.liveLink && (
            <span className="project-action-live">
              <Globe size={14} />
              Live
            </span>
          )}
          {project.githubLink && (
            <span className="project-action-github">
              <Github size={14} />
              Source
            </span>
          )}
        </div>
      </div>

      <style>{`
        .project-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.02);
          text-decoration: none;
          cursor: pointer;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
        }

        .project-card:hover {
          border-color: rgba(224, 106, 224, 0.3);
          box-shadow: 0 20px 50px rgba(224, 106, 224, 0.12);
        }

        .project-card-image {
          position: relative;
          height: ${featured ? '260px' : '180px'};
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .project-card-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top;
          transform: scale(1.02);
          transition: transform 0.7s ease;
        }

        .project-card:hover .project-card-img {
          transform: scale(1.1);
        }

        .project-card-shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10, 10, 10, 0.75), transparent 55%);
          pointer-events: none;
        }

        .project-card-icon {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-card-icon {
          transform: scale(1.12) rotate(-6deg);
        }

        .project-card-badges {
          position: absolute;
          top: 16px;
          left: 16px;
          right: 16px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .project-badge-cat {
          padding: 6px 14px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--white);
          background: rgba(10, 10, 10, 0.5);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 999px;
        }

        .project-badge-featured {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 1px;
          text-transform: uppercase;
          background: rgba(10, 10, 10, 0.5);
          backdrop-filter: blur(12px);
          border: 1px solid;
          border-radius: 999px;
        }

        .project-card-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: rgba(10, 10, 10, 0.55);
          backdrop-filter: blur(6px);
          color: var(--white);
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 600;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .project-card:hover .project-card-overlay {
          opacity: 1;
        }

        .project-card-content {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-card-title {
          font-size: ${featured ? '30px' : '20px'};
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--white);
          margin-bottom: 6px;
          transition: color 0.3s ease;
        }

        .project-card:hover .project-card-title {
          color: var(--fushia-light);
        }

        .project-card-tagline {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: ${featured ? '18px' : '14px'};
        }

        .project-card-desc {
          font-size: 14px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.4);
          margin-bottom: 18px;
        }

        .project-card-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
          margin-bottom: 20px;
        }

        .project-card-tech span {
          padding: 6px 12px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.7);
          font-size: 12px;
          font-family: var(--font-sans);
        }

        .project-card-actions {
          display: flex;
          gap: 16px;
        }

        .project-action-live,
        .project-action-github {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.6);
          transition: color 0.3s ease;
        }

        .project-action-live {
          color: var(--fushia-light);
        }

        .project-card:hover .project-action-live {
          color: var(--fushia);
        }

        .project-action-github:hover {
          color: var(--white);
        }
      `}</style>
    </motion.a>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number,
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string,
    description: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string),
    imageColor: PropTypes.string.isRequired,
    image: PropTypes.any,
    liveLink: PropTypes.string,
    githubLink: PropTypes.string,
    status: PropTypes.string,
    icon: PropTypes.node,
    features: PropTypes.arrayOf(PropTypes.string),
    dbStatus: PropTypes.string,
    projectType: PropTypes.string,
    type: PropTypes.string,
    featured: PropTypes.bool
  }).isRequired,
  featured: PropTypes.bool
};

export default ProjectCard;
