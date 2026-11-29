import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { Services } from "@/components/Services";
import { getDictionary } from "@/content/dictionaries";
import { localizedPath } from "@/lib/i18n";
import { getLocale } from "@/lib/locale-param";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "/about", title: t.about.title, description: t.meta.about });
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="max-w-[38rem]">
      {items.map((item) => (
        <li key={item} className="border-b border-line py-4 first:pt-0 last:border-b-0">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function AboutPage({ params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);

  return (
    <div className="container-page">
      <PageIntro title={t.about.title} text={t.about.intro} />
      <Section title={t.about.expertise}>
        <Services services={t.services} />
      </Section>
      <Section title={t.about.tools}>
        <dl>
          {t.about.toolGroups.map((group) => (
            <div key={group.title} className="grid gap-1 border-b border-line py-4 first:pt-0 last:border-b-0 sm:grid-cols-2 sm:gap-8">
              <dt className="text-muted">{group.title}</dt>
              <dd>{group.items}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={t.about.approach}>
        <List items={t.about.approachItems} />
      </Section>
      <Section title={t.about.goals}>
        <List items={t.about.goalItems} />
      </Section>
      <div className="border-t border-line py-14">
        <Link href={localizedPath(locale, "/contact")} className="button">
          {t.home.ctaLink}
        </Link>
      </div>
    </div>
  );
}
