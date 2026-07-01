"use client";

import Image from "next/image";

type PortfolioScreenshotModalProps = {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export default function PortfolioScreenshotModal({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: PortfolioScreenshotModalProps) {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 px-6">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-8 top-8 text-[12px] font-semibold uppercase tracking-[0.25em] text-white/70 hover:text-white"
      >
        CLOSE ✕
      </button>

      <button
        type="button"
        onClick={onPrev}
        className="absolute left-8 text-4xl text-white/60 hover:text-white"
      >
        ‹
      </button>

      <div className="relative aspect-video w-full max-w-[1400px] overflow-hidden rounded-md border border-white/10">
        <Image
          src={images[currentIndex]}
          alt={`Portfolio image ${currentIndex + 1}`}
          fill
          quality={100}
          sizes="100vw"
          className="object-contain"
        />
      </div>

      <button
        type="button"
        onClick={onNext}
        className="absolute right-8 text-4xl text-white/60 hover:text-white"
      >
        ›
      </button>
    </div>
  );
}