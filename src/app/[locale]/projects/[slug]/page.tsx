import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/ExternalLink";
import { ProjectImage } from "@/components/ProjectImage";
import { ProjectPager } from "@/components/ProjectPager";
import { Section } from "@/components/Section";
import { getDictionary } from "@/content/dictionaries";
import { localizedPath } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-param";
import { buildMetadata } from "@/lib/metadata";
import { getAdjacentProjects, getProject, getProjects } from "@/lib/projects";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjects().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const project = getProject((await params).slug);
  if (!project) return { title: getDictionary(locale).meta.notFound };
  const { cover } = project;
  const metadata = buildMetadata({
    locale,
    path: `/projects/${project.slug}`,
    title: project.title[locale],
    description: project.summary[locale],
    image: { src: cover.src, width: cover.width, height: cover.height, alt: cover.alt[locale] },
  });
  return project.isDemo ? { ...metadata, robots: { index: false } } : metadata;
}

export default async function ProjectPage({ params }: Props) {
  const locale = await getLocale(params);
  const project = getProject((await params).slug);
  if (!project) notFound();

  const t = getDictionary(locale);
  const { previous, next } = getAdjacentProjects(project.slug);
  const allHref = localizedPath(locale, "/projects");
  const facts = [
    [t.project.category, t.categories[project.category]],
    [t.project.year, String(project.year)],
    [t.project.type, t.project.types[project.type] + (project.isDemo ? `, ${t.project.demo.toLowerCase()}` : "")],
  ];

  return (
    <article className="container-page">
      <div className="pt-6">
        <Link href={allHref} className="link link-block text-base">
          {t.project.back}
        </Link>
      </div>

      <header className="pt-8 pb-10 md:pt-14 md:pb-14">
        <h1 className="text-title max-w-[22ch]">{project.title[locale]}</h1>
        <p className="text-lead mt-5 max-w-[38rem] text-muted">{project.summary[locale]}</p>
        {project.isDemo && (
          <p className="mt-6 max-w-[40rem] border-l-2 border-ink pl-4 text-base">{t.project.demoNotice}</p>
        )}
        <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="relative mb-16 aspect-[4/3] overflow-hidden bg-line md:mb-24">
        <ProjectImage
          src={project.cover.src}
          alt={project.cover.alt[locale]}
          fallback={t.project.imageMissing}
          sizes="(min-width: 1200px) 1120px, 100vw"
          priority
        />
      </div>

      <Section title={t.project.overview}>
        <p className="text-lead max-w-[38rem]">{project.description[locale]}</p>
        {project.externalUrl && (
          <ExternalLink href={project.externalUrl} hint={t.project.newTab} className="link link-block mt-5">
            {t.project.external}
          </ExternalLink>
        )}
      </Section>
      <Section title={t.project.challenge}>
        <p className="max-w-[38rem]">{project.challenge[locale]}</p>
      </Section>
      <Section title={t.project.approach}>
        <p className="max-w-[38rem]">{project.approach[locale]}</p>
      </Section>
      {project.process.length > 0 && (
        <Section title={t.project.process}>
          <ol className="max-w-[38rem] list-decimal space-y-4 pl-5 marker:text-muted">
            {project.process.map((step) => (
              <li key={step.en} className="pl-2">
                {step[locale]}
              </li>
            ))}
          </ol>
        </Section>
      )}
      <Section title={t.project.tools}>
        <ul className="max-w-[38rem]">
          {project.tools[locale].map((tool) => (
            <li key={tool} className="border-b border-line py-3 first:pt-0 last:border-b-0">
              {tool}
            </li>
          ))}
        </ul>
      </Section>

      {project.gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="border-t border-line py-12 md:py-18">
          <h2 id="gallery-title" className="text-heading mb-8">
            {t.project.gallery}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 md:gap-8">
            {project.gallery.map((image, index) => {
              // Каждое третье изображение и одиночное в конце занимают всю ширину.
              const wide = index % 3 === 0;
              return (
                <li
                  key={`${image.src}-${index}`}
                  className={`relative ${wide || (index % 3 === 1 && index === project.gallery.length - 1) ? "md:col-span-2" : ""}`}
                  style={{ aspectRatio: `${image.width} / ${image.height}` }}
                >
                  <ProjectImage
                    src={image.src}
                    alt={image.alt[locale]}
                    fallback={t.project.imageMissing}
                    sizes="(min-width: 1200px) 1120px, 100vw"
                  />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <Section title={t.project.result}>
        <p className="text-lead max-w-[38rem]">{project.result[locale]}</p>
      </Section>

      <ProjectPager locale={locale} previous={previous} next={next} text={t.project} />
      <div className="pb-14">
        <Link href={allHref} className="link link-block text-base">
          {t.project.back}
        </Link>
      </div>
    </article>
  );
}
