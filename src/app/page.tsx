import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects, getProject } from "@/data/projects";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const reasoningProject = getProject("doomed-reasoning");

  return (
    <main id="main-content">
      <section className="hero content-shell" aria-labelledby="hero-title">
        <p className="eyebrow hero__eyebrow">AI Engineer &amp; ML Researcher</p>
        <h1 id="hero-title">Johnathan Jia</h1>
        <p className="hero__statement">
          I build and study machine-learning systems—from model development and
          rigorous evaluation to scientific computing and production engineering.
        </p>
        <p className="hero__support">
          Computational scientist with deep biomedical experience, working across
          research questions, real-world data, and the systems around a model.
        </p>
        <nav className="hero__links" aria-label="Featured links">
          <ArrowLink href="/work">View work</ArrowLink>
          <ArrowLink href="/research">Research</ArrowLink>
          <ArrowLink href={siteConfig.github} external>
            GitHub
          </ArrowLink>
        </nav>
      </section>

      <section className="home-proof" aria-label="Selected professional evidence">
        <div className="content-shell home-proof__grid">
          <div>
            <strong>150M+</strong>
            <span>clinical events processed</span>
          </div>
          <div>
            <strong>16K</strong>
            <span>reasoning rollouts analyzed</span>
          </div>
          <div>
            <strong>~99%</strong>
            <span>scientific runtime reduction</span>
          </div>
          <p>
            Models <span>+</span> evaluation <span>+</span> systems
          </p>
        </div>
      </section>

      <section className="page-section content-shell" aria-labelledby="selected-work-title">
        <SectionHeading
          id="selected-work-title"
          eyebrow="Selected work"
          title="Models and systems built around difficult data."
          description={
            <p>
              Work across transformer development, retrieval and ranking,
              interpretability, and scientific performance engineering.
            </p>
          }
        />
        <div className="project-list">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="section-end-link">
          <ArrowLink href="/work">Explore all work</ArrowLink>
        </div>
      </section>

      {reasoningProject ? (
        <section className="research-feature">
          <div className="content-shell research-feature__grid">
            <div>
              <p className="eyebrow">Current research</p>
              <p className="research-feature__status">Independent · Ongoing · 2026</p>
            </div>
            <div>
              <h2>Can a model know when its reasoning will fail?</h2>
              <p>
                I am testing whether residual-stream representations can predict a
                rollout’s eventual correctness before generation finishes—and where
                apparent trajectory signal is actually problem-difficulty signal.
              </p>
              <div className="research-feature__measure">
                <span>Observed pooled AUC</span>
                <strong>0.708</strong>
                <small>with unresolved confounding and calibration questions</small>
              </div>
              <ArrowLink href="/research/doomed-reasoning">Read the research note</ArrowLink>
            </div>
          </div>
        </section>
      ) : null}

      <section className="page-section content-shell home-about" aria-labelledby="home-about-title">
        <p className="eyebrow">Working across layers</p>
        <div>
          <h2 id="home-about-title">
            Close to the problem, the data, the model, and the system.
          </h2>
          <p>
            My path through biology, quantitative science, computational genomics,
            and AI engineering shapes how I work: understand the scientific or
            operational constraint, build the model, measure its behavior, and make
            the surrounding system reliable.
          </p>
          <div className="home-about__links">
            <ArrowLink href="/about">More about my work</ArrowLink>
            <Link className="text-link" href={siteConfig.resume}>
              View resume <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
