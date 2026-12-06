import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialHero from "@/components/EditorialHero";
import FacilityGallery from "@/components/FacilityGallery";
import ReserveBanner from "@/components/ReserveBanner";
import {
  facilities,
  getFacility,
  getFacilityAdjacent,
} from "@/lib/facilities";

interface FacilityPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return facilities.map((facility) => ({ slug: facility.slug }));
}

export async function generateMetadata({
  params,
}: FacilityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const facility = getFacility(slug);

  if (!facility) {
    return { title: "Facility not found - L'escapade Resort" };
  }

  return {
    title: `${facility.name} - L'escapade Resort`,
    description: facility.description,
    alternates: { canonical: `/facilities/${facility.slug}` },
  };
}

export default async function FacilityDetailPage({ params }: FacilityPageProps) {
  const { slug } = await params;
  const facility = getFacility(slug);

  if (!facility) {
    notFound();
  }

  const { previous, next } = getFacilityAdjacent(slug);
  const heroImage = facility.images[1] ?? facility.images[0];

  return (
    <main className="relative w-full">
      <EditorialHero
        image={heroImage.src}
        alt={heroImage.alt}
        eyebrow={facility.eyebrow}
        title={facility.name}
        subtitle={facility.tagline}
        priority
        compact
        align="left"
        backLink={{ href: "/facilities", label: "All facilities" }}
      />

      <section className="px-6 py-16 md:px-12 md:py-24 lg:px-[6%]">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-[0.28em]"
              style={{ color: "var(--color-walnut)" }}
            >
              The space
            </p>
            <p
              className="mt-4 font-serif text-2xl italic leading-snug md:text-3xl"
              style={{ color: "var(--color-walnut)" }}
            >
              {facility.tagline}
            </p>
            <p
              className="mt-6 text-base leading-relaxed md:text-lg"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {facility.description}
            </p>
            <p
              className="mt-4 text-base leading-relaxed md:text-lg"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Whether you are settling in for the morning or looking for a quiet
              moment later in the day, our team is on hand to help you make the
              most of this space throughout your stay.
            </p>
          </div>

          <aside
            className="self-start border-y py-6"
            style={{ borderColor: "var(--color-border)" }}
          >
            <h2
              className="text-xl font-semibold"
              style={{ color: "var(--color-primary)" }}
            >
              At a glance
            </h2>
            <ul className="mt-5 space-y-3">
              {facility.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-3 text-xs uppercase tracking-[0.1em]"
                  style={{ color: "var(--color-walnut)" }}
                >
                  <span
                    className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: "var(--color-bronze)" }}
                  />
                  {spec}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 border-b border-current pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 hover:text-[var(--color-forest)]"
              style={{ color: "var(--color-walnut)" }}
            >
              Contact our team →
            </a>
          </aside>
        </div>

        {facility.images.length > 1 && (
          <div className="mx-auto mt-16 max-w-6xl">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <h2
                className="text-2xl font-bold md:text-3xl"
                style={{ color: "var(--color-primary)" }}
              >
                More views
              </h2>
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--color-walnut)" }}
              >
                {facility.images.length} photographs
              </span>
            </div>
            <FacilityGallery images={facility.images} name={facility.name} />
          </div>
        )}
      </section>

      <nav
        aria-label="More facilities"
        className="border-t px-6 py-10 md:px-12"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {previous && (
            <Link href={`/facilities/${previous.slug}`} className="group block">
              <span
                className="block text-[9px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--color-walnut)" }}
              >
                ← Previous space
              </span>
              <span
                className="mt-1 block text-xl font-semibold transition-colors duration-200 group-hover:text-[var(--color-forest)]"
                style={{ color: "var(--color-primary)" }}
              >
                {previous.name}
              </span>
            </Link>
          )}
          {next && (
            <Link
              href={`/facilities/${next.slug}`}
              className="group block sm:ml-auto sm:text-right"
            >
              <span
                className="block text-[9px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--color-walnut)" }}
              >
                Next space →
              </span>
              <span
                className="mt-1 block text-xl font-semibold transition-colors duration-200 group-hover:text-[var(--color-forest)]"
                style={{ color: "var(--color-primary)" }}
              >
                {next.name}
              </span>
            </Link>
          )}
        </div>
      </nav>

      <ReserveBanner
        eyebrow="A quieter side of Bali"
        title="Your escape awaits."
        description="Our team is here to help you make the most of your stay."
        secondaryHref="/facilities"
        secondaryLabel="Back to all facilities"
      />
    </main>
  );
}
