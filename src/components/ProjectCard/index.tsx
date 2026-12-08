import type { Project } from "@/content/projects";
import type { CSSProperties } from "react";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export const ProjectCard = ({ project, index }: ProjectCardProps) => (
  <article id={project.id} className={`project-card${project.visual ? ` project-card--${project.visual}` : ""}${project.visual && project.visualStory ? "" : " project-card--text-only"}`} aria-labelledby={`${project.id}-title`} tabIndex={0}>
    <div className="project-card-top">
      <span className="project-index">{String(index).padStart(2, "0")}</span>
      <span className="project-category">{project.category}</span>
    </div>
    <div className="project-card-body">
      <div className="project-card-copy">
        <h3 id={`${project.id}-title`}>{project.name}</h3>
        <div className="project-field">
          <p className="field-label">O projeto</p>
          <p>{project.description}</p>
        </div>
        <div className="project-field">
          <p className="field-label">O que faço</p>
          <p>{project.work}</p>
        </div>
      </div>
      {project.visual && project.visualStory && (
        <figure className={`project-visual project-visual--${project.visual}`}>
          <figcaption>{project.visualStory.heading}</figcaption>
          <ol className="visual-steps">
            {project.visualStory.steps.map((step, stepIndex) => (
              <li key={step} style={{ "--step-index": stepIndex } as CSSProperties}>
                <span className="visual-step-number">{String(stepIndex + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
          {project.visualStory.outcome && <p className="visual-outcome"><span aria-hidden="true">↳</span><span className="visual-outcome-label">{project.visualStory.outcome}</span></p>}
        </figure>
      )}
    </div>
    <div className="project-card-bottom">
      {!!project.stack?.length && (
        <div className="project-stack">
          <span className="field-label">{project.stackLabel ?? "Stack"}</span>
          <ul aria-label={`${project.stackLabel ?? "Stack"} de ${project.name}`}>
            {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </div>
      )}
      {project.publicUrl && (
        <a className="project-link" href={project.publicUrl} target="_blank" rel="noopener noreferrer">
          Ver repositório<span className="sr-only"> do FRIDAY</span> <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  </article>
);
