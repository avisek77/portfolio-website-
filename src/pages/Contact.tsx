import { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:aviseklamichhane4030@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
  };

  return (
    <div className="contact">
      <div className="contact-container">
        <section className="contact-hero">
          <h1>Get In Touch</h1>
          <p className="contact-tagline">
            Let's collaborate and bring your ideas to life
          </p>
        </section>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p className="contact-intro">
              I'm always excited to discuss new projects, creative ideas, or opportunities
              to be part of your vision. Feel free to reach out through any of these channels.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">📧</div>
                <div className="method-details">
                  <h3>Email</h3>
                  <a href="mailto:aviseklamichhane4030@gmail.com">aviseklamichhane4030@gmail.com</a>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">💼</div>
                <div className="method-details">
                  <h3>LinkedIn</h3>
                  <a href="https://www.linkedin.com/in/avisek-lamichhane-725346267/" target="_blank" rel="noopener noreferrer">
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">🔗</div>
                <div className="method-details">
                  <h3>GitHub</h3>
                  <a href="https://github.com/avisek77" target="_blank" rel="noopener noreferrer">
                    View my repositories
                  </a>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">💻</div>
                <div className="method-details">
                  <h3>Upwork</h3>
                  <a href="#upwork" target="_blank" rel="noopener noreferrer">
                    Hire me on Upwork
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send a Message</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project inquiry"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project..."
                  rows={6}
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
