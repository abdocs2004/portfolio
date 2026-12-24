"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import ContactCTA from "../ContactCTA";
import { ArrowRightIcon, ExternalLinkIcon, GithubIcon } from "../icons/UiIcons";
import { useLanguage } from "../../context/LanguageContext";
import { localizeProject } from "../../i18n/localize";
import { getProjectBySlug } from "../../data/projects";

export default function CaseStudyView({ slug }) {
  const { lang, t } = useLanguage();
  const { title, tagline, longDescription, description, role, features, techStack, image, liveUrl, githubUrl } =
    localizeProject(getProjectBySlug(slug), lang);

  return (
    <article className="container-x page-shell">
      <Reveal>
        <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors mb-8">
          <ArrowRightIcon size={16} className="rotate-180 rtl:rotate-0" /> {t.caseStudy.back}
        </Link>
      </Reveal>

      <div className="grid md:grid-cols-[1.4fr_1fr] gap-16 lg:gap-20">
        <div className="min-w-0">
          <Reveal className="eyebrow mb-4">{tagline}</Reveal>
          <Reveal delay={60}>
            <h1 className="font-display font-bold text-3xl md:text-5xl mb-8 leading-tight">{title}</h1>
          </Reveal>

          <Reveal delay={120} className="relative aspect-video rounded-2xl overflow-hidden card mb-10">
            <Image src={image} alt={`${title} — ${t.projects.preview}`} fill priority sizes="(max-width: 900px) 100vw, 700px" className="object-cover" />
          </Reveal>

          <Reveal delay={160} className="text-muted leading-relaxed text-base md:text-lg mb-10">
            <p>{longDescription || description}</p>
          </Reveal>

          {features?.length > 0 && (
            <Reveal delay={200}>
              <h2 className="font-display font-semibold text-xl mb-4">{t.caseStudy.features}</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {features.map((feature, i) => (
                  <li key={feature} className="card flex items-start gap-3 p-4 text-sm text-muted leading-relaxed">
                    <span className="font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        <Reveal delay={100}>
          <div className="card project-meta-card md:sticky md:top-28">
            <div className="eyebrow mb-2">{t.caseStudy.role}</div>
            <p className="text-sm text-muted leading-relaxed mb-6">{role}</p>

            {techStack?.length > 0 && (
              <>
                <div className="eyebrow mb-3">{t.caseStudy.stack}</div>
                <ul className="flex flex-wrap gap-2 mb-6" dir="ltr">
                  {techStack.map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                  ))}
                </ul>
              </>
            )}

            <div className="flex flex-col gap-3">
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full justify-center">
                  {t.caseStudy.visit} <ExternalLinkIcon size={16} />
                </a>
              )}
              {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline w-full justify-center">
                  <GithubIcon size={16} /> {t.caseStudy.github}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-32">
        <ContactCTA />
      </div>
    </article>
  );
}
