import React, { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const projectsData = [
  {
    title: "Inventory Management System",
    desc: "A C++ console application for managing product inventory, supporting add, update, and search features.",
    img: "Pics/Inventory Management.jpg",
    details:
      "This project allows users to add, update, and search products in a simple inventory system. It features a user-friendly console interface and supports persistent data storage.",
  },
  {
    title: "Class Diagram Implementation",
    desc: "C++ OOP project demonstrating class relationships and encapsulation.",
    img: "Pics/Class.jpg",
    details:
      "This project showcases object-oriented programming concepts in C++, including abstraction, encapsulation, and inheritance, through a class diagram implementation.",
  },
  {
    title: "Student Grade Calculator",
    desc: "A C++ program that calculates and displays student grades based on input scores.",
    img: "Pics/Grade.jpg",
    details:
      "Student Grade Calculator allows users to enter student scores for assignments, quizzes, and exams, then computes the final grade and displays a summary. Features input validation and supports multiple grading schemes.",
  },
];

const borderColors = ["#2563eb", "#43ff64", "#ffb020"];

function App() {
  const [currentProject, setCurrentProject] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState({});
  const [cardBorderColor, setCardBorderColor] = useState("#181a1b");
  const [colorIndex, setColorIndex] = useState(0);
  const [isProjectHover, setIsProjectHover] = useState(false);

  const handleGetStarted = () => {
    document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
  };

  const handleTitleClick = () => {
    const nextIndex = (colorIndex + 1) % borderColors.length;
    setColorIndex(nextIndex);
    setCardBorderColor(borderColors[nextIndex]);
  };

  const openModal = (project) => {
    setModalProject(project);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Message sent.");
    e.target.reset();
  };

  const prevProject = () => {
    setCurrentProject((prev) =>
      prev === 0 ? projectsData.length - 1 : prev - 1
    );
    setColorIndex(0);
    setCardBorderColor("#181a1b");
  };
  const nextProject = () => {
    setCurrentProject((prev) =>
      prev === projectsData.length - 1 ? 0 : prev + 1
    );
    setColorIndex(0);
    setCardBorderColor("#181a1b");
  };

  const project = projectsData[currentProject];

  return (
    <div className="portfolio-root">
      {/* Navigation */}
      <nav className="main-nav">
        <ul>
          <li>
            <a href="#about">About Me</a>
          </li>
          <li>
            <a href="#projects">My Projects</a>
          </li>
          <li>
            <a href="#contact">Contact Me</a>
          </li>
        </ul>
      </nav>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-details">
          <h1>FRANCIS MEDRANO</h1>
          <div className="about-card">
            <h3>Personal Details</h3>
            <ul>
              <li>
                <strong>Age:</strong> 20
              </li>
              <li>
                <strong>Location:</strong> Lipa City
              </li>
              <li>
                <strong>Email:</strong> francismedrano@dlsl.edu.ph
              </li>
              <li>
                <strong>Education:</strong> BS Computer Science
              </li>
              <li>
                <strong>Interests:</strong> Gaming and Travel
              </li>
            </ul>
          </div>
          <button
            className="btn btn-success get-started-btn"
            onClick={handleGetStarted}
          >
            Let's get started &gt;
          </button>
        </div>
        <div className="about-img">
          <img
            src="Pics/My Picture.jpg"
            alt="My Picture"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects-section">
        <h2>My Projects</h2>
        <div
          className="project-view"
          onMouseEnter={() => setIsProjectHover(true)}
          onMouseLeave={() => setIsProjectHover(false)}
        >
          <button
            id="prevProjectBtn"
            aria-label="Previous project"
            className="project-nav"
            onClick={prevProject}
            style={{
              opacity: isProjectHover ? 1 : 0,
            }}
          >
            &#8592;
          </button>
          <div id="project-content" className="project-content">
            <div
              id="projectCard"
              className="project-card"
              style={{
                border: `4px solid ${cardBorderColor}`,
              }}
            >
              {project.img && (
                <img
                  src={project.img}
                  alt={project.title}
                  className="project-img"
                  onError={(e) => (e.target.style.display = "none")}
                />
              )}
              <div className="project-info">
                <strong
                  id="projectTitle"
                  className="project-title"
                  onClick={handleTitleClick}
                >
                  {project.title}
                </strong>
                <span className="project-desc">
                  {project.desc}
                </span>
              </div>
              <button
                id="learnMoreBtn"
                className="btn btn-success learn-more-btn"
                onClick={() => openModal(project)}
              >
                Learn More
              </button>
            </div>
          </div>
          <button
            id="nextProjectBtn"
            aria-label="Next project"
            className="project-nav"
            onClick={nextProject}
            style={{
              opacity: isProjectHover ? 1 : 0,
            }}
          >
            &#8594;
          </button>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && (
        <div id="projectModal">
          <div id="modalOverlay">
            <div className="modal-inner">
              <h2 id="modalTitle" className="modal-title">{modalProject.title} Details</h2>
              <div id="modalDetails">{modalProject.details}</div>
              <button
                id="closeModalBtn2"
                className="btn btn-success"
                style={{ marginTop: 28 }}
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>
        <form id="contactForm" autoComplete="off" onSubmit={handleContactSubmit}>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" required />
          <label htmlFor="email">Email address</label>
          <input type="email" id="email" name="email" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5"></textarea>
          <button type="submit" className="btn btn-success submit-btn">
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}

export default App;
