import { useState } from 'react';
import projects from '../../data/projects';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('All');

  // Collect unique tech tags
  const tags = ['All', ...new Set(projects.flatMap((p) => p.tech))];

  // Filter projects
  const visible =
    filter === 'All' ? projects : projects.filter((p) => p.tech.includes(filter));

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        {/* Header */}
        <div className="projects-header">
          <span className="projects-eyebrow">Portfolio</span>
          <h2 className="projects-title">My Projects</h2>
          <p className="projects-subtitle">
            A collection of things I've built — from AI experiments to full-stack apps.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="projects__filters">
          {tags.map((tag) => (
            <button
              key={tag}
              className={`projects__filter ${
                filter === tag ? 'projects__filter--active' : ''
              }`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="project-grid">
          {visible.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
            >
              {project.featured && <span className="featured-badge">⭐ Featured</span>}

              {/* Image with overlay */}
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="project-image-overlay">
                  <span className="project-number">{project.number}</span>
                </div>
              </div>

              {/* Content */}
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                {/* Tech Stack */}
                <div className="tech-stack">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="project-links">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--primary"
                  >
                    🔗 Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link project-link--secondary"
                  >
                    💻 GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;