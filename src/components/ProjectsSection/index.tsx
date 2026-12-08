import { projects } from "@/content/projects";
import { ProjectCard } from "../ProjectCard";

export const ProjectsSection = () => (
  <section id="projects" className="section projects-section" aria-labelledby="projects-title">
    <div className="content-wrap">
      <div className="section-heading">
        <p className="eyebrow"><span aria-hidden="true">#</span> projetos</p>
        <h2 id="projects-title">O que ando <em>construindo.</em></h2>
        <p>De sistemas para restaurantes a ferramentas que criei para trabalhar melhor. Aqui estão alguns projetos que mostram por onde tenho passado.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index + 1} />
        ))}
      </div>
    </div>
  </section>
);
