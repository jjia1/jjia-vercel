import type { ReactNode } from "react";

interface SectionHeadingProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: ReactNode;
}

export function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-heading__body">
        <h2 id={id}>{title}</h2>
        {description ? <div className="section-heading__description">{description}</div> : null}
      </div>
    </div>
  );
}
