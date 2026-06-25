import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const services = [
  "Motion Capture Studio",
  "Interactive Experiences",
  "Application Development",
  "Training & Education",
];

const stats = [
  { value: "4+", label: "CORE SERVICES" },
  { value: "10+", label: "PROJECT TYPES" },
  { value: "12", label: "MOCAP CAMERA SETUP" },
  { value: "360°", label: "INTERACTIVE SOLUTIONS" },
];

const reasons = [
  "Experience in games, interactive media, and real-time systems.",
  "Motion capture workflow for animation, virtual production, and research.",
  "End-to-end production from concept, design, development, to deployment.",
  "Designed for businesses, education, exhibitions, and entertainment.",
];

const projects = [
  "Interactive Installation",
  "Motion Capture Production",
  "Application Development",
];

const industries = [
  "Games & Animation",
  "Education & Research",
  "Museums & Exhibitions",
  "Events & Brand Experience",
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />

      <div className="flex-1">
        <Hero />

        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
              ABOUT VALDUS
            </p>

            <h2 className="max-w-4xl text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
              WE BUILD TECHNOLOGY
              <br />
              THAT PEOPLE CAN
              <br />
              EXPERIENCE.
            </h2>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/60">
              Valdus Interactive creates motion capture solutions, interactive
              experiences, applications, and immersive technology for brands,
              education, entertainment, and creative industries.
            </p>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
            {services.map((item) => (
              <div
                key={item}
                className="border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_30px_rgba(239,68,68,0.18)]"
              >
                <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                  SERVICE
                </p>

                <h3 className="text-xl font-semibold leading-8 tracking-[0.06em]">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="border border-white/10 bg-red-950/10 p-8 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
              >
                <p className="text-5xl font-light tracking-[0.08em] text-white">
                  {item.value}
                </p>

                <p className="mt-4 text-[11px] tracking-[0.28em] text-red-500">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
              WHY VALDUS
            </p>

            <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
              <h2 className="text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
                CREATIVE
                <br />
                TECHNOLOGY
                <br />
                WITH REAL
                <br />
                PRODUCTION.
              </h2>

              <div className="grid gap-4">
                {reasons.map((item) => (
                  <div
                    key={item}
                    className="border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
                  >
                    <p className="text-sm leading-7 text-white/70">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
                  SELECTED WORKS
                </p>

                <h2 className="text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
                  PROJECTS THAT
                  <br />
                  MOVE PEOPLE.
                </h2>
              </div>

              <Link
                href="/portfolio"
                className="text-[12px] font-semibold tracking-[0.18em] text-white/70 transition-all duration-300 hover:text-red-400"
              >
                VIEW PORTFOLIO →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((item) => (
                <div
                  key={item}
                  className="min-h-[260px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
                >
                  <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                    PROJECT
                  </p>

                  <h3 className="text-2xl font-semibold leading-8 tracking-[0.06em]">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl border-y border-white/10 py-16">
            <p className="mb-6 text-[12px] font-semibold tracking-[0.35em] text-red-500">
              INDUSTRIES
            </p>

            <div className="grid gap-6 md:grid-cols-4">
              {industries.map((item) => (
                <div key={item}>
                  <h3 className="text-xl font-semibold leading-8 tracking-[0.06em] text-white">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-28">
          <div className="mx-auto max-w-7xl border border-white/10 bg-red-950/10 p-10 md:p-14">
            <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
              START A PROJECT
            </p>

            <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
              LET&apos;S CREATE
              <br />
              SOMETHING
              <br />
              INTERACTIVE.
            </h2>

            <Link
              href="/contact"
              className="mt-8 inline-block border border-red-500/70 px-8 py-4 text-[12px] font-semibold tracking-[0.18em] transition-all duration-300 hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_28px_rgba(239,68,68,0.35)]"
            >
              CONTACT VALDUS →
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}