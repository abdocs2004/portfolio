"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import { localizeProject } from "../i18n/localize";
import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from "./icons/UiIcons";

// Moves the soft spotlight to the pointer.
const track = (event) => {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - box.left}px`);
  card.style.setProperty("--my", `${event.clientY - box.top}px`);
};

export default function ProjectCard({ project, priority = false }) {
  const { lang, t } = useLanguage();
  const { slug, title, tagline, description, category, image, liveUrl, githubUrl, caseStudy, techStack } =
    localizeProject(project, lang);

  // The whole card opens the best destination the project has.
  const primaryHref = caseStudy ? `/projects/${slug}` : liveUrl || githubUrl;
  const external = !caseStudy;

  return (
    <article className="group card project-card flex flex-col h-full" onPointerMove={track}>
      {primaryHref && (
        <Link
          href={primaryHref}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="absolute inset-0 z-10 rounded-2xl"
          aria-label={title}
          data-cursor="view"
        />
      )}

      <div className="relative aspect-4/3 overflow-hidden rounded-t-2xl bg-surface-2">
        <Image
          src={image}
          alt={`${title} — ${t.projects.preview}`}
          fill
          priority={priority}
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-108"
        />
        <span className="absolute top-3 start-3 tag bg-bg/80 backdrop-blur-sm">
          {t.projects.badges[category] || category}
        </span>
      </div>

      <div className="project-card-content flex flex-col gap-4 grow">
        <div>
          <h3 className="text-lg font-semibold font-display">{title}</h3>
          {tagline && <p className="text-accent text-sm font-medium mt-1">{tagline}</p>}
        </div>
        <p className="text-muted text-sm leading-relaxed grow">{description}</p>

        {techStack?.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" dir="ltr">
            {techStack.slice(0, 5).map((tech) => (
              <li key={tech} className="tag">{tech}</li>
            ))}
            {techStack.length > 5 && <li className="tag">+{techStack.length - 5}</li>}
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 mt-auto">
          {caseStudy && (
            <Link href={`/projects/${slug}`} className="card-link text-text">
              {t.projects.caseStudy} <ArrowRightIcon size={16} className="rtl:rotate-180" />
            </Link>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="card-link text-muted">
              {t.projects.live} <ExternalLinkIcon size={14} />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} ${t.projects.onGithub}`}
              className="card-link text-muted ms-auto"
            >
              <GithubIcon size={18} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
