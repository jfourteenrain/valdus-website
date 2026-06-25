import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pt-36 pb-24">
        <div className="mx-auto max-w-7xl">

          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            ABOUT VALDUS
          </p>

          <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
            WE CREATE
            <br />
            INTERACTIVE
            <br />
            EXPERIENCES.
          </h1>

          <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="max-w-2xl text-base leading-8 text-white/65">
            Valdus Interactive is a technology company specializing in
            motion capture, interactive experiences, software development,
            immersive applications, and digital innovation.
          </p>

        </div>
      </section>

      <section className="px-6 pb-28">

        <div className="mx-auto max-w-7xl grid gap-6 md:grid-cols-2">

          <div className="border border-white/10 bg-white/[0.03] p-10">

            <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
              OUR MISSION
            </p>

            <h2 className="mb-6 text-3xl font-semibold">
              Turning Ideas Into
              Interactive Reality
            </h2>

            <p className="leading-8 text-white/65">
              We combine creativity, engineering, and emerging technologies
              to build memorable interactive experiences for businesses,
              education, entertainment, and public spaces.
            </p>

          </div>

          <div className="border border-white/10 bg-white/[0.03] p-10">

            <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
              WHAT WE DO
            </p>

            <ul className="space-y-5 text-white/70 leading-8">

              <li>• Motion Capture Studio</li>

              <li>• Interactive Installation</li>

              <li>• Application Development</li>

              <li>• Game Development</li>

              <li>• Digital Experiences</li>

              <li>• Training & Education</li>

            </ul>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}