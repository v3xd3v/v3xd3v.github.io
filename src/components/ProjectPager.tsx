import Link from "next/link";
import type { Dictionary } from "@/content/dictionaries";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types";

type Props = { locale: Locale; previous?: Project; next?: Project; text: Dictionary["project"] };

export function ProjectPager({ locale, previous, next, text }: Props) {
  if (!previous || !next) return null;
  const items = [
    { project: previous, label: text.previous, align: "" },
    { project: next, label: text.next, align: "sm:text-right" },
  ];

  return (
    <nav aria-label={text.pager} className="mb-6 grid border-y border-line sm:grid-cols-2 sm:gap-8">
      {items.map(({ project, label, align }) => (
        <Link
          key={label}
          href={localizedPath(locale, `/projects/${project.slug}`)}
          className={`group border-line py-8 max-sm:not-first:border-t ${align}`}
        >
          <span className="block text-sm text-muted">{label}</span>
          <span className="text-heading mt-2 block underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-ink">
            {project.title[locale]}
          </span>
        </Link>
      ))}
    </nav>
  );
}
