import Image from "next/image";
import Link from "next/link";

const projectItems = [
  {
    title: "Interactive Experience",
    type: "PROJECT",
    date: "Valdus Interactive",
    image: "/images/news/news-1.jpg",
    href: "/portfolio",
  },
  {
    title: "Motion Capture Studio",
    type: "SERVICE",
    date: "Optical Mocap",
    image: "/images/news/news-2.jpg",
    href: "/motion-capture",
  },
  {
    title: "Application Development",
    type: "SOFTWARE",
    date: "Web / Mobile / Realtime",
    image: "/images/news/news-3.jpg",
    href: "/services",
  },
  {
    title: "Training & Education",
    type: "TRAINING",
    date: "Game / Mocap / Interactive",
    image: "/images/news/news-4.jpg",
    href: "/services",
  },
];

export default function Hero() {
  return (
    <>
      <section className="relative overflow-hidden bg-black px-6 pb-16 pt-12 lg:hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/hero/valdus-heroV3.png"
            alt="Valdus Interactive"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <div className="relative z-10">
          <p className="mb-4 text-[11px] font-semibold tracking-[0.35em] text-red-500">
            VALDUS INTERACTIVE
          </p>

          <h1 className="text-[42px] font-light leading-[1.08] tracking-[0.08em] text-white">
            CAPTURE
            <br />
            CREATE
            <br />
            <span className="text-red-500">AND</span>
            <br />
            CONNECT.
          </h1>

          <div className="my-6 h-px w-full bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="text-[14px] leading-7 text-white/75">
            Motion capture, interactive experiences, and digital solutions for businesses, education, and entertainment.
          </p>

          <Link
            href="/services"
            className="mt-7 inline-block w-full border border-red-500/70 px-6 py-4 text-center text-[12px] font-semibold tracking-[0.18em] text-white transition-all duration-300 hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_28px_rgba(239,68,68,0.35)]"
          >
            EXPLORE OUR SERVICES →
          </Link>

          <Link
            href="/motion-capture"
            className="group relative mt-8 block h-[420px] overflow-hidden rounded-md border border-white/10 transition-all duration-300 hover:border-red-500/50 hover:shadow-[0_0_35px_rgba(239,68,68,0.28)]"
          >
            <Image
              src="/images/games/be-lost-feature.jpg"
              alt="Motion Capture Studio"
              fill
              quality={100}
              className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-end p-6">
              <p className="mb-3 text-[12px] tracking-[0.35em] text-red-500">
                FEATURED SERVICE
              </p>

              <h2 className="text-[38px] font-black tracking-wide text-white">
                MOTION CAPTURE
              </h2>

              <p className="mt-4 text-[14px] leading-7 text-white/75">
                Professional optical motion capture for games, animation,
                virtual production, robotics, and research.
              </p>

              <span className="mt-6 text-[12px] font-semibold tracking-[0.22em] text-red-500 transition-all duration-300 group-hover:text-red-400">
                VIEW STUDIO →
              </span>
            </div>
          </Link>

          <div className="mt-8 border border-white/10 bg-black/70 p-6 backdrop-blur-sm">
            <div className="mb-6 flex items-center justify-between gap-4">
              <p className="text-[12px] tracking-[0.35em] text-red-500">
                VALDUS SERVICES
              </p>

              <Link
                href="/services"
                className="text-right text-[10px] tracking-[0.16em] text-white/60 transition-all duration-300 hover:text-red-400"
              >
                VIEW ALL →
              </Link>
            </div>

            <div className="grid gap-5">
              {projectItems.map((item) => (
                <Link
                  href={item.href}
                  key={item.title}
                  className="group grid grid-cols-[120px_1fr] gap-4"
                >
                  <div className="relative h-[78px] overflow-hidden rounded-md border border-white/10 bg-red-950/30 transition-all duration-300 group-hover:border-red-500/50">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      quality={100}
                      className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                    />
                  </div>

                  <div>
                    <p className="truncate text-[9px] uppercase tracking-[0.22em] text-red-500">
                      {item.type}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-[12px] font-semibold leading-5 text-white transition-all duration-300 group-hover:text-red-400">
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

      <section className="relative hidden h-[790px] overflow-hidden bg-black lg:block min-[2200px]:h-[1060px]">
        <Image
          src="/images/hero/valdus-heroV3.png"
          alt="Valdus Interactive"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "contain",
            objectPosition: "56% center",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/0 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
          <div className="pt-[64px] min-[2200px]:pt-[96px]">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.42em] text-red-500 min-[2200px]:text-[15px]">
              VALDUS INTERACTIVE
            </p>

            <h1 className="text-[50px] font-light leading-[1.03] tracking-[0.12em] text-white min-[2200px]:text-[68px]">
              CAPTURE
              <br />
              CREATE
              <br />
              <span className="text-red-500">AND</span>
              <br />
              CONNECT.
            </h1>

            <div className="my-5 h-px w-[320px] bg-gradient-to-r from-white/60 via-red-500 to-transparent min-[2200px]:w-[420px]" />

            <p className="max-w-[380px] text-[14px] leading-7 text-white/70 min-[2200px]:max-w-[460px] min-[2200px]:text-[17px] min-[2200px]:leading-8">
              Motion capture, interactive experiences, and digital solutions for businesses, education, and entertainment.
            </p>

            <Link
              href="/services"
              className="mt-7 inline-block border border-red-500/70 px-8 py-3 text-[12px] font-semibold tracking-[0.18em] text-white transition-all duration-300 hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_28px_rgba(239,68,68,0.35)] min-[2200px]:mt-9 min-[2200px]:px-10 min-[2200px]:py-4 min-[2200px]:text-[13px]"
            >
              EXPLORE OUR SERVICES →
            </Link>
          </div>

          <div className="absolute left-1/2 top-[500px] grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-[0.82fr_1fr] gap-5 min-[2200px]:top-[690px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-7">
            <Link
              href="/motion-capture"
              className="group relative h-[280px] cursor-pointer overflow-hidden rounded-md border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:shadow-[0_0_35px_rgba(239,68,68,0.28)] min-[2200px]:h-[320px]"
            >
              <Image
                src="/images/games/be-lost-feature.jpg"
                alt="Motion Capture Studio"
                fill
                quality={100}
                className="object-contain object-right transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-transparent" />

              <div className="absolute inset-0 flex flex-col p-7 min-[2200px]:p-9">
                <p className="mb-4 text-[12px] tracking-[0.35em] text-red-500 min-[2200px]:text-[13px]">
                  FEATURED SERVICE
                </p>

                <h2 className="text-[40px] font-black tracking-wide text-white min-[2200px]:text-[52px]">
                  MOTION CAPTURE
                </h2>

                <p className="mt-4 max-w-[360px] text-[14px] leading-7 text-white/75 min-[2200px]:max-w-[460px] min-[2200px]:text-[16px] min-[2200px]:leading-8">
                  Professional optical motion capture for games, animation,
                  virtual production, robotics, and research.
                </p>

                <span className="mt-auto text-left text-[12px] font-semibold tracking-[0.22em] text-red-500 transition-all duration-300 group-hover:text-red-400 min-[2200px]:text-[13px]">
                  VIEW STUDIO →
                </span>
              </div>
            </Link>

            <div className="h-[280px] border border-white/10 bg-black/60 p-7 backdrop-blur-sm min-[2200px]:h-[320px] min-[2200px]:p-9">
              <div className="mb-5 flex items-center justify-between">
                <p className="text-[12px] tracking-[0.35em] text-red-500 min-[2200px]:text-[13px]">
                  VALDUS SERVICES
                </p>

                <Link
                  href="/services"
                  className="text-[11px] tracking-[0.18em] text-white/60 transition-all duration-300 hover:text-red-400 min-[2200px]:text-[12px]"
                >
                  VIEW ALL →
                </Link>
              </div>

              <div className="grid grid-cols-4 gap-4 min-[2200px]:gap-5">
                {projectItems.map((item) => (
                  <Link
                    href={item.href}
                    key={item.title}
                    className="group min-w-0 cursor-pointer transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative mb-3 h-[82px] overflow-hidden rounded-md border border-white/10 bg-red-950/30 transition-all duration-300 group-hover:border-red-500/50 min-[2200px]:h-[105px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        quality={100}
                        className="object-cover object-center transition-all duration-300 group-hover:scale-105 group-hover:brightness-110"
                      />
                    </div>

                    <p className="truncate text-[9px] uppercase tracking-[0.22em] text-red-500 min-[2200px]:text-[10px]">
                      {item.type}
                    </p>

                    <h3 className="mt-2 line-clamp-2 text-[12px] font-semibold leading-5 text-white transition-all duration-300 group-hover:text-red-400 min-[2200px]:text-[14px] min-[2200px]:leading-6">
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