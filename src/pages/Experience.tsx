import { Link } from 'react-router-dom';
import '../styles/Experience.css';

const Experience = () => {
  return (
    <div className="experience">
      <div className="experience-container">
        <section className="experience-hero">
          <h1>Professional Experience</h1>
          <p className="experience-tagline">
            Building solutions and delivering value through freelance development
          </p>
        </section>

        <section className="freelance-section">
          <div className="experience-card">
            <div className="card-header">
              <h2>Freelance Full Stack Developer</h2>
              <div className="platform-badge">Upwork</div>
            </div>
            <p className="experience-description">
              Delivering high-quality web solutions to clients worldwide. Specialized in creating
              scalable applications with modern technologies, focusing on performance, security,
              and exceptional user experience.
            </p>

            <div className="experience-details">
              <div className="detail-section">
                <h3>Key Achievements</h3>
                <ul className="achievements-list">
                  <li>
                    <span className="achievement-icon">✓</span>
                    Successfully completed 50+ projects across various industries
                  </li>
                  <li>
                    <span className="achievement-icon">✓</span>
                    Maintained a 5-star rating with 100% client satisfaction
                  </li>
                  <li>
                    <span className="achievement-icon">✓</span>
                    Specialized in React, Node.js, and cloud-based solutions
                  </li>
                  <li>
                    <span className="achievement-icon">✓</span>
                    Delivered projects on time and within budget consistently
                  </li>
                  <li>
                    <span className="achievement-icon">✓</span>
                    Built long-term relationships with returning clients
                  </li>
                </ul>
              </div>

              <div className="detail-section">
                <h3>Technical Expertise</h3>
                <div className="skills-tags">
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">TypeScript</span>
                  <span className="skill-tag">PostgreSQL</span>
                  <span className="skill-tag">MongoDB</span>
                  <span className="skill-tag">AWS</span>
                  <span className="skill-tag">Docker</span>
                  <span className="skill-tag">REST APIs</span>
                  <span className="skill-tag">GraphQL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work-approach">
          <h2>My Approach to Work</h2>
          <div className="approach-grid">
            <div className="approach-card">
              <div className="approach-number">01</div>
              <h3>Understanding</h3>
              <p>
                Deep dive into project requirements and business goals to ensure alignment
                with client vision.
              </p>
            </div>
            <div className="approach-card">
              <div className="approach-number">02</div>
              <h3>Planning</h3>
              <p>
                Create detailed technical specifications and roadmaps for efficient project
                execution.
              </p>
            </div>
            <div className="approach-card">
              <div className="approach-number">03</div>
              <h3>Development</h3>
              <p>
                Write clean, maintainable code following best practices and industry standards.
              </p>
            </div>
            <div className="approach-card">
              <div className="approach-number">04</div>
              <h3>Communication</h3>
              <p>
                Regular updates and transparent communication throughout the project lifecycle.
              </p>
            </div>
            <div className="approach-card">
              <div className="approach-number">05</div>
              <h3>Testing</h3>
              <p>
                Rigorous testing to ensure quality, performance, and reliability of deliverables.
              </p>
            </div>
            <div className="approach-card">
              <div className="approach-number">06</div>
              <h3>Support</h3>
              <p>
                Post-launch support and maintenance to ensure continued success.
              </p>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <h2>Ready to Work Together?</h2>
          <p>
            I'm always excited to take on new challenges and help bring your ideas to life.
            Let's discuss how I can contribute to your project's success.
          </p>
          <Link to="/contact" className="cta-button">Get In Touch</Link>
        </section>
      </div>
    </div>
  );
};

export default Experience;
