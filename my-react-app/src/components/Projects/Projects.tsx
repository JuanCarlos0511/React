import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
  featured?: boolean;
}

interface ProjectsProps {}

const Projects: React.FC<ProjectsProps> = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects: Project[] = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Plataforma completa de comercio electrónico con pasarela de pagos, gestión de inventario y panel administrativo.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "https://via.placeholder.com/400x250/6b46c1/ffffff?text=E-Commerce",
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Aplicación de gestión de tareas con colaboración en tiempo real, notificaciones y análisis de productividad.",
      technologies: ["React", "TypeScript", "Firebase", "Material-UI"],
      image: "https://via.placeholder.com/400x250/ec4899/ffffff?text=Task+Manager",
      github: "#",
      demo: "#"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "Dashboard meteorológico interactivo con mapas, pronósticos detallados y alertas personalizadas.",
      technologies: ["Vue.js", "D3.js", "OpenWeather API", "PWA"],
      image: "https://via.placeholder.com/400x250/f59e0b/ffffff?text=Weather+App",
      github: "#",
      demo: "#"
    },
    {
      id: 4,
      title: "Social Media Analytics",
      description: "Herramienta de análisis de redes sociales con métricas avanzadas y reportes automatizados.",
      technologies: ["React", "Python", "Django", "Chart.js"],
      image: "https://via.placeholder.com/400x250/10b981/ffffff?text=Analytics",
      github: "#",
      demo: "#",
      featured: true
    }
  ];

  const filters = [
    { id: 'all', label: 'Todos' },
    { id: 'featured', label: 'Destacados' },
    { id: 'react', label: 'React' },
    { id: 'fullstack', label: 'Full Stack' }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    if (activeFilter === 'react') return project.technologies.includes('React');
    if (activeFilter === 'fullstack') return project.technologies.includes('Node.js') || project.technologies.includes('Django');
    return true;
  });

  return (
    <section id="proyectos" className="projects section">
      <div className="container">
        <div className="projects-header">
          <h2 className="section-title fade-in-up">
            Mis <span className="gradient-text">Proyectos</span>
          </h2>
          <p className="section-subtitle fade-in-up">
            Una selección de proyectos que demuestran mis habilidades y experiencia
          </p>
          
          <div className="project-filters fade-in-up">
            {filters.map(filter => (
              <button
                key={filter.id}
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={project.id} className={`project-card fade-in-up`} style={{animationDelay: `${index * 0.2}s`}}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    {project.github && (
                      <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaGithub /> GitHub
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                        <FaExternalLinkAlt /> Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
