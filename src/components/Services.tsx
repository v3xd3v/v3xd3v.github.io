import type { Dictionary } from "@/content/dictionaries";

export function Services({ services }: { services: Dictionary["services"] }) {
  return (
    <ul>
      {Object.values(services).map((service) => (
        <li key={service.title} className="grid gap-2 border-b border-line py-6 first:pt-0 last:border-b-0 sm:grid-cols-2 sm:gap-8">
          <h3 className="text-xl leading-snug">{service.title}</h3>
          <p className="text-muted">{service.text}</p>
        </li>
      ))}
    </ul>
  );
}
