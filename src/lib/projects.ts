import { projects } from "@/content/projects";
import type { Project } from "./types";

// Ошибки в данных должны ломать сборку, а не тихо портить сайт.
for (const key of ["id", "slug"] as const) {
  const values = projects.map((project) => project[key]);
  const duplicate = values.find((value, index) => values.indexOf(value) !== index);
  if (duplicate) throw new Error(`projects.ts: повторяется ${key} "${duplicate}"`);
}
for (const { slug } of projects) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`projects.ts: недопустимый slug "${slug}"`);
  }
}

// Единственная точка доступа к данным. При переходе на CMS меняется только этот файл.
export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured).slice(0, 6);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return { previous: undefined, next: undefined };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
