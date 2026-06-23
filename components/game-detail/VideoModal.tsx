"use client";

type VideoModalProps = {
  youtubeId: string;
  onClose: () => void;
};

export default function VideoModal({
  youtubeId,
  onClose,
}: VideoModalProps) {
  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl aspect-video"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ปุ่มปิด */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-sm uppercase tracking-[0.25em] text-white/70 hover:text-white"
        >
          ✕ Close
        </button>

        {/* YouTube */}
        <iframe
          className="h-full w-full rounded-md"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title="BE LOST Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    </div>
  );
}