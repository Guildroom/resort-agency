import Link from "next/link";
import type { ReactNode } from "react";

interface ReserveBannerProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export default function ReserveBanner({
  eyebrow,
  title,
  description,
  secondaryHref = "/",
  secondaryLabel = "Return to resort home",
}: ReserveBannerProps) {
  return (
    <section
      className="px-6 py-16 md:px-12 md:py-24"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      <div className="mx-auto max-w-4xl text-center">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.28em]"
          style={{ color: "var(--color-light-beige)" }}
        >
          {eyebrow}
        </p>
        <h2
          className="mt-4 text-3xl font-bold leading-tight md:text-5xl"
          style={{ color: "var(--color-linen)" }}
        >
          {title}
        </h2>
        <p
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg"
          style={{ color: "var(--color-light-beige)" }}
        >
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/booking"
            className="btn-light inline-flex min-h-[48px] items-center justify-center px-8 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors duration-200"
          >
            Book your stay
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex min-h-[48px] items-center justify-center border px-8 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors duration-200 hover:bg-white/10"
            style={{
              borderColor: "rgba(240, 231, 218, 0.45)",
              color: "var(--color-linen)",
            }}
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
