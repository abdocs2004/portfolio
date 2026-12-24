import { buildTypesAr, processStepsAr, projectsAr, skillGroupsAr, trainingsAr } from "./content.ar";

export const localizeProject = (project, lang) =>
  lang === "ar" ? { ...project, ...projectsAr[project.slug] } : project;

export const localizeStep = (step, lang) =>
  lang === "ar" ? { ...step, ...processStepsAr[step.number] } : step;

export const localizeSkillGroup = (group, lang) =>
  lang === "ar" ? { ...group, ...skillGroupsAr[group.id] } : group;

export const localizeBuildType = (item, index, lang) =>
  lang === "ar" ? { ...item, ...buildTypesAr[index] } : item;

export const localizeTraining = (item, index, lang) =>
  lang === "ar" ? { ...item, ...trainingsAr[index] } : item;
