"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox, { type LightboxImage } from "@/components/gallery/Lightbox";

/**
 * Image gallery for an event detail page. Thumbnails open the shared Lightbox.
 */
export default function EventGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = images.map((src, i) => ({
    src,
    alt: `${title} — image ${i + 1}`,
  }));

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setOpenAt(i)}
              className="group relative block aspect-[3/2] w-full overflow-hidden rounded-lg"
              aria-label={`Open image ${i + 1} of ${images.length}`}
            >
              <Image
                src={src}
                alt={`${title} — image ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      {openAt !== null && (
        <Lightbox
          images={lightboxImages}
          index={openAt}
          onClose={() => setOpenAt(null)}
          onNavigate={setOpenAt}
        />
      )}
    </>
  );
}
