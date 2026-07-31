import { ProjectCard } from "@/components/ui/ProjectCard";
import { workProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Work",
  description:
    "Selected machine-learning engineering, model development, scientific computing, retrieval, and computer-vision work by Johnathan Jia.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <main id="main-content">
      <header className="page-hero content-shell">
        <p className="eyebrow">Selected projects</p>
        <h1>Work</h1>
        <p>
          I build machine-learning systems from the model outward: data and training,
          evaluation and failure analysis, backend architecture, and deployment.
        </p>
      </header>
      <section className="page-section content-shell" aria-label="Project case studies">
        <div className="project-list project-list--work">
          {workProjects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.slug} />
          ))}
        </div>
      </section>
    </main>
  );
}
