import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface EditorialHeroProps {
  image: string;
  alt: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  priority?: boolean;
  compact?: boolean;
  align?: "center" | "left";
  backLink?: { href: string; label: string };
  children?: ReactNode;
}

export default function EditorialHero({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  priority = false,
  compact = false,
  align = "center",
  backLink,
  children,
}: EditorialHeroProps) {
  const centered = align === "center";

  return (
    <section
      className={`relative isolate flex w-full overflow-hidden text-[var(--color-linen)] ${
        compact ? "min-h-[440px] md:min-h-[520px]" : "min-h-[520px] md:min-h-[620px]"
      } ${centered ? "items-center justify-center text-center" : "items-end"}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: centered
            ? "linear-gradient(180deg, rgba(48, 37, 30, 0.58) 0%, rgba(48, 37, 30, 0.26) 45%, rgba(48, 37, 30, 0.64) 100%)"
            : "linear-gradient(180deg, rgba(48, 37, 30, 0.24) 0%, rgba(48, 37, 30, 0.5) 58%, rgba(48, 37, 30, 0.85) 100%)",
        }}
      />

      <div
        className={
          centered
            ? "mx-auto w-full max-w-4xl px-6 py-28 md:py-32"
            : "mx-auto w-full max-w-7xl px-6 pb-12 pt-32 md:px-12 md:pb-16"
        }
      >
        {backLink && (
          <Link
            href={backLink.href}
            className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-linen)]/80 transition-colors duration-200 hover:text-white"
          >
            ← {backLink.label}
          </Link>
        )}
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--color-light-beige)] ${
            backLink ? "mt-6" : ""
          }`}
        >
          {eyebrow}
        </p>
        <h1
          className={`mt-4 font-bold leading-[0.98] tracking-tight ${
            compact ? "text-4xl md:text-6xl" : "text-5xl md:text-7xl lg:text-[5.5rem]"
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-6 text-base leading-relaxed text-[var(--color-linen)] md:text-lg ${
              centered ? "mx-auto max-w-2xl" : "max-w-2xl"
            }`}
          >
            {subtitle}
          </p>
        )}
        {children && (
          <div
            className={`mt-8 flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
