import { notFound } from "next/navigation";

/** Любой неизвестный адрес показывает локализованную страницу 404. */
export default function CatchAllPage() {
  notFound();
}
