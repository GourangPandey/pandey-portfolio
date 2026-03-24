import React from "react";
import "./App.css";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import profileImg from "./profile-img.jpeg";

function App() {
  return (
    <div>

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Gourang Pandey</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="container">

        <img src={profileImg} alt="Gourang" className="profile-img" />

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Full Stack Java Developer 🚀
        </motion.h1>

        <p>
          Building scalable backend systems & modern responsive UI with React.
        </p>

        <ReactTyped
          className="react-typed"
          strings={[
            "Java Backend Developer 💻",
            "Spring Boot Expert ⚡",
            "React Developer 🎯",
            "Microservices Architect 🔧"
          ]}
          typeSpeed={50}
          backSpeed={30}
          loop
        />

        {/* BUTTONS (FIXED) */}
        <motion.div
          className="actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >

          <a 
            href="https://github.com/GourangPandey" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn"
          >
            View My Code
          </a>
<a 
  href="https://www.linkedin.com/in/pandey-gourang-30a4a6384" 
  target="_blank" 
  rel="noopener noreferrer"
  className="btn"
>
  Connect with Me
</a>

          <a href="/resume.pdf" target="_blank" className="btn">
            Download Resume
          </a>

          <a href="#projects" className="btn">
            View Projects
          </a>

        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p className="about-text">
          I am Gourang Pandey, a passionate Full Stack Java Developer with strong expertise in building scalable,
          secure, and high-performance applications using Java, Spring Boot, Hibernate, and Microservices architecture.
          
          I have hands-on experience in developing RESTful APIs, implementing authentication systems,
          and integrating payment gateways in real-world projects like BhaviShow.

          On the frontend side, I work with React.js, JavaScript, HTML, and CSS to create modern,
          responsive, and user-friendly interfaces.

          I also focus on writing clean, maintainable code and following best practices like layered architecture,
          exception handling, and validation.

          Currently, I am actively looking for opportunities where I can contribute my skills,
          learn advanced technologies, and grow as a professional software developer.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-grid">

          <div className="card">
            <h3>Backend</h3>
            <p>Java, Spring Boot, Hibernate, REST APIs, Microservices</p>
          </div>

          <div className="card">
            <h3>Frontend</h3>
            <p>ReactJS, JavaScript, HTML, CSS</p>
          </div>

          <div className="card">
            <h3>UI & Animation</h3>
            <p>Framer Motion, Framer (Modern UI Design)</p>
          </div>

          <div className="card">
            <h3>Tools</h3>
            <p>Git, Docker, Jenkins, CI/CD</p>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section">
        <h2>Certifications</h2>

        <div className="skills-grid">
          <div className="card">
            <h3>Full Stack Java Developer</h3>
            <p>The Kiran Academy, Pune</p>
          </div>

          <div className="card">
            <h3>Spring Boot & Microservices</h3>
            <p>Hands-on Project Based Learning</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="projects-grid">

          <motion.div whileHover={{ scale: 1.05 }} className="card">
            <h3>BhaviShow</h3>
            <p>
              Full-stack astrology platform with real-time consultation, video calling,
              chat system, and secure payment integration using UPI & cards.
            </p>
            <p><b>Tech:</b> Java, Spring Boot, React, MySQL</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="card">
            <h3>Healthyfy</h3>
            <p>
              Fitness tracking system to monitor diet, calories, and workouts with
              user authentication and dashboard analytics.
            </p>
            <p><b>Tech:</b> Java, Spring Boot, MySQL</p>
          </motion.div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>
          📧 Email:
          <a href="mailto:softdevgpandey@gmail.com">
            softdevgpandey@gmail.com
          </a>
        </p>

        <p>
          📞 Phone:
          <a href="tel:+919422605847">
            +91 9422605847
          </a>
        </p>

        <p>
          💼 LinkedIn:
          <a 
            href="https://www.linkedin.com/in/pandey-gourang-30a4a6384" 
            target="_blank"
            rel="noopener noreferrer"
          >
            View Profile
          </a>
        </p>

        <p>
          💻 GitHub:
          <a 
            href="https://github.com/GourangPandey" 
            target="_blank"
            rel="noopener noreferrer"
          >
            View Projects
          </a>
        </p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Gourang Pandey | Full Stack Developer</p>
      </footer>

    </div>
  );
}export default App;