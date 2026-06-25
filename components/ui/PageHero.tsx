import Image from "next/image";
import SectionTitle from "./SectionTitle";

type PageHeroProps = {
  label: string;
  title: string;
  description?: string;
  image?: string;
};

export default function PageHero({
  label,
  title,
  description,
  image,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-black px-6 pb-24 pt-36">
      {image && (
        <>
          <div className="absolute inset-0 opacity-45">
            <Image
              src={image}
              alt={label}
              fill
              priority
              quality={100}
              className="object-cover object-center"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionTitle label={label} title={title} description={description} />

        <div className="my-8 h-px w-full max-w-md bg-gradient-to-r from-white/60 via-red-500 to-transparent" />
      </div>
    </section>
  );
}