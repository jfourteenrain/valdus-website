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