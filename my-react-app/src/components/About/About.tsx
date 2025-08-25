import React from 'react';
import './About.css';

interface AboutProps {}

interface Badge {
  id: number;
  icon: string;
  label: string;
  type: 'language' | 'status';
}

const About: React.FC<AboutProps> = () => {
  const badges: Badge[] = [
    { id: 1, icon: '🇪🇸', label: 'Español', type: 'language' },
    { id: 2, icon: '🇺🇸', label: 'Inglés', type: 'language' },
    { id: 3, icon: '💼', label: 'Freelance', type: 'status' }
  ];
  return (
    <section id="sobre-mi" className="about section">
      <div className="container">
        <div className="about-content">
          <div className="about-text fade-in-left">
            <h2 className="section-title">
              Sobre <span className="gradient-text">Mí</span>
            </h2>
            <p className="about-description">
              Soy un desarrollador freelance apasionado por crear experiencias digitales 
              únicas y funcionales. Con experiencia en tecnologías web modernas y desarrollo 
              móvil, me especializo en construir soluciones que combinan diseño elegante 
              con código limpio y eficiente.
            </p>
            <p className="about-description">
              Mi enfoque se centra en entender las necesidades específicas de cada proyecto 
              y cliente, proporcionando soluciones personalizadas que no solo cumplen con 
              los requisitos técnicos, sino que también ofrecen una experiencia de usuario 
              excepcional.
            </p>
            
            <div className="about-badges">
              {badges.map((badge) => (
                <div key={badge.id} className={`badge ${badge.type}`}>
                  <span className="badge-icon">{badge.icon}</span>
                  <span className="badge-label">{badge.label}</span>
                </div>
              ))}
            </div>
            
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number gradient-text">3+</span>
                <span className="stat-label">Años de Experiencia</span>
              </div>
              <div className="stat-item">
                <span className="stat-number gradient-text">50+</span>
                <span className="stat-label">Proyectos Completados</span>
              </div>
              <div className="stat-item">
                <span className="stat-number gradient-text">100%</span>
                <span className="stat-label">Satisfacción del Cliente</span>
              </div>
            </div>
          </div>
          
          <div className="about-visual fade-in-right">
            <div className="about-card">
              <div className="card-header">
                <div className="card-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <span className="card-title">about-me.json</span>
              </div>
              <div className="card-body">
                <div className="code-content">
                  <div className="json-line">{"{"}</div>
                  <div className="json-line indent">
                    <span className="json-key">"name"</span>: 
                    <span className="json-string">"Juan Carlos Guzmán"</span>,
                  </div>
                  <div className="json-line indent">
                    <span className="json-key">"role"</span>: 
                    <span className="json-string">"Freelance Developer"</span>,
                  </div>
                  <div className="json-line indent">
                    <span className="json-key">"experience"</span>: 
                    <span className="json-string">"3+ years"</span>,
                  </div>
                  <div className="json-line indent">
                    <span className="json-key">"location"</span>: 
                    <span className="json-string">"Remote"</span>,
                  </div>
                  <div className="json-line indent">
                    <span className="json-key">"available"</span>: 
                    <span className="json-boolean">true</span>
                  </div>
                  <div className="json-line">{"}"}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
