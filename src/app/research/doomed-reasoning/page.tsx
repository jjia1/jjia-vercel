import { notFound } from "next/navigation";

import { CaseStudy } from "@/components/layout/CaseStudy";
import { getProject } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Detectability of Doomed Reasoning Chains",
  description:
    "Independent research on predicting reasoning-trajectory outcomes from hidden states, including methods, results, and limitations.",
  path: "/research/doomed-reasoning",
});

export default function DoomedReasoningPage() {
  const project = getProject("doomed-reasoning");
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
