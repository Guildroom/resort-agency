import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EditorialHero from "@/components/EditorialHero";
import ReserveBanner from "@/components/ReserveBanner";
import {
  experienceGroups,
  getExperiencesByGroup,
} from "@/lib/experiences";

export const metadata: Metadata = {
  title: "Experiences - L'escapade Resort",
  description:
    "Discover North Bali through waterfalls, temples, traditional crafts, sacred blessings and wellness rituals, arranged by the concierge at L'escapade Resort.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <main className="relative w-full">
      <EditorialHero
        image={encodeURI("/Aktivitas/Waterfall.jpg")}
        alt="A tall waterfall framed by dense tropical greenery in North Bali"
        eyebrow="L'escapade · North Bali"
        title="The Bali less travelled."
        subtitle="An invitation to discover the island through its landscapes, living traditions and quiet moments of renewal."
        priority
      />

      <nav
        aria-label="Experience groups"
        className="flex flex-wrap justify-center gap-x-8 gap-y-3 border-b px-6 py-5 text-[10px] font-semibold uppercase tracking-[0.16em]"
        style={{
          backgroundColor: "var(--color-light-beige)",
          borderColor: "var(--color-border)",
          color: "var(--color-walnut)",
        }}
      >
        {experienceGroups.map((group) => (
          <a
            key={group.slug}
            href={`#${group.slug}`}
            className="transition-colors duration-200 hover:text-[var(--color-forest)]"
          >
            {group.name}
          </a>
        ))}
      </nav>

      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-24">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.28em]"
          style={{ color: "var(--color-walnut)" }}
        >
          Beyond the ordinary
        </p>
        <h2
          className="mt-4 text-3xl font-bold leading-tight md:text-5xl"
          style={{ color: "var(--color-primary)" }}
        >
          Connect a little deeper.
        </h2>
        <p
          className="mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Discover a quieter side of Bali through encounters with local
          communities, natural landscapes, sacred traditions and the art of
          slowing down. Our concierge can help shape each experience around your
          stay.
        </p>
      </section>

      {experienceGroups.map((group) => {
        const items = getExperiencesByGroup(group.slug);
        const gridClass =
          items.length === 3
            ? "sm:grid-cols-2 lg:grid-cols-3"
            : items.length === 2
              ? "sm:grid-cols-2"
              : "max-w-2xl";

        return (
          <section
            key={group.slug}
            id={group.slug}
            className="scroll-mt-[110px] border-t px-6 py-14 md:px-12 md:py-20"
            style={{
              borderColor: "var(--color-border)",
              backgroundColor: "var(--color-background)",
            }}
          >
            <div className="mx-auto max-w-7xl">
              <div className="max-w-2xl">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.25em]"
                  style={{ color: "var(--color-walnut)" }}
                >
                  {group.eyebrow}
                </p>
                <h2
                  className="mt-3 text-3xl font-bold md:text-4xl"
                  style={{ color: "var(--color-primary)" }}
                >
                  {group.name}
                </h2>
                <p
                  className="mt-4 text-base leading-relaxed"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {group.description}
                </p>
              </div>

              <div className={`mt-9 grid gap-6 ${gridClass}`}>
                {items.map((experience) => (
                  <Link
                    key={experience.slug}
                    href={`/experiences/${experience.slug}`}
                    className="group flex h-full flex-col border-t-2 transition-transform duration-300 hover:-translate-y-1"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      borderColor: "var(--color-forest)",
                    }}
                  >
                    <div
                      className="relative aspect-[4/3] overflow-hidden"
                      style={{ backgroundColor: "var(--color-border)" }}
                    >
                      <Image
                        src={experience.image.src}
                        alt={experience.image.alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <p
                        className="text-[9px] font-semibold uppercase tracking-[0.22em]"
                        style={{ color: "var(--color-walnut)" }}
                      >
                        {experience.eyebrow}
                      </p>
                      <h3
                        className="mt-3 text-2xl font-semibold leading-tight md:text-[1.7rem]"
                        style={{ color: "var(--color-primary)" }}
                      >
                        {experience.name}
                      </h3>
                      <p
                        className="mt-3 flex-1 text-sm leading-relaxed"
                        style={{ color: "var(--color-text-secondary)" }}
                      >
                        {experience.description}
                      </p>
                      <span
                        className="mt-6 inline-block border-b border-current pb-1.5 text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors duration-200 group-hover:text-[var(--color-forest)]"
                        style={{ color: "var(--color-walnut)" }}
                      >
                        Discover this experience →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-3xl px-6 py-12 text-center md:py-16">
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Experiences are arranged on request, subject to availability, weather,
          sea conditions where relevant, and local cultural observances. Our
          concierge will be pleased to assist with the details.
        </p>
      </section>

      <ReserveBanner
        eyebrow="Make it your own"
        title="Every journey begins with a conversation."
        description="The experiences featured here are just a glimpse of what North Bali has to offer. For additional experiences and personalised arrangements, speak directly with our concierge."
        secondaryHref="/facilities"
        secondaryLabel="Explore facilities"
      />
    </main>
  );
}
