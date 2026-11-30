import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { localizedPath, locales } from "@/lib/i18n";
import { languageAlternates } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";
export const dynamic = "force-static";


export default function sitemap(): MetadataRoute.Sitemap {
  // Демо-проекты не должны попадать в поиск.
  const projectPaths = getProjects()
    .filter((project) => !project.isDemo)
    .map((project) => `/projects/${project.slug}`);
  const paths = ["/", "/projects", "/about", "/contact", ...projectPaths];
  const absolute = (path: string) => siteConfig.url + (path === "/" ? "" : path);

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absolute(localizedPath(locale, path)),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([key, value]) => [key, absolute(value)]),
        ),
      },
    })),
  );
}
