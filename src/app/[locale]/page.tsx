import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Section } from "@/components/Section";
import { Services } from "@/components/Services";
import { getDictionary } from "@/content/dictionaries";
import { toCard } from "@/lib/card";
import { localizedPath } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-param";
import { buildMetadata } from "@/lib/metadata";
import { getFeaturedProjects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  return buildMetadata({ locale, path: "/", description: getDictionary(locale).meta.home });
}

export default async function HomePage({ params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const featured = getFeaturedProjects();
  const href = (path: string) => localizedPath(locale, path);

  return (
    <div className="container-page">
      <section className="pt-16 pb-16 md:pt-28 md:pb-24">
        <h1 className="text-display max-w-[16ch]">{t.home.headline}</h1>
        <div className="mt-8 flex flex-col items-start gap-8 md:mt-12 md:flex-row md:items-center md:justify-between">
          <p className="text-lead max-w-[30rem] text-muted">{t.home.intro}</p>
          <a href="#selected" className="button">
            {t.home.cta}
          </a>
        </div>
      </section>

      <section id="selected" aria-labelledby="selected-title" className="scroll-mt-6 border-t border-line pt-8 pb-20 md:pb-28">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6">
          <h2 id="selected-title" className="text-heading">
            {t.home.selected}
          </h2>
          <Link href={href("/projects")} className="link link-block text-base">
            {t.home.all}
          </Link>
        </div>
        {featured.some((project) => project.isDemo) && (
          <p className="mb-8 max-w-[40rem] text-base text-muted">{t.projects.demoNotice}</p>
        )}
        <ProjectGrid projects={featured.map((project) => toCard(project, locale, t))} leadWide priorityFirst />
      </section>

      <Section title={t.home.services}>
        <Services services={t.services} />
      </Section>

      <Section title={t.home.aboutTitle}>
        <p className="text-lead max-w-[38rem]">{t.home.aboutText}</p>
        <Link href={href("/about")} className="link link-block mt-5">
          {t.home.aboutLink}
        </Link>
      </Section>

      <section aria-labelledby="cta-title" className="border-t border-line py-20 md:py-28">
        <h2 id="cta-title" className="text-title">
          {t.home.ctaTitle}
        </h2>
        <p className="text-lead mt-4 max-w-[34rem] text-muted">{t.home.ctaText}</p>
        <Link href={href("/contact")} className="button mt-8">
          {t.home.ctaLink}
        </Link>
      </section>
    </div>
  );
}
