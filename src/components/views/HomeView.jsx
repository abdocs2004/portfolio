"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import SectionHeading from "../SectionHeading";
import ProjectCard from "../ProjectCard";
import WhatIBuild from "../WhatIBuild";
import BuildProcess from "../BuildProcess";
import ContactCTA from "../ContactCTA";
import Marquee from "../Marquee";
import BigWord from "../BigWord";
import { ArrowRightIcon, DownloadIcon, GithubIcon, LinkedinIcon } from "../icons/UiIcons";
import { useLanguage } from "../../context/LanguageContext";
import { site } from "../../data/site";
import { featuredProjects } from "../../data/projects";

// Page-entry stagger (CSS, so the hero never depends on JS to become visible).
const step = (n) => ({ "--i": n });

export default function HomeView() {
  const { t } = useLanguage();
  const hero = t.hero;

  return (
    <>
      <section className="container-x page-shell">
        <div className="grid md:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-20 items-center">
          <div>
            <div className="stagger-in flex flex-wrap items-center gap-3 mb-6" style={step(0)}>
              <span className="status-badge">
                <span className="status-dot" />
                {hero.status}
              </span>
              <span className="eyebrow">{hero.role}</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.08] mb-6">
              <span className="stagger-in block text-2xl sm:text-3xl md:text-4xl text-text/80 mb-3" style={step(1)}>{hero.greeting}</span>
              <span className="stagger-in block" style={step(2)}>
                {hero.titleStart} <span className="text-gradient">{hero.titleAccent}</span> {hero.titleEnd}
              </span>
            </h1>
            <p className="stagger-in text-muted text-lg leading-relaxed max-w-xl mb-9" style={step(3)}>
              {hero.intro}
            </p>
            <div className="stagger-in flex flex-wrap items-center gap-4" style={step(4)}>
              <Link href="/projects" className="btn btn-primary">
                {hero.primary} <ArrowRightIcon size={18} className="rtl:rotate-180" />
              </Link>
              <Link href="/contact" className="btn btn-outline">{hero.secondary}</Link>
            </div>
            <div className="stagger-in flex flex-wrap items-center gap-5 mt-10" style={step(5)}>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted hover:text-accent transition-colors">
                <GithubIcon size={22} />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted hover:text-accent transition-colors">
                <LinkedinIcon size={22} />
              </a>
              <a href={site.cvLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-accent transition-colors">
                <DownloadIcon size={18} /> {hero.cv}
              </a>
            </div>
          </div>

          <div className="stagger-in relative mx-auto w-full max-w-85" style={step(2)}>
            <div className="card p-3">
              <div className="flex items-center gap-1.5 px-1 pb-3 font-mono text-[11px] text-muted" dir="ltr">
                <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                <span className="size-2.5 rounded-full bg-[#febc2e]" />
                <span className="size-2.5 rounded-full bg-[#28c840]" />
                <span className="ms-2">~/abdelrahman.jpg</span>
              </div>
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src="/images/profile-photo.jpg"
                  alt={hero.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 320px, 340px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-6 -start-3 md:-start-6 card bg-bg/80 px-5 py-3.5">
              <div className="text-xs text-muted mb-1">{hero.graduating}</div>
              <div className="font-mono font-bold text-lg leading-none">{site.graduationYear}</div>
            </div>
          </div>
        </div>

        <dl className="stagger-in grid grid-cols-3 gap-4 mt-20 border-t border-white/10 pt-8" style={step(6)}>
          {hero.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs md:text-sm text-muted">{stat.label}</dt>
              <dd className="font-mono text-xl md:text-3xl font-bold"><bdi>{stat.value}</bdi></dd>
            </div>
          ))}
        </dl>
      </section>

      <Marquee />

      <section className="container-x home-section relative">
        <BigWord className="-top-2 md:-top-8 start-4">ABOUT</BigWord>
        <SectionHeading number="01" label={t.build.label} title={t.build.title} description={t.build.description} />
        <div className="mt-12">
          <WhatIBuild />
        </div>
      </section>

      <section className="container-x home-section relative">
        <BigWord className="-top-2 md:-top-8 end-4">PROJECTS</BigWord>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <SectionHeading number="02" label={t.featured.label} title={t.featured.title} />
          <Reveal>
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold hover:text-accent transition-colors">
              {t.featured.all} <ArrowRightIcon size={16} className="rtl:rotate-180" />
            </Link>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 80}>
              <ProjectCard project={project} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-x home-section relative">
        <BigWord className="-top-2 md:-top-8 start-4">STACK</BigWord>
        <SectionHeading number="03" label={t.process.label} title={t.process.title} description={t.process.description} />
        <div className="mt-12">
          <BuildProcess />
        </div>
      </section>

      <section className="container-x home-section pt-20">
        <ContactCTA />
      </section>
    </>
  );
}
