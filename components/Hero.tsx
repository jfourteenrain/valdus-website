import Image from "next/image";
import Link from "next/link";

// ======================================================
// LATEST NEWS DATA
// ======================================================
const newsItems = [
  {
    title: "BE LOST – Devlog #12",
    type: "DEVLOG",
    date: "June 18, 2025",
    image: "/images/news/news-1.jpg",
    href: "/news/be-lost-devlog-12",
  },
  {
    title: "New Screenshots",
    type: "UPDATE",
    date: "June 10, 2025",
    image: "/images/news/news-2.jpg",
    href: "/news/new-screenshots",
  },
  {
    title: "Gamescom 2025",
    type: "NEWS",
    date: "OCT 16, 2026",
    image: "/images/news/news-3.jpg",
    href: "/news/gamescom-2025",
  },
  {
    title: "Wishlist Milestone",
    type: "COMMUNITY",
    date: "May 20, 2025",
    image: "/images/news/news-4.jpg",
    href: "/news/wishlist-milestone",
  },
];

export default function Hero() {
  return (
    <>
      {/* ======================================================
          MOBILE HERO
      ====================================================== */}
      <section className="relative overflow-hidden bg-black px-6 pb-16 pt-12 lg:hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/hero/home-heroV2.jpg"
            alt="Hero"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <div className="relative z-10">
          <p className="mb-4 text-[11px] font-semibold tracking-[0.35em] text-blue-400">
            FOURTEEN RAIN STUDIO
          </p>

          <h1 className="text-[42px] font-light leading-[1.08] tracking-[0.08em] text-white">
            PLAY LIKE
            <br />
            YOU&apos;RE
            <br />
            <span className="text-blue-400">FOURTEEN</span>
            <br />
            AGAIN.
          </h1>

          <div className="my-6 h-px w-full bg-gradient-to-r from-white/60 via-blue-500 to-transparent" />

          <p className="text-[14px] leading-7 text-white/75">
            We create cinematic horror games inspired by stories, memories and
            the unseen.
          </p>

          <Link
            href="/games"
            className="mt-7 inline-block w-full border border-blue-500/70 px-6 py-4 text-center text-[12px] font-semibold tracking-[0.18em] text-white transition-all duration-300 hover:border-blue-400 hover:bg-blue-500/10"
          >
            EXPLORE OUR GAMES →
          </Link>

          {/* FEATURED GAME MOBILE */}
          <Link
            href="/games/be-lost"
            className="group relative mt-8 block h-[420px] overflow-hidden rounded-md border border-white/10"
          >
            <Image
              src="/images/games/be-lost-feature.jpg"
              alt="BE LOST"
              fill
              quality={100}
              className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <p className="mb-3 text-[12px] tracking-[0.35em] text-blue-400">
                FEATURED GAME
              </p>

              <h2 className="text-[44px] font-black tracking-wide text-white">
                BE LOST
              </h2>

              <p className="mt-4 text-[14px] leading-7 text-white/75">
                A third-person survival horror game where reality twists and
                memories become your worst nightmare.
              </p>

              <span className="mt-6 text-[12px] font-semibold tracking-[0.22em] text-blue-400">
                VIEW GAME →
              </span>
            </div>
          </Link>

          {/* LATEST NEWS MOBILE */}
          <div className="mt-8 border border-white/10 bg-black/70 p-6 backdrop-blur-sm">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-[12px] tracking-[0.35em] text-blue-400">
                LATEST NEWS
              </p>

              <Link
                href="/news"
                className="text-right text-[10px] tracking-[0.16em] text-white/60"
              >
                VIEW ALL NEWS →
              </Link>
            </div>

            <div className="grid gap-5">
              {newsItems.map((item) => (
                <Link
                  href={item.href}
                  key={item.title}
                  className="group grid grid-cols-[120px_1fr] gap-4"
                >
                  <div className="relative h-[78px] overflow-hidden rounded-md border border-white/10 bg-blue-950/40">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      quality={100}
                      className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                    />
                  </div>

                  <div>
                    <p className="truncate text-[9px] uppercase tracking-[0.22em] text-blue-400">
                      {item.type}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-[12px] font-semibold leading-5 text-white group-hover:text-blue-300">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] text-white/40">
                      {item.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          DESKTOP HERO - ของเดิม ไม่แตะ
      ====================================================== */}
      <section className="relative hidden h-[790px] overflow-hidden bg-black lg:block min-[2200px]:h-[1060px]">
        {/* HERO IMAGE */}
        <Image
          src="/images/hero/home-heroV4.jpg"
          alt="Hero"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "contain",
            objectPosition: "56% center",
          }}
        />

        {/* HERO OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/0 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
          {/* HERO TEXT CONTENT */}
          <div className="pt-[64px] min-[2200px]:pt-[96px]">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.42em] text-blue-400 min-[2200px]:text-[15px]">
              FOURTEEN RAIN STUDIO
            </p>

            <h1 className="text-[50px] font-light leading-[1.03] tracking-[0.12em] text-white min-[2200px]:text-[68px]">
              PLAY LIKE
              <br />
              YOU&apos;RE
              <br />
              <span className="text-blue-400">FOURTEEN</span>
              <br />
              AGAIN.
            </h1>

            <div className="my-5 h-px w-[320px] bg-gradient-to-r from-white/60 via-blue-500 to-transparent min-[2200px]:w-[420px]" />

            <p className="max-w-[380px] text-[14px] leading-7 text-white/70 min-[2200px]:max-w-[460px] min-[2200px]:text-[17px] min-[2200px]:leading-8">
              We create cinematic horror games inspired by stories, memories
              and the unseen.
            </p>

            <Link
              href="/games"
              className="mt-7 inline-block border border-blue-500/70 px-8 py-3 text-[12px] font-semibold tracking-[0.18em] text-white transition-all duration-300 hover:border-blue-400 hover:bg-blue-500/10 min-[2200px]:mt-9 min-[2200px]:px-10 min-[2200px]:py-4 min-[2200px]:text-[13px]"
            >
              EXPLORE OUR GAMES →
            </Link>
          </div>

          {/* FEATURED GAME + LATEST NEWS AREA */}
          <div className="absolute top-[500px] left-1/2 grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-[0.82fr_1fr] gap-5 min-[2200px]:top-[690px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-7">
            {/* FEATURED GAME CARD */}
            <Link
              href="/games/be-lost"
              className="group relative h-[280px] cursor-pointer overflow-hidden rounded-md border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] min-[2200px]:h-[320px]"
            >
              <Image
                src="/images/games/be-lost-feature.jpg"
                alt="BE LOST"
                fill
                quality={100}
                className="object-contain object-right transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent" />

              <div className="absolute inset-0 flex flex-col p-7 min-[2200px]:p-9">
                <p className="mb-4 text-[12px] tracking-[0.35em] text-blue-400 min-[2200px]:text-[13px]">
                  FEATURED GAME
                </p>

                <h2 className="text-[42px] font-black tracking-wide text-white min-[2200px]:text-[54px]">
                  BE LOST
                </h2>

                <p className="mt-4 max-w-[360px] text-[14px] leading-7 text-white/75 min-[2200px]:max-w-[460px] min-[2200px]:text-[16px] min-[2200px]:leading-8">
                  A third-person survival horror game where reality twists and
                  memories become your worst nightmare.
                </p>

                <span className="mt-auto text-left text-[12px] font-semibold tracking-[0.22em] text-blue-400 transition-all duration-300 group-hover:text-blue-300 min-[2200px]:text-[13px]">
                  VIEW GAME →
                </span>
              </div>
            </Link>

            {/* LATEST NEWS CARD */}
            <div className="h-[280px] border border-white/10 bg-black/60 p-7 backdrop-blur-sm min-[2200px]:h-[320px] min-[2200px]:p-9">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-[12px] tracking-[0.35em] text-blue-400 min-[2200px]:text-[13px]">
                  LATEST NEWS
                </p>

                <Link
                  href="/news"
                  className="text-[11px] tracking-[0.18em] text-white/60 transition-all duration-300 hover:text-blue-300 min-[2200px]:text-[12px]"
                >
                  VIEW ALL NEWS →
                </Link>
              </div>

              {/* LATEST NEWS GRID */}
              <div className="grid grid-cols-4 gap-4 min-[2200px]:gap-5">
                {newsItems.map((item) => (
                  <Link
                    href={item.href}
                    key={item.title}
                    className="group min-w-0 cursor-pointer transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative mb-3 h-[82px] overflow-hidden rounded-md border border-white/10 bg-blue-950/40 transition-all duration-300 group-hover:border-blue-400/50 min-[2200px]:h-[105px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        quality={100}
                        className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                      />
                    </div>

                    <p className="truncate text-[9px] uppercase tracking-[0.22em] text-blue-400 min-[2200px]:text-[10px]">
                      {item.type}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-[12px] font-semibold leading-5 text-white transition-all duration-300 group-hover:text-blue-300 min-[2200px]:text-[14px] min-[2200px]:leading-6">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] text-white/40 min-[2200px]:text-[12px]">
                      {item.date}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}