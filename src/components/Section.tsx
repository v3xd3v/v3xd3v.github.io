import { useId, type ReactNode } from "react";

/** Редакционный разворот: заголовок слева, содержимое справа. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="split">
      <h2 id={id} className="text-heading">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
