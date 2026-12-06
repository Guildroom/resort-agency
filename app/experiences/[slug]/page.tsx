import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EditorialHero from "@/components/EditorialHero";
import ReserveBanner from "@/components/ReserveBanner";
import {
  experiences,
  getExperience,
  getExperienceAdjacent,
  getExperienceGroup,
} from "@/lib/experiences";

interface ExperiencePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) {
    return { title: "Experience not found - L'escapade Resort" };
  }

  return {
    title: `${experience.name} - L'escapade Resort`,
    description: experience.description,
    alternates: { canonical: `/experiences/${experience.slug}` },
  };
}

export default async function ExperienceDetailPage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) {
    notFound();
  }

  const group = getExperienceGroup(experience.groupSlug);
  const { previous, next } = getExperienceAdjacent(slug);

  return (
    <main className="relative w-full">
      <EditorialHero
        image={experience.image.src}
        alt={experience.image.alt}
        eyebrow={experience.eyebrow}
        title={experience.name}
        subtitle="North Bali · Arranged on request"
        priority
        compact
        align="left"
        backLink={{ href: "/experiences", label: "All experiences" }}
      />

      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.28em]"
            style={{ color: "var(--color-walnut)" }}
          >
            The experience
          </p>
          {group && (
            <p
              className="mt-4 font-serif text-2xl italic leading-snug md:text-3xl"
              style={{ color: "var(--color-walnut)" }}
            >
              {group.name}
            </p>
          )}
          <p
            className="mt-6 text-base leading-relaxed md:text-lg"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {experience.description}
          </p>
          <p
            className="mt-4 text-base leading-relaxed md:text-lg"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Each experience is arranged around your interests and preferred pace,
            with the guidance and local knowledge of our concierge team.
          </p>

          <div
            className="mt-10 grid gap-4 border-y py-6 sm:grid-cols-3"
            style={{ borderColor: "var(--color-border)" }}
          >
            {[
              "Arranged on request",
              "Subject to availability",
              "Concierge assistance",
            ].map((item) => (
              <p
                key={item}
                className="text-[10px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: "var(--color-walnut)" }}
              >
                {item}
              </p>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 border-b border-current pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 hover:text-[var(--color-forest)]"
            style={{ color: "var(--color-walnut)" }}
          >
            Contact our team →
          </a>
        </div>
      </section>

      <nav
        aria-label="More experiences"
        className="border-t px-6 py-10 md:px-12"
        style={{ borderColor: "var(--color-border)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {previous && (
            <Link
              href={`/experiences/${previous.slug}`}
              className="group block"
            >
              <span
                className="block text-[9px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--color-walnut)" }}
              >
                ← Previous experience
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
              href={`/experiences/${next.slug}`}
              className="group block sm:ml-auto sm:text-right"
            >
              <span
                className="block text-[9px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: "var(--color-walnut)" }}
              >
                Next experience →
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
        eyebrow="Make it your own"
        title="Every journey begins with a conversation."
        description="For additional experiences and personalised arrangements, speak directly with our concierge. We would be delighted to help you shape a stay that feels entirely your own."
        secondaryHref="/experiences"
        secondaryLabel="Back to all experiences"
      />
    </main>
  );
}
