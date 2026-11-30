import { notFound } from "next/navigation";

export function generateStaticParams() {
  return [
    { locale: "ru", rest: ["404"] },
    { locale: "en", rest: ["404"] },
  ];
}

/** Любой неизвестный адрес показывает локализованную страницу 404. */
export default function CatchAllPage() {
  notFound();
}

