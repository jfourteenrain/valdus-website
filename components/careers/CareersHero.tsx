import Image from "next/image";
import Link from "next/link";

export default function CareersHero() {
  return (
    <section className="relative h-[790px] overflow-hidden bg-black min-[2200px]:h-[1060px]">
      {/* BACKGROUND IMAGE */}
      <Image
        src="/images/careers/careers-hero.jpg"
        alt="Careers at valdus interactive"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-center opacity-110"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1540px] items-center px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
        <div className="max-w-[760px]">
          <p className="mb-7 text-[13px] font-semibold uppercase tracking-[0.45em] text-red-500 min-[2200px]:text-[16px]">
            CAREERS
          </p>

          <h1 className="text-[62px] font-light uppercase leading-none tracking-[0.18em] text-white min-[2200px]:text-[86px]">
            CAREERS
            <br />
            valdus interactive
          </h1>

          <p className="max-w-[620px] text-[17px] leading-8 text-white/65 min-[2200px]:max-w-[760px] min-[2200px]:text-[22px] min-[2200px]:leading-10">
            valdus interactive is not currently hiring for any positions.
            However, we are always happy to connect with talented individuals,
            creative collaborators, and industry partners.
            <br />
            <br />
            If you would like to introduce yourself or discuss future opportunities,
            feel free to contact us.
            </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="border border-blue-500/40 bg-blue-500/10 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-red-500 transition hover:bg-blue-500/20"
            >
              CONTACT US
            </Link>

            
          </div>
        </div>
      </div>
    </section>
  );
}