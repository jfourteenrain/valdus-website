import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import GlassCard from "@/components/ui/GlassCard";
import StatCard from "@/components/ui/StatCard";
import CTASection from "@/components/ui/CTASection";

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
            <SectionTitle
              label="ABOUT VALDUS"
              title={`WE BUILD TECHNOLOGY
THAT PEOPLE CAN
EXPERIENCE.`}
              description="Valdus Interactive creates motion capture solutions, interactive experiences, applications, and immersive technology for brands, education, entertainment, and creative industries."
            />
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
            {services.map((item) => (
              <GlassCard key={item} className="p-7">
                <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                  SERVICE
                </p>

                <h3 className="text-xl font-semibold leading-8 tracking-[0.06em]">
                  {item}
                </h3>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.label} value={item.value} label={item.label} />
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
                  <GlassCard key={item} className="p-6">
                    <p className="text-sm leading-7 text-white/70">{item}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <SectionTitle
                label="SELECTED WORKS"
                title={`PROJECTS THAT
MOVE PEOPLE.`}
              />

              <Link
                href="/portfolio"
                className="text-[12px] font-semibold tracking-[0.18em] text-white/70 transition-all duration-300 hover:text-red-400"
              >
                VIEW PORTFOLIO →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((item) => (
                <GlassCard key={item} className="min-h-[260px] p-7">
                  <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                    PROJECT
                  </p>

                  <h3 className="text-2xl font-semibold leading-8 tracking-[0.06em]">
                    {item}
                  </h3>
                </GlassCard>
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

        <CTASection
          label="START A PROJECT"
          title={`LET'S CREATE
SOMETHING
INTERACTIVE.`}
          buttonText="CONTACT VALDUS →"
          buttonHref="/contact"
        />
      </div>

      <Footer />
    </main>
  );
}