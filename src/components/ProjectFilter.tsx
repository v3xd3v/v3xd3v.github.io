"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import type { Dictionary } from "@/content/dictionaries";
import type { ProjectCardData } from "@/lib/card";
import { categories, type Category } from "@/lib/types";
import { ProjectGrid } from "./ProjectGrid";

type Props = {
  projects: ProjectCardData[];
  basePath: string;
  labels: Dictionary["categories"];
  text: Dictionary["projects"];
};

export function ProjectFilter(props: Props) {
  // Статический HTML содержит все проекты, выбранная категория применяется в браузере.
  return (
    <Suspense fallback={<FilterView {...props} active="all" />}>
      <FilterFromUrl {...props} />
    </Suspense>
  );
}

function FilterFromUrl(props: Props) {
  const value = useSearchParams().get("category");
  const active = categories.find((category) => category === value) ?? "all";
  return <FilterView {...props} active={active} />;
}

function FilterView({ projects, basePath, labels, text, active }: Props & { active: Category | "all" }) {
  const visible = active === "all" ? projects : projects.filter((project) => project.category === active);

  return (
    <>
      <nav aria-label={text.filterLabel} className="border-y border-line">
        <ul className="flex flex-wrap gap-x-7">
          {(["all", ...categories] as const).map((key) => (
            <li key={key}>
              <Link
                href={key === "all" ? basePath : `${basePath}?category=${key}`}
                replace
                scroll={false}
                aria-current={active === key ? "true" : undefined}
                className="flex min-h-12 items-center border-b border-transparent text-base text-muted hover:text-ink aria-[current]:border-ink aria-[current]:text-ink"
              >
                {labels[key]}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sr-only" role="status">
        {text.count}: {visible.length}
      </p>
      <div className="mt-10">
        {visible.length > 0 ? (
          <ProjectGrid projects={visible} headingLevel="h2" priorityFirst />
        ) : (
          <div className="py-12">
            <p className="text-muted">{text.empty}</p>
            <Link href={basePath} replace scroll={false} className="link link-block mt-2">
              {text.showAll}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
