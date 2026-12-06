import type { Metadata } from "next";
import EditorialHero from "@/components/EditorialHero";
import FacilityDetailSection from "@/components/FacilityDetailSection";
import ReserveBanner from "@/components/ReserveBanner";
import { facilities } from "@/lib/facilities";

export const metadata: Metadata = {
  title: "Facilities - L'escapade Resort",
  description:
    "Discover the spaces at L'escapade Resort: L'escapade Restaurant & Bar, the swimming pool, The Spa and the Yoga Shala, all designed for a slower way of life in North Bali.",
  alternates: { canonical: "/facilities" },
};

export default function FacilitiesPage() {
  return (
    <main className="relative w-full">
      <EditorialHero
        image="/facility/Swimpool-1.webp"
        alt="The main swimming pool framed by the timber deck and gardens"
        eyebrow="L'escapade · North Bali"
        title="Space to unwind."
        subtitle="Quiet moments, thoughtful details and the simple pleasures of Bali."
        priority
      />

      <nav
        aria-label="Facilities"
        className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-b px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.16em] md:gap-x-[54px]"
        style={{
          backgroundColor: "var(--color-light-beige)",
          borderColor: "var(--color-border)",
          color: "var(--color-walnut)",
        }}
      >
        {facilities.map((facility) => (
          <a
            key={facility.slug}
            href={`#facility-${facility.slug}`}
            className="transition-colors duration-200 hover:text-[var(--color-forest)]"
          >
            {facility.jumpLabel}
          </a>
        ))}
      </nav>

      <section className="mx-auto max-w-[780px] px-5 pt-16 pb-12 text-center md:pt-[100px] md:pb-[65px]">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.25em]"
          style={{ color: "var(--color-walnut)" }}
        >
          The art of slowing down
        </p>
        <h2
          className="mt-4 mb-5 font-normal"
          style={{
            color: "var(--color-primary)",
            fontSize: "clamp(42px, 5.4vw, 78px)",
            letterSpacing: "-0.035em",
            lineHeight: 1.04,
          }}
        >
          Designed for a
          <br />
          slower way of life.
        </h2>
        <p
          className="mx-auto max-w-[560px] text-base leading-relaxed"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Discover spaces created for meaningful moments, quiet indulgence and
          genuine connection, in the natural landscape of North Bali.
        </p>
      </section>

      {facilities.map((facility, index) => (
        <FacilityDetailSection
          key={facility.slug}
          facility={facility}
          index={index}
        />
      ))}

      <ReserveBanner
        eyebrow="A quieter side of Bali"
        title="Your escape awaits."
        description="Our team is here to help you make the most of your stay."
        secondaryHref="/experiences"
        secondaryLabel="Explore experiences"
      />
    </main>
  );
}
