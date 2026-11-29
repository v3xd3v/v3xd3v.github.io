import type { ReactNode } from "react";

type Props = { href: string; hint: string; className?: string; children: ReactNode };

export function ExternalLink({ href, hint, className = "link", children }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> ({hint})</span>
    </a>
  );
}
