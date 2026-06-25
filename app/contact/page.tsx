import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="px-6 pb-24 pt-36">
        <div className="mx-auto max-w-7xl">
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

          <p className="max-w-2xl text-base leading-8 text-white/65">
            Contact us for motion capture, interactive installations,
            applications, training, and digital experience projects.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {[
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
          ].map((item) => (
            <div
              key={item.label}
              className="border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/[0.04]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                {item.label}
              </p>

              <p className="text-sm leading-7 text-white/70">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}