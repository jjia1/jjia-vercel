import Link from "next/link";

import { ProjectMetrics } from "@/components/ui/ProjectMetrics";
import type { Project } from "@/types/portfolio";

export function CaseStudy({ project }: { project: Project }) {
  const parentHref = project.slug === "doomed-reasoning" ? "/research" : "/work";
  const parentLabel = project.slug === "doomed-reasoning" ? "Research" : "Work";

  return (
    <main id="main-content">
      <article className="case-study">
        <header className="case-study__hero content-shell">
          <Link className="back-link" href={parentHref}>
            <span aria-hidden="true">←</span> {parentLabel}
          </Link>
          <p className="eyebrow">{project.eyebrow}</p>
          <h1>{project.title}</h1>
          <p className="case-study__thesis">{project.thesis}</p>
          <dl className="case-study__meta">
            <div>
              <dt>Period</dt>
              <dd>{project.year}</dd>
            </div>
            {project.status ? (
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
            ) : null}
            <div>
              <dt>Focus</dt>
              <dd>{project.categories.join(" · ")}</dd>
            </div>
          </dl>
        </header>

        {project.metrics?.length ? (
          <section className="case-study__metrics content-shell" aria-label="Selected results">
            <ProjectMetrics metrics={project.metrics} />
          </section>
        ) : null}

        <div className="case-study__content content-shell">
          <aside aria-label="Case study sections">
            <p>Case study</p>
            <ol>
              {project.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#section-${index + 1}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="prose">
            {project.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.title}>
                <p className="section-number">{String(index + 1).padStart(2, "0")}</p>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <section className="technology-section">
              <p className="section-number">Methods</p>
              <h2>Technology</h2>
              <ul className="tag-list">
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
