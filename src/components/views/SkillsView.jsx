"use client";

import SectionHeading from "../SectionHeading";
import TechStackGrid from "../TechStackGrid";
import ContactCTA from "../ContactCTA";
import BigWord from "../BigWord";
import Marquee from "../Marquee";
import { useLanguage } from "../../context/LanguageContext";
import { skillGroups } from "../../data/skills";

export default function SkillsView() {
  const { t } = useLanguage();

  return (
    <div className="page-shell">
      <div className="container-x relative">
        <BigWord className="-top-8 end-4">STACK</BigWord>
        <SectionHeading as="h1" label={t.skills.label} title={t.skills.title} description={t.skills.description} />
      </div>
      <Marquee />
      <div className="container-x">
        <TechStackGrid groups={skillGroups} />
        <div className="mt-32">
          <ContactCTA />
        </div>
      </div>
    </div>
  );
}
