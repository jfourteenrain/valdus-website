import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projects } from "@/data/portfolio";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const gallery = project.gallery?.length
    ? project.gallery
    : [project.image, project.hero || project.image];

  const relatedProjects = projects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      {/* HERO + OVERVIEW SECTION */}
      <section className="relative overflow-hidden bg-black">
        <div className="relative min-h-[980px] w-full overflow-hidden md:min-h-[1080px]">
          <Image
            src={project.hero || project.image}
            alt={project.title}
            width={2560}
            height={1440}
            priority
            quality={95}
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 via-45% to-transparent" />

          <div className="relative z-10 px-6 pt-36 md:pt-44">
            <div className="mx-auto max-w-7xl">
              <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
                {project.category}
              </p>

              <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
                {project.title}
              </h1>

              <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

              <p className="max-w-2xl text-base leading-8 text-white/80">
                {project.description}
              </p>

              <div className="mt-28 md:mt-36">
                <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
                  OVERVIEW
                </p>

                <h2 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
                  PROJECT
                  <br />
                  SUMMARY.
                </h2>

                <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

                <p className="max-w-4xl text-base leading-9 text-white/70">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section className="px-6 pb-24 pt-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            PROJECT GALLERY
          </p>

          <PortfolioGallery images={gallery} title={project.title} />
        </div>
      </section>

      {/* PROJECT INFORMATION */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            PROJECT INFORMATION
          </p>

          <div className="grid gap-8 border-t border-white/10 pt-10 md:grid-cols-4">
            <div>
              <p className="mb-2 text-[11px] tracking-[0.25em] text-white/40">
                CLIENT
              </p>
              <p className="text-white/80">
                {project.client || "Confidential"}
              </p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.25em] text-white/40">
                YEAR
              </p>
              <p className="text-white/80">{project.year || "2025"}</p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.25em] text-white/40">
                CATEGORY
              </p>
              <p className="text-white/80">{project.category}</p>
            </div>

            <div>
              <p className="mb-2 text-[11px] tracking-[0.25em] text-white/40">
                TECHNOLOGY
              </p>
              <p className="text-white/80">
                {(project.technologies ?? []).join(", ") || "-"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-10 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            RELATED PROJECTS
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="group overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04]"
              >
                <div className="relative h-[220px] overflow-hidden bg-black">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-3 text-[11px] tracking-[0.25em] text-red-500">
                    {item.category}
                  </p>

                  <h3 className="text-xl font-semibold leading-8 tracking-[0.06em]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECT NAVIGATION */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-4 border-t border-white/10 pt-10 md:grid-cols-3">
          <Link
            href={`/portfolio/${previousProject.slug}`}
            className="group border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
          >
            <p className="mb-3 text-[11px] tracking-[0.25em] text-white/40">
              PREVIOUS PROJECT
            </p>
            <h3 className="text-lg font-semibold tracking-[0.06em] text-white/80 group-hover:text-red-400">
              ← {previousProject.title}
            </h3>
          </Link>

          <Link
            href="/portfolio"
            className="flex items-center justify-center border border-white/10 bg-white/[0.03] p-6 text-center text-[12px] font-semibold tracking-[0.22em] text-white/60 transition duration-300 hover:border-red-500/50 hover:text-red-400"
          >
            ALL PROJECTS
          </Link>

          <Link
            href={`/portfolio/${nextProject.slug}`}
            className="group border border-white/10 bg-white/[0.03] p-6 text-right transition duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
          >
            <p className="mb-3 text-[11px] tracking-[0.25em] text-white/40">
              NEXT PROJECT
            </p>
            <h3 className="text-lg font-semibold tracking-[0.06em] text-white/80 group-hover:text-red-400">
              {nextProject.title} →
            </h3>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}