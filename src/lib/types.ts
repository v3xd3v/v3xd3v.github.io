import type { Localized } from "./i18n";

export const categories = ["websites", "video", "design"] as const;
export type Category = (typeof categories)[number];

export type ProjectImageData = {
  /** Путь от папки public. Пустая строка покажет заглушку. */
  src: string;
  width: number;
  height: number;
  alt: Localized;
};

export type Project = {
  id: string;
  /** Часть адреса: /projects/<slug>. Только латиница, цифры и дефис. */
  slug: string;
  title: Localized;
  /** Краткое описание: карточка и метаданные. */
  summary: Localized;
  /** Полное описание на странице проекта. */
  description: Localized;
  category: Category;
  year: number;
  type: "concept" | "client";
  /** Демонстрационный пример, за которым нет настоящей работы. */
  isDemo?: boolean;
  featured: boolean;
  tools: Localized<string[]>;
  cover: ProjectImageData;
  gallery: ProjectImageData[];
  challenge: Localized;
  approach: Localized;
  process: Localized[];
  result: Localized;
  externalUrl?: string;
};
