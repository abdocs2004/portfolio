"use client";

import Reveal from "./Reveal";
import { buildTypes } from "../data/whatIBuild";
import { useLanguage } from "../context/LanguageContext";
import { localizeBuildType } from "../i18n/localize";

export default function WhatIBuild() {
  const { lang } = useLanguage();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {buildTypes.map((source, i) => {
        const item = localizeBuildType(source, i, lang);
        return (
          <Reveal key={source.title} delay={(i % 4) * 60} className="card card-hover capability-card">
            <div className="text-accent font-mono text-sm mb-4">{String(i + 1).padStart(2, "0")}</div>
            <h3 className="font-semibold text-base mb-2 leading-snug">{item.title}</h3>
            <p className="text-muted text-sm leading-relaxed">{item.description}</p>
          </Reveal>
        );
      })}
    </div>
  );
}
