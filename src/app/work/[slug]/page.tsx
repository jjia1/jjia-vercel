import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CaseStudy } from "@/components/layout/CaseStudy";
import { getProject, workProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return workProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.slug === "doomed-reasoning") return {};

  return createPageMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.slug === "doomed-reasoning") notFound();

  return <CaseStudy project={project} />;
}
