import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectMetrics } from "@/components/ui/ProjectMetrics";
import { PublicationList } from "@/components/ui/PublicationList";
import { publications } from "@/data/publications";
import { getProject } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Research",
  description:
    "Independent ML research, research interests, and selected publications by Johnathan Jia.",
  path: "/research",
});

const interests = [
  ["Reasoning & post-training", "RLVR, rollout efficiency, reward signals, and the internal dynamics of model reasoning."],
  ["Evaluation & interpretability", "Measurements that distinguish real model behavior from dataset artifacts and confounding."],
  ["Scientific ML", "Models whose design reflects complex biological, clinical, and temporal data-generating processes."],
];

export default function ResearchPage() {
  const project = getProject("doomed-reasoning");

  return (
    <main id="main-content">
      <header className="page-hero content-shell">
        <p className="eyebrow">Research workbench</p>
        <h1>Research</h1>
        <p>
          I study model behavior through controlled experiments, with particular
          interest in reasoning, post-training, evaluation, and scientific machine learning.
        </p>
      </header>

      {project ? (
        <section className="research-spotlight content-shell" aria-labelledby="research-project-title">
          <div className="research-spotlight__header">
            <div>
              <p className="eyebrow">Independent research · Ongoing · 2026</p>
              <h2 id="research-project-title">{project.title}</h2>
            </div>
            <p>{project.thesis}</p>
          </div>
          {project.metrics ? <ProjectMetrics metrics={project.metrics} /> : null}
          <div className="research-spotlight__summary">
            <div>
              <h3>Question</h3>
              <p>
                Can hidden states reveal that a reasoning trajectory is unlikely to
                succeed early enough to save rollout compute?
              </p>
            </div>
            <div>
              <h3>Method</h3>
              <p>
                Linear probes over residual-stream states from 16K verifier-graded
                MATH rollouts, followed by simulated probe-guided truncation.
              </p>
            </div>
            <div>
              <h3>Open issue</h3>
              <p>
                Problem difficulty can masquerade as trajectory-level failure signal.
                Calibration and out-of-distribution generalization remain unresolved.
              </p>
            </div>
          </div>
          <ArrowLink href="/research/doomed-reasoning">Methods, results, and limitations</ArrowLink>
        </section>
      ) : null}

      <section className="page-section content-shell research-interests" aria-labelledby="interests-title">
        <div>
          <p className="eyebrow">Working questions</p>
          <h2 id="interests-title">Research interests</h2>
        </div>
        <div className="interest-list">
          {interests.map(([title, description]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section content-shell" aria-labelledby="publications-title">
        <div className="subsection-heading">
          <p className="eyebrow">Selected writing</p>
          <h2 id="publications-title">Publications</h2>
          <p>
            Peer-reviewed work across genomics, deep learning, and cellular trajectory analysis.
          </p>
        </div>
        <PublicationList publications={publications} />
        <p className="publication-note">* Co-first authorship where indicated.</p>
        <ArrowLink href={siteConfig.scholar} external>
          Find my work on Google Scholar
        </ArrowLink>
      </section>
    </main>
  );
}
