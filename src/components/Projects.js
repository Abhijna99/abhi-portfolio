import React from "react";
import "../styles/Projects.css";

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>Payroll Management System</h3>

        <p>
          Full Stack Web Application using HTML, CSS,
          JavaScript, PHP and SQL.
        </p>
      </div>

      <div className="project-card">
        <h3>Rice Plant Disease Detection</h3>

        <p>
          Smartphone application to identify rice plant diseases.
        </p>
      </div>
    </section>
  );
}

export default Projects;