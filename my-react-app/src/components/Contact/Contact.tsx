import React from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Contact.css';

interface ContactProps {}

interface ContactMethod {
  id: number;
  name: string;
  icon: React.ComponentType<any>;
  link: string;
  isExternal: boolean;
}

const Contact: React.FC<ContactProps> = () => {
  // Configuration object for easy customization
  const contactConfig = {
    linkedin: 'https://linkedin.com/in/tu-perfil-linkedin', // Configurable
    github: 'https://github.com/tu-usuario-github', // Configurable
    email: 'tu-email@gmail.com', // Configurable
    phone: '+1234567890' // Configurable
  };

  const contactMethods: ContactMethod[] = [
    {
      id: 1,
      name: 'LinkedIn',
      icon: FaLinkedin,
      link: contactConfig.linkedin,
      isExternal: true
    },
    {
      id: 2,
      name: 'GitHub',
      icon: FaGithub,
      link: contactConfig.github,
      isExternal: true
    },
    {
      id: 3,
      name: 'Outlook',
      icon: FaEnvelope,
      link: `mailto:${contactConfig.email}`,
      isExternal: true
    },
    {
      id: 4,
      name: 'Teléfono',
      icon: FaPhone,
      link: `tel:${contactConfig.phone}`,
      isExternal: false
    }
  ];

  return (
    <section id="contacto" className="contact section">
      <div className="container">
        <div className="contact-header">
          <h2 className="section-title fade-in-up">
            <span className="gradient-text">Contactame</span>
          </h2>
          <p className="section-subtitle fade-in-up">
            ¿Tienes un proyecto en mente? Me encantaría escuchar tus ideas y ayudarte a hacerlas realidad
          </p>
        </div>
        
        <div className="contact-content">
          <div className="contact-buttons-container fade-in-up">
            <div className="contact-buttons-grid">
              {contactMethods.map((method) => (
                <a
                  key={method.id}
                  href={method.link}
                  className="contact-button"
                  target={method.isExternal ? '_blank' : '_self'}
                  rel={method.isExternal ? 'noopener noreferrer' : ''}
                  aria-label={`Contactar por ${method.name}`}
                >
                  <span className="contact-button-icon">
                    <method.icon />
                  </span>
                  <span className="contact-button-text">{method.name}</span>
                </a>
              ))}
            </div>
            
            <div className="contact-note fade-in-up" style={{animationDelay: '0.4s'}}>
              <p>
                Estoy disponible para proyectos freelance y colaboraciones. 
                ¡Hablemos sobre tu próximo proyecto!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
