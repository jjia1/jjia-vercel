import type { Publication } from "@/types/portfolio";

export function PublicationList({ publications }: { publications: Publication[] }) {
  return (
    <ol className="publication-list">
      {publications.map((publication) => (
        <li key={publication.title}>
          <div className="publication-list__year">{publication.year ?? "—"}</div>
          <div>
            <h3>{publication.title}</h3>
            <p>{publication.authors}</p>
            <p className="publication-list__venue">
              <em>{publication.venue}</em>
              {publication.note ? <span>{publication.note}</span> : null}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
