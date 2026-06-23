import Image from "next/image";
import Link from "next/link";

export default function FeaturedShowcase() {
  return (
    <section className="relative -mt-[360px] hidden overflow-hidden bg-black lg:block min-[2200px]:-mt-[460px]">
      <div className="mx-auto max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        <div className="ml-[32%] relative h-[560px] overflow-hidden min-[2200px]:h-[720px]">
          {/* ======================================================
              FEATURED BACKGROUND IMAGE
              แก้รูปหลักของ BE LOST ตรงนี้
              ====================================================== */}
          <Image
            src="/images/games/be-lost-hero.jpg"
            alt="BE LOST"
            fill
            priority
            className="object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

          {/* ======================================================
              FEATURED GAME INFO
              แก้ข้อมูลเกมหลักตรงนี้
              ====================================================== */}
          <div className="absolute left-[8%] top-[24%] max-w-[420px] min-[2200px]:max-w-[560px]">
            <h2 className="text-[74px] font-black leading-none tracking-wider text-white min-[2200px]:text-[110px]">
              BE<span className="text-white/65">LOST</span>
            </h2>

            <p className="mt-5 text-[13px] tracking-[0.35em] text-white/70 min-[2200px]:text-[16px]">
              THIRD-PERSON SURVIVAL HORROR
            </p>

            <p className="mt-8 text-[16px] leading-8 text-white/70 min-[2200px]:text-[21px] min-[2200px]:leading-10">
              Reality twists. Memories fade.
              <br />
              Survive the nightmare.
            </p>

            <div className="mt-8 flex items-center gap-5">
              <span className="text-[20px] font-semibold text-white/75 min-[2200px]:text-[26px]">
                STEAM
              </span>

              <span className="h-5 w-px bg-white/20" />

              <Link
                href="https://store.steampowered.com/app/3959900/BE_LOST/"
                target="_blank"
                className="text-[13px] font-semibold tracking-[0.25em] text-blue-400 hover:text-blue-300 min-[2200px]:text-[15px]"
              >
                WISHLIST NOW →
              </Link>
            </div>

            <button className="mt-8 border border-blue-400/40 px-7 py-4 text-[13px] font-semibold tracking-[0.18em] text-white transition hover:border-blue-400 hover:bg-blue-500/10 min-[2200px]:text-[15px]">
              ⏵ WATCH TRAILER
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}