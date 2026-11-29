import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "./i18n";

type Options = {
  locale: Locale;
  path: string;
  /** Без title используется заголовок главной. */
  title?: string;
  description: string;
  image?: { src: string; width: number; height: number; alt: string };
};

export function languageAlternates(path: string) {
  return {
    ru: localizedPath("ru", path),
    en: localizedPath("en", path),
    "x-default": localizedPath("ru", path),
  };
}

export function buildMetadata({ locale, path, title, description, image }: Options): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} | ${getDictionary(locale).meta.role}`;
  const url = localizedPath(locale, path);
  const images = image?.src
    ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }]
    : [{ url: "/og.jpg", width: 1200, height: 630, alt: fullTitle }];

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
