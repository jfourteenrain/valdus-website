import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Motion Capture Studio",
    desc: "Optical motion capture for games, animation, virtual production, robotics, research, and training.",
  },
  {
    title: "Interactive Experiences",
    desc: "Interactive installations for museums, exhibitions, hotels, events, education, and brand experiences.",
  },
  {
    title: "Application Development",
    desc: "Web, mobile, real-time applications, custom software, and interactive digital systems.",
  },
  {
    title: "Training & Education",
    desc: "Practical training in motion capture, game development, interactive media, and digital production.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative overflow-hidden bg-black">
        <div className="relative h-[620px] w-full overflow-hidden">
          <Image
            src="/images/valdus/services-hero.jpg"
            alt="Valdus Services"
            width={2560}
            height={1440}
            priority
            quality={95}
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-transparent to-transparent" />

          <div className="absolute inset-0 px-6 pt-36">
            <div className="mx-auto max-w-7xl">
              <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
                VALDUS SERVICES
              </p>

              <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
                TECHNOLOGY
                <br />
                SERVICES FOR
                <br />
                REAL EXPERIENCES.
              </h1>

              <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

              <p className="max-w-2xl text-base leading-8 text-white/80">
                We help organizations create motion capture pipelines,
                interactive installations, applications, and immersive digital
                experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 pt-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {services.map((item) => (
            <div
              key={item.title}
              className="border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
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

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl border border-white/10 bg-red-950/10 p-10 md:p-14">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            START WITH VALDUS
          </p>

          <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
            NEED A CUSTOM
            <br />
            INTERACTIVE
            <br />
            SOLUTION?
          </h2>

          <Link
            href="/contact"
            className="mt-8 inline-block border border-red-500/70 px-8 py-4 text-[12px] font-semibold tracking-[0.18em] transition-all duration-300 hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_28px_rgba(239,68,68,0.35)]"
          >
            CONTACT VALDUS →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}