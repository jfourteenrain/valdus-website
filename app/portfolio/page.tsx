import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative h-[620px] overflow-hidden px-6 pt-36 xl:h-[720px] 2xl:h-[820px]">
        <Image
          src="/images/valdus/portfolio-hero.jpg"
          alt="Valdus Portfolio"
          fill
          priority
          quality={100}
          className="object-cover object-[70%_center] xl:object-[70%_45%] 2xl:object-[70%_40%] opacity-85"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/1 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-transparent to-black/5" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            PORTFOLIO
          </p>

          <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
            INTERACTIVE
            <br />
            WORKS &
            <br />
            EXPERIENCES.
          </h1>

          <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="max-w-2xl text-base leading-8 text-white/70">
            Selected works in interactive installations, motion capture,
            applications, exhibitions, and immersive digital experiences.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28 pt-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            "Interactive Installation",
            "Motion Capture Production",
            "Museum Experience",
            "Event Technology",
            "Application Development",
            "Game & Real-time System",
          ].map((item) => (
            <div
              key={item}
              className="min-h-[220px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                PROJECT
              </p>

              <h2 className="text-xl font-semibold leading-8 tracking-[0.08em]">
                {item}
              </h2>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}