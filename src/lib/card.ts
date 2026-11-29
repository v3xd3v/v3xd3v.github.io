import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "./i18n";
import type { Category, Project } from "./types";

/** Только то, что нужно карточке на одном языке: меньше данных уходит в браузер. */
export type ProjectCardData = {
  id: string;
  href: string;
  title: string;
  category: Category;
  categoryLabel: string;
  statusLabel: string;
  year: number;
  image: string;
  imageAlt: string;
  imageFallback: string;
};

export function toCard(project: Project, locale: Locale, t: Dictionary): ProjectCardData {
  return {
    id: project.id,
    href: localizedPath(locale, `/projects/${project.slug}`),
    title: project.title[locale],
    category: project.category,
    categoryLabel: t.categories[project.category],
    statusLabel: project.isDemo ? t.project.demo : t.project.types[project.type],
    year: project.year,
    image: project.cover.src,
    imageAlt: project.cover.alt[locale],
    imageFallback: t.project.imageMissing,
  };
}
