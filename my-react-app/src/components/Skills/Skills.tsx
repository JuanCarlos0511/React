import React from 'react';
import './Skills.css';

interface Skill {
  id: number;
  name: string;
  category: string;
  icon: string;
}

interface SkillsProps {}

const Skills: React.FC<SkillsProps> = () => {
  const skills: Skill[] = [
    // Frontend
    { id: 1, name: 'HTML5', category: 'Frontend', icon: '🔥' },
    { id: 2, name: 'CSS3', category: 'Frontend', icon: '💎' },
    { id: 3, name: 'JavaScript', category: 'Frontend', icon: '⚡' },
    { id: 4, name: 'ReactJS', category: 'Frontend', icon: '⚛️' },
    { id: 5, name: 'TailwindCSS', category: 'Frontend', icon: '💨' },
    { id: 6, name: 'SASS', category: 'Frontend', icon: '🎨' },
    
    // Backend
    { id: 7, name: 'PHP', category: 'Backend', icon: '🐘' },
    { id: 8, name: 'Node.js', category: 'Backend', icon: '🟢' },
    { id: 9, name: 'Laravel', category: 'Backend', icon: '🔴' },
    { id: 10, name: 'Express.js', category: 'Backend', icon: '🚂' },
    { id: 11, name: 'MySQL', category: 'Backend', icon: '�' },
    { id: 12, name: 'MongoDB', category: 'Backend', icon: '🍃' },
    { id: 13, name: 'Next.js', category: 'Backend', icon: '⬛' },
    { id: 14, name: 'Nginx', category: 'Backend', icon: '🌐' },
    { id: 15, name: 'Apache', category: 'Backend', icon: '🪶' },
    
    // Herramientas (Tools)
    { id: 19, name: 'Git', category: 'Herramientas', icon: '�' },
    { id: 20, name: 'GitHub', category: 'Herramientas', icon: '🐙' },
    { id: 21, name: 'Terminal', category: 'Herramientas', icon: '💻' },
    { id: 22, name: 'VSCode', category: 'Herramientas', icon: '💙' },
    { id: 23, name: 'npm', category: 'Herramientas', icon: '📦' },
    { id: 24, name: 'WordPress', category: 'Herramientas', icon: '�' }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="skills-header">
          <h2 className="section-title fade-in-up">
            Mis <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle fade-in-up">
            Tecnologías y herramientas que domino para crear soluciones completas
          </p>
        </div>
        
        <div className="skills-content">
          <div className="skills-top-row">
            {/* Frontend */}
            <div className="skill-category frontend fade-in-up" style={{animationDelay: '0.2s'}}>
              <h3 className="category-title">Frontend</h3>
              <div className="skills-grid">
                {skills
                  .filter(skill => skill.category === 'Frontend')
                  .map((skill, index) => (
                    <div 
                      key={skill.id} 
                      className="skill-item"
                      style={{animationDelay: `${0.2 + (index * 0.1)}s`}}
                    >
                      <div className="skill-content">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Backend */}
            <div className="skill-category backend fade-in-up" style={{animationDelay: '0.4s'}}>
              <h3 className="category-title">Backend</h3>
              <div className="skills-grid">
                {skills
                  .filter(skill => skill.category === 'Backend')
                  .map((skill, index) => (
                    <div 
                      key={skill.id} 
                      className="skill-item"
                      style={{animationDelay: `${0.4 + (index * 0.1)}s`}}
                    >
                      <div className="skill-content">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          <div className="skills-bottom-row">
           
            {/* Herramientas - Full Width */}
            <div className="skill-category tools fade-in-up" style={{animationDelay: '0.8s'}}>
              <h3 className="category-title">Herramientas</h3>
              <div className="skills-grid tools-grid">
                {skills
                  .filter(skill => skill.category === 'Herramientas')
                  .map((skill, index) => (
                    <div 
                      key={skill.id} 
                      className="skill-item"
                      style={{animationDelay: `${0.8 + (index * 0.1)}s`}}
                    >
                      <div className="skill-content">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="skills-additional fade-in-up">
          <h3 className="additional-title">Otras Competencias</h3>
          <div className="additional-skills">
            <span className="additional-skill">Metodologías Ágiles</span>
            <span className="additional-skill">Responsive Design</span>
            <span className="additional-skill">API RESTful</span>
            <span className="additional-skill">Testing (Jest, Cypress)</span>
            <span className="additional-skill">CI/CD</span>
            <span className="additional-skill">UX/UI Design</span>
            <span className="additional-skill">Performance Optimization</span>
            <span className="additional-skill">SEO</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
