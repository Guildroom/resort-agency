import Link from "next/link";
import FacilityCardGrid from "./FacilityCardGrid";
import { facilities } from "@/lib/facilities";

interface FacilitySummaryProps {
  id?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export default function FacilitySummary({
  id,
  ctaHref = "/facilities",
  ctaLabel = "Explore our facilities →",
}: FacilitySummaryProps) {
  return (
    <section
      id={id}
      className="px-6 py-16 md:px-12 md:py-24 lg:px-[6%]"
      style={{ backgroundColor: "var(--color-surface)" }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--color-walnut)" }}
          >
            Beyond your stay
          </p>
          <h2
            className="mt-4 text-3xl font-bold leading-tight md:text-5xl"
            style={{ color: "var(--color-primary)" }}
          >
            Spaces to savour
            <br />
            and unwind.
          </h2>
          <p
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Thoughtfully designed spaces for dining, rest and the slower rhythms
            of North Bali.
          </p>
        </div>

        <FacilityCardGrid facilities={facilities} />

        <div className="mt-10 text-center md:mt-12">
          <Link
            href={ctaHref}
            className="btn-primary inline-flex min-h-[48px] items-center justify-center px-8 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors duration-200"
          >
            {ctaLabel}
          </Link>
          <p
            className="mt-4 text-[11px] leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Tap a photograph to view the full gallery.
          </p>
        </div>
      </div>
    </section>
  );
}
