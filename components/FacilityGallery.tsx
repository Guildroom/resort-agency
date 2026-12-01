"use client";

import { useState } from "react";
import Image from "next/image";
import ImageLightboxModal from "./ImageLightboxModal";
import type { FacilityImage } from "@/lib/facilities";

export default function FacilityGallery({
  images,
  name,
}: {
  images: FacilityImage[];
  name: string;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const additionalImages = images
    .map((image, index) => ({ image, index }))
    .filter(({ index }) => index !== 1);

  if (additionalImages.length === 0) {
    return null;
  }

  const gridClass =
    additionalImages.length === 1
      ? "grid max-w-xl grid-cols-1 gap-3"
      : additionalImages.length === 2
        ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
        : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3";

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <div className={gridClass}>
        {additionalImages.map(({ image, index }) => (
          <button
            key={image.src}
            type="button"
            onClick={() => openLightbox(index)}
            aria-label={`Open photo ${index + 1} of ${name}`}
            className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-bronze)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]"
            style={{ backgroundColor: "var(--color-border)" }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <ImageLightboxModal
          images={images.map((image) => image.src)}
          initialIndex={lightboxIndex}
          roomName={name}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}
