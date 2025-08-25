import React, { useEffect, useState } from 'react';
import './Hero.css';

interface HeroProps {}

const Hero: React.FC<HeroProps> = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById('proyectos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero">
      <div 
        className="hero-background"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(107, 70, 193, 0.3) 0%, rgba(236, 72, 153, 0.2) 50%, transparent 70%)`
        }}
      />
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text fade-in-left">
            <h1 className="hero-title">
              Juan Carlos
              <br />
              <span className="gradient-text">Guzmán</span>
            </h1>
            <p className="hero-subtitle">
              Desarrollador Freelance con experiencia en tecnologías web y móvil.
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={scrollToProjects}>
                Ver Proyectos
              </button>
              <button className="btn btn-secondary hero-contact-btn" onClick={scrollToContact}>
                CONTACTAR
              </button>
            </div>
          </div>
          
          <div className="hero-visual fade-in-right">
            <div className="hero-card">
              <div className="card-glow" />
              <div className="card-content">
                <div className="card-dots">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <div className="card-text">
                  <div className="code-line">
                    <span className="code-keyword">const</span>
                    <span className="code-variable"> developer</span>
                    <span className="code-operator"> = </span>
                    <span className="code-string">"Juan Carlos"</span>
                  </div>
                  <div className="code-line">
                    <span className="code-keyword">let</span>
                    <span className="code-variable"> skills</span>
                    <span className="code-operator"> = </span>
                    <span className="code-bracket">[</span>
                  </div>
                  <div className="code-line code-indent">
                    <span className="code-string">"React"</span>
                    <span className="code-operator">,</span>
                  </div>
                  <div className="code-line code-indent">
                    <span className="code-string">"TypeScript"</span>
                    <span className="code-operator">,</span>
                  </div>
                  <div className="code-line code-indent">
                    <span className="code-string">"Node.js"</span>
                  </div>
                  <div className="code-line">
                    <span className="code-bracket">]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  );
};

export default Hero;
