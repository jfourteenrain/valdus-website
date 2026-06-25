import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MotionCapturePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative overflow-hidden px-6 pb-24 pt-36">
        <Image
          src="/images/valdus/motion-capture-hero.jpg"
          alt="Motion Capture Studio"
          fill
          priority
          quality={100}
          className="object-cover object-[65%_center] opacity-70"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/1 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-transparent to-black/10" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            MOTION CAPTURE STUDIO
          </p>

          <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
            CAPTURE
            <br />
            REAL HUMAN
            <br />
            PERFORMANCE.
          </h1>

          <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="max-w-2xl text-base leading-8 text-white/65">
            Professional optical motion capture service for games, animation,
            virtual production, research, training, and real-time interactive
            applications.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28 pt-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
            "Optical Motion Capture",
            "Game Animation Pipeline",
            "Virtual Production",
            "Robotics & Research",
            "Performance Capture",
            "Training & Education",
          ].map((item) => (
            <div
              key={item}
              className="border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                CAPABILITY
              </p>

              <h2 className="text-xl font-semibold tracking-[0.08em]">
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