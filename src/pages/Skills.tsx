import { useEffect, useState, useRef } from 'react';
import '../styles/Skills.css';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);

  const technicalSkills: Skill[] = [
    { name: 'React', level: 95, category: 'Frontend' },
    { name: 'javascript', level: 90, category: 'Backend' },
    { name: 'Node.js', level: 88, category: 'Backend' },
    { name: 'Css', level: 85, category: 'Frontend' },
    { name: 'HTML', level: 82, category: 'Frontend' },
    { name: 'firebase', level: 80, category: 'Database' },
    { name: 'Rest api', level: 75, category: 'Cloud' },
    { name: 'Git', level: 78, category: 'DevOps' },
  ];

  const professionalSkills = [
    { name: 'Problem Solving', icon: '🧩' },
    { name: 'Team Collaboration', icon: '👥' },
    { name: 'Communication', icon: '💬' },
    { name: 'Time Management', icon: '⏰' },
    { name: 'Critical Thinking', icon: '🧠' },
    { name: 'Adaptability', icon: '🔄' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  return (
    <div className="skills">
      <div className="skills-container">
        <section className="skills-hero">
          <h1>Skills & Expertise</h1>
          <p className="skills-tagline">
            A comprehensive overview of my technical abilities and professional competencies
          </p>
        </section>

        <section className="technical-skills" ref={skillsRef}>
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            {technicalSkills.map((skill, index) => (
              <div key={index} className="skill-item">
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <div
                    className={`skill-progress ${isVisible ? 'animate' : ''}`}
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      animationDelay: `${index * 0.1}s`
                    }}
                  ></div>
                </div>
                <span className="skill-category">{skill.category}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="professional-skills">
          <h2>Professional Skills</h2>
          <div className="professional-grid">
            {professionalSkills.map((skill, index) => (
              <div key={index} className="professional-card">
                <div className="professional-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="technologies">
          <h2>Technologies & Tools</h2>
          <div className="tech-categories">
            <div className="tech-category">
              <h3>Frontend</h3>
              <div className="tech-tags">
                <span className="tech-tag">React</span>
                <span className="tech-tag">html</span>
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">HTML5</span>
                <span className="tech-tag">CSS3</span>
              </div>
            </div>
            <div className="tech-category">
              <h3>Backend</h3>
              <div className="tech-tags">
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">Express</span>
                <span className="tech-tag">Python</span>
                <span className="tech-tag">javascript</span>
                <span className="tech-tag">REST APIs</span>
                <span className="tech-tag">SQL</span>
              </div>
            </div>
            <div className="tech-category">
              <h3>Database</h3>
              <div className="tech-tags">
                <span className="tech-tag">PostgreSQL</span>
                <span className="tech-tag">MongoDB</span>
                <span className="tech-tag">firebase</span>
                <span className="tech-tag">MySQL</span>
              </div>
            </div>
            <div className="tech-category">
              <h3>DevOps & Tools</h3>
              <div className="tech-tags">
                <span className="tech-tag">Docker</span>
                <span className="tech-tag">Git</span>
                <span className="tech-tag">AWS</span>
                <span className="tech-tag">CI/CD</span>
                <span className="tech-tag">Linux</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Skills;
