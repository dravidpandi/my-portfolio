import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="projects">

      <h2>My Projects</h2>

      <div className="projects-container">

        {projects.map((project) => (
          <div key={project.id} className="project-card">

            <img src={project.image} alt={project.title} />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <a href={project.github} target="_blank">
              View Code
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;