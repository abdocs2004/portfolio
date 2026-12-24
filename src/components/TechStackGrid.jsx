"use client";

import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { useLanguage } from "../context/LanguageContext";
import { localizeSkillGroup } from "../i18n/localize";

export default function TechStackGrid({ groups }) {
  const { lang } = useLanguage();

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {groups.map((source, i) => {
        const group = localizeSkillGroup(source, lang);
        return (
          <Reveal key={group.id} delay={(i % 2) * 80} className="card card-hover tech-stack-card">
            <div className="font-mono text-xs text-accent mb-3">{String(i + 1).padStart(2, "0")}</div>
            <h2 className="font-display font-semibold text-xl mb-2">{group.title}</h2>
            <p className="text-muted text-sm mb-6 leading-relaxed">{group.description}</p>
            <ul className="flex flex-wrap gap-3" dir="ltr">
              {group.skills.map((skill) => (
                <li key={skill.name} className="tech-stack-item flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl">
                  <TechIcon icon={skill.icon} color={skill.color} name={skill.name} size={22} />
                  <span className="text-sm font-mono">{skill.name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        );
      })}
    </div>
  );
}
