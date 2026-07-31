import Link from "next/link";

import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const href =
    project.slug === "doomed-reasoning"
      ? "/research/doomed-reasoning"
      : `/work/${project.slug}`;

  return (
    <article className="project-card">
      <div className="project-card__meta">
        {typeof index === "number" ? (
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        ) : null}
        <span>{project.eyebrow}</span>
        <span>{project.year}</span>
      </div>
      <div className="project-card__body">
        <h3>
          <Link href={href}>
            {project.title}
            <span aria-hidden="true" className="project-card__arrow">
              ↗
            </span>
          </Link>
        </h3>
        <p>{project.shortDescription}</p>
        {project.metrics?.[0] ? (
          <div className="project-card__metric">
            <strong>{project.metrics[0].value}</strong>
            <span>{project.metrics[0].label}</span>
          </div>
        ) : null}
      </div>
      <ul className="tag-list" aria-label="Methods and technologies">
        {project.technologies.slice(0, 4).map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </article>
  );
}
