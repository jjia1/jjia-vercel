import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-shell site-footer__inner">
        <div>
          <p className="site-footer__name">Johnathan Jia</p>
          <p>{siteConfig.location}</p>
        </div>
        <nav aria-label="Footer navigation">
          <a href={siteConfig.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={siteConfig.scholar} target="_blank" rel="noreferrer">
            Google Scholar <span aria-hidden="true">↗</span>
          </a>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
          <a href={siteConfig.resume}>Resume</a>
        </nav>
        <p className="site-footer__note">
          Built with Next.js. <span>© {new Date().getFullYear()}</span>
        </p>
      </div>
    </footer>
  );
}
