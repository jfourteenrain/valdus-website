import Image from "next/image";
import Link from "next/link";
import NewsCard from "@/components/news/NewsCard";

// ======================================================
// NEWS DATA
// แก้ / เพิ่มข่าวตรงนี้
// ======================================================
const newsItems = [
  {
    title: "BE LOST – Devlog #12",
    category: "DEVLOG",
    date: "JUNE 18, 2026",
    description:
      "A new look at atmosphere, level design, and survival horror direction.",
    image: "/images/news/news-1.jpg",
    href: "/news/be-lost-devlog-12",
  },
  {
    title: "New Screenshots Released",
    category: "UPDATE",
    date: "JUNE 10, 2026",
    description:
      "Explore new environments, lighting, and cinematic moments from BE LOST.",
    image: "/images/news/news-2.jpg",
    href: "/news/new-screenshots",
  },
  {
    title: "Gamescom 2025",
    category: "NEWS",
    date: "OCT 16, 2026",
    description:
      "valdus interactive Studio prepares to showcase BE LOST to players and media.",
    image: "/images/news/news-3.jpg",
    href: "/news/taipei-game-show-2026",
  },
];

export default function NewsHero() {
  return (
    <section className="relative h-[790px] overflow-hidden bg-black min-[2200px]:h-[1060px]">
      {/* ======================================================
          BACKGROUND IMAGE
          รูปพื้นหลังของหน้า News
      ====================================================== */}
      <Image
        src="/images/news/home-heroV4.jpg"
        alt="valdus interactive News"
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
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      {/* ======================================================
          CONTENT CONTAINER
          ใช้ระยะเดียวกับ Home / Games
      ====================================================== */}
      <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        {/* LEFT TITLE */}
        <div className="pt-[128px] min-[2200px]:pt-[175px]">
          <p className="mb-7 text-[13px] font-semibold uppercase tracking-[0.45em] text-red-500 min-[2200px]:text-[16px]">
            LATEST NEWS
          </p>

          <h1 className="text-[62px] font-light uppercase leading-none tracking-[0.18em] text-white min-[2200px]:text-[86px]">
            NEWS
          </h1>

          <div className="my-8 h-px w-[360px] bg-gradient-to-r from-white/70 via-red-500 to-transparent min-[2200px]:my-10 min-[2200px]:w-[500px]" />

          <p className="max-w-[380px] text-[17px] leading-8 text-white/65 min-[2200px]:max-w-[500px] min-[2200px]:text-[22px] min-[2200px]:leading-10">
            Follow the latest updates,
            <br />
            announcements, and devlogs
            <br />
            from valdus interactive Studio.
          </p>
        </div>

        {/* NEWS CARDS */}
        <div className="absolute left-1/2 top-[500px] grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-3 gap-5 min-[2200px]:top-[690px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-7">
          {newsItems.map((item) => (
            <NewsCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}