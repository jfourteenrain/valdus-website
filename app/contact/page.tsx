import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactItems = [
  {
    label: "EMAIL",
    value: "contact@valdusinteractive.com",
  },
  {
    label: "PHONE",
    value: "+66 XX XXX XXXX",
  },
  {
    label: "LOCATION",
    value: "Bangkok, Thailand",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative h-[620px] overflow-hidden px-6 pt-36 xl:h-[720px] 2xl:h-[820px]">
        <Image
          src="/images/valdus/contact-hero.jpg"
          alt="Contact Valdus Interactive"
          fill
          priority
          quality={100}
          className="object-cover object-[70%_center] opacity-85"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/5 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-black/5" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            CONTACT VALDUS
          </p>

          <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
            LET&apos;S BUILD
            <br />
            INTERACTIVE
            <br />
            EXPERIENCES.
          </h1>

          <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="max-w-2xl text-base leading-8 text-white/70">
            Contact us for motion capture, interactive installations,
            applications, training, and digital experience projects.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                {item.label}
              </p>

              <p className="text-sm leading-7 text-white/70">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-7xl border border-white/10 bg-red-950/10 p-10 md:p-14">
          <p className="mb-4 text-[12px] font-semibold tracking-[0.35em] text-red-500">
            START A CONVERSATION
          </p>

          <h2 className="max-w-3xl text-4xl font-light leading-tight tracking-[0.08em] md:text-6xl">
            TELL US ABOUT
            <br />
            YOUR NEXT
            <br />
            PROJECT.
          </h2>

          <p className="mt-8 max-w-2xl text-base leading-8 text-white/65">
            Whether you need a motion capture studio, interactive installation,
            custom application, or training program, Valdus can help plan and
            execute the right solution.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}