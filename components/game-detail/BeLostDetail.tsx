"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ScreenshotModal from "@/components/game-detail/ScreenshotModal";
import VideoModal from "./VideoModal";

const screenshots = [
  "/images/games/ss1.png",
  "/images/games/ss2.png",
  "/images/games/ss3.png",
  "/images/games/ss4.png",
];

export default function BeLostDetail() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [selectedScreenshot, setSelectedScreenshot] = useState<number | null>(
    null
  );

  const closeModal = () => setSelectedScreenshot(null);

  const showPrev = () => {
    setSelectedScreenshot((current) =>
      current === null
        ? 0
        : current === 0
          ? screenshots.length - 1
          : current - 1
    );
  };

  const showNext = () => {
    setSelectedScreenshot((current) =>
      current === null
        ? 0
        : current === screenshots.length - 1
          ? 0
          : current + 1
    );
  };

  return (
    <>
      {/* ======================================================
          MOBILE GAME DETAIL
      ====================================================== */}
      <section className="relative overflow-hidden bg-black px-6 pb-16 pt-10 lg:hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/games/game-herov4.jpg"
            alt="BE LOST"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black" />

        <div className="relative z-10">
          {/* BREADCRUMB */}
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/45">
            <Link href="/" className="hover:text-blue-400">
              HOME
            </Link>

            <span>/</span>

            <Link href="/games" className="hover:text-blue-400">
              GAMES
            </Link>

            <span>/</span>

            <span className="text-blue-400">BE LOST</span>
          </div>

          {/* LOGO */}
          <Image
            src="/images/games/be-lost-logo.png"
            alt="BE LOST"
            width={420}
            height={180}
            priority
            className="mt-8 h-auto w-[280px] object-contain"
          />

          <div className="mt-7 h-px w-full bg-gradient-to-r from-white/60 via-blue-400 to-transparent" />

          <p className="mt-7 text-[12px] font-semibold uppercase tracking-[0.3em] text-blue-400">
            THIRD-PERSON SURVIVAL HORROR
          </p>

          <p className="mt-5 text-[15px] leading-7 text-white/75">
            Reality twists. Memories fade.
            <br />
            Survive the nightmare.
          </p>

          {/* MOBILE TRAILER */}
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            className="group relative mt-8 aspect-video w-full overflow-hidden rounded-md border border-white/10 transition hover:border-blue-400/50"
          >
            <Image
              src="/images/games/be-lost-feature.jpg"
              alt="BE LOST Trailer"
              fill
              className="object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/30 text-white transition group-hover:scale-110 group-hover:border-blue-400 group-hover:text-blue-400">
              ▶
            </div>
          </button>

          {/* BUTTONS */}
          <div className="mt-7 grid gap-4">
            <Link
              href="https://store.steampowered.com/app/3959900/BE_LOST/"
              target="_blank"
              className="border border-blue-500/40 bg-blue-500/10 px-6 py-4 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-blue-400"
            >
              WISHLIST ON STEAM ↗
            </Link>

            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="border border-white/20 px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:border-blue-400 hover:text-blue-400"
            >
              WATCH TRAILER ▷
            </button>
          </div>

          {/* ABOUT */}
          <div className="mt-12">
            <h2 className="text-[18px] font-semibold uppercase tracking-[0.35em] text-white">
              ABOUT THE GAME
            </h2>

            <p className="mt-6 text-[15px] leading-8 text-white/70">
              BE LOST is a third-person survival horror game set in a cursed
              town inspired by Thai urban legends. Explore, solve puzzles, and
              survive the darkness that hides in the rain.
            </p>

            <div className="my-7 h-px w-full bg-white/10" />

            <div className="grid gap-4 text-[14px] text-white/65">
              <div className="grid grid-cols-[110px_1fr]">
                <span className="text-white/85">GENRE</span>
                <span>Survival Horror</span>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <span className="text-white/85">DEVELOPER</span>
                <span>Fourteen Rain Studio</span>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <span className="text-white/85">RELEASE</span>
                <span>Coming Soon</span>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <span className="text-white/85">PLATFORM</span>
                <span>Windows PC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          DESKTOP GAME DETAIL
          ใช้มาตรฐาน Hero เดียวกับหน้า Home / Games
      ====================================================== */}
      <section className="relative hidden h-[790px] overflow-hidden bg-black lg:block min-[2200px]:h-[1060px]">
        {/* BACKGROUND IMAGE */}
        <Image
          src="/images/games/game-herov4.jpg"
          alt="BE LOST"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "contain",
            objectPosition: "56% center",
          }}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
          {/* TOP INFO */}
          <div className="pt-[64px] min-[2200px]:pt-[96px]">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/50">
              <Link href="/" className="transition-colors hover:text-blue-400">
                HOME
              </Link>

              <span>/</span>

              <Link
                href="/games"
                className="transition-colors hover:text-blue-400"
              >
                GAMES
              </Link>

              <span>/</span>

              <span className="text-blue-400">BE LOST</span>
            </div>

            <Image
              src="/images/games/be-lost-logo.png"
              alt="BE LOST"
              width={420}
              height={180}
              priority
              className="mt-7 h-auto w-[260px] object-contain min-[2200px]:w-[360px]"
            />

            <div className="mt-6 h-px w-[300px] bg-gradient-to-r from-white/70 via-blue-400 to-transparent min-[2200px]:w-[420px]" />

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.32em] text-blue-400 min-[2200px]:text-[14px]">
              THIRD-PERSON SURVIVAL HORROR
            </p>

            <p className="mt-4 max-w-[360px] text-[14px] leading-7 text-white/70 min-[2200px]:max-w-[460px] min-[2200px]:text-[17px] min-[2200px]:leading-8">
              Reality twists. Memories fade.
              <br />
              Survive the nightmare.
            </p>

            <div className="mt-5 flex gap-4">
              <Link
                href="https://store.steampowered.com/app/3959900/BE_LOST/"
                target="_blank"
                className="border border-blue-500/40 bg-blue-500/10 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-400 transition hover:bg-blue-500/20 min-[2200px]:px-8 min-[2200px]:py-4 min-[2200px]:text-[12px]"
              >
                WISHLIST ON STEAM ↗
              </Link>

              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="border border-white/20 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:border-blue-400 hover:text-blue-400 min-[2200px]:px-8 min-[2200px]:py-4 min-[2200px]:text-[12px]"
              >
                WATCH TRAILER ▷
              </button>
            </div>
          </div>

          {/* MEDIA + ABOUT */}
          <div className="absolute bottom-[90px] left-1/2 grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-[1.45fr_0.9fr] gap-10 min-[2200px]:bottom-[170px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-14">
            {/* MEDIA */}
            <div className="grid grid-cols-[1.35fr_0.9fr] gap-4">
              {/* VIDEO */}
              <button
                type="button"
                onClick={() => setIsVideoOpen(true)}
                className="group relative h-[220px] w-full overflow-hidden rounded-md border border-white/10 transition hover:border-blue-400/50 min-[2200px]:h-[315px]"
              >
                <Image
                  src="/images/games/be-lost-feature.jpg"
                  alt="BE LOST Trailer"
                  fill
                  className="object-cover opacity-85 transition duration-300 group-hover:scale-105 group-hover:opacity-100"
                />

                <div className="absolute inset-0 bg-black/25" />

                <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/30 text-white transition group-hover:scale-110 group-hover:border-blue-400 group-hover:text-blue-400">
                  ▶
                </div>
              </button>

              {/* SCREENSHOTS */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-5 min-[2200px]:gap-y-4">
                {screenshots.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedScreenshot(index)}
                    className="relative h-[102px] overflow-hidden rounded-md border border-white/10 transition hover:border-blue-400/50 min-[2200px]:h-[149.5px]"
                  >
                    <Image
                      src={image}
                      alt="BE LOST Screenshot"
                      fill
                      className="object-cover opacity-85 transition duration-300 hover:scale-105 hover:opacity-100"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* ABOUT */}
            <div>
              <h2 className="text-[14px] font-semibold uppercase tracking-[0.4em] text-white min-[2200px]:text-[17px]">
                ABOUT THE GAME
              </h2>

              <p className="mt-5 max-w-[520px] text-[13px] leading-7 text-white/65 min-[2200px]:text-[16px] min-[2200px]:leading-8">
                BE LOST is a third-person survival horror game set in a cursed
                town inspired by Thai urban legends. Explore, solve puzzles, and
                survive the darkness that hides in the rain.
              </p>

              <div className="mt-6 h-px w-full bg-white/10" />

              <div className="mt-3 grid gap-1 text-[13px] text-white/65 min-[2200px]:mt-5 min-[2200px]:gap-3 min-[2200px]:text-[15px]">
                {[
                  ["GENRE", "Survival Horror"],
                  ["DEVELOPER", "Fourteen Rain Studio"],
                  ["RELEASE", "Coming Soon"],
                  ["PLATFORM", "Windows PC"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[120px_1fr] min-[2200px]:grid-cols-[150px_1fr]"
                  >
                    <span className="text-white/85">{label}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="absolute bottom-[10px] left-1/2 w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 border-t border-white/10 pt-5 min-[2200px]:bottom-[40px] min-[2200px]:max-w-[2100px] min-[2200px]:pt-7">
            <div className="grid grid-cols-[180px_repeat(4,1fr)] items-center gap-0">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.4em] text-white min-[2200px]:text-[15px]">
                  FEATURES
                </p>
              </div>

              {[
                "THIRD-PERSON\nEXPERIENCE",
                "IMMERSIVE PUZZLE\nSOLVING",
                "ATMOSPHERIC\nENVIRONMENTS",
                "STORY-DRIVEN\nADVENTURE",
              ].map((item) => (
                <div
                  key={item}
                  className="flex min-h-[40px] items-center border-l border-white/10 pl-7 min-[2200px]:pl-10"
                >
                  <p className="whitespace-pre-line text-[10px] uppercase leading-5 tracking-[0.16em] text-white/70 min-[2200px]:text-[12px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {selectedScreenshot !== null && (
        <ScreenshotModal
          images={screenshots}
          currentIndex={selectedScreenshot}
          onClose={closeModal}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}

      {isVideoOpen && (
        <VideoModal
          youtubeId="bk0z1Ht6BgE"
          onClose={() => setIsVideoOpen(false)}
        />
      )}
    </>
  );
}