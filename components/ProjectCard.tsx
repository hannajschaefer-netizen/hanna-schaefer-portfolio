import Link from "next/link";
import type { Project } from "@/data/portfolio";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card${project.featured ? " project-card--featured" : ""}`}>
      <div className="project-card-top">
        <p className="project-kicker">
          <span>{project.number}</span>
          {project.category}
        </p>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
      </div>

      <div className="project-card-bottom">
        <dl className="project-meta">
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Systems</dt>
            <dd>{project.systems.join(" · ")}</dd>
          </div>
        </dl>

        <Link className="text-link" href={project.href}>
          View case study <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
