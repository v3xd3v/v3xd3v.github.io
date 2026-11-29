import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProjectFilter } from "@/components/ProjectFilter";
import { getDictionary } from "@/content/dictionaries";
import { toCard } from "@/lib/card";
import { localizedPath } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-param";
import { buildMetadata } from "@/lib/metadata";
import { getProjects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "/projects", title: t.projects.title, description: t.meta.projects });
}

export default async function ProjectsPage({ params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const projects = getProjects();

  return (
    <div className="container-page pb-24">
      <PageIntro title={t.projects.title} text={t.projects.intro} />
      {projects.some((project) => project.isDemo) && (
        <p className="mb-8 max-w-[40rem] text-base text-muted">{t.projects.demoNotice}</p>
      )}
      <ProjectFilter
        projects={projects.map((project) => toCard(project, locale, t))}
        basePath={localizedPath(locale, "/projects")}
        labels={t.categories}
        text={t.projects}
      />
    </div>
  );
}
