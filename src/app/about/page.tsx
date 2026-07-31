import Image from "next/image";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "About Johnathan Jia, an AI engineer, ML researcher, and computational scientist based in Houston, Texas.",
  path: "/about",
});

const arc = [
  "Biology & chemistry",
  "Quantitative sciences",
  "Computational biology",
  "Machine learning",
  "AI engineering",
  "ML research",
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <header className="page-hero page-hero--about content-shell">
        <div className="page-hero__about-layout">
          <div>
            <p className="eyebrow">About</p>
            <h1>Across scientific problems and machine-learning systems.</h1>
            <div className="page-hero__about-copy">
              <p>
                I am an AI engineer and computational scientist based in Houston. I have
                spent my career close to both the data-generating problem and the model:
                first in biology and genomics, then across model development, evaluation,
                scientific software, and production AI systems.
              </p>
              <p>
                I am most interested in work that requires understanding the problem, the
                data, the model, the evaluation, and the system around it. Biomedical
                science is an area of genuine depth for me, not a boundary on the kinds of
                engineering and research problems I take on.
              </p>
            </div>
          </div>
          <figure className="page-hero__portrait">
            <Image
              src="/images/johnathan-jia-headshot.webp"
              alt="Portrait of Johnathan Jia"
              width={1200}
              height={1600}
              sizes="(max-width: 800px) 70vw, 24vw"
              priority
            />
          </figure>
        </div>
      </header>

      <section className="career-arc" aria-labelledby="career-arc-title">
        <div className="content-shell">
          <p className="eyebrow" id="career-arc-title">Professional arc</p>
          <ol>
            {arc.map((step, index) => (
              <li key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-section content-shell about-grid" aria-labelledby="experience-title">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 id="experience-title">Recent work</h2>
        </div>
        <ol className="experience-list">
          {experience.map((item) => (
            <li key={`${item.role}-${item.period}`}>
              <p className="experience-list__period">{item.period}</p>
              <div>
                <h3>{item.role}</h3>
                <p className="experience-list__organization">{item.organization}</p>
                <p>{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-section content-shell skills-section" aria-labelledby="skills-title">
        <div className="subsection-heading">
          <p className="eyebrow">Capabilities</p>
          <h2 id="skills-title">Selected methods and tools</h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.category}>
              <h3>{group.category}</h3>
              <p>{group.description}</p>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section content-shell education" aria-labelledby="education-title">
        <div>
          <p className="eyebrow">Education</p>
          <h2 id="education-title">Background</h2>
        </div>
        <div className="education__items">
          <article>
            <p>2020–2022</p>
            <h3>M.Sc. Quantitative Sciences</h3>
            <span>UTHealth / UTHSC Graduate School of Biomedical Sciences</span>
          </article>
          <article>
            <p>2011–2015</p>
            <h3>B.S. Biology &amp; B.A.</h3>
            <span>Emory University</span>
          </article>
        </div>
      </section>

      <section className="about-contact">
        <div className="content-shell about-contact__inner">
          <div>
            <p className="eyebrow">Connect</p>
            <h2>Based in Houston, working across engineering and research.</h2>
          </div>
          <div>
            <ArrowLink href={`mailto:${siteConfig.email}`}>Email me</ArrowLink>
            <ArrowLink href={siteConfig.github} external>GitHub</ArrowLink>
            <ArrowLink href={siteConfig.resume}>Resume</ArrowLink>
          </div>
        </div>
      </section>
    </main>
  );
}
