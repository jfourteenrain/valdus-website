import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative h-[790px] overflow-hidden bg-black text-white min-[2200px]:h-[1060px]">
      {/* BACKGROUND */}
      <Image
        src="/images/about/about-hero.jpg"
        alt="About valdus interactive"
        fill
        priority
        quality={100}
        sizes="100vw"
        style={{
          objectFit: "contain",
          objectPosition: "62% center",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        {/* HERO */}
        <div className="pt-[110px] min-[2200px]:pt-[160px]">
          <p className="mb-7 text-[13px] font-semibold uppercase tracking-[0.45em] text-red-500 min-[2200px]:text-[16px]">
            ABOUT US
          </p>

          <h1 className="text-[58px] font-light uppercase leading-none tracking-[0.16em] text-white min-[2200px]:text-[82px]">
            FOURTEEN
            <br />
            RAIN
          </h1>

          <div className="my-8 h-px w-[360px] bg-gradient-to-r from-white/70 via-red-500 to-transparent min-[2200px]:my-10 min-[2200px]:w-[500px]" />

          <p className="max-w-[600px] text-[16px] leading-8 text-white/70 min-[2200px]:max-w-[760px] min-[2200px]:text-[21px] min-[2200px]:leading-10">
            valdus interactive is an independent game studio creating atmospheric
            horror experiences inspired by memory, culture, and cinematic
            storytelling.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/games"
              className="border border-blue-500/40 bg-blue-500/10 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-red-500 transition hover:bg-blue-500/20"
            >
              VIEW OUR GAMES
            </Link>

            <Link
              href="/contact"
              className="border border-white/20 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:border-red-500 hover:text-red-500"
            >
              CONTACT US
            </Link>
          </div>
        </div>

        {/* STORY / VISION */}
        <div className="absolute bottom-[70px] left-1/2 grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-2 gap-10 border-t border-white/10 pt-10 min-[2200px]:bottom-[110px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-16 min-[2200px]:pt-14">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-red-500 min-[2200px]:text-[13px]">
              OUR STORY
            </p>

            <h2 className="text-[24px] font-light uppercase leading-snug tracking-[0.12em] text-white min-[2200px]:text-[34px]">
              BUILT FROM MEMORY
              <br />
              AND FEAR.
            </h2>

            <p className="mt-5 max-w-[560px] text-[14px] leading-7 text-white/60 min-[2200px]:text-[17px] min-[2200px]:leading-8">
              We believe horror can be more than fear. It can be a place, a
              sound, or a feeling that stays with players after the game ends.
            </p>
          </div>

          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-red-500 min-[2200px]:text-[13px]">
              STUDIO VISION
            </p>

            <h2 className="text-[24px] font-light uppercase leading-snug tracking-[0.12em] text-white min-[2200px]:text-[34px]">
              CREATING WORLDS
              <br />
              THAT REMAIN.
            </h2>

            <p className="mt-5 max-w-[560px] text-[14px] leading-7 text-white/60 min-[2200px]:text-[17px] min-[2200px]:leading-8">
              Our vision is to build original game worlds with strong visual
              identity, emotional storytelling, and global appeal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}