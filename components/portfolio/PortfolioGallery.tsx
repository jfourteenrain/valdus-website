"use client";

import Image from "next/image";
import { useState } from "react";
import PortfolioScreenshotModal from "./PortfolioScreenshotModal";

type PortfolioGalleryProps = {
  images: string[];
  title: string;
};

export default function PortfolioGallery({
  images,
  title,
}: PortfolioGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = () => setSelectedIndex(null);

  const showPrev = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : current === 0
          ? images.length - 1
          : current - 1
    );
  };

  const showNext = () => {
    setSelectedIndex((current) =>
      current === null
        ? 0
        : current === images.length - 1
          ? 0
          : current + 1
    );
  };

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {images.slice(0, 2).map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setSelectedIndex(index)}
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
              <span className="border border-white/40 px-5 py-3 text-[11px] font-semibold tracking-[0.25em] text-white">
                VIEW IMAGE
              </span>
            </div>
          </button>
        ))}
      </div>

      {selectedIndex !== null && (
        <PortfolioScreenshotModal
          images={images}
          currentIndex={selectedIndex}
          onClose={closeModal}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </>
  );
}