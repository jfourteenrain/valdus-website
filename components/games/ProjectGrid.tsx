import ProjectCard from "@/components/games/ProjectCard";

// ======================================================
// PROJECT DATA
// แก้ / เพิ่มเกมทั้งหมดตรงนี้
// ======================================================
const projects = [
  {
    title: "ARAYA",
    status: "RELEASED",
    description: "A Thai horror game inspired by true events and urban legends.",
    image: "/images/games/araya-card.jpg",
    href: "#",
    action: "VIEW DETAILS",
  },
  {
    title: "PROJECT 14",
    status: "IN DEVELOPMENT",
    description: "A mysterious new project. More information coming soon.",
    image: "/images/games/project-14-card.jpg",
    href: "#",
    action: "COMING SOON",
  },
  {
    title: "PROJECT W",
    status: "CONCEPT",
    description: "The next chapter of our horror universe.",
    image: "/images/games/project-w-card.jpg",
    href: "#",
    action: "COMING SOON",
  },
];

export default function ProjectGrid() {
  return (
    <section className="bg-black pb-24 pt-10 min-[2200px]:pb-36 min-[2200px]:pt-16">
      <div className="mx-auto max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        {/* ======================================================
            SECTION TITLE
            ====================================================== */}
        <div className="mb-7 flex items-center gap-5 min-[2200px]:mb-10">
          <p className="text-[14px] font-semibold tracking-[0.45em] text-blue-400 min-[2200px]:text-[17px]">
            ALL PROJECTS
          </p>

          <div className="h-px flex-1 max-w-[320px] bg-gradient-to-r from-white/60 via-blue-500/70 to-transparent" />
        </div>

        {/* ======================================================
            PROJECT CARDS
            ====================================================== */}
        <div className="grid gap-5 lg:grid-cols-3 min-[2200px]:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}