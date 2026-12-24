"use client";

import { useState } from "react";
import TechIcon from "./TechIcon";
import { processSteps } from "../data/process";
import { useLanguage } from "../context/LanguageContext";
import { localizeStep } from "../i18n/localize";

export default function BuildProcess() {
  const { lang } = useLanguage();
  const [active, setActive] = useState(0);
  const step = localizeStep(processSteps[active], lang);

  return (
    <div>
      <div className="flex overflow-x-auto no-scrollbar gap-2 pb-3 md:grid md:grid-cols-7 md:gap-3">
        {processSteps.map((source, i) => (
          <button
            key={source.number}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`process-step-card shrink-0 text-start rounded-xl border backdrop-blur-md transition-colors duration-300 min-w-35 md:min-w-0 ${
              i === active ? "border-accent bg-white/8" : "border-white/10 bg-white/3 hover:border-accent/40"
            }`}
          >
            <div className={`text-xs font-mono mb-1 ${i === active ? "text-accent" : "text-muted"}`}>
              {source.number}
            </div>
            <div className={`text-sm font-semibold leading-tight ${i === active ? "text-text" : "text-muted"}`}>
              {localizeStep(source, lang).title}
            </div>
          </button>
        ))}
      </div>

      <div className="hidden md:block h-px bg-white/10 relative my-5">
        <div
          className="absolute top-0 start-0 h-px bg-accent transition-all duration-500"
          style={{ width: `${((active + 1) / processSteps.length) * 100}%` }}
        />
      </div>

      <div className="card process-detail mt-5 md:mt-0">
        <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-12">
          <div className="font-mono text-5xl font-bold text-accent/30 shrink-0">{step.number}</div>
          <div className="flex-1">
            <h3 className="font-display text-2xl font-bold mb-3">{step.title}</h3>
            <p className="text-muted leading-relaxed max-w-xl">{step.description}</p>
            {step.stack.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-5">
                {step.stack.map((iconSlug) => (
                  <div key={`${step.number}-${iconSlug}`} className="border border-white/10 bg-white/5 rounded-lg p-2.5">
                    <TechIcon icon={iconSlug} name={iconSlug} size={22} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
