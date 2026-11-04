"use client";

import Image from "next/image";
import { useState } from "react";
import galleryData from "@/data/gallery.json";
import Lightbox, { type LightboxImage } from "./Lightbox";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const IMAGES = galleryData as GalleryImage[];

/**
 * Responsive masonry gallery using CSS columns (2 cols mobile -> 3 tablet ->
 * 4 desktop). Clicking a thumbnail opens the shared Lightbox. Images lazy-load
 * by default via next/image.
 */
export default function ImageGrid() {
  const [openAt, setOpenAt] = useState<number | null>(null);

  const lightboxImages: LightboxImage[] = IMAGES.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 xl:columns-4 [&>*]:mb-4">
        {IMAGES.map((img, i) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setOpenAt(i)}
            aria-label={`Open image: ${img.alt}`}
            className="group relative block w-full overflow-hidden rounded-lg break-inside-avoid"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={img.width}
              height={img.height}
              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/10" />
          </button>
        ))}
      </div>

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
