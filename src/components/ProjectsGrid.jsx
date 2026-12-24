"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { categories } from "../data/projects";
import { useLanguage } from "../context/LanguageContext";

export default function ProjectsGrid({ projects }) {
  const { t } = useLanguage();
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-12" role="group" aria-label={t.projects.filterLabel}>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={active === cat.id}
            onClick={() => setActive(cat.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold border transition-colors duration-200 ${
              active === cat.id
                ? "bg-accent text-bg border-accent"
                : "border-white/10 text-muted hover:text-text hover:border-accent/50"
            }`}
          >
            {t.projects.categories[cat.id] ?? cat.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && <p className="text-muted text-center py-16">{t.projects.empty}</p>}
    </div>
  );
}
