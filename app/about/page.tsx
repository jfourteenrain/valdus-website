import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    label: "CREATIVE TECHNOLOGY",
    title: "Design Meets Engineering",
    desc: "We combine visual design, real-time systems, and technical execution to create digital experiences that feel polished and reliable.",
  },
  {
    label: "REAL PRODUCTION",
    title: "Built For Real Use",
    desc: "From exhibitions and studios to education and business environments, our work is designed to be used, tested, and deployed.",
  },
];

const capabilities = [
  "Motion Capture Studio",
  "Interactive Installation",
  "Application Development",
  "Game Development",
  "Digital Experiences",
  "Training & Education",
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative h-[620px] overflow-hidden px-6 pt-36 xl:h-[720px] 2xl:h-[820px]">
        <Image
          src="/images/valdus/about-hero.jpg"
          alt="About Valdus Interactive"
          fill
          priority
          quality={100}
          className="object-cover object-[70%_center] opacity-85"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/10 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-transparent to-black/5" />

        <div className="relative z-10 mx-auto max-w-7xl">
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

          <p className="max-w-2xl text-base leading-8 text-white/70">
            Valdus Interactive is a technology company specializing in motion
            capture, interactive experiences, software development, immersive
            applications, and digital innovation.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
          <div>
            <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
              WHO WE ARE
            </p>

            <h2 className="text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
              A STUDIO FOR
              <br />
              DIGITAL
              <br />
              EXPERIENCES.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-white/65">
            <p>
              We help organizations turn ideas into interactive systems,
              immersive installations, real-time applications, and production
              workflows that people can experience directly.
            </p>

            <p>
              Our work sits between creative design and technical production —
              combining software, hardware, motion capture, media systems, and
              real-time technology into practical solutions.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {values.map((item) => (
            <div
              key={item.label}
              className="border border-white/10 bg-white/[0.03] p-10 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                {item.label}
              </p>

              <h3 className="mb-6 text-3xl font-semibold tracking-[0.04em]">
                {item.title}
              </h3>

              <p className="leading-8 text-white/65">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl border-y border-white/10 py-16">
          <p className="mb-6 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            WHAT WE DO
          </p>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((item) => (
              <div key={item} className="border-l border-white/10 pl-5">
                <h3 className="text-xl font-semibold leading-8 tracking-[0.06em] text-white">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}