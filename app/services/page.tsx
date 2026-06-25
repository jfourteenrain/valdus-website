import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pt-36 pb-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            VALDUS SERVICES
          </p>

          <h1 className="max-w-4xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
            INTERACTIVE
            <br />
            TECHNOLOGY
            <br />
            SERVICES.
          </h1>

          <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="max-w-2xl text-base leading-8 text-white/65">
            Valdus Interactive provides motion capture, interactive experiences,
            software development, and training services for businesses,
            education, entertainment, and creative industries.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            {
              title: "Motion Capture Studio",
              desc: "Optical motion capture services for games, animation, virtual production, robotics, and research.",
            },
            {
              title: "Interactive Experiences",
              desc: "Interactive installations for museums, exhibitions, hotels, events, education, and brand experiences.",
            },
            {
              title: "Application Development",
              desc: "Web, mobile, real-time applications, custom software, and interactive systems.",
            },
            {
              title: "Training & Education",
              desc: "Training programs in motion capture, game development, interactive technology, and digital production.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                SERVICE
              </p>

              <h2 className="mb-5 text-2xl font-semibold tracking-[0.08em]">
                {item.title}
              </h2>

              <p className="text-sm leading-7 text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}