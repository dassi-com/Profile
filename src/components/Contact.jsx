import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Linkedin, Github, Loader2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('api/sendmail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const contactItems = [
    { icon: <Mail size={18} />, label: 'Email', value: 'dassidorl@gmail.com', href: 'mailto:dassidorl@gmail.com' },
    { icon: <Phone size={18} />, label: 'Téléphone', value: '+237 682 19 04 82', href: 'tel:+237682190482' },
    { icon: <MapPin size={18} />, label: 'Localisation', value: 'Yaoundé, Cameroun', href: null }
  ];

  const socials = [
    { icon: <Github size={18} />, label: 'GitHub', href: 'https://github.com/dassi-com' },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', href: 'https://linkedin.com/in/dorlane-dassi' }
  ];

  const colLeft = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 4.2 } }
  };
  const itemLeft = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } }
  };
  const colRight = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100, damping: 20, delay: 4.6 } }
  };

  return (
    <section id="contact" className="contact-section section-pad">
      <div className="contact-glow" />
      <div className="container-md">
        <motion.div
          className="contact-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-mono">Contact</span>
          <h2 className="section-title">
            Parlons <span className="gradient-text">projet</span>
          </h2>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            variants={colLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.p variants={itemLeft} className="contact-lead">
              Un projet SaaS ambitieux ? Une application web à concevoir ou juste envie d&apos;échanger ?
              Laissez-moi un message ou contactez-moi directement via mes réseaux.
            </motion.p>

            <div className="contact-list">
              {contactItems.map((item) => (
                <motion.a
                  key={item.label}
                  variants={itemLeft}
                  href={item.href || undefined}
                  target={item.href?.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="contact-card glass-panel"
                >
                  <div className="contact-card-icon">{item.icon}</div>
                  <div>
                    <div className="contact-card-label">{item.label}</div>
                    <div className="contact-card-value">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div variants={itemLeft} className="contact-socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="contact-social">
                  {s.icon}
                  <span>{s.label}</span>
                </a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={colRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="contact-form-panel glass-panel"
          >
            <form onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div>
                  <label className="contact-label">Nom complet *</label>
                  <input
                    className="glass-input"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="contact-label">Email *</label>
                  <input
                    className="glass-input"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="contact-label">Message *</label>
                <textarea
                  className="glass-textarea"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Parlez-moi de votre projet..."
                />
              </div>

              <motion.button
                type="submit"
                className="contact-submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="contact-spin" />
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Envoyer le message
                  </>
                )}
              </motion.button>

              {submitStatus === 'success' && (
                <motion.div className="contact-status success" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div className="contact-status error" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  Une erreur est survenue lors de l&apos;envoi. Veuillez réessayer.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
          overflow: hidden;
        }

        .contact-glow {
          position: absolute;
          top: 20%;
          left: 0;
          width: 40vw;
          height: 40vw;
          background: rgba(224, 106, 224, 0.04);
          border-radius: 50%;
          filter: blur(150px);
          pointer-events: none;
        }

        .contact-head {
          margin-bottom: 60px;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 48px;
          align-items: start;
          position: relative;
          z-index: 1;
        }

        .contact-lead {
          font-size: 16px;
          line-height: 1.8;
          color: rgba(255, 255, 255, 0.5);
          margin-bottom: 32px;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
          margin-bottom: 32px;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          border-radius: 16px;
          text-decoration: none;
          transition: border-color 0.3s ease, background 0.3s ease;
        }

        .contact-card:hover {
          border-color: rgba(224, 106, 224, 0.3);
          background: rgba(255, 255, 255, 0.04);
        }

        .contact-card-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .contact-card:hover .contact-card-icon {
          color: var(--fushia);
          background: rgba(224, 106, 224, 0.1);
          border-color: rgba(224, 106, 224, 0.3);
        }

        .contact-card-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 2px;
        }

        .contact-card-value {
          font-size: 15px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85);
        }

        .contact-socials {
          display: flex;
          gap: 12px;
        }

        .contact-social {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 18px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .contact-social:hover {
          color: var(--fushia);
          border-color: rgba(224, 106, 224, 0.4);
          background: rgba(224, 106, 224, 0.06);
          transform: translateY(-2px);
        }

        .contact-form-panel {
          padding: 36px;
          border-radius: 24px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }

        .contact-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 11px;
          color: rgba(255, 255, 255, 0.6);
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .contact-form-row > div,
        .contact-form-panel form > div {
          margin-bottom: 22px;
        }

        .contact-submit {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px 30px;
          border: none;
          border-radius: 14px;
          background: linear-gradient(90deg, var(--fushia), var(--fushia-dark));
          color: var(--white);
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }

        .contact-submit:hover {
          box-shadow: 0 12px 36px rgba(224, 106, 224, 0.35);
        }

        .contact-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .contact-spin {
          animation: spin 1s linear infinite;
        }

        .contact-status {
          margin-top: 18px;
          padding: 14px;
          border-radius: 12px;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
        }

        .contact-status.success {
          background: rgba(0, 200, 0, 0.08);
          color: #4ade80;
          border: 1px solid rgba(0, 200, 0, 0.2);
        }

        .contact-status.error {
          background: rgba(255, 0, 0, 0.08);
          color: #f87171;
          border: 1px solid rgba(255, 0, 0, 0.2);
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
          .contact-form-row {
            grid-template-columns: 1fr;
            gap: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
