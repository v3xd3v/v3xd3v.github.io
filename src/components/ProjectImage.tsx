"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  alt: string;
  fallback: string;
  sizes: string;
  /** Для изображения на первом экране: грузить сразу и с высоким приоритетом. */
  priority?: boolean;
  className?: string;
};

/** Заполняет родителя. Родитель задаёт пропорции и position: relative. */
export function ProjectImage({ src, alt, fallback, sizes, priority, className = "" }: Props) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const ref = useRef<HTMLImageElement>(null);

  // Картинка могла не загрузиться ещё до того, как React подключил onError.
  useEffect(() => {
    const image = ref.current;
    if (image?.complete && image.naturalWidth === 0) setFailedSrc(src);
  }, [src]);

  if (!src || failedSrc === src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex items-center justify-center bg-line p-4 text-center text-sm text-ink"
      >
        {fallback}
      </span>
    );
  }

  return (
    <Image
      ref={ref}
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`object-cover ${className}`}
      onError={() => setFailedSrc(src)}
    />
  );
}
