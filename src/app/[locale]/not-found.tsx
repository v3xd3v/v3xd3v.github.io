"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/content/dictionaries";
import { localeFromPathname, localizedPath } from "@/lib/i18n";

// not-found не получает params, поэтому язык берётся из адреса.
export default function NotFound() {
  const locale = localeFromPathname(usePathname());
  const t = getDictionary(locale);

  return (
    <div className="container-page py-24 md:py-36">
      <title>{`${t.meta.notFound} | ${siteConfig.name}`}</title>
      <p className="text-muted">404</p>
      <h1 className="text-title mt-3">{t.notFound.title}</h1>
      <p className="text-lead mt-5 max-w-[34rem] text-muted">{t.notFound.text}</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link href={localizedPath(locale, "/")} className="button">
          {t.notFound.home}
        </Link>
        <Link href={localizedPath(locale, "/projects")} className="link link-block">
          {t.notFound.projects}
        </Link>
      </div>
    </div>
  );
}
