import Image from "next/image";
import Link from "next/link";

export default function ExperienceSplit() {
  return (
    <section
      id="experience-overview"
      className="grid min-h-0 md:min-h-[580px] md:grid-cols-[1.12fr_0.88fr]"
      style={{
        backgroundColor: "var(--color-espresso)",
        color: "var(--color-linen)",
      }}
    >
      <div
        className="relative h-[68vw] max-h-[460px] md:h-auto md:max-h-none md:min-h-[460px]"
        style={{ backgroundColor: "var(--color-border)" }}
      >
        <Image
          src={encodeURI("/Aktivitas/Traditional Fisherman.jpg")}
          alt="Traditional fishing boats along the North Bali coast"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 56vw"
        />
      </div>

      <div className="flex flex-col items-start justify-center px-6 py-[55px] md:px-[9%] md:py-[55px] lg:px-[13%] lg:py-[75px]">
        <p
          className="text-[10px] font-semibold uppercase tracking-[0.25em]"
          style={{ color: "var(--color-light-beige)" }}
        >
          Beyond the ordinary
        </p>
        <h2
          className="mt-5 mb-6 font-normal"
          style={{
            color: "var(--color-linen)",
            fontSize: "clamp(42px, 5.4vw, 78px)",
            letterSpacing: "-0.035em",
            lineHeight: 1.04,
          }}
        >
          The Bali
          <br />
          less travelled.
        </h2>
        <p
          className="mb-7 max-w-[480px] text-base leading-relaxed"
          style={{ color: "var(--color-light-beige)" }}
        >
          Step beyond the familiar and discover North Bali at a more personal
          pace. From forest waterfalls and sacred temples to the coastal
          traditions of local fishermen, each encounter offers a deeper
          connection to the island. Return to L&apos;escapade for moments of
          stillness and renewal.
        </p>
        <Link
          href="/experiences"
          className="inline-block border-b border-current pb-[7px] text-[10px] font-semibold uppercase tracking-[0.17em] transition-colors duration-200 hover:text-white"
        >
          Discover our experiences ↗
        </Link>
      </div>
    </section>
  );
}
