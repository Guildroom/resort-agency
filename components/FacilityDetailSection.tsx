"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ImageLightboxModal from "./ImageLightboxModal";
import type { Facility } from "@/lib/facilities";

export default function FacilityDetailSection({
  facility,
  index,
}: {
  facility: Facility;
  index: number;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const detailImage = facility.images[1] ?? facility.images[0];
  const total = facility.images.length;
  const anotherViewIndex = total > 2 ? 2 : total === 2 ? 0 : -1;
  const reversed = index % 2 === 1;

  return (
    <section id={`facility-${facility.slug}`} className="px-6 md:px-[6%]">
      <div
        className={`mx-auto grid max-w-[1500px] items-center gap-6 pt-10 pb-14 md:gap-[7%] md:pt-9 md:pb-[90px] ${
          reversed
            ? "md:grid-cols-[0.9fr_1.1fr]"
            : "md:grid-cols-[1.1fr_0.9fr]"
        }`}
      >
        <div
          className={`relative aspect-[4/3] min-w-0 ${
            reversed ? "md:order-2" : ""
          }`}
        >
          <Image
            src={detailImage.src}
            alt={detailImage.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
          {anotherViewIndex >= 0 && (
            <button
              type="button"
              onClick={() => {
                setLightboxIndex(anotherViewIndex);
                setLightboxOpen(true);
              }}
              className="absolute bottom-3.5 right-3.5 border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:bg-[rgba(57,44,36,0.95)]"
              style={{
                backgroundColor: "rgba(45, 36, 29, 0.8)",
                borderColor: "rgba(255, 255, 255, 0.6)",
              }}
              aria-label={`View another photograph of ${facility.name}`}
            >
              Another view →
            </button>
          )}
        </div>

        <div className={`min-w-0 ${reversed ? "md:order-1" : ""}`}>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.25em]"
            style={{ color: "var(--color-walnut)" }}
          >
            {facility.eyebrow}
          </p>
          <h2
            className="mt-3.5 mb-4 font-normal"
            style={{
              color: "var(--color-primary)",
              fontSize: "clamp(40px, 4.5vw, 66px)",
              letterSpacing: "-0.025em",
              lineHeight: 1.04,
            }}
          >
            {facility.name}
          </h2>
          <p
            className="font-serif italic"
            style={{
              color: "var(--color-walnut)",
              fontSize: "25px",
              lineHeight: 1.2,
            }}
          >
            {facility.tagline}
          </p>
          <p
            className="mt-4 max-w-[460px] text-base leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {facility.description}
          </p>
          <div
            className="my-5 max-w-[460px] border-y py-3 text-[11px] uppercase leading-relaxed tracking-[0.12em]"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text-secondary)",
            }}
          >
            {facility.specs.join(" · ")}
          </div>
          <Link
            href={`/facilities/${facility.slug}`}
            className="inline-flex items-center gap-2 border-b border-current pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200 hover:text-[var(--color-forest)]"
            style={{ color: "var(--color-walnut)" }}
          >
            View this facility →
          </Link>
        </div>
      </div>

      {lightboxOpen && (
        <ImageLightboxModal
          images={facility.images.map((image) => image.src)}
          initialIndex={lightboxIndex}
          roomName={facility.name}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </section>
  );
}
