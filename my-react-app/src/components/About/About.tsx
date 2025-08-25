import React from 'react';
import './About.css';

interface AboutProps {}

interface Badge {
  id: number;
  icon: string;
  label: string;
  type: 'language' | 'status';
}

interface TimelineEvent {
  id: number;
  year: string;
  title: string;
  description: string;
  icon: string;
  status: 'completed' | 'current';
}

const About: React.FC<AboutProps> = () => {
  const badges: Badge[] = [
    { id: 1, icon: 'ES', label: 'Español', type: 'language' },
    { id: 2, icon: 'EN', label: 'Inglés', type: 'language' },
    { id: 3, icon: '💼', label: 'Freelance', type: 'status' }
  ];

  const timelineEvents: TimelineEvent[] = [
    {
      id: 1,
      year: '2020',
      title: 'Inicio en la Programación',
      description: 'Estudiando en la preparatoria CBTIS 103 en la especialidad de Programación',
      icon: '🎓',
      status: 'completed'
    },
    {
      id: 2,
      year: '2023',
      title: 'Carrera Universitaria',
      description: 'Ingresando en la carrera de ISC en la UAT',
      icon: '🏛️',
      status: 'completed'
    },
    {
      id: 3,
      year: '2024',
      title: 'Primer Gran Proyecto',
      description: 'Una página web para una clínica',
      icon: '🚀',
      status: 'completed'
    },
    {
      id: 4,
      year: 'Actualidad',
      title: 'Desarrollador Freelance',
      description: 'Creando soluciones web innovadoras',
      icon: '💻',
      status: 'current'
    }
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
            </div>
          </div>
          
          <div className="about-visual fade-in-right">
            <div className="timeline-container">
              <h3 className="timeline-title">Mi Trayectoria</h3>
              <div className="timeline">
                {timelineEvents.map((event, index) => (
                  <div key={event.id} className={`timeline-item ${event.status}`}>
                    <div className="timeline-dot">
                      <span className="timeline-icon">{event.icon}</span>
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-year">{event.year}</div>
                      <h4 className="timeline-event-title">{event.title}</h4>
                      <p className="timeline-description">{event.description}</p>
                    </div>
                    {index < timelineEvents.length - 1 && <div className="timeline-line"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
