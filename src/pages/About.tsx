import '../styles/About.css';
import profilePhoto from '../assets/image copy copy.png';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <section className="about-hero">
          <div className="profile-section">
            <div className="profile-image">
              <img src={profilePhoto} alt="Avisek Lamichhane" />
            </div>
            <div className="profile-info">
              <h1>About Me</h1>
              <p className="tagline">Passionate Developer | Problem Solver | Tech Enthusiast</p>
            </div>
          </div>
        </section>

        <section className="about-content">
          <div className="content-card">
            <h2>Who I Am</h2>
            <p>
              Hello! I'm Avisek Lamichhane, a dedicated Full Stack Developer with a passion for creating
              elegant solutions to complex problems. With expertise in modern web technologies and a keen
              eye for design, I bring ideas to life through code.
            </p>
            <p>
              My journey in software development has been driven by curiosity and a constant desire to learn.
              I specialize in building scalable web applications that not only meet technical requirements
              but also deliver exceptional user experiences.
            </p>
          </div>

          <div className="info-grid">
            <div className="info-card">
              <div className="info-icon">📧</div>
              <h3>Email</h3>
              <p>aviseklamichhane4030@gmail.com</p>
            </div>
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Location</h3>
              <p>Available Worldwide</p>
            </div>
            <div className="info-card">
              <div className="info-icon">💼</div>
              <h3>Status</h3>
              <p>Available for web Projects</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🎓</div>
              <h3>Focus</h3>
              <p>Full Stack Development</p>
            </div>
          </div>
        </section>

        <section className="education">
          <h2>Education</h2>
          <div className="education-grid">
            <div className="education-card">
              <div className="education-icon">🎓</div>
              <h3>Bachelor's in information technology</h3>
              <p className="institution"> Macquarie University</p>
              <p className="year">2023- 2025</p>
              <p className="description">
                Focused on software engineering, web services , and modern web development practices.
              </p>
            </div>
            <div className="education-card">
              <div className="education-icon">📚</div>
              <h3>Continuous Learning</h3>
              <p className="institution">Online Platforms</p>
              <p className="year">Ongoing</p>
              <p className="description">
                Constantly expanding knowledge through courses, certifications, and hands-on projects.
              </p>
            </div>
          </div>
        </section>

        <section className="interests">
          <h2>Interests & Hobbies</h2>
          <div className="interests-grid">
            <div className="interest-card">
              <span className="interest-icon">💻</span>
              <h3>Coding</h3>
              <p>Building projects and exploring new technologies</p>
            </div>
            <div className="interest-card">
              <span className="interest-icon">📖</span>
              <h3>Reading</h3>
              <p>Tech blogs, documentation, and programming books</p>
            </div>
            <div className="interest-card">
              <span className="interest-icon">🎮</span>
              <h3>Gaming</h3>
              <p>Strategy games and problem-solving challenges</p>
            </div>
            <div className="interest-card">
              <span className="interest-icon">🌍</span>
              <h3>Traveling</h3>
              <p>Exploring new places and cultures</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
