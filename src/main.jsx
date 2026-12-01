import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { projects } from "./projects";
import "./style.css";

const github = "https://github.com/HimanshuDevp";
const linkedin = "https://www.linkedin.com/in/himanshu-chhabra-233094174/";

function Projects() {
  const [selected, select] = useState(0);
  const project = projects[selected];
  return (
    <section id="projects" className="section">
      <h2>Selected projects</h2>
      <div className="explorer">
        <div className="choices" role="group" aria-label="Select a project">
          {projects.map((item, index) => (
            <button
              key={item.name}
              aria-pressed={index === selected}
              aria-controls="project-detail"
              onClick={() => select(index)}
            >
              {item.name}
            </button>
          ))}
        </div>
        <article id="project-detail" aria-live="polite">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <p>{project.contribution}</p>
          <ul className="tags" aria-label="Technologies">
            {project.stack.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="dark">
        <header className="wrap">
          <a className="logo" href="#main" aria-label="Himanshu Chhabra home">
            hc<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <main id="main" className="hero wrap">
          <div>
            <p className="kicker">Full Stack .NET Developer</p>
            <h1>
              Himanshu
              <br />
              Chhabra<span>.</span>
            </h1>
            <p className="lead">
              I build software for the people who ship releases, investigate
              bugs, and keep teams moving.
            </p>
            <div className="actions">
              <a className="cta" href="#projects">
                Explore projects
              </a>
              <a href={github}>GitHub profile</a>
            </div>
          </div>
          <div className="poster" aria-hidden="true">
            <div className="orbits">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <span className="poster-type">.NET</span>
          </div>
        </main>
      </div>
      <div className="wrap">
        <Projects />
        <section className="section history" id="experience">
          <h2>Experience</h2>
          <div>
            <div className="entry">
              <small>Jan 2025 – Present</small>
              <h3>Software Engineer</h3>
              <p>Nemo Technologies / Nextgen Technology</p>
            </div>
            <div className="entry">
              <small>Jan 2023 – Jan 2025</small>
              <h3>Junior Software Engineer</h3>
              <p>Offshore IT Services Pvt. Ltd. · TechRBM Company</p>
            </div>
          </div>
        </section>
        <section className="section history" id="education">
          <h2>Education</h2>
          <div>
            <div className="entry">
              <small>2026 · Online mode</small>
              <h3>Master of Computer Applications</h3>
              <p>Kurukshetra University · Kurukshetra</p>
            </div>
            <div className="entry">
              <small>2023</small>
              <h3>Bachelor of Computer Applications</h3>
              <p>Chitkara University · Rajpura</p>
            </div>
          </div>
        </section>
      </div>
      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <a className="email" href="mailto:himanshu.chhabra20@gmail.com">
            himanshu.chhabra20@gmail.com
          </a>
          <div className="foot">
            <span>Chandigarh, India</span>
            <div>
              <a href={github}>GitHub</a>
              <a href={linkedin}>LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<Portfolio />);
