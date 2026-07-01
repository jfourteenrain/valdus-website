"use client";

import Image from "next/image";
import { useState } from "react";

type PortfolioGalleryProps = {
  images: string[];
  title: string;
};

export default function PortfolioGallery({
  images,
  title,
}: PortfolioGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.slice(0, 2).map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setSelectedImage(image)}
            className="group relative h-[280px] overflow-hidden border border-white/10 bg-black text-left md:h-[360px] lg:h-[420px]"
          >
            <Image
              src={image}
              alt={`${title} Gallery ${index + 1}`}
              fill
              quality={95}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center transition-all duration-700 group-hover:scale-105 group-hover:brightness-110"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
              <span className="border border-white/30 px-5 py-3 text-[11px] font-semibold tracking-[0.25em] text-white">
                VIEW IMAGE
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 px-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-6 top-6 text-3xl text-white/70 transition hover:text-white"
          >
            ×
          </button>

          <div className="relative h-[80vh] w-full max-w-7xl">
            <Image
              src={selectedImage}
              alt={title}
              fill
              quality={100}
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}