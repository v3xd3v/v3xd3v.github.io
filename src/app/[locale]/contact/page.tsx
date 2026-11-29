import type { Metadata } from "next";
import { ExternalLink } from "@/components/ExternalLink";
import { PageIntro } from "@/components/PageIntro";
import { getDictionary } from "@/content/dictionaries";
import { getContacts } from "@/lib/contacts";
import { getLocale } from "@/lib/locale-param";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  return buildMetadata({ locale, path: "/contact", title: t.contact.title, description: t.meta.contact });
}

const valueClass = "link link-block text-heading break-all";

export default async function ContactPage({ params }: Props) {
  const locale = await getLocale(params);
  const t = getDictionary(locale);
  const { telegram, email, socials } = getContacts();
  const pending = <span className="text-heading flex min-h-11 items-center text-muted">{t.contact.pending}</span>;

  return (
    <div className="container-page pb-24">
      <PageIntro title={t.contact.title} text={t.contact.intro} />
      <dl>
        <div className="split !py-8">
          <dt className="self-center">{t.contact.telegram}</dt>
          <dd className="min-w-0">
            {telegram ? (
              <ExternalLink href={telegram.url} hint={t.project.newTab} className={valueClass}>
                {telegram.label}
              </ExternalLink>
            ) : (
              pending
            )}
          </dd>
        </div>
        <div className="split !py-8">
          <dt className="self-center">{t.contact.email}</dt>
          <dd className="min-w-0">
            {email ? (
              <a href={email.url} className={valueClass}>
                {email.label}
              </a>
            ) : (
              pending
            )}
          </dd>
        </div>
        {socials.length > 0 && (
          <div className="split !py-8">
            <dt className="self-center">{t.contact.other}</dt>
            <dd className="flex flex-wrap gap-x-8">
              {socials.map((social) => (
                <ExternalLink key={social.url} href={social.url} hint={t.project.newTab} className="link link-block">
                  {social.label}
                </ExternalLink>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
