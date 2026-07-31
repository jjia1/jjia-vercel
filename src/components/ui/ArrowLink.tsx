import Link from "next/link";
import type { ReactNode } from "react";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
}

export function ArrowLink({
  href,
  children,
  external = false,
  download = false,
  className = "",
}: ArrowLinkProps) {
  const classes = `arrow-link ${className}`.trim();
  const marker = external ? "↗" : "→";

  if (external || download) {
    return (
      <a
        className={classes}
        href={href}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        <span>{children}</span>
        <span aria-hidden="true" className="arrow-link__icon">
          {marker}
        </span>
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      <span>{children}</span>
      <span aria-hidden="true" className="arrow-link__icon">
        {marker}
      </span>
    </Link>
  );
}
