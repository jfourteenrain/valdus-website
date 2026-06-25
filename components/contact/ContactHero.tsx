import Image from "next/image";
import Link from "next/link";

export default function ContactHero() {
  return (
    <>
      {/* ======================================================
          MOBILE CONTACT
      ====================================================== */}
      <section className="relative overflow-hidden bg-black px-6 pb-16 pt-12 lg:hidden">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/contact/contact-hero.jpg"
            alt="Contact valdus interactive"
            fill
            priority
            quality={100}
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/85 to-black" />

        <div className="relative z-10">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.35em] text-red-500">
            CONTACT
          </p>

          <h1 className="text-[44px] font-light uppercase leading-none tracking-[0.14em] text-white">
            LET&apos;S
            <br />
            CONNECT
          </h1>

          <div className="my-6 h-px w-full bg-gradient-to-r from-white/60 via-red-500 to-transparent" />

          <p className="text-[14px] leading-7 text-white/70">
            Whether you&apos;re a publisher, business partner, member of the
            press, or simply interested in our work, we&apos;d love to hear from
            you.
          </p>

          <div className="mt-10 grid gap-5">
            {[
              {
                title: "EMAIL",
                value: "hello@fourteenrain.com",
                text: "For publishing, partnerships, media inquiries, and general communication.",
              },
              {
                title: "LOCATION",
                value: "Bangkok",
                text: "valdus interactive Studio is based in Thailand and develops games for a global audience.",
              },
              {
                title: "RESPONSE",
                value: "2–5 Business Days",
                text: "We do our best to respond to all genuine inquiries as soon as possible.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-white/10 bg-black/40 p-6 backdrop-blur-sm"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-red-500">
                  {item.title}
                </p>

                <p className="mt-4 text-[18px] font-light text-white">
                  {item.value}
                </p>

                <p className="mt-4 text-[13px] leading-6 text-white/60">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="mailto:hello@fourteenrain.com"
            className="mt-8 inline-flex border border-blue-500/40 bg-blue-500/10 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-red-500 transition hover:bg-blue-500/20"
          >
            SEND EMAIL
          </Link>
        </div>
      </section>

      {/* ======================================================
          DESKTOP CONTACT
          ใช้ขนาดเดียวกับ Home / Games / News
      ====================================================== */}
      <section className="relative hidden h-[790px] overflow-hidden bg-black text-white lg:block min-[2200px]:h-[1060px]">
        <Image
          src="/images/contact/contact-hero.jpg"
          alt="Contact valdus interactive"
          fill
          priority
          quality={100}
          sizes="100vw"
          style={{
            objectFit: "contain",
            objectPosition: "56% center",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="relative z-10 mx-auto h-full max-w-[1540px] px-10 min-[2200px]:max-w-[2100px] min-[2200px]:px-12">
          <div className="pt-[128px] min-[2200px]:pt-[175px]">
            <p className="mb-7 text-[13px] font-semibold uppercase tracking-[0.45em] text-red-500 min-[2200px]:text-[16px]">
              CONTACT
            </p>

            <h1 className="text-[62px] font-light uppercase leading-none tracking-[0.18em] text-white min-[2200px]:text-[86px]">
              LET&apos;S
              <br />
              CONNECT
            </h1>

            <div className="my-8 h-px w-[360px] bg-gradient-to-r from-white/70 via-red-500 to-transparent min-[2200px]:my-10 min-[2200px]:w-[500px]" />

            <p className="max-w-[640px] text-[17px] leading-8 text-white/65 min-[2200px]:max-w-[760px] min-[2200px]:text-[22px] min-[2200px]:leading-10">
              Whether you&apos;re a publisher, business partner, member of the
              press, or simply interested in our work, we&apos;d love to hear
              from you.
            </p>
          </div>

          <div className="absolute left-1/2 top-[500px] grid w-[calc(100%-80px)] max-w-[1540px] -translate-x-1/2 grid-cols-3 gap-5 min-[2200px]:top-[690px] min-[2200px]:max-w-[2100px] min-[2200px]:gap-7">
            {[
              {
                title: "EMAIL",
                value: "production@fourteenrain.com",
                text: "For publishing, partnerships, media inquiries, and general communication.",
              },
              {
                title: "LOCATION",
                value: "Bangkok",
                text: "valdus interactive Studio is based in Thailand and develops games for a global audience.",
              },
              {
                title: "RESPONSE",
                value: "2–5 Business Days",
                text: "We do our best to respond to all genuine inquiries as soon as possible.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-white/10 bg-black/35 p-7 backdrop-blur-sm transition hover:border-red-500/50 min-[2200px]:p-9"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-red-500 min-[2200px]:text-[13px]">
                  {item.title}
                </p>

                <p className="mt-5 text-[18px] font-light text-white min-[2200px]:text-[22px]">
                  {item.value}
                </p>

                <p className="mt-4 text-[13px] leading-6 text-white/60 min-[2200px]:text-[15px] min-[2200px]:leading-7">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="mailto:production@fourteenrain.com"
            className="absolute bottom-[46px] left-10 inline-flex border border-blue-500/40 bg-blue-500/10 px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-red-500 transition hover:bg-blue-500/20 min-[2200px]:bottom-[70px] min-[2200px]:left-12"
          >
            SEND EMAIL
          </Link>
        </div>
      </section>
    </>
  );
}