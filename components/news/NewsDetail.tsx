import Image from "next/image";
import Link from "next/link";

const newsData: Record<
  string,
  {
    title: string;
    category: string;
    date: string;
    image: string;
    content: string[];
  }
> = {
  "be-lost-devlog-12": {
    title: "BE LOST – Devlog #12",
    category: "DEVLOG",
    date: "June 18, 2026",
    image: "/images/news/news-1.jpg",
    content: [
      "In this devlog, we are taking a closer look at the atmosphere and level design of BE LOST. Our goal is to create a survival horror experience that feels grounded, cinematic, and emotionally memorable.",
      "Recent development has focused on environmental storytelling, dynamic lighting, and the pacing of exploration. Every location is carefully crafted to encourage curiosity while maintaining a constant sense of tension.",
      "We have also continued refining gameplay systems, player movement, and sound design. Small audio cues and subtle visual details are used to build suspense naturally rather than relying solely on jump scares.",
      "As development progresses, the team will continue polishing combat, puzzle mechanics, and narrative presentation to deliver a cohesive horror adventure inspired by Thai urban legends.",
    ],
  },

  "new-screenshots": {
    title: "New Screenshots Released",
    category: "UPDATE",
    date: "June 10, 2026",
    image: "/images/news/news-2.jpg",
    content: [
      "We are excited to share a new collection of screenshots from BE LOST.",
      "These images highlight updated environments, cinematic lighting, and improved visual fidelity across several locations.",
      "The team continues to refine atmosphere and storytelling through environmental details and composition.",
    ],
  },

  "taipei-game-show-2026": {
    title: "Gamescom 2025",
    category: "NEWS",
    date: "OCT 16, 2026",
    image: "/images/news/news-3.jpg",
    content: [
      "valdus interactive Studio is proud to announce that BE LOST will be showcased at Gamescom 2025 in Cologne, Germany, one of the world's largest and most influential gaming events. This milestone marks an important step in bringing the game to a global audience and sharing our vision of Thai-inspired survival horror with players from around the world.",

        "Gamescom has long been recognized as a premier destination for game developers, publishers, media, and players. Being selected to participate provides an exciting opportunity for BE LOST to stand alongside innovative titles from across the industry and introduce its unique world, characters, and atmosphere to an international audience.",

        "Visitors will have the opportunity to learn more about the game's development, explore its dark and mysterious setting inspired by Thai folklore, and discover the creative vision that drives the project. The event will also serve as a valuable platform for gathering feedback, connecting with the gaming community, and building new relationships within the industry.",

        "For valdus interactive Studio, Gamescom represents more than just an exhibition. It is an opportunity to showcase the creativity and talent of Thai game development on a global stage. We believe that stories rooted in local culture can resonate with players everywhere, and BE LOST is our commitment to delivering an authentic and memorable horror experience.",

        "We are honored to bring BE LOST to Gamescom 2025 and would like to thank everyone who has supported the project throughout its development. We look forward to meeting players, media representatives, publishers, business partners, and fellow developers in Cologne, and we are excited to share more updates as we continue our journey toward release.",
    ],
  },
};

export default function NewsDetail({ slug }: { slug: string }) {
  const article = newsData[slug];

  if (!article) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-black text-white">
        <h1 className="text-3xl font-bold">404 - News Not Found</h1>
      </section>
    );
  }

  return (
    <section className="bg-black text-white">
      {/* Hero */}
      <div className="relative h-[520px] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />

        <div className="absolute bottom-16 left-1/2 w-full max-w-[1540px] -translate-x-1/2 px-10">
          {/* BREADCRUMB */}
          <div className="relative -top-12 mb-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-white/50">
            <Link href="/" className="transition-colors hover:text-red-500">
              HOME
            </Link>

            <span>/</span>

            <Link
              href="/news"
              className="transition-colors hover:text-red-500"
            >
              NEWS
            </Link>

            <span>/</span>

            <span className="text-red-500">{article.title}</span>
          </div>

          <div className="mb-4 text-[12px] uppercase tracking-[0.3em] text-red-500">
            {article.category}
          </div>

          <h1 className="text-5xl font-bold uppercase tracking-[0.08em]">
            {article.title}
          </h1>

          <p className="mt-4 text-white/60">{article.date}</p>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-[1000px] px-8 pt-8 pb-20">
        <div className="space-y-6 text-lg leading-9 text-white/75">
          {article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}