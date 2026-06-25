import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="relative overflow-hidden bg-black">
        <div className="relative h-[620px] w-full overflow-hidden">
          <Image
            src="/images/valdus/products-herov2.jpg"
            alt="Valdus Products"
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
                PRODUCTS
              </p>

              <h1 className="max-w-5xl text-5xl font-light leading-tight tracking-[0.08em] md:text-7xl">
                MOTION
                <br />
                CAPTURE
                <br />
                SYSTEMS.
              </h1>

              <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

              <p className="max-w-2xl text-base leading-8 text-white/80">
                Motion capture hardware, studio packages, and production
                solutions for studios, universities, research teams, and
                creative companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 pt-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[
            {
              title: "Chingmu X Series Combo 1",
              desc: "Entry optical motion capture package for small studios, education, and research.",
            },
            {
              title: "Chingmu X Series Combo 2",
              desc: "Professional 12-camera motion capture package for game production and animation pipelines.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/50 hover:bg-red-500/[0.04] hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]"
            >
              <p className="mb-4 text-[11px] tracking-[0.28em] text-red-500">
                PRODUCT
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