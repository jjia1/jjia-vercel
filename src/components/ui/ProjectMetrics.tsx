import type { ProjectMetric } from "@/types/portfolio";

export function ProjectMetrics({ metrics }: { metrics: ProjectMetric[] }) {
  return (
    <dl className="metrics-grid">
      {metrics.map((metric) => (
        <div className="metric" key={`${metric.value}-${metric.label}`}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
          {metric.detail ? <p>{metric.detail}</p> : null}
        </div>
      ))}
    </dl>
  );
}
