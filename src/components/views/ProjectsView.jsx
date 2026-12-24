"use client";

import SectionHeading from "../SectionHeading";
import ProjectsGrid from "../ProjectsGrid";
import ContactCTA from "../ContactCTA";
import BigWord from "../BigWord";
import { useLanguage } from "../../context/LanguageContext";
import { projects } from "../../data/projects";

export default function ProjectsView() {
  const { t } = useLanguage();

  return (
    <div className="container-x page-shell relative">
      <BigWord className="top-24 end-4">PROJECTS</BigWord>
      <SectionHeading as="h1" label={t.projects.label} title={t.projects.title} description={t.projects.description} />
      <div className="mt-14">
        <ProjectsGrid projects={projects} />
      </div>
      <div className="mt-32">
        <ContactCTA />
      </div>
    </div>
  );
}
