import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/games/ProjectCard";

// ======================================================
// PROJECT DATA
// แก้ / เพิ่มเกมตรงนี้
// ======================================================
const projects = [
  {
    title: "BE LOST",
    status: "IN DEVELOPMENT",
    description: "A third-person survival horror game.",
    image: "/images/games/be-lost-feature.jpg",
    href: "/games/be-lost",
    action: "VIEW DETAILS",
  },
  {
    title: "PROJECT X",
    status: "CONCEPT",
    description: "Next generation horror experience.",
    image: "/images/games/project-x.png",
    href: "#",
    action: "COMING SOON",
  },
  {
    title: "PROJECT W",
    status: "CONCEPT",
    description: "Next generation horror experience.",
    image: "/images/games/project-w.png",
    href: "#",
    action: "COMING SOON",
  },
];

export default function GamesHero() {
  return (
    <>
      {/* ======================================================
          MOBILE GAMES PAGE
      ====================================================== */}
      <section className="relative overflow-hidden bg-black px-6 pb-16 pt-12 lg:hidden">
        <div className="absolute inset-0 opacity-45">
          <Image
            src="/images/games/home-heroV3.jpg"
            alt="Games"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />

        <div className="relative z-10">
          {/* MOBILE LEFT CONTENT */}
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-blue-400">
            OUR GAMES
          </p>

          <h1 className="text-[44px] font-light uppercase leading-none tracking-[0.14em] text-white">
            GAMES
          </h1>

          <div className="my-6 h-px w-full bg-gradient-to-r from-white/60 via-blue-400 to-transparent" />

          <p className="text-[14px] leading-7 text-white/70">
            We create unforgettable
            <br />
            horror experiences inspired by
            <br />
            stories, memories, and the unseen.
          </p>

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

              {/* GAME LOGO MOBILE */}
              <Image
                src="/images/games/be-lost-logo.png"
                alt="BE LOST"
                width={420}
                height={180}
                priority
                className="h-auto w-[280px] object-contain"
              />

              <p className="mt-4 text-[14px] leading-7 text-white/75">
                A third-person survival horror game where reality twists and
                memories become your worst nightmare.
              </p>

              <span className="mt-6 text-[12px] font-semibold tracking-[0.22em] text-blue-400">
                VIEW GAME →
              </span>
            </div>
          </Link>

          {/* PROJECTS MOBILE */}
          <div className="mt-8 grid gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          DESKTOP GAMES PAGE
          ใช้ขนาดเดียวกับ Hero หน้า Home
      ====================================================== */}
      <section className="relative hidden h-[790px] overflow-hidden bg-black lg:block min-[2200px]:h-[1060px]">
        {/* HERO IMAGE */}
        <Image
          src="/images/games/game-herov4.jpg"
          alt="Games"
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
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
          {/* DESKTOP LEFT CONTENT */}
          <div className="pt-[128px] min-[2200px]:pt-[175px]">
            <p className="mb-7 text-[13px] font-semibold uppercase tracking-[0.45em] text-blue-400 min-[2200px]:text-[16px]">
              OUR GAMES
            </p>

            <h1 className="text-[62px] font-light uppercase leading-none tracking-[0.18em] text-white min-[2200px]:text-[86px]">
              GAMES
            </h1>

            <div className="my-8 h-px w-[360px] bg-gradient-to-r from-white/70 via-blue-400 to-transparent min-[2200px]:my-10 min-[2200px]:w-[500px]" />

            <p className="max-w-[360px] text-[17px] leading-8 text-white/65 min-[2200px]:max-w-[480px] min-[2200px]:text-[22px] min-[2200px]:leading-10">
              We create unforgettable
              <br />
              horror experiences inspired by
              <br />
              stories, memories, and the unseen.
            </p>
          </div>

          {/* FEATURED GAME INFO */}
          <div className="absolute left-[500px] top-[145px] max-w-[420px] min-[2200px]:left-[700px] min-[2200px]:top-[210px] min-[2200px]:max-w-[560px]">
            {/* GAME LOGO DESKTOP */}
            <Image
              src="/images/games/be-lost-logo.png"
              alt="BE LOST"
              width={500}
              height={220}
              priority
              className="h-auto w-[300px] object-contain min-[2200px]:w-[430px]"
            />

            <p className="mt-4 text-[12px] tracking-[0.35em] text-white/70 min-[2200px]:text-[15px]">
              THIRD-PERSON SURVIVAL HORROR
            </p>

            <p className="mt-6 text-[15px] leading-7 text-white/70 min-[2200px]:text-[18px] min-[2200px]:leading-8">
              Reality twists. Memories fade.
              <br />
              Survive the nightmare.
            </p>

            <Link
              href="https://store.steampowered.com/app/3959900/BE_LOST/"
              target="_blank"
              className="mt-6 inline-block text-[12px] font-semibold tracking-[0.22em] text-blue-400 hover:text-blue-300 min-[2200px]:text-[14px]"
            >
              WISHLIST NOW →
            </Link>
          </div>

          {/* ALL PROJECTS AREA */}
          <div className="absolute left-1/2 top-[500px] grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-3 gap-5 min-[2200px]:top-[690px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-7">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}