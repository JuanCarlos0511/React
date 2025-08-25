import React from 'react';
import './Skills.css';

interface Skill {
  id: number;
  name: string;
  level: number;
  category: string;
  icon: string;
}

interface SkillsProps {}

const Skills: React.FC<SkillsProps> = () => {
  const skills: Skill[] = [
    // Frontend
    { id: 1, name: 'React', level: 95, category: 'Frontend', icon: '⚛️' },
    { id: 2, name: 'TypeScript', level: 90, category: 'Frontend', icon: '🔷' },
    { id: 3, name: 'Vue.js', level: 85, category: 'Frontend', icon: '💚' },
    { id: 4, name: 'CSS/SASS', level: 92, category: 'Frontend', icon: '🎨' },
    
    // Backend
    { id: 5, name: 'Node.js', level: 88, category: 'Backend', icon: '🟢' },
    { id: 6, name: 'Python', level: 85, category: 'Backend', icon: '🐍' },
    { id: 7, name: 'MongoDB', level: 80, category: 'Backend', icon: '🍃' },
    { id: 8, name: 'PostgreSQL', level: 82, category: 'Backend', icon: '🐘' },
    
    // Tools
    { id: 9, name: 'Git', level: 90, category: 'Tools', icon: '📝' },
    { id: 10, name: 'Docker', level: 75, category: 'Tools', icon: '🐳' },
    { id: 11, name: 'AWS', level: 70, category: 'Tools', icon: '☁️' },
    { id: 12, name: 'Figma', level: 85, category: 'Tools', icon: '🎯' }
  ];

  const categories = ['Frontend', 'Backend', 'Tools'];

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
          {categories.map((category, categoryIndex) => (
            <div 
              key={category} 
              className="skill-category fade-in-up"
              style={{animationDelay: `${categoryIndex * 0.2}s`}}
            >
              <h3 className="category-title">{category}</h3>
              <div className="skills-grid">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill, index) => (
                    <div 
                      key={skill.id} 
                      className="skill-item"
                      style={{animationDelay: `${(categoryIndex * 0.2) + (index * 0.1)}s`}}
                    >
                      <div className="skill-header">
                        <div className="skill-info">
                          <span className="skill-icon">{skill.icon}</span>
                          <span className="skill-name">{skill.name}</span>
                        </div>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      
                      <div className="skill-bar">
                        <div 
                          className="skill-progress"
                          style={{
                            width: `${skill.level}%`,
                            animationDelay: `${(categoryIndex * 0.2) + (index * 0.1) + 0.5}s`
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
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
