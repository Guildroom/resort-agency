"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ImageLightboxModal from "./ImageLightboxModal";
import type { Facility } from "@/lib/facilities";

interface ActiveGallery {
  images: string[];
  name: string;
}

export default function FacilityCardGrid({
  facilities,
}: {
  facilities: Facility[];
}) {
  const [gallery, setGallery] = useState<ActiveGallery | null>(null);

  const openGallery = (facility: Facility) => {
    setGallery({
      images: facility.images.map((image) => image.src),
      name: facility.name,
    });
  };

  return (
    <>
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:grid-cols-6 sm:gap-x-6 sm:gap-y-8">
        {facilities.map((facility, index) => {
          const isLast = index === facilities.length - 1;
          const spanClass = isLast
            ? "col-span-2 sm:col-span-2"
            : "col-span-1 sm:col-span-2";
          const offsetClass = index === 3 ? "sm:col-start-2" : "";

          return (
            <article
              key={facility.slug}
              className={`group ${spanClass} ${offsetClass}`}
            >
              <button
                type="button"
                onClick={() => openGallery(facility)}
                aria-label={`Open the photo gallery for ${facility.name}`}
                className={`relative block w-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)] ${
                  isLast ? "aspect-[2/1] sm:aspect-[4/3]" : "aspect-[4/3]"
                }`}
                style={{ backgroundColor: "var(--color-border)" }}
              >
                <Image
                  src={facility.images[0].src}
                  alt={facility.images[0].alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes={
                    isLast
                      ? "(max-width: 640px) 100vw, 33vw"
                      : "(max-width: 640px) 50vw, 33vw"
                  }
                />
                <span
                  className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ backgroundColor: "rgba(48, 37, 30, 0.78)" }}
                >
                  View gallery ↗
                </span>
              </button>

              <Link
                href={`/facilities/${facility.slug}`}
                className="block border-b pb-2.5 pt-4"
                style={{ borderColor: "var(--color-border)" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3
                    className="font-semibold"
                    style={{
                      color: "var(--color-primary)",
                      fontSize: "clamp(20px, 1.7vw, 26px)",
                      lineHeight: 1.2,
                    }}
                  >
                    {facility.listName}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-base transition-transform duration-200 group-hover:translate-x-1"
                    style={{ color: "var(--color-walnut)" }}
                  >
                    →
                  </span>
                </div>
                <p
                  className="mt-1.5 text-xs leading-relaxed md:text-[13px]"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  {facility.cardDescription}
                </p>
              </Link>
            </article>
          );
        })}
      </div>

      {gallery && (
        <ImageLightboxModal
          images={gallery.images}
          initialIndex={0}
          roomName={gallery.name}
          onClose={() => setGallery(null)}
        />
      )}
    </>
  );
}
